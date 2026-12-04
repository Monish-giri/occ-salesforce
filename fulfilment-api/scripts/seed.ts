import "dotenv/config";
import {readFile} from "node:fs/promises";
import {resolve} from "node:path";
import pg from "pg";

const pool=new pg.Pool({connectionString:process.env.DATABASE_URL??"postgres://occ:occ@localhost:5432/occ_fulfilment"});
const csvPath=resolve(process.cwd(),"../docs/seed-order-ids.csv");
const text=await readFile(csvPath,"utf8");
const [header,...lines]=text.trim().split(/\r?\n/);
const columns=header.split(",");
const rows=lines.map(line=>Object.fromEntries(line.split(",").map((value,index)=>[columns[index],value])));
const carriers=["DHL","FedEx","UPS"];
const skus=["SKU-1001","SKU-1002","SKU-1003","SKU-1004","SKU-1005"];
const statuses:Record<string,string>={Draft:"Pending",Confirmed:"Pending",Packed:"Packed",Shipped:"Shipped",Delayed:"Delayed",Delivered:"Delivered",Cancelled:"Pending"};
const client=await pool.connect();

try{
 await pool.query("BEGIN");
 for(let i=0;i<rows.length;i++){
  const row=rows[i] as Record<string,string>;
  const shipment=await pool.query(
   `INSERT INTO shipments(sf_order_id,sf_account_id,carrier,status,eta)
    VALUES($1,$2,$3,$4,$5)
    ON CONFLICT(sf_order_id) DO UPDATE SET sf_account_id=EXCLUDED.sf_account_id,carrier=EXCLUDED.carrier,status=EXCLUDED.status,eta=EXCLUDED.eta,updated_at=now()
    RETURNING id`,
   [row.SalesOrderId,row.AccountId,carriers[i%carriers.length],statuses[row.Status]??"Pending",row.ExpectedShipDate]
  );
  const shipmentId=shipment.rows[0].id as string;
  const sku=skus[i%skus.length];
  await pool.query("INSERT INTO shipment_order_lines(sf_order_id,sku) VALUES($1,$2) ON CONFLICT DO NOTHING",[row.SalesOrderId,sku]);
  await pool.query("INSERT INTO stock_levels(sku,warehouse,on_hand,reserved) VALUES($1,$2,$3,$4) ON CONFLICT(sku,warehouse) DO NOTHING",[sku,"Chennai DC",120+(i%7)*10,20+(i%5)*5]);
  await pool.query(
   "INSERT INTO shipment_events(shipment_id,type,detail,occurred_at) SELECT $1,$2,$3::jsonb,now() WHERE NOT EXISTS(SELECT 1 FROM shipment_events WHERE shipment_id=$1 AND type=$2)",
   [shipmentId,"Seeded status",{source:"OCC demo seed",salesOrderNumber:row.SalesOrderNumber,status:row.Status}]
  );
 }
 await pool.query("COMMIT");
 console.log(`Seeded ${rows.length} Salesforce order references.`);
}catch(error){await pool.query("ROLLBACK");console.error("OCC seed failed",error);process.exitCode=1;}
finally{await pool.end();}
