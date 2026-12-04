import type {NextFunction,Request,Response} from "express";
import {importX509,jwtVerify,type JWTPayload} from "jose";
import {config,jwtPublicCertificate} from "./config.js";
export interface SalesforceClaims extends JWTPayload { accountId:string }
declare global { namespace Express { interface Request { salesforceClaims?:SalesforceClaims } } }
const sfId=/^[A-Za-z0-9]{15}([A-Za-z0-9]{3})?$/;
let publicKeyPromise: ReturnType<typeof importX509> | undefined;
function getPublicKey() {
 if (!publicKeyPromise) publicKeyPromise = importX509(jwtPublicCertificate, "RS256");
 return publicKeyPromise;
}
export async function requireSalesforceJwt(req:Request,res:Response,next:NextFunction):Promise<void>{
 const value=req.header("authorization");
 const token=value?.startsWith("Bearer ")?value.slice(7):null;
 if(!token){res.status(401).json({error:"A valid bearer token is required."});return;}
 try{
  const verified=await jwtVerify(token,await getPublicKey(),{issuer:config.JWT_ISSUER,audience:config.JWT_AUDIENCE,algorithms:["RS256"]});
  const accountId=verified.payload.accountId;
  if(typeof accountId!=="string"||!sfId.test(accountId)){res.status(403).json({error:"The token has no valid Account scope."});return;}
  req.salesforceClaims=verified.payload as SalesforceClaims;next();
 }catch{res.status(401).json({error:"The API token is invalid or expired."});}
}
