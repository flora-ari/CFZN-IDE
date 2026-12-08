import { createHash } from 'node:crypto';
import { canonicalJson, matchesSchema } from './schema';
import requestSchema from './inline-request.schema.json';
import cancelSchema from './inline-cancel.schema.json';
import eventSchema from './inline-event.schema.json';
import type { InlineRequest, InlineCancel, InlineEvent } from './inline-contract';
import { INLINE_PROFILE_LIMITS } from './inline-contract';

const hash = (text: string) => createHash('sha256').update(text).digest('hex');
export function validInlineRequest(value: unknown): value is InlineRequest {
  if (!matchesSchema(value, requestSchema)) return false;
  const input = value as InlineRequest, { document, relatedSnippets } = input.context;
  if (Buffer.byteLength(document.text) > 128 * 1024 || hash(document.text) !== document.sourceHash ||
      hash(canonicalJson(input.context)) !== input.snapshot.contextHash) return false;
  const { line, character, offset } = document.cursor;
  if (offset > document.text.length) return false;
  const lines = document.text.split('\n');
  const lineText = line < lines.length - 1 ? lines[line]?.replace(/\r$/, '') : lines[line];
  if (line >= lines.length || character > lineText!.length ||
      lines.slice(0, line).reduce((sum, text) => sum + text.length + 1, 0) + character !== offset) return false;
  if (offset > 0 && offset < document.text.length &&
      ((/[\uD800-\uDBFF]/.test(document.text[offset - 1]!) && /[\uDC00-\uDFFF]/.test(document.text[offset]!)) ||
       (document.text[offset - 1] === '\r' && document.text[offset] === '\n'))) return false;
  const seen = new Set([document.uri]);
  let total = 0;
  for (const snippet of relatedSnippets) {
    const size = Buffer.byteLength(snippet.text); total += size;
    if (seen.has(snippet.uri) || size > 4096 || total > 16384 || hash(snippet.text) !== snippet.contentHash) return false;
    seen.add(snippet.uri);
  }
  return true;
}
export const validInlineCancel = (value: unknown): value is InlineCancel => matchesSchema(value, cancelSchema);
export function validInlineEvent(value: unknown, input: InlineRequest): value is InlineEvent {
  if (!matchesSchema(value, eventSchema)) return false;
  const frame = value as InlineEvent;
  if (frame.data.requestId !== input.requestId) return false;
  if ('snapshot' in frame.data && canonicalJson(frame.data.snapshot) !== canonicalJson(input.snapshot)) return false;
  if (frame.event === 'candidate') {
    const c = frame.data.candidate, doc = input.context.document;
    const limits = INLINE_PROFILE_LIMITS[input.trigger.kind === 'idle' ? 'idle' : 'interactive'];
    if (c.range.startOffset !== doc.cursor.offset || c.range.endOffset !== doc.cursor.offset ||
        c.sourceHash !== doc.sourceHash || c.modelEpoch !== doc.modelEpoch || c.modelVersion !== doc.modelVersion ||
        c.text.length > limits.maxUnits || Buffer.byteLength(c.text) > limits.maxBytes ||
        c.text.split('\n').length > limits.maxLines || /[\x00-\x08\x0b-\x1f\x7f\u2028\u2029]/.test(c.text)) return false;
  }
  return true;
}
