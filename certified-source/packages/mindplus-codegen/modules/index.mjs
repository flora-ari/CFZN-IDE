import {classes} from './classes.mjs';
import {catalog as data} from './catalog.mjs';
const freeze=value=>{if(value&&typeof value==='object'){Object.values(value).forEach(freeze);Object.freeze(value);}return value;};
export const moduleCatalog=freeze(data);
export class ModuleError extends Error {
  constructor(code,message,details){super(message);this.name='ModuleError';this.code=code;this.details=details;}
}
function entry(id){if(typeof id!=='string'||!Object.hasOwn(moduleCatalog,id))throw new ModuleError('MODULE_UNKNOWN','Unknown fixed registry ID.',{registryId:id});const e=moduleCatalog[id];if(e.status!=='extracted')throw new ModuleError(e.status==='unresolved-free-binding'?'SOURCE_FREE_BINDING_UNRESOLVED':e.status==='no-method-class'?'SOURCE_NO_METHODS':e.status==='no-emitting-instance-body'?'SOURCE_STUB_CLASS':'MODULE_BINDINGS_UNRESOLVED','Source module is retained but not enabled.',{registryId:id,status:e.status,methods:e.methods});return e;}
/** Raw source class only; use invokeModule for preflight. This grants no GUI/native capability. */
export function getModuleClass(registryId){entry(registryId);return classes[registryId];}
export function invokeModule(registryId,scope,method,context,args=[],kind='value'){
  const e=entry(registryId),m=e.methods.find(m=>m.scope===scope&&m.name===method&&m.kind===kind);
  if(!m||!['instance','static'].includes(scope))throw new ModuleError('MODULE_METHOD_UNKNOWN','Unknown source method slot.',{registryId,scope,method,kind});
  if(!Array.isArray(args))throw new ModuleError('MODULE_ARGUMENT_ABI','Arguments must preserve original positional ABI.',{registryId,scope,method});
  if(m.flags.noEmission)throw new ModuleError('SOURCE_METHOD_STUB','Original method has no emission; retained without claiming functionality.',{registryId,scope,method});
  if(m.flags.nonDeterministic)throw new ModuleError('SOURCE_NONDETERMINISTIC','Generation-time randomness requires a separate reviewed policy.',{registryId,scope,method});
  const required=m.context,ctx=scope==='static'&&m.staticContextArgument>=0?args[m.staticContextArgument]:scope==='instance'?context:null,missing=[];
  for(const name of required.methods)if(!ctx||typeof ctx[name]!=='function')missing.push(name+'()');
  for(const name of required.properties)if(!ctx||!(name in Object(ctx))||name.startsWith('ORDER_')&&!Number.isFinite(ctx[name]))missing.push(name);
  if(missing.length)throw new ModuleError('MODULE_CONTEXT_MISSING','Source method requires explicit context before execution.',{registryId,scope,method,missing});
  const owner=scope==='static'?classes[registryId]:classes[registryId].prototype,descriptor=Object.getOwnPropertyDescriptor(owner,method),fn=descriptor?.[kind];
  if(typeof fn!=='function')throw new ModuleError('MODULE_DESCRIPTOR_MISMATCH','Generated descriptor does not match catalog.',{registryId,scope,method});
  return fn.apply(scope==='static'?classes[registryId]:context,args);
}
