import type { CompletionRequest, CompletionResponse } from '../../../contracts/completion.ts';
import { contextHash } from './hash.ts';
import { assertRequest, assertResponse, CompletionFailure } from './validation.ts';

export interface CompletionTransport { complete(input: CompletionRequest, signal: AbortSignal): Promise<unknown> }

export class CompletionClient {
  private generation = 0;
  private abort?: AbortController;
  private disposed = false;
  private transport: CompletionTransport;
  private timeout: number;
  constructor(transport: CompletionTransport, timeout = 25_000) { this.transport = transport; this.timeout = timeout; }
  cancel() { this.generation++; this.abort?.abort(); this.abort = undefined; }
  dispose() { this.disposed = true; this.cancel(); }
  async complete(input: CompletionRequest): Promise<CompletionResponse> {
    this.cancel();
    if (this.disposed) throw new CompletionFailure('DISPOSED');
    const sequence = this.generation, abort = new AbortController(); this.abort = abort;
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      assertRequest(input);
      if (await contextHash(input.context) !== input.snapshot.contextHash) throw new CompletionFailure('INVALID_CONTEXT');
      if (sequence !== this.generation || abort.signal.aborted) throw new CompletionFailure('CANCELLED');
      const cancelled = new Promise<never>((_, reject) => {
        abort.signal.addEventListener('abort', () => reject(new CompletionFailure('CANCELLED')), { once: true });
        timer = setTimeout(() => { reject(new CompletionFailure('TIMEOUT', '代码提示超时，请手动重试。')); abort.abort(); }, this.timeout);
      });
      const result = await Promise.race([this.transport.complete(input, abort.signal), cancelled]);
      if (sequence !== this.generation || this.disposed) throw new CompletionFailure('STALE_RESPONSE');
      assertResponse(result, input);
      return result;
    } finally { clearTimeout(timer); if (this.abort === abort) this.abort = undefined; }
  }
}
