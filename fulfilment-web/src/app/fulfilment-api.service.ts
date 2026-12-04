import {Injectable} from "@angular/core";
import {fetchEventSource} from "@microsoft/fetch-event-source";
import {ShipmentResponse,StockLevel} from "./models";
@Injectable({providedIn:"root"})
export class FulfilmentApiService {
 getShipment(base:string,id:string,token:string,signal:AbortSignal):Promise<ShipmentResponse>{return this.get(base,`/v1/orders/${encodeURIComponent(id)}/shipment`,token,signal);}
 getStock(base:string,id:string,token:string,signal:AbortSignal):Promise<StockLevel[]>{return this.get(base,`/v1/orders/${encodeURIComponent(id)}/stock`,token,signal);}
 stream(base:string,id:string,token:string,signal:AbortSignal,onConnected:()=>void,onEvent:(data:string)=>void):Promise<void>{
  return fetchEventSource(`${base}/v1/orders/${encodeURIComponent(id)}/stream`,{
   signal,headers:{Authorization:`Bearer ${token}`},openWhenHidden:true,
   async onopen(response){if(!response.ok)throw new Error(`Shipment stream failed: ${response.status}`);onConnected();},
   onmessage(message){if(message.event==="shipment")onEvent(message.data);},
   onclose(){throw new Error("Shipment event stream closed unexpectedly.");},
   onerror(error){throw error;}
  });
 }
 private async get<T>(base:string,path:string,token:string,signal:AbortSignal):Promise<T>{
  const response=await fetch(base+path,{headers:{Authorization:`Bearer ${token}`,Accept:"application/json"},signal});
  if(!response.ok)throw new Error(`Fulfilment API request failed: ${response.status}`);
  return response.json() as Promise<T>;
 }
}
