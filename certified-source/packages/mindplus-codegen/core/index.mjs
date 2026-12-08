import { Control } from './generated/control.mjs';
import { Operator } from './generated/operator.mjs';
import { Data } from './generated/data.mjs';
import { Procedures } from './generated/procedures.mjs';
import { methodCatalog } from './generated/catalog.mjs';
export { Control, Operator, Data, Procedures, methodCatalog };
export const families = Object.freeze({ control: Control, operator: Operator, data: Data, procedures: Procedures });

export class CoreContextError extends Error {
  constructor(family, method, missing) {
    super(`Mind+ core ${family}.${method} requires context: ${missing.join(', ')}.`);
    this.name = 'CoreContextError'; this.code = 'MINDPLUS_CORE_CONTEXT_MISSING';
    this.family = family; this.method = method; this.missing = Object.freeze(missing);
  }
}
function lookup(family, method) {
  if (!Object.hasOwn(methodCatalog, family) || !Object.hasOwn(methodCatalog[family].instance, method)) {
    const error = new Error(`Unknown Mind+ core instance method: ${String(family)}.${String(method)}.`);
    error.code = 'MINDPLUS_CORE_METHOD_UNKNOWN'; throw error;
  }
  return methodCatalog[family].instance[method];
}

/** Validate the exact method's transitive context requirements, including original static helpers. */
export function assertCoreContext(family, method, context) {
  const requirements = lookup(family, method), missing = [];
  const valid = context !== null && (typeof context === 'object' || typeof context === 'function');
  for (const name of requirements.methods) if (!valid || typeof context[name] !== 'function') missing.push(`${name}()`);
  for (const name of requirements.properties) {
    if (!valid || !(name in context) || name.startsWith('ORDER_') && !Number.isFinite(context[name]) || name === 'board' && typeof context[name] !== 'string') missing.push(name);
  }
  if (missing.length) throw new CoreContextError(family, method, missing);
}

/** No argument normalization: retain original method.call(context, block, parameters) semantics. */
export function invokeCore(family, method, context, block, parameters) {
  assertCoreContext(family, method, context);
  return families[family].prototype[method].call(context, block, parameters);
}
