export type FimInputKind = 'typing' | 'paste' | 'ime';
export interface FimInputTicket { kind: FimInputKind; revision: number; model: any; version: number }

/** Trusted input provenance, separate from model versions and native onChange. */
export class FimInputTracker {
  private editor: any;
  private allowed: () => boolean;
  private canBegin: () => boolean;
  private invalidate: (reason: 'input-replaced' | 'cursor-changed' | 'blur' | 'project-changed') => void;
  private input: (ticket: FimInputTicket) => void;
  private subscriptions: { dispose(): void }[] = [];
  private document: Document;
  private composing = false;
  private compositionVersion = 0;
  private revision = 0;
  private generation = 0;
  private suppressed = 0;
  private intentTimer?: ReturnType<typeof setTimeout>;
  private last?: { model: any; version: number };
  private intent?: { kind: FimInputKind; model: any; before: number; confirmed: boolean };
  constructor(editor: any, allowed: () => boolean, invalidate: FimInputTracker['invalidate'], input: (ticket: FimInputTicket) => void, canBegin = allowed) {
    this.editor = editor; this.allowed = allowed; this.canBegin = canBegin; this.invalidate = invalidate; this.input = input; this.document = editor.getDomNode().ownerDocument;
    for (const type of ['keydown', 'beforeinput', 'paste', 'compositionstart', 'compositionend']) this.document.addEventListener(type, this.dom, true);
    const sub = (name: string, callback: (event?: any) => void) => { const item = editor[name]?.(callback); if (item) this.subscriptions.push(item); };
    sub('onDidChangeModelContent', event => {
      this.invalidate('input-replaced');
      if (event?.isUndoing || event?.isRedoing || event?.isFlush || this.suppressed) { this.cancel(); return; }
      this.promote();
    });
    sub('onDidType', () => { if (this.intent) this.intent.confirmed = true; this.promote(); });
    sub('onDidPaste', () => { if (this.intent?.kind === 'paste') this.intent.confirmed = true; this.promote(); });
    // Monaco 0.20 can synthesize the DOM compositionend. Its native semantic
    // callback may finish only a session opened by a trusted compositionstart.
    sub('onDidCompositionEnd', () => { if (this.composing) this.endComposition(); });
    sub('onDidChangeCursorSelection', () => { this.invalidate('cursor-changed'); });
    sub('onDidChangeModel', () => { this.resetComposition(); this.invalidate('project-changed'); });
    for (const name of ['onDidBlurEditorText', 'onDidDispose']) sub(name, () => { this.resetComposition(); this.invalidate('blur'); });
    this.document.defaultView?.addEventListener('blur', this.leavePage);
    this.document.defaultView?.addEventListener('pagehide', this.leavePage);
    this.document.addEventListener('visibilitychange', this.visibility);
  }
  private owns(target: EventTarget | null) { return target === this.editor.getDomNode()?.querySelector('textarea.inputarea'); }
  private begin(kind: FimInputKind, confirmed = false, before?: number) {
    const model = this.editor.getModel();
    if (!model || this.suppressed || !this.canBegin() || !this.editor.hasTextFocus()) return;
    clearTimeout(this.intentTimer);
    const intent = { kind, model, before: before ?? model.getVersionId(), confirmed };
    this.intent = intent; this.generation++;
    // Expire at the input task boundary, not a broad recent-keypress time window.
    this.intentTimer = setTimeout(() => { if (this.intent === intent) this.intent = undefined; }, 0);
  }
  private endComposition() { this.composing = false; this.begin('ime', true, this.compositionVersion); this.promote(); }
  private dom = (event: Event) => {
    if (!event.isTrusted || !this.owns(event.target)) return;
    if (event.type === 'compositionstart') { this.cancel(); this.composing = true; this.compositionVersion = this.editor.getModel()?.getVersionId() ?? 0; this.invalidate('input-replaced'); return; }
    if (event.type === 'compositionend') { if (this.composing) this.endComposition(); return; }
    if (this.composing) return;
    if (event.type === 'paste') { this.begin('paste', true); return; }
    if (event.type === 'beforeinput') {
      const type = (event as InputEvent).inputType;
      if (['insertText', 'insertLineBreak', 'insertParagraph'].includes(type)) this.begin('typing', type !== 'insertText');
      else if (type === 'insertFromPaste') this.begin('paste', true);
      else if (type?.startsWith('delete') || type?.startsWith('history')) { this.cancel(); this.invalidate('input-replaced'); }
      return;
    }
    const key = event as KeyboardEvent;
    if (!key.ctrlKey && !key.metaKey && !key.altKey && (key.key === 'Enter' || [...key.key].length === 1)) this.begin('typing', key.key === 'Enter');
    else { this.cancel(); this.invalidate('cursor-changed'); }
  };
  private promote() {
    const generation = this.generation;
    queueMicrotask(() => {
      const intent = this.intent, model = this.editor.getModel();
      if (generation !== this.generation || !intent || !intent.confirmed || this.composing || this.suppressed || model !== intent.model || !this.allowed() || !this.editor.hasTextFocus()) return;
      const version = model.getVersionId();
      if (version <= intent.before || this.last && this.last.model === model && this.last.version === version) { this.intent = undefined; return; }
      this.intent = undefined; this.last = { model, version };
      this.input({ kind: intent.kind, revision: ++this.revision, model, version });
    });
  }
  cancel() { clearTimeout(this.intentTimer); this.generation++; this.intent = undefined; }
  private resetComposition() { this.composing = false; this.compositionVersion = 0; this.cancel(); }
  private leavePage = () => { this.resetComposition(); this.invalidate('blur'); };
  private visibility = () => { if (this.document.hidden) this.leavePage(); };
  withoutInput<T>(action: () => T): T { this.cancel(); this.suppressed++; try { return action(); } finally { this.suppressed--; } }
  isComposing() { return this.composing; }
  dispose() { this.resetComposition(); this.document.defaultView?.removeEventListener('blur', this.leavePage); this.document.defaultView?.removeEventListener('pagehide', this.leavePage); this.document.removeEventListener('visibilitychange', this.visibility); for (const type of ['keydown', 'beforeinput', 'paste', 'compositionstart', 'compositionend']) this.document.removeEventListener(type, this.dom, true); for (const item of this.subscriptions) item.dispose(); }
}
