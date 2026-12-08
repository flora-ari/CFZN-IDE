import type { InlineRequest, InlineEvent, InlineCancel, InlineCancelReason, InlineCapabilities } from '../../../contracts/inline-v3.ts';
import { assertInlineRequest, assertInlineCancel, fetchInline } from '../../../packages/sdk/src/index.ts';
import type { BridgeMessage } from './protocol.ts';
import type { LatestRequestQueue } from './latest-request-queue.ts';
import { InlineOffers } from './inline-offers.ts';
export interface GatewayJob { request: { requestId: string }; withdrawn?: 'hide' | 'invalidate'; run(): Promise<void>; discard(): void }
interface Pending extends GatewayJob { request: InlineRequest; account: string; editor: string; epoch: number; abort: AbortController; cacheKey: string | null; cancelled?: Promise<void> }
export function inlineGateway(options: {
  editorId(): string; account(): string; enabled(): boolean; allowed(request: InlineRequest, epoch: number): boolean;
  send(type: string, payload: unknown): void; changed(): void; sessionError(code: string): Promise<boolean> | void; queue: LatestRequestQueue<GatewayJob>;
}) {
  let engine: InlineCapabilities['textEngine'] = 'disabled', capabilityAccount = '', capabilityGeneration = 0, disposed = false;
  let capabilityPending = false, capabilityTransientFailure = false, capabilityAttemptAt = -Infinity;
  let authRecoveryUsed = false;
  let confirmedRecovery: { account: string; editor: string; generation: number } | undefined;
  let active: Pending | undefined; const offers = new InlineOffers<Pending>();
  const error = (p: Pending, code: string) => { if (!disposed && p.editor === options.editorId()) options.send('INLINE_FAILURE', { requestId: p.request.requestId, code }); };
  function cancel(p: Pending, reason: InlineCancelReason) {
    if (p.withdrawn) return;
    p.withdrawn = reason === 'hidden' ? 'hide' : 'invalidate'; p.abort.abort();
    const body: InlineCancel = { schemaVersion: '3', requestId: p.request.requestId, project: p.request.project, editorInstanceId: p.editor, viewSeq: p.request.presentation.viewSeq, cacheKey: p.cacheKey, reason };
    assertInlineCancel(body);
    const abort = new AbortController(), deadline = setTimeout(() => abort.abort(), 1200);
    p.cancelled = fetch('/api/v1/blocksense/inline/cancel', { method: 'POST', credentials: 'same-origin', redirect: 'error', cache: 'no-store', keepalive: true, signal: abort.signal,
      headers: { 'Content-Type': 'application/json', 'X-IDE-Account-ID': encodeURIComponent(p.account) }, body: JSON.stringify(body) }).then(() => undefined, () => undefined).finally(() => clearTimeout(deadline));
  }
  function stop(reason: InlineCancelReason) {
    const old = offers.clear();
    const current = active ?? (options.queue.active && 'account' in options.queue.active ? options.queue.active as Pending : undefined);
    if (current) cancel(current, reason);
    for (const job of old) if (job !== current) cancel(job, reason);
    options.queue.cancelWaiting(job => job === active || 'account' in job); // only waiting inline jobs
  }
  function fatal(code: string) {
    stop('project-changed'); engine = 'disabled'; capabilityGeneration++;
    options.changed(); sessionError(code);
    // Publish disabled STATE first. One capability-only probe can recover a new
    // valid project; it never resends the failed model request or restores A/B.
    if (['REVISION_CONFLICT','PROJECT_NOT_FOUND','PROJECT_ACCESS_DENIED'].includes(code)) queueMicrotask(() => { if (!disposed) refreshCapability(true); });
  }
  function recoverConfirmedSession() {
    const recovery = confirmedRecovery;
    if (!recovery) return;
    if (disposed || authRecoveryUsed || recovery.account !== options.account() || recovery.editor !== options.editorId() || recovery.generation !== capabilityGeneration || !options.enabled()) { confirmedRecovery = undefined; return; }
    if (capabilityPending) return; // Drain after the failing capability GET settles.
    confirmedRecovery = undefined; authRecoveryUsed = true;
    refreshCapability(true);
  }
  function sessionError(code: string) {
    const account = options.account(), editor = options.editorId(), generation = capabilityGeneration;
    let result: Promise<boolean> | void;
    try { result = options.sessionError(code); } catch { return; }
    if (!result) return; // Legacy void callbacks never confirm renewal.
    void Promise.resolve(result).then(confirmed => {
      if (confirmed !== true || !['UNAUTHORIZED','AUTH_REQUIRED','SESSION_EXPIRED'].includes(code) || authRecoveryUsed || disposed || account !== options.account() || editor !== options.editorId() || generation !== capabilityGeneration || !options.enabled()) return;
      confirmedRecovery = { account, editor, generation };
      recoverConfirmedSession();
    }, () => undefined);
  }
  const fatalCodes = new Set(['ACCOUNT_CHANGED','UNAUTHORIZED','AUTH_REQUIRED','FORBIDDEN','REVISION_CONFLICT','PROJECT_NOT_FOUND','PROJECT_ACCESS_DENIED','SESSION_EXPIRED']);
  async function run(p: Pending) {
    active = p;
    const valid = () => !disposed && !p.withdrawn && p.editor === options.editorId() && p.account === options.account() && engine === 'fim-v3' && options.allowed(p.request, p.epoch) && (p.request.trigger.kind === 'input' || offers.related(p.request) || offers.owns(p.request.requestId));
    if (!valid()) { active = undefined; return; }
    const deadline = setTimeout(() => p.abort.abort(), 4000);
    try {
      await fetchInline(p.request, options.account, p.abort.signal, event => {
        if (event.event === 'candidate') p.cacheKey = event.data.cache.key;
        if (!valid()) { if (event.event === 'candidate') cancel(p, 'input-replaced'); return; }
        if (event.event === 'error' && fatalCodes.has(event.data.error.code)) { fatal(event.data.error.code); return; }
        if (event.event === 'candidate' && !offers.register(p, event)) { cancel(p, 'dismissed'); return; }
        if (event.event === 'error') offers.remove(p.request.requestId);
        options.send('INLINE_EVENT', event);
      });
    } catch (cause) {
      const status = (cause as any)?.status;
      if ([401,403,404,409,412].includes(status) && valid()) { fatal(status === 409 ? 'ACCOUNT_CHANGED' : status === 412 ? 'REVISION_CONFLICT' : status === 403 ? 'FORBIDDEN' : status === 404 ? 'PROJECT_NOT_FOUND' : 'UNAUTHORIZED'); return; }
      offers.remove(p.request.requestId);
      if (valid()) error(p, 'INLINE_UNAVAILABLE');
    } finally { clearTimeout(deadline); if (active === p) active = undefined; } // cancel HTTP is bounded background cleanup, never queue latency.
  }
  function refreshCapability(force = false) {
      if (disposed) return;
      const account = options.enabled() ? options.account() : '';
      if (!force && account === capabilityAccount) return;
      if (account === capabilityAccount && capabilityPending) return;
      if (account !== capabilityAccount) authRecoveryUsed = false;
      confirmedRecovery = undefined;
      capabilityAccount = account; engine = 'disabled'; const generation = ++capabilityGeneration;
      capabilityPending = false; capabilityTransientFailure = false;
      if (!account) return;
      capabilityPending = true; capabilityAttemptAt = performance.now();
      const current = () => !disposed && generation === capabilityGeneration && account === options.account() && options.enabled();
      const abort = new AbortController(), timer = setTimeout(() => abort.abort(), 4000);
      void fetch('/api/v1/blocksense/inline/capabilities', { credentials: 'same-origin', redirect: 'error', cache: 'no-store', signal: abort.signal,
        headers: { 'X-IDE-Account-ID': encodeURIComponent(account) } }).then(async response => {
        if (!current()) return;
        if (!response.ok) {
          capabilityTransientFailure = response.status >= 500 || response.status === 408 || response.status === 429;
          if ([401,403,409].includes(response.status)) sessionError(response.status === 409 ? 'ACCOUNT_CHANGED' : response.status === 403 ? 'FORBIDDEN' : 'UNAUTHORIZED');
          return;
        }
        const value = await response.json();
        if (!current()) return;
        if (value?.schemaVersion === '3' && Object.keys(value).length === 2 && ['fim-v3', 'legacy-v2', 'disabled'].includes(value.textEngine)) { engine = value.textEngine; authRecoveryUsed = false; options.changed(); }
        else capabilityTransientFailure = true;
      }).catch(() => { if (current()) capabilityTransientFailure = true; }).finally(() => { clearTimeout(timer); if (generation === capabilityGeneration) { capabilityPending = false; recoverConfirmedSession(); } });
  }
  return {
    get engine() { return engine; },
    refresh: () => refreshCapability(),
    recoverCapability() {
      if (disposed || !capabilityTransientFailure || capabilityPending || !options.enabled() || options.account() !== capabilityAccount || performance.now() - capabilityAttemptAt < 1000) return false;
      refreshCapability(true); return true;
    },
    receive(m: BridgeMessage) {
      if (m.type === 'INLINE_CANCEL') {
        try { assertInlineCancel(m.payload); } catch { return true; }
        const c = m.payload;
        if (c.editorInstanceId !== options.editorId()) return true;
        const current = active ?? (options.queue.active && 'account' in options.queue.active ? options.queue.active as Pending : undefined);
        if (current?.request.requestId === c.requestId) cancel(current, c.reason);
        options.queue.cancelWaiting(job => job.request.requestId === c.requestId);
        for (const job of offers.remove(c.requestId)) if (job !== current) cancel(job, c.reason);
        return true;
      }
      if (m.type === 'INLINE_PRESENTED') {
        const p = m.payload as any;
        if (!p || Object.keys(p).length !== 5) return true;
        const offer = offers.get(p.requestId, p.candidateId);
        if (!offer || !options.allowed(offer.job.request, p.gateEpoch)) return true;
        const result = offers.activate(p.requestId, p.candidateId, p.previousRequestId, p.previousCandidateId);
        if (result.retired) cancel(result.retired, 'dismissed');
        options.send('INLINE_PRESENTATION_READY', { requestId: p.requestId, candidateId: p.candidateId, allowed: result.ok });
        return true;
      }
      if (m.type === 'INLINE_APPLY_CHECK') {
        const p = m.payload as any;
        if (!p || Object.keys(p).length !== 3) return true;
        const current = offers.get(p.requestId, p.candidateId);
        const allowed = !!current && engine === 'fim-v3' && options.allowed(current.job.request, p.gateEpoch);
        if (allowed) { for (const job of offers.clear()) if (job !== current!.job) cancel(job, 'dismissed'); if (active && active !== current!.job) cancel(active, 'dismissed'); options.queue.cancelWaiting(job => 'account' in job); }
        options.send('APPLY_PERMISSION', { requestId: p.requestId, allowed }); return true;
      }
      if (m.type !== 'INLINE_REQUEST') return false;
      const payload = m.payload as any;
      if (!payload || Object.keys(payload).length !== 2) return true;
      try { assertInlineRequest(payload.request); } catch { return true; }
      const input: InlineRequest = payload.request;
      if (engine !== 'fim-v3' || !options.allowed(input, payload.gateEpoch)) { options.send('INLINE_FAILURE', { requestId: input.requestId, code: 'STALE_CONTEXT' }); return true; }
      if (input.trigger.kind === 'idle') { if (!offers.claim(input)) { options.send('INLINE_FAILURE', { requestId: input.requestId, code: 'STALE_CONTEXT' }); return true; } }
      else stop('input-replaced');
      const p: Pending = { request: input, editor: options.editorId(), account: options.account(), epoch: payload.gateEpoch, abort: new AbortController(), cacheKey: null, run: () => run(p), discard: () => error(p, 'CANCELLED') };
      options.queue.enqueue(p); return true;
    },
    stop,
    dispose() { stop('disposed'); disposed = true; capabilityGeneration++; },
  };
}
