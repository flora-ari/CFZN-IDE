export interface MethodSlot {readonly name:string;readonly scope:'instance'|'static';readonly kind:'value'|'get'|'set';readonly parameters:readonly string[];readonly context:{readonly methods:readonly string[];readonly properties:readonly string[]};readonly flags:{readonly empty:boolean;readonly noEmission:boolean;readonly returnRisk:boolean;readonly nonDeterministic:boolean};readonly staticContextArgument?:number}
export interface ModuleEntry {readonly registryId:string;readonly status:string;readonly provider:unknown;readonly methods:readonly MethodSlot[]}
export const moduleCatalog:Readonly<Record<string,ModuleEntry>>;
export class ModuleError extends Error {constructor(code:string,message:string,details:unknown);code:string;details:unknown}
export function getModuleClass(registryId:string):Function;
export function invokeModule(registryId:string,scope:'instance'|'static',method:string,context:unknown,args?:unknown[],kind?:'value'|'get'|'set'):unknown;
