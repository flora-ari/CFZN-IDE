import type { CompletionRequest, CompletionResponse, ProjectBinding } from '../../../contracts/completion.ts';
import { assertRequest, assertResponse, canonicalJson, contextHash, CompletionFailure, createHttpTransport } from '../../../packages/sdk/src/index.ts';
import { isMessage, message } from './protocol.ts';
import type { Gate, RequestPayload } from './protocol.ts';
import { releasePresentation } from './presentation-lifecycle.ts';
import { LatestRequestQueue } from './latest-request-queue.ts';
import { inlineGateway } from './inline-parent.ts';
import type { GatewayJob } from './inline-parent.ts';

export interface ParentState {
  guest: boolean; accountId?: string; session: string; ready: boolean; busy: boolean;
  project: ProjectBinding; snapshot: { documentId: number; editVersion: number } | null;
}
interface PendingRequest extends GatewayJob {
  abort: AbortController; request: CompletionRequest; accountId: string; editorId: string; epoch: number;
  withdrawn?: 'hide' | 'invalidate';
}
export function installCompletionGateway(frame: HTMLIFrameElement, read: () => ParentState,
  onSessionError: (code: string) => Promise<boolean> | void = () => undefined) {
  let editorId = '', disposed = false, key = '', epoch = 0, wasReady = false;
  let inline: ReturnType<typeof inlineGateway> | undefined;
  let latest: { request: CompletionRequest; response: CompletionResponse; accountId: string } | undefined;
  const send = (type: string, payload?: unknown) => { if (!disposed && editorId) frame.contentWindow?.postMessage(message(editorId, type, payload), window.location.origin); };
  const queue = new LatestRequestQueue<GatewayJob>(job => job.run(), job => job.discard());
  const stop = (event: 'hide' | 'invalidate' = 'invalidate') => {
    inline?.stop(event === 'hide' ? 'hidden' : 'project-changed');
    // Keep an already-started HTTP waiter bounded by the server deadline so a
    // late cache key can still receive its own hide/stale event. Never display it.
    if (queue.active) queue.active.withdrawn = event;
    queue.clear();
    if (latest) releasePresentation(latest.request, latest.response, event, latest.accountId);
    latest = undefined;
  };
  function gate(): Gate {
    const state = read();
    return { enabled: !state.guest && !!state.accountId && state.session === 'active' && state.ready && !state.busy && !!state.snapshot,
      epoch, project: state.project, documentId: state.snapshot?.documentId ?? 0, editVersion: state.snapshot?.editVersion ?? 0, textEngine: inline?.engine ?? 'disabled' };
  }
  function refresh(force = false) {
    if (disposed) return;
    inline?.refresh();
    const state = read(); if (state.ready && !wasReady) inline?.recoverCapability(); wasReady = state.ready;
    const current = canonicalJson({ ...gate(), epoch: 0, accountId: state.accountId ?? '', session: state.session });
    if (current !== key) { key = current; epoch++; stop(); force = true; }
    if (force) send('STATE', gate());
  }
  function allowed(request: Pick<CompletionRequest, 'project' | 'snapshot'>, capturedEpoch: number) {
    refresh(); const current = gate();
    return current.enabled && capturedEpoch === epoch && request.snapshot.editorInstanceId === editorId && request.snapshot.documentId === current.documentId &&
      request.snapshot.editVersion === current.editVersion && canonicalJson(request.project) === canonicalJson(current.project);
  }
  function withdraw(requestId: string, event: 'hide' | 'invalidate') {
    if (queue.active?.request.requestId === requestId) queue.active.withdrawn = event;
    queue.cancelWaiting(pending => pending.request.requestId === requestId);
    if (latest?.request.requestId === requestId) { releasePresentation(latest.request, latest.response, event, latest.accountId); latest = undefined; }
  }
  async function dispatch(pending: PendingRequest) {
    const input = pending.request;
    const valid = () => !disposed && allowed(input, pending.epoch) && !pending.withdrawn && pending.editorId === editorId && pending.accountId === read().accountId;
    // A queued request has no authority merely because it was valid on arrival.
    if (!valid()) return;
    const deadline = setTimeout(() => pending.abort.abort(), 24_000);
    try {
      if (await contextHash(input.context) !== input.snapshot.contextHash) throw new CompletionFailure('INVALID_CONTEXT');
      if (pending.abort.signal.aborted || !valid()) return;
      const transport = createHttpTransport({ accountId: () => read().accountId ?? '' });
      const response = await transport.complete(input, pending.abort.signal);
      assertResponse(response, input);
      if (pending.abort.signal.aborted || !valid()) { releasePresentation(input, response, pending.withdrawn ?? 'invalidate', pending.accountId); return; }
      latest = { request: input, response, accountId: pending.accountId }; send('RESULT', { requestId: input.requestId, result: response });
    } catch (error) {
      if (!valid()) return;
      const failure = pending.abort.signal.aborted ? new CompletionFailure('TIMEOUT') : error instanceof CompletionFailure ? error : new CompletionFailure('COMPLETION_UNAVAILABLE');
      if (failure.status === 401 || failure.code === 'ACCOUNT_CHANGED') onSessionError(failure.code);
      send('RESULT', { requestId: input.requestId, error: { code: failure.code, message: failure.message } });
    } finally { clearTimeout(deadline); }
  }
  inline = inlineGateway({ editorId: () => editorId, account: () => read().accountId ?? '', enabled: () => { const s = read(); return !s.guest && !!s.accountId && s.session === 'active'; },
    allowed, send, changed: () => refresh(true), sessionError: onSessionError, queue });
  const receive = (event: MessageEvent) => {
    if (disposed || event.source !== frame.contentWindow || event.origin !== window.location.origin || !isMessage(event.data)) return;
    const m = event.data;
    if (m.type === 'HELLO' && m.payload === undefined) { stop(); editorId = m.editorInstanceId; refresh(true); return; }
    if (m.editorInstanceId !== editorId) return;
    if (inline.receive(m)) return;
    if (m.type === 'PRESENTATION') {
      const p = m.payload as { requestId: string; event: 'hide' | 'invalidate' };
      if (!p || Object.keys(p).length !== 2 || !['hide', 'invalidate'].includes(p.event)) return;
      withdraw(p.requestId, p.event);
      return;
    }
    if (m.type === 'CANCEL') {
      const id = (m.payload as { requestId?: string })?.requestId;
      if (typeof id === 'string') withdraw(id, 'invalidate');
      return;
    }
    if (m.type === 'APPLY_CHECK') {
      const p = m.payload as { gateEpoch: number; requestId: string; candidateId: string };
      if (!p || Object.keys(p).length !== 3) return;
      const result = latest;
      const accepted = !!result && p.requestId === result.request.requestId && allowed(result.request, p.gateEpoch) && result.response.candidates.some(c => c.id === p.candidateId);
      latest = undefined;
      send('APPLY_PERMISSION', { requestId: p.requestId, allowed: accepted }); return;
    }
    if (m.type !== 'REQUEST') return;
    const payload = m.payload as RequestPayload;
    if (!payload || Object.keys(payload).length !== 2) return;
    let input: CompletionRequest;
    try { assertRequest(payload.request); input = payload.request; } catch { return; }
    if (input.context.kind === 'text' && inline.engine !== 'legacy-v2') { send('RESULT', { requestId: input.requestId, error: { code: 'TEXT_ENGINE_DISABLED', message: '当前文本引擎不使用旧补全接口。' } }); return; }
    if (!allowed(input, payload.gateEpoch)) { send('RESULT', { requestId: input.requestId, error: { code: 'STALE_CONTEXT', message: '项目已变化，请重新获取代码提示。' } }); return; }
    stop();
    const pending: PendingRequest = { abort: new AbortController(), request: input, accountId: read().accountId ?? '', editorId, epoch,
      run: () => dispatch(pending), discard: () => { if (pending.editorId === editorId) send('RESULT', { requestId: input.requestId, error: { code: 'CANCELLED', message: '代码提示请求已取消。' } }); } };
    queue.enqueue(pending);
  };
  const loaded = () => { stop(); editorId = ''; key = ''; epoch++; frame.contentWindow?.postMessage(message(crypto.randomUUID(), 'PING'), window.location.origin); };
  window.addEventListener('message', receive); frame.addEventListener('load', loaded); refresh();
  frame.contentWindow?.postMessage(message(crypto.randomUUID(), 'PING'), window.location.origin);
  const hide = () => stop('hide');
  const recover = () => { if (!disposed && !document.hidden) { inline?.recoverCapability(); refresh(); } };
  const visibility = () => { if (document.hidden) hide(); else recover(); };
  window.addEventListener('pagehide', hide); document.addEventListener('visibilitychange', visibility);
  window.addEventListener('focus', recover, true); window.addEventListener('online', recover);
  return { refresh, dispose() { stop('hide'); disposed = true; inline?.dispose(); queue.dispose(); window.removeEventListener('pagehide', hide); window.removeEventListener('focus', recover, true); window.removeEventListener('online', recover); document.removeEventListener('visibilitychange', visibility); window.removeEventListener('message', receive); frame.removeEventListener('load', loaded); } };
}
