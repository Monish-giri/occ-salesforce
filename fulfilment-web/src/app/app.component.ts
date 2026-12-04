import {ChangeDetectionStrategy,Component,DestroyRef,computed,effect,inject,signal} from "@angular/core";
import {DatePipe,DecimalPipe,JsonPipe} from "@angular/common";
import {HostBridgeService} from "./host-bridge.service";
import {FulfilmentApiService} from "./fulfilment-api.service";
import {ShipmentEvent,ShipmentResponse,StockLevel} from "./models";
const SF_ID=/^[A-Za-z0-9]{15}([A-Za-z0-9]{3})?$/;
@Component({selector:"occ-root",standalone:true,imports:[DatePipe,DecimalPipe,JsonPipe],templateUrl:"./app.component.html",styleUrl:"./app.component.css",changeDetection:ChangeDetectionStrategy.OnPush})
export class AppComponent {
 readonly host=inject(HostBridgeService);private readonly api=inject(FulfilmentApiService);private readonly destroyRef=inject(DestroyRef);
 readonly shipment=signal<ShipmentResponse|null>(null);readonly stock=signal<StockLevel[]>([]);
 readonly loading=signal(false);readonly error=signal<string|null>(null);readonly stale=signal(false);readonly live=signal(false);
 readonly reason=signal("Customer requested an earlier delivery.");
 readonly orderId=computed(()=>this.host.props()?.selectedOrderId??null);
 readonly canExpedite=computed(()=>!!this.orderId()&&this.host.props()?.expedite.status!=="pending");
 private request?:AbortController;private stream?:AbortController;private loadedKey="";
 constructor(){
  void this.host.connect();
  effect(()=>{const p=this.host.props();const id=p?.selectedOrderId;const token=p?.apiToken;const base=p?.apiBaseUrl;const key=[id,token,base].join("|");
   if(!p||!id||!token||!base||key===this.loadedKey)return;
   if(!SF_ID.test(id)){this.error.set("The host supplied an invalid Sales Order ID.");return;}
   this.loadedKey=key;void this.load(base,id,token);
  });
  this.destroyRef.onDestroy(()=>{this.request?.abort();this.stream?.abort();this.host.disconnect();});
 }
 private async load(base:string,id:string,token:string):Promise<void>{
  this.request?.abort();this.stream?.abort();const c=new AbortController();this.request=c;this.loading.set(true);this.error.set(null);this.stale.set(false);this.live.set(false);
  try{const [shipment,stock]=await Promise.all([this.api.getShipment(base,id,token,c.signal),this.api.getStock(base,id,token,c.signal)]);
   this.shipment.set(shipment);this.stock.set(stock);this.startStream(base,id,token);
  }catch(e){if(!c.signal.aborted)this.error.set(e instanceof Error?e.message:"Unable to load fulfilment data.");}
  finally{if(!c.signal.aborted)this.loading.set(false);}
 }
 private startStream(base:string,id:string,token:string):void{
  const c=new AbortController();this.stream=c;
  void this.api.stream(base,id,token,c.signal,()=>this.live.set(true),data=>{try{const event=JSON.parse(data) as ShipmentEvent;const current=this.shipment();if(!current?.shipment)return;this.shipment.set({...current,events:[event,...current.events].slice(0,50)});
    const status=event.detail?.["status"];
    const orderId=this.orderId();
    if(orderId&&typeof status==="string"&&["Packed","Shipped","Delayed","Delivered"].includes(status)){
     this.host.emit("shipmentstatuschanged",{orderId,status});
    }
    this.live.set(true);this.stale.set(false);}catch{console.warn("[OCC] Ignored malformed shipment event");}})
   .catch(e=>{if(!c.signal.aborted){this.live.set(false);this.stale.set(true);console.warn("[OCC] Shipment stream disconnected",e);}});
 }
 requestExpedite():void{
  const p=this.host.props(),id=p?.selectedOrderId;if(!p||!id||!SF_ID.test(id)||!this.canExpedite())return;
  this.host.emit("expeditionrequested",{orderId:id,requestId:crypto.randomUUID(),reason:this.reason().slice(0,500)});
 }
 updateReason(value:string):void{this.reason.set(value.slice(0,500));}
}
