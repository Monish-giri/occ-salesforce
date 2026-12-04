export interface ExpediteState {requestId:string|null;status:"idle"|"pending"|"done"|"error";caseId:string|null;error:string|null}
export interface FulfilmentHostProps {v:number;recordId:string;selectedOrderId:string|null;expedite:ExpediteState;apiToken:string;apiTokenExpiresAt:number;apiBaseUrl:string;locale?:string}
export interface Shipment {id:string;sfOrderId:string;carrier:string;status:string;eta:string|null;updatedAt:string}
export interface ShipmentEvent {id:number;type:string;detail:Record<string,unknown>;occurredAt:string}
export interface StockLevel {sku:string;warehouse:string;onHand:number;reserved:number;available:number;updatedAt:string}
export interface ShipmentResponse {shipment:Shipment|null;events:ShipmentEvent[]}
