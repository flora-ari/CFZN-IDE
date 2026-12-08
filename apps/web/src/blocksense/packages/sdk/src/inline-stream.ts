import type { InlineEvent, InlineRequest } from '../../../contracts/inline-v3.ts';
import { assertInlineEvent, verifyInlineRequest } from './inline-validation.ts';
import { CompletionFailure } from './validation.ts';

/** Bounded POST SSE, no reconnect/retry. candidate is valid before done. */
export async function readInlineStream(body: ReadableStream<Uint8Array>, input: InlineRequest, signal: AbortSignal, receive: (event: InlineEvent) => void) {
  const reader = body.getReader(), decoder = new TextDecoder('utf-8', { fatal: true });
  let buffer = '', total = 0, meta = false, candidate = false, terminal = false, sequence = 0;
  const stop = () => { void reader.cancel().catch(() => undefined); };
  signal.addEventListener('abort', stop, { once: true });
  const frame = (raw: string) => {
    if (!raw.trim()) return;
    if (new TextEncoder().encode(raw).length > 64 * 1024) throw new CompletionFailure('INVALID_RESPONSE');
    let name = '', data: string[] = [];
    for (const line of raw.split('\n')) {
      if (line.startsWith(':')) continue;
      if (line.startsWith('event:')) name = line.slice(6).trim();
      else if (line.startsWith('data:')) data.push(line.slice(5).replace(/^ /, ''));
      else if (line) throw new CompletionFailure('INVALID_RESPONSE');
    }
    if (!name && !data.length) return;
    if (terminal) throw new CompletionFailure('INVALID_RESPONSE');
    const event = { event: name, data: JSON.parse(data.join('\n')) };
    assertInlineEvent(event, input);
    if (!meta && event.event !== 'meta') throw new CompletionFailure('INVALID_RESPONSE');
    if (event.event === 'meta') { if (meta) throw new CompletionFailure('INVALID_RESPONSE'); meta = true; }
    else if (event.event === 'delta') { if (candidate || event.data.sequence !== sequence + 1) throw new CompletionFailure('INVALID_RESPONSE'); sequence = event.data.sequence; }
    else if (event.event === 'candidate') { if (!meta || candidate) throw new CompletionFailure('INVALID_RESPONSE'); candidate = true; }
    else { if (event.event === 'done' && (event.data.reason === 'complete') !== candidate) throw new CompletionFailure('INVALID_RESPONSE'); terminal = true; }
    receive(event);
  };
  try {
    for (;;) {
      if (signal.aborted) throw new CompletionFailure('CANCELLED');
      const next = await reader.read();
      if (next.done) break;
      total += next.value.byteLength; if (total > 256 * 1024) throw new CompletionFailure('INVALID_RESPONSE');
      buffer += decoder.decode(next.value, { stream: true }); buffer = buffer.replace(/\r\n/g, '\n');
      let end; while ((end = buffer.indexOf('\n\n')) >= 0) { frame(buffer.slice(0, end)); buffer = buffer.slice(end + 2); }
      if (buffer.length > 64 * 1024) throw new CompletionFailure('INVALID_RESPONSE');
    }
    buffer += decoder.decode();
    if (signal.aborted) throw new CompletionFailure('CANCELLED');
    if (buffer.trim() || !terminal) throw new CompletionFailure('INCOMPLETE_STREAM');
  } finally { signal.removeEventListener('abort', stop); await reader.cancel().catch(() => undefined); reader.releaseLock(); }
}
export async function fetchInline(input: InlineRequest, accountId: () => string, signal: AbortSignal, receive: (event: InlineEvent) => void, request: typeof fetch = fetch) {
  await verifyInlineRequest(input);
  const response = await request('/api/v1/blocksense/inline/completions', { method: 'POST', credentials: 'same-origin', redirect: 'error', cache: 'no-store', signal,
    headers: { 'Content-Type': 'application/json', 'X-IDE-Account-ID': encodeURIComponent(accountId()) }, body: JSON.stringify(input) });
  if (!response.ok) throw new CompletionFailure(response.status === 401 ? 'ACCOUNT_CHANGED' : 'COMPLETION_UNAVAILABLE', undefined, response.status);
  if (!response.headers.get('content-type')?.toLowerCase().startsWith('text/event-stream') || !response.body) throw new CompletionFailure('INVALID_RESPONSE');
  await readInlineStream(response.body, input, signal, receive);
}
