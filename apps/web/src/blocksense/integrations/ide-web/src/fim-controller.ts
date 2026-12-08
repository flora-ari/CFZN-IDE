import type { InlineRequest, InlineCandidate, InlineCancelReason } from '../../../contracts/inline-v3.ts';
import { canonicalJson, contextHash, sha256, verifyInlineRequest } from '../../../packages/sdk/src/index.ts';
import type { NativeView } from './controller.ts';
import type { FrameTransport } from './frame-transport.ts';
import { FimInputTracker } from './fim-input.ts';
import type { FimInputTicket } from './fim-input.ts';
import { FimGhost } from './fim-ghost.ts';
import { nativePopupOpen } from './keyboard.ts';
import type { AcceptedCodeSyncPort, PreparedCodeSync } from '../../../contracts/accepted-code-sync.ts';
import { IdleUpgradePolicy } from './idle-upgrade.ts';
interface Capture { request: InlineRequest; fingerprint: string; model: any; text: string; position: any; abort: AbortController; candidate?: InlineCandidate; cacheKey: string | null; accepting: boolean }
export class FimController {
  private read: () => NativeView; private transport: FrameTransport;
  private editor: any; private tracker?: FimInputTracker; private ghost?: FimGhost;
  private epoch = 0; private modelEpoch = 0; private viewSeq = 0; private active?: Capture;
  private pending?: { ticket: FimInputTicket; due: number; binding: string }; private timer?: ReturnType<typeof setTimeout>;
  private disposed = false; private subscriptions: { dispose(): void }[] = [];
  private codeSync?: AcceptedCodeSyncPort<unknown>;
  private contextPreparation?: () => void;
  private syncFailed = false;
  private idle = new IdleUpgradePolicy(); private upgrade?: Capture;
  constructor(read: () => NativeView, transport: FrameTransport) { this.read = read; this.transport = transport; }
  setCodeSync(port?: AcceptedCodeSyncPort<unknown>) { if (this.codeSync === port) return; this.invalidate('project-changed'); this.codeSync = port; }
  setContextPreparation(callback?: () => void) { this.contextPreparation = callback; }
  externalEdit<T>(action: () => T): T { this.invalidate('input-replaced'); return this.tracker ? this.tracker.withoutInput(action) : action(); }
  private binding() { const n = this.read(); return canonicalJson([n.documentId, n.targetId, n.editorMode, n.codeMode, n.boardId, n.contextKey, this.transport.gate.project]); }
  private writable(collapsed: boolean) { return !!this.editor?.getModel() && this.editor.getSelections()?.length === 1 && (!collapsed || this.editor.getSelection()?.isEmpty()) && !this.editor.getRawOptions().readOnly; }
  private eligible(collapsed = true) { const n = this.read(), gate = this.transport.gate; return !this.disposed && gate.enabled && gate.textEngine === 'fim-v3' && n.allowed && n.editorMode === 'upload' && n.codeMode === 'manual' && this.writable(collapsed) && this.editor.hasTextFocus() && document.hasFocus() && !document.hidden && !this.tracker?.isComposing() && !nativePopupOpen(document); }
  private fingerprint() { const n = this.read(), model = this.editor?.getModel(), position = this.editor?.getPosition(); return canonicalJson([this.binding(), n.editVersion, this.transport.gate, this.modelEpoch, model?.getVersionId() ?? -1, position?.lineNumber ?? -1, position?.column ?? -1]); }
  attach(editor: any) {
    if (this.editor === editor) return; this.detach(); this.editor = editor; this.modelEpoch++;
    this.ghost = new FimGhost(editor);
    this.tracker = new FimInputTracker(editor, () => this.eligible(), reason => this.invalidate(reason), ticket => {
      this.pending = { ticket, due: performance.now() + 150, binding: this.binding() }; this.schedule();
    }, () => this.eligible(false));
    this.subscriptions.push(editor.onDidChangeModel(() => { this.modelEpoch++; }));
    editor.getDomNode().ownerDocument.defaultView.addEventListener('keydown', this.key, true);
    window.addEventListener('pagehide', this.hide); document.addEventListener('visibilitychange', this.visibility);
  }
  private schedule() { clearTimeout(this.timer); this.timer = setTimeout(() => { void this.request(); }, Math.max(0, (this.pending?.due ?? 0) - performance.now())); }
  sync() {
    if (!this.editor) return;
    if (!this.eligible()) { if (this.active || this.pending) this.invalidate('mode-changed'); return; }
    if (this.active && this.active.fingerprint !== this.fingerprint()) this.invalidate('project-changed');
    if (this.pending) {
      const { ticket, binding } = this.pending;
      if (binding !== this.binding() || ticket.model !== this.editor.getModel() || ticket.version !== ticket.model.getVersionId()) this.invalidate('input-replaced');
      else this.schedule();
    }
  }
  private async request() {
    if (!this.pending) return;
    try { this.contextPreparation?.(); } catch { this.invalidate('dismissed'); return; }
    const pending = this.pending, n = this.read(), gate = this.transport.gate;
    if (!pending || !this.eligible()) return;
    if (n.documentId !== gate.documentId || n.editVersion !== gate.editVersion) return; // STATE will retry this same input ticket.
    this.pending = undefined;
    const epoch = this.epoch, editor = this.editor, model = editor.getModel(), position = editor.getPosition(), fingerprint = this.fingerprint(), text = model.getValue();
    if (model !== pending.ticket.model || model.getVersionId() !== pending.ticket.version || new TextEncoder().encode(text).length > 131072) return;
    try {
      const sourceHash = await sha256(text), resourceFingerprint = await sha256(n.contextKey);
      const context: InlineRequest['context'] = { kind: 'text', editorMode: 'upload', codeMode: 'manual', boardId: n.boardId, resourceFingerprint,
        document: { uri: `blocksense://workspace/${gate.project.kind === 'cloud' ? encodeURIComponent(gate.project.id) : 'draft'}/main.cpp`, languageId: 'cpp', modelEpoch: this.modelEpoch, modelVersion: model.getVersionId(), text, sourceHash,
          cursor: { line: position.lineNumber - 1, character: position.column - 1, offset: model.getOffsetAt(position) } }, relatedSnippets: [] };
      const input: InlineRequest = { schemaVersion: '3', requestId: crypto.randomUUID(), project: gate.project, snapshot: { editorInstanceId: this.transport.editorInstanceId, documentId: n.documentId, editVersion: n.editVersion, contextEpoch: epoch, contextHash: await contextHash(context) },
        trigger: { kind: 'input', source: pending.ticket.kind === 'ime' ? 'composition-end' : pending.ticket.kind, inputRevision: pending.ticket.revision }, presentation: { viewSeq: ++this.viewSeq }, context };
      await verifyInlineRequest(input);
      if (epoch !== this.epoch || !this.eligible() || fingerprint !== this.fingerprint()) return;
      const capture: Capture = { request: input, fingerprint, model, text, position, abort: new AbortController(), cacheKey: null, accepting: false }; this.active = capture;
      await this.transport.streamInline(input, capture.abort.signal, event => {
        if (this.active !== capture || !this.current(capture)) return;
        if (event.event === 'candidate') {
          capture.candidate = event.data.candidate; capture.cacheKey = event.data.cache.key;
          if (!this.ghost?.show(event.data.candidate.text, position, () => {
            if (!this.current(capture) || capture.accepting) return;
            void this.transport.inlinePresented(input.requestId, capture.candidate!.id).then(ready => {
              if (ready && this.current(capture) && !capture.accepting) this.idle.arm(capture.candidate!.id, () => this.current(capture) && !capture.accepting && !!this.ghost?.visible(), () => { void this.requestUpgrade(capture); });
            });
          }, () => { this.idle.cancel(); this.cancelUpgrade('hidden'); })) this.invalidate('dismissed');
        }
        if (event.event === 'error' || event.event === 'done' && event.data.reason !== 'complete') this.invalidate('dismissed');
      });
    } catch { if (epoch === this.epoch) this.invalidate('dismissed'); }
  }
  private current(capture: Capture) { return this.active === capture && this.eligible() && capture.model === this.editor.getModel() && capture.fingerprint === this.fingerprint(); }
  private cancelUpgrade(reason: InlineCancelReason) { const c = this.upgrade; this.upgrade = undefined; if (c) { c.abort.abort(); this.release(c, reason); } }
  private async requestUpgrade(base: Capture) {
    if (!this.current(base) || base.accepting || !base.candidate || base.request.trigger.kind !== 'input' || !this.ghost?.visible()) return;
    const request: InlineRequest = { ...base.request, requestId: crypto.randomUUID(), presentation: { viewSeq: ++this.viewSeq }, trigger: { kind: 'idle', inputRevision: base.request.trigger.inputRevision, previousRequestId: base.request.requestId, previousCandidateId: base.candidate.id } };
    const next: Capture = { ...base, request, candidate: undefined, cacheKey: null, accepting: false, abort: new AbortController() }; this.upgrade = next;
    const valid = () => this.upgrade === next && this.current(base) && !base.accepting;
    try {
      await this.transport.streamInline(request, next.abort.signal, event => {
        if (!valid()) return;
        if (event.event === 'candidate') { next.candidate = event.data.candidate; next.cacheKey = event.data.cache.key; }
        if (event.event === 'error' || event.event === 'done' && event.data.reason !== 'complete') this.cancelUpgrade('dismissed');
        if (event.event === 'done' && event.data.reason === 'complete' && next.candidate) {
          const old = base.candidate!.text, text = next.candidate.text;
          if (text.length <= old.length || text.split('\n').length <= old.split('\n').length || !this.ghost?.show(text, next.position)) { this.cancelUpgrade('dismissed'); return; }
          this.upgrade = undefined; this.active = next;
          void this.confirmReplacement(next, base);
          base.abort.abort();
        }
      });
    } catch { if (this.upgrade === next) this.cancelUpgrade('dismissed'); }
  }
  private async confirmReplacement(next: Capture, base: Capture) {
    const ready = await this.transport.inlinePresented(next.request.requestId, next.candidate!.id, base.request.requestId, base.candidate!.id);
    if (ready || this.active !== next || next.accepting || !this.current(next)) return;
    this.ghost?.hide(); this.release(next, 'dismissed');
    // A lost ACK may already have retired A. Restore it only after the parent
    // confirms that A still owns a permit, never by rebinding candidate text.
    const oldReady = await this.transport.inlinePresented(base.request.requestId, base.candidate!.id);
    if (this.active !== next || next.accepting || !this.current(next)) return;
    if (oldReady && this.ghost?.show(base.candidate!.text, base.position)) this.active = base;
    else this.invalidate('dismissed');
  }
  private key = (event: KeyboardEvent) => {
    if (!event.isTrusted || event.defaultPrevented || event.isComposing || event.keyCode === 229 || !this.eligible()) return;
    if (event.key === 'Escape') { this.tracker?.cancel(); this.invalidate('dismissed'); return; }
    const c = this.active;
    if (event.key !== 'Tab' || event.shiftKey || event.ctrlKey || event.altKey || event.metaKey || event.repeat || !c?.candidate || c.accepting || !this.ghost?.visible() || !this.current(c)) return;
    event.preventDefault(); event.stopImmediatePropagation(); void this.accept(c);
  };
  private async accept(c: Capture) {
    c.accepting = true; const candidate = c.candidate!;
    this.idle.cancel(); this.cancelUpgrade('dismissed');
    let permitted = false;
    try { permitted = await this.transport.permit(c.request.requestId, candidate.id, true); } catch { this.invalidate('dismissed'); return; }
    if (!permitted || !this.current(c) || this.editor.getModel().getValue() !== c.text || this.editor.getModel().getOffsetAt(this.editor.getPosition()) !== candidate.range.startOffset) { this.invalidate('dismissed'); return; }
    const insertion = candidate.text.replace(/\n/g, c.model.getEOL());
    const edit = { before: c.text, after: c.text.slice(0, candidate.range.startOffset) + insertion + c.text.slice(candidate.range.endOffset), offset: candidate.range.startOffset, insertion };
    let prepared: PreparedCodeSync<unknown> | undefined;
    const beforeVersion = c.model.getAlternativeVersionId(); let afterVersion: number | undefined;
    this.syncFailed = false;
    try {
      prepared = this.codeSync?.prepare(edit);
      if (!this.current(c) || prepared && !prepared.valid()) throw new Error('Code sync expired');
      this.active = undefined; this.ghost?.hide();
      this.tracker!.withoutInput(() => {
        const p = c.position;
        this.editor.pushUndoStop();
        const accepted = this.editor.executeEdits('blocksense-fim', [{ range: { startLineNumber: p.lineNumber, startColumn: p.column, endLineNumber: p.lineNumber, endColumn: p.column }, text: insertion, forceMoveMarkers: true }]);
        this.editor.pushUndoStop(); afterVersion = c.model.getAlternativeVersionId();
        if (accepted === false || c.model.getValue() !== edit.after) throw new Error('Native text edit failed');
        prepared?.commit(this.editor, beforeVersion, afterVersion!);
      });
    } catch {
      try { prepared?.rollback(); } catch { this.syncFailed = true; }
      finally {
        try {
          if (afterVersion !== undefined && this.editor.getModel() === c.model && c.model.getAlternativeVersionId() === afterVersion && c.model.getValue() === edit.after) {
            this.tracker!.withoutInput(() => c.model.undo()); if (c.model.getValue() !== edit.before) this.syncFailed = true;
          }
        } catch { this.syncFailed = true; }
        finally { this.invalidate('dismissed'); }
      }
    } finally { c.abort.abort(); this.release(c, 'input-replaced'); }
  }
  private release(c: Capture, reason: InlineCancelReason) { this.transport.cancelInline({ schemaVersion: '3', requestId: c.request.requestId, project: c.request.project, editorInstanceId: c.request.snapshot.editorInstanceId, viewSeq: c.request.presentation.viewSeq, cacheKey: c.cacheKey, reason }); }
  invalidate(reason: InlineCancelReason) { this.idle.cancel(); this.cancelUpgrade(reason); clearTimeout(this.timer); this.pending = undefined; this.epoch++; const c = this.active; this.active = undefined; this.ghost?.hide(); if (c) { c.abort.abort(); this.release(c, reason); } }
  private hide = () => { this.tracker?.cancel(); this.invalidate('hidden'); };
  private visibility = () => { if (document.hidden) this.hide(); };
  detach(editor = this.editor) { if (editor !== this.editor) return; this.invalidate('disposed'); this.tracker?.dispose(); this.tracker = undefined; this.ghost?.dispose(); this.ghost = undefined; if (this.editor) this.editor.getDomNode()?.ownerDocument.defaultView.removeEventListener('keydown', this.key, true); for (const item of this.subscriptions) item.dispose(); this.subscriptions = []; window.removeEventListener('pagehide', this.hide); document.removeEventListener('visibilitychange', this.visibility); this.editor = undefined; }
  dispose() { this.detach(); this.disposed = true; }
}
