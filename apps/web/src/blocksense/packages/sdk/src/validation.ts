import requestSchema from '../../../contracts/request.schema.json' with { type: 'json' };
import responseSchema from '../../../contracts/response.schema.json' with { type: 'json' };
import stateRequestSchema from '../../../contracts/state-request.schema.json' with { type: 'json' };
import stateResponseSchema from '../../../contracts/state-response.schema.json' with { type: 'json' };
import type { CompletionRequest, CompletionResponse, PresentationStateRequest, PresentationStateResponse } from '../../../contracts/completion.ts';
import { canonicalJson } from './hash.ts';

type Schema = { const?: unknown; enum?: unknown[]; oneOf?: Schema[]; anyOf?: Schema[]; type?: string;
  properties?: Record<string, Schema>; required?: string[]; additionalProperties?: boolean;
  items?: Schema; maxItems?: number; minLength?: number; maxLength?: number; pattern?: string; minimum?: number; maximum?: number };

// Interpreter deliberately supports only the keywords used by the checked-in schemas.
function matches(value: unknown, schema: Schema): boolean {
  if ('const' in schema && value !== schema.const) return false;
  if (schema.enum && !schema.enum.includes(value)) return false;
  if (schema.oneOf && schema.oneOf.filter(entry => matches(value, entry)).length !== 1) return false;
  if (schema.anyOf && !schema.anyOf.some(entry => matches(value, entry))) return false;
  if (schema.type === 'null') return value === null;
  if (schema.type === 'boolean') return typeof value === 'boolean';
  if (schema.type === 'integer') return Number.isSafeInteger(value) && (value as number) >= (schema.minimum ?? -Infinity) && (value as number) <= (schema.maximum ?? Infinity);
  if (schema.type === 'string') return typeof value === 'string' && [...value].length >= (schema.minLength ?? 0) && [...value].length <= (schema.maxLength ?? Infinity) && (!schema.pattern || new RegExp(schema.pattern).test(value));
  if (schema.type === 'array') return Array.isArray(value) && value.length <= (schema.maxItems ?? Infinity) && (!schema.items || value.every(item => matches(item, schema.items!)));
  if (schema.type === 'object') {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
    const object = value as Record<string, unknown>;
    return (schema.required ?? []).every(key => Object.hasOwn(object, key)) && Object.entries(object).every(([key, item]) => schema.properties?.[key] ? matches(item, schema.properties[key]) : schema.additionalProperties !== false);
  }
  return true;
}

export class CompletionFailure extends Error {
  code: string;
  status: number;
  constructor(code: string, message = '代码提示暂不可用，请稍后重试。', status = 0) { super(message); this.code = code; this.status = status; }
}

function valid(value: unknown, schema: Schema, bytes: number) {
  try { return new TextEncoder().encode(canonicalJson(value)).length <= bytes && matches(value, schema); }
  catch { return false; }
}
export function schemaValid(value: unknown, schema: unknown, bytes: number) { return valid(value, schema as Schema, bytes); }
export function assertRequest(value: unknown): asserts value is CompletionRequest {
  if (!valid(value, requestSchema as unknown as Schema, 256 * 1024)) throw new CompletionFailure('VALIDATION_ERROR', '当前上下文无效或超过大小限制。');
}
export function assertResponse(value: unknown, request: CompletionRequest): asserts value is CompletionResponse {
  if (!valid(value, responseSchema as unknown as Schema, 64 * 1024)) throw new CompletionFailure('INVALID_RESPONSE');
  const response = value as CompletionResponse;
  if (response.requestId !== request.requestId || canonicalJson(response.snapshot) !== canonicalJson(request.snapshot)) throw new CompletionFailure('STALE_RESPONSE');
  const ids = new Set<string>();
  for (const candidate of response.candidates) {
    if (ids.has(candidate.id)) throw new CompletionFailure('INVALID_RESPONSE');
    ids.add(candidate.id);
    const action = candidate.action;
    if (action.kind === 'insertBlock') {
      if (request.context.kind !== 'blocks' || !request.context.templates.some(template => template.id === action.templateId)) throw new CompletionFailure('INVALID_RESPONSE');
    } else if (request.context.kind !== 'text' || action.cursorOffset !== request.context.cursorOffset || action.sourceHash !== request.context.sourceHash || /[\r\n]/.test(action.text)) throw new CompletionFailure('INVALID_RESPONSE');
  }
  const sources = new Set(response.candidates.map(candidate => candidate.source));
  const source = sources.size === 0 ? 'none' : sources.size === 2 ? 'mixed' : [...sources][0];
  const p = response.provenance;
  if (p.source !== source || (sources.has('llm') ? !p.model : p.model !== null) || p.degraded !== (p.reason !== null)) throw new CompletionFailure('INVALID_RESPONSE');
}
export function assertPresentationRequest(value: unknown): asserts value is PresentationStateRequest {
  if (!valid(value, stateRequestSchema as unknown as Schema, 4096)) throw new CompletionFailure('VALIDATION_ERROR');
}
export function assertPresentationResponse(value: unknown): asserts value is PresentationStateResponse {
  if (!valid(value, stateResponseSchema as unknown as Schema, 4096)) throw new CompletionFailure('INVALID_RESPONSE');
}
