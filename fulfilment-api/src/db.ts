import pg from "pg";
import { config } from "./config.js";
export const pool=new pg.Pool({
 connectionString:config.DATABASE_URL,max:10,idleTimeoutMillis:30000,connectionTimeoutMillis:5000,
 ssl:config.NODE_ENV==="production"?{rejectUnauthorized:true}:undefined
});
pool.on("error",error=>console.error("[OCC API] PostgreSQL pool error",error));
