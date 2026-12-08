import type { CompletionRequest } from '../../../contracts/completion.ts';
import type { InlineRequest, InlineEvent, InlineCancel } from '../../../contracts/inline-v3.ts';
import { CompletionFailure, assertInlineEvent } from '../../../packages/sdk/src/index.ts';
import { isGate, isMessage, message } from './protocol.ts';
import type { Gate, ResultPayload } from './protocol.ts';

export class FrameTransport {
  readonly editorInstanceId = crypto.randomUUID();
  gate: Gate = { enabled: false, epoch: 0, project: { kind: 'draft' }, documentId: 0, editVersion: 0 };
  private onGate: () => void;
  private pending = new Map<string, { resolve(value: unknown): void; reject(error: Error): void }>();
  private permits = new Map<string, (value: boolean) => void>();
  private presentations = new Map<string, (value: boolean) => void>();
  private inline = new Map<string, { input: InlineRequest; receive(event: InlineEvent): void; resolve(): void; reject(error: Error): void }>();
  private disposed = false;
  constructor(onGate: () => void) {
    this.onGate = onGate; window.addEventListener('message', this.receive);
    this.send('HELLO');
  }
  private send(type: string, payload?: unknown) { if (!this.disposed) window.parent.postMessage(message(this.editorInstanceId, type, payload), window.location.origin); }
  private receive = (event: MessageEvent) => {
    if (this.disposed || event.source !== window.parent || event.origin !== window.location.origin || !isMessage(event.data)) return;
    const m = event.data;
    if (m.type === 'PING' && m.payload === undefined) { this.send('HELLO'); return; }
    if (m.editorInstanceId !== this.editorInstanceId) return;
    if (m.type === 'STATE' && isGate(m.payload) && m.payload.epoch >= this.gate.epoch) { this.gate = m.payload; this.onGate(); }
    if (m.type === 'INLINE_EVENT') {
      const event = m.payload as InlineEvent, pending = this.inline.get(event?.data?.requestId); if (!pending) return;
      try { assertInlineEvent(event, pending.input); pending.receive(event); if (event.event === 'done' || event.event === 'error') { this.inline.delete(pending.input.requestId); pending.resolve(); } }
      catch { this.inline.delete(pending.input.requestId); pending.reject(new CompletionFailure('INVALID_RESPONSE')); }
    }
    if (m.type === 'INLINE_FAILURE') { const p = m.payload as any, pending = this.inline.get(p?.requestId); if (pending) { this.inline.delete(p.requestId); pending.reject(new CompletionFailure('INLINE_UNAVAILABLE')); } }
    if (m.type === 'RESULT') {
      const p = m.payload as ResultPayload;
      if (!p || typeof p.requestId !== 'string' || Object.keys(p).some(k => !['requestId', 'result', 'error'].includes(k))) return;
      const pending = this.pending.get(p.requestId); if (!pending) return;
      this.pending.delete(p.requestId);
      if (p.error && typeof p.error.code === 'string') pending.reject(new CompletionFailure(p.error.code, '代码提示暂不可用，请重新获取。'));
      else pending.resolve(p.result);
    }
    if (m.type === 'APPLY_PERMISSION') {
      const p = m.payload as { requestId: string; allowed: boolean };
      if (p && Object.keys(p).length === 2 && typeof p.allowed === 'boolean') { this.permits.get(p.requestId)?.(p.allowed); this.permits.delete(p.requestId); }
    }
    if (m.type === 'INLINE_PRESENTATION_READY') {
      const p = m.payload as any;
      if (p && Object.keys(p).length === 3 && typeof p.requestId === 'string' && typeof p.candidateId === 'string' && typeof p.allowed === 'boolean') { const key = p.requestId + ':' + p.candidateId; this.presentations.get(key)?.(p.allowed); this.presentations.delete(key); }
    }
  };
  complete(input: CompletionRequest, signal: AbortSignal): Promise<unknown> {
    if (!this.gate.enabled || signal.aborted || this.disposed) return Promise.reject(new CompletionFailure('CANCELLED'));
    return new Promise((resolve, reject) => {
      const stop = () => { this.pending.delete(input.requestId); this.send('CANCEL', { requestId: input.requestId }); reject(new CompletionFailure('CANCELLED')); };
      signal.addEventListener('abort', stop, { once: true });
      this.pending.set(input.requestId, { resolve: value => { signal.removeEventListener('abort', stop); resolve(value); }, reject: error => { signal.removeEventListener('abort', stop); reject(error); } });
      this.send('REQUEST', { gateEpoch: this.gate.epoch, request: input });
    });
  }
  streamInline(input: InlineRequest, signal: AbortSignal, receive: (event: InlineEvent) => void): Promise<void> {
    if (!this.gate.enabled || this.gate.textEngine !== 'fim-v3' || signal.aborted || this.disposed) return Promise.reject(new CompletionFailure('CANCELLED'));
    return new Promise((resolve, reject) => {
      const stop = () => { this.inline.delete(input.requestId); reject(new CompletionFailure('CANCELLED')); };
      signal.addEventListener('abort', stop, { once: true });
      const finish = (error?: Error) => { signal.removeEventListener('abort', stop); if (error) reject(error); else resolve(); };
      this.inline.set(input.requestId, { input, receive, resolve: () => finish(), reject: error => finish(error) });
      this.send('INLINE_REQUEST', { gateEpoch: this.gate.epoch, request: input });
    });
  }
  cancelInline(input: InlineCancel) { this.send('INLINE_CANCEL', input); }
  inlinePresented(requestId: string, candidateId: string, previousRequestId: string | null = null, previousCandidateId: string | null = null): Promise<boolean> {
    if (this.disposed || !this.gate.enabled) return Promise.resolve(false);
    return new Promise(resolve => { const key = requestId + ':' + candidateId, timer = setTimeout(() => { this.presentations.delete(key); resolve(false); }, 1500);
      this.presentations.set(key, value => { clearTimeout(timer); resolve(value); });
      try { this.send('INLINE_PRESENTED', { gateEpoch: this.gate.epoch, requestId, candidateId, previousRequestId, previousCandidateId }); }
      catch { clearTimeout(timer); this.presentations.delete(key); resolve(false); } });
  }
  permit(requestId: string, candidateId: string, inline = false): Promise<boolean> {
    if (!this.gate.enabled || this.disposed) return Promise.resolve(false);
    return new Promise(resolve => {
      const timer = setTimeout(() => { this.permits.delete(requestId); resolve(false); }, 1500);
      this.permits.set(requestId, value => { clearTimeout(timer); resolve(value); });
      this.send(inline ? 'INLINE_APPLY_CHECK' : 'APPLY_CHECK', { gateEpoch: this.gate.epoch, requestId, candidateId });
    });
  }
  presentation(requestId: string, event: 'hide' | 'invalidate') { this.send('PRESENTATION', { requestId, event }); }
  dispose() {
    for (const pending of this.pending.values()) pending.reject(new CompletionFailure('DISPOSED'));
    for (const pending of this.inline.values()) pending.reject(new CompletionFailure('DISPOSED'));
    for (const permit of this.permits.values()) permit(false);
    for (const presentation of this.presentations.values()) presentation(false);
    this.pending.clear(); this.inline.clear(); this.permits.clear(); this.presentations.clear(); this.disposed = true; window.removeEventListener('message', this.receive);
  }
}
