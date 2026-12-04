import {Injectable} from "@angular/core";
import {fetchEventSource} from "@microsoft/fetch-event-source";
import {ShipmentResponse,StockLevel} from "./models";
@Injectable({providedIn:"root"})
export class FulfilmentApiService {
 getShipment(base:string,id:string,token:string,signal:AbortSignal):Promise<ShipmentResponse>{return this.get(base,`/v1/orders/${encodeURIComponent(id)}/shipment`,token,signal);}
 getStock(base:string,id:string,token:string,signal:AbortSignal):Promise<StockLevel[]>{return this.get(base,`/v1/orders/${encodeURIComponent(id)}/stock`,token,signal);}
 stream(base:string,id:string,token:string,signal:AbortSignal,onConnected:()=>void,onEvent:(data:string)=>void):Promise<void>{
  let retries=0;
  return fetchEventSource(`${base}/v1/orders/${encodeURIComponent(id)}/stream`,{
   signal,headers:{Authorization:`Bearer ${token}`},openWhenHidden:true,
   async onopen(response){
    if(response.status===401){const error=new Error("The fulfilment token has expired.") as Error & {status?:number};error.status=401;throw error;}
    if(!response.ok)throw new Error(`Shipment stream failed: ${response.status}`);
    retries=0;onConnected();
   },
   onmessage(message){if(message.event==="shipment")onEvent(message.data);},
   onclose(){throw new Error("Shipment event stream closed unexpectedly.");},
   onerror(error){
    if(signal.aborted||(error as Error & {status?:number}).status===401||++retries>6)throw error;
    return Math.min(30000,1000*2**(retries-1));
   }
  });
 }
 private async get<T>(base:string,path:string,token:string,signal:AbortSignal):Promise<T>{
  const response=await fetch(base+path,{headers:{Authorization:`Bearer ${token}`,Accept:"application/json"},signal});
  if(!response.ok)throw new Error(`Fulfilment API request failed: ${response.status}`);
  return response.json() as Promise<T>;
 }
}
