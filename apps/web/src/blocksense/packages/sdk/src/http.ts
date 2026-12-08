import type { CompletionRequest } from '../../../contracts/completion.ts';
import type { CompletionTransport } from './client.ts';
import { CompletionFailure } from './validation.ts';

async function boundedBody(response: Response) {
  if (!response.body) throw new CompletionFailure('INVALID_RESPONSE');
  const reader = response.body.getReader(), chunks: Uint8Array[] = []; let size = 0;
  try {
    for (;;) {
      const part = await reader.read(); if (part.done) break;
      size += part.value.byteLength;
      if (size > 64 * 1024) { await reader.cancel(); throw new CompletionFailure('INVALID_RESPONSE'); }
      chunks.push(part.value);
    }
  } finally { reader.releaseLock(); }
  const bytes = new Uint8Array(size); let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
  try { return JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes)); }
  catch { throw new CompletionFailure('INVALID_RESPONSE'); }
}

export function createHttpTransport(options: { accountId(): string; fetch?: typeof fetch; endpoint?: string }): CompletionTransport {
  const request = options.fetch ?? globalThis.fetch;
  const endpoint = options.endpoint ?? '/api/v1/blocksense/completions';
  if (!endpoint.startsWith('/') || endpoint.startsWith('//')) throw new Error('A same-origin endpoint is required');
  return { async complete(input: CompletionRequest, signal: AbortSignal) {
    let response: Response;
    try {
      response = await request(endpoint, { method: 'POST', credentials: 'same-origin', cache: 'no-store', redirect: 'error', signal,
        headers: { 'Content-Type': 'application/json', 'X-IDE-Account-ID': encodeURIComponent(options.accountId()) }, body: JSON.stringify(input) });
    } catch (error) { if (signal.aborted) throw new CompletionFailure('CANCELLED'); throw new CompletionFailure('NETWORK_ERROR'); }
    if (!response.ok) {
      const body = await boundedBody(response).catch(() => null);
      const code = typeof body?.error?.code === 'string' && /^[A-Z_]{1,64}$/.test(body.error.code) ? body.error.code : 'COMPLETION_UNAVAILABLE';
      // Do not display upstream messages, which may contain source/provider diagnostics.
      const message = response.status === 401 ? '登录已失效，请恢复登录。' : response.status === 412 ? '云项目版本已变化，请重新打开后重试。' : response.status === 429 ? '请求较频繁，请稍后手动重试。' : '代码提示暂不可用，请稍后重试。';
      throw new CompletionFailure(code, message, response.status);
    }
    return boundedBody(response);
  } };
}
