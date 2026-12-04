import "dotenv/config";
import {createServer} from "node:http";
import cors from "cors";
import express from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import pino from "pino";
import pinoHttp from "pino-http";
import {config} from "./config.js";
import {requireSalesforceJwt} from "./auth.js";
import {pool} from "./db.js";

const logger=pino({level:config.NODE_ENV==="production"?"info":"debug"});
const app=express();
const sfId=/^[A-Za-z0-9]{15}([A-Za-z0-9]{3})?$/;
app.disable("x-powered-by");
app.use(helmet({contentSecurityPolicy:false,crossOriginEmbedderPolicy:false}));
app.use(cors({origin:config.ANGULAR_ORIGIN,methods:["GET"],allowedHeaders:["Authorization","Content-Type"]}));
app.use(express.json({limit:"16kb"}));
app.use(pinoHttp({logger}));
app.use(rateLimit({windowMs:60000,limit:120,standardHeaders:"draft-8",legacyHeaders:false}));

app.get("/health",async(_req,res)=>{
 try{await pool.query("SELECT 1");res.json({status:"ok",database:"connected"});}
 catch{res.status(503).json({status:"degraded",database:"unavailable"});}
});

const api=express.Router();
api.use(requireSalesforceJwt);
api.get("/orders/:sfOrderId/shipment",async(req,res)=>{
 const orderId=req.params.sfOrderId,accountId=req.salesforceClaims?.accountId;
 if(!sfId.test(orderId)){res.status(400).json({error:"A valid Salesforce Sales Order ID is required."});return;}
 try{
  const found=await pool.query("SELECT id,sf_order_id,carrier,status,eta,updated_at FROM shipments WHERE sf_order_id=$1 AND sf_account_id=$2 LIMIT 1",[orderId,accountId]);
  if(!found.rowCount){res.json({shipment:null,events:[]});return;}
  const s=found.rows[0];
  const events=await pool.query("SELECT id,type,detail,occurred_at FROM shipment_events WHERE shipment_id=$1 ORDER BY occurred_at DESC LIMIT 50",[s.id]);
  res.json({shipment:{id:s.id,sfOrderId:s.sf_order_id.trim(),carrier:s.carrier,status:s.status,eta:s.eta,updatedAt:s.updated_at},events:events.rows.map(e=>({id:e.id,type:e.type,detail:e.detail,occurredAt:e.occurred_at}))});
 }catch(error){req.log.error({err:error},"Shipment lookup failed");res.status(500).json({error:"Unable to retrieve shipment information."});}
});
api.get("/orders/:sfOrderId/stock",async(req,res)=>{
 const orderId=req.params.sfOrderId,accountId=req.salesforceClaims?.accountId;
 if(!sfId.test(orderId)){res.status(400).json({error:"A valid Salesforce Sales Order ID is required."});return;}
 try{
  const result=await pool.query(`SELECT sl.sku,sl.warehouse,sl.on_hand,sl.reserved,sl.on_hand-sl.reserved AS available,sl.updated_at
   FROM shipment_order_lines ol JOIN shipments s ON s.sf_order_id=ol.sf_order_id
   JOIN stock_levels sl ON sl.sku=ol.sku WHERE ol.sf_order_id=$1 AND s.sf_account_id=$2 ORDER BY sl.sku,sl.warehouse`,[orderId,accountId]);
  res.json(result.rows.map(r=>({sku:r.sku,warehouse:r.warehouse,onHand:r.on_hand,reserved:r.reserved,available:r.available,updatedAt:r.updated_at})));
 }catch(error){req.log.error({err:error},"Stock lookup failed");res.status(500).json({error:"Unable to retrieve stock information."});}
});
api.get("/orders/:sfOrderId/stream",async(req,res)=>{
 const orderId=req.params.sfOrderId,accountId=req.salesforceClaims?.accountId;
 if(!sfId.test(orderId)){res.status(400).json({error:"A valid Salesforce Sales Order ID is required."});return;}
 const client=await pool.connect();
 try{
  const found=await client.query("SELECT id FROM shipments WHERE sf_order_id=$1 AND sf_account_id=$2 LIMIT 1",[orderId,accountId]);
  if(!found.rowCount){client.release();res.status(404).json({error:"No shipment exists for this order."});return;}
  const shipmentId=found.rows[0].id as string;
  await client.query("LISTEN occ_shipment_events");
  res.status(200);res.setHeader("Content-Type","text/event-stream");res.setHeader("Cache-Control","no-cache, no-transform");res.setHeader("Connection","keep-alive");res.flushHeaders?.();
  res.write("event: connected\ndata: {}\n\n");
  client.on("notification",notification=>{
   if(notification.channel!=="occ_shipment_events"||!notification.payload)return;
   try{const event=JSON.parse(notification.payload) as {id:number;shipment_id:string;type:string;detail:Record<string,unknown>;occurred_at:string};if(event.shipment_id===shipmentId){const payload={id:event.id,type:event.type,detail:event.detail,occurredAt:event.occurred_at};res.write(`event: shipment\ndata: ${JSON.stringify(payload)}\n\n`);}}
   catch{req.log.warn("Ignored malformed database notification");}
  });
  const heartbeat=setInterval(()=>res.write(": keep-alive\n\n"),20000);
  req.on("close",()=>{clearInterval(heartbeat);void client.query("UNLISTEN occ_shipment_events").finally(()=>client.release());});
 }catch(error){client.release();req.log.error({err:error},"SSE setup failed");if(!res.headersSent)res.status(500).json({error:"Unable to start shipment event stream."});else res.end();}
});
app.use("/v1",api);
const server=createServer(app);
server.listen(config.PORT,()=>logger.info({port:config.PORT},"OCC fulfilment API listening"));
async function shutdown(signal:string):Promise<void>{
 logger.info({signal},"Shutting down API");
 server.close(async()=>{await pool.end();process.exit(0);});
 setTimeout(()=>process.exit(1),10000).unref();
}
process.on("SIGTERM",()=>void shutdown("SIGTERM"));
process.on("SIGINT",()=>void shutdown("SIGINT"));
