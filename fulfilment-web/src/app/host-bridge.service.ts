import {Injectable,NgZone,signal} from "@angular/core";
import "@salesforce/platform-sdk/ui-embedding";
import {createViewSDK} from "@salesforce/platform-sdk/view";
import {FulfilmentHostProps} from "./models";

@Injectable({providedIn:"root"})
export class HostBridgeService {
 readonly props=signal<FulfilmentHostProps|null>(null);
 readonly connected=signal(false);
 readonly bridgeError=signal<string|null>(null);
 private view:Awaited<ReturnType<typeof createViewSDK>>|null=null;
 private unsubscribe?:()=>void;
 private started=false;
 constructor(private readonly zone:NgZone){}
 async connect():Promise<void>{
  if(this.started)return;this.started=true;
  try{
   const view=await createViewSDK();const ui=view?.getUiState?.();
   if(!ui){this.zone.run(()=>this.connected.set(false));return;}
   this.view=view;
   this.zone.run(()=>{this.props.set((ui.state?.props??null) as FulfilmentHostProps|null);this.connected.set(true);this.bridgeError.set(null);});
   this.unsubscribe=ui.subscribe((next:{props?:FulfilmentHostProps}|null)=>this.zone.run(()=>{this.props.set((next?.props??null) as FulfilmentHostProps|null);this.connected.set(true);}));
  }catch(error){this.zone.run(()=>{this.connected.set(false);this.bridgeError.set("Salesforce host connection is not available.");});console.error("[OCC Fulfilment] View SDK connection failed",error);}
 }
 emit(type:"expeditionrequested"|"shipmentstatuschanged",detail:Record<string,unknown>):void{
  this.view?.dispatchEvent?.(new CustomEvent(type,{detail,bubbles:true}));
 }
 disconnect():void{this.unsubscribe?.();this.unsubscribe=undefined;this.view=null;this.started=false;this.connected.set(false);}
}
