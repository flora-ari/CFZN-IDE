import requestSchema from '../../../contracts/inline-request.schema.json' with { type: 'json' };
import eventSchema from '../../../contracts/inline-event.schema.json' with { type: 'json' };
import cancelSchema from '../../../contracts/inline-cancel.schema.json' with { type: 'json' };
import type { InlineRequest, InlineEvent, InlineCancel } from '../../../contracts/inline-v3.ts';
import { INLINE_PROFILE_LIMITS } from '../../../contracts/inline-v3.ts';
import { CompletionFailure, schemaValid } from './validation.ts';
import { canonicalJson, contextHash, sha256 } from './hash.ts';
const bytes = (s: string) => new TextEncoder().encode(s).length;
export function assertInlineRequest(value: unknown): asserts value is InlineRequest {
  if (!schemaValid(value, requestSchema, 256 * 1024)) throw new CompletionFailure('VALIDATION_ERROR');
  const { document: d, relatedSnippets: snippets } = (value as InlineRequest).context;
  const p = d.cursor, lines = d.text.split('\n'), line = lines[p.line]?.replace(/\r$/, '');
  const offset = lines.slice(0, p.line).reduce((sum, part) => sum + part.length + 1, 0) + p.character;
  if (bytes(d.text) > 128 * 1024 || line === undefined || p.character > line.length || offset !== p.offset ||
    /[\uD800-\uDBFF]/.test(d.text[p.offset - 1] ?? '') && /[\uDC00-\uDFFF]/.test(d.text[p.offset] ?? '') ||
    snippets.some(s => bytes(s.text) > 4096) || snippets.reduce((n, s) => n + bytes(s.text), 0) > 16384) throw new CompletionFailure('INVALID_CONTEXT');
}
export async function verifyInlineRequest(input: InlineRequest) {
  assertInlineRequest(input);
  if (await sha256(input.context.document.text) !== input.context.document.sourceHash || await contextHash(input.context) !== input.snapshot.contextHash ||
    (await Promise.all(input.context.relatedSnippets.map(async s => await sha256(s.text) === s.contentHash))).some(ok => !ok)) throw new CompletionFailure('INVALID_CONTEXT');
}
export function assertInlineEvent(value: unknown, input: InlineRequest): asserts value is InlineEvent {
  if (!schemaValid(value, eventSchema, 64 * 1024)) throw new CompletionFailure('INVALID_RESPONSE');
  const e = value as InlineEvent;
  if (e.data.requestId !== input.requestId || 'snapshot' in e.data && canonicalJson(e.data.snapshot) !== canonicalJson(input.snapshot)) throw new CompletionFailure('STALE_RESPONSE');
  if (e.event === 'candidate') {
    const c = e.data.candidate, d = input.context.document;
    const limits = INLINE_PROFILE_LIMITS[input.trigger.kind === 'idle' ? 'idle' : 'interactive'];
    if (c.sourceHash !== d.sourceHash || c.modelEpoch !== d.modelEpoch || c.modelVersion !== d.modelVersion || c.range.startOffset !== d.cursor.offset || c.range.endOffset !== d.cursor.offset || /[\x00-\x08\x0b-\x1f\x7f]/.test(c.text) || c.text.length > limits.maxUnits || bytes(c.text) > limits.maxBytes || c.text.split('\n').length > limits.maxLines) throw new CompletionFailure('INVALID_RESPONSE');
  }
}
export function assertInlineCancel(value: unknown): asserts value is InlineCancel { if (!schemaValid(value, cancelSchema, 4096)) throw new CompletionFailure('VALIDATION_ERROR'); }
