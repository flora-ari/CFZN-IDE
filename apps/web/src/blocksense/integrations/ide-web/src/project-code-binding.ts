import type { AcceptedCodeEdit, AcceptedCodeSyncPort, PreparedCodeSync, NativeCodeCapabilities } from '../../../contracts/accepted-code-sync.ts';
import { codeGraph, NativeCodeTemplates, nativeCodeRoots } from './native-code-facts.ts';
import { NativeProjectBindingTransaction } from './project-code-binding-native.ts';
import { ProjectBindingHistory } from './project-code-binding-history.ts';
import { adoptBindingBaseline, applyBindingPatches, planProjectBinding } from './project-code-binding-semantics.ts';
import type { BindingBaseline, ProjectBindingPlan } from './project-code-binding-semantics.ts';
export type { ProjectBindingPlan } from './project-code-binding-semantics.ts';

export interface ProjectCodeBindingOptions {
  B: any; workspace: any; toolbox: () => string;
  context: () => { binding: string; enabled: boolean; revision: number };
  writeText: (action: () => void) => void; changed?: () => void;
}
interface TextBoundary { text: string; version: number }
/** Local project consistency; deliberately independent of completion permissions and providers. */
export class ProjectCodeBinding implements AcceptedCodeSyncPort<ProjectBindingPlan> {
  private options: ProjectCodeBindingOptions; private editor: any; private model: any;
  private subscriptions: { dispose(): void }[] = []; private dom?: HTMLElement;
  private baseline: BindingBaseline = { scopes: {} }; private caps?: NativeCodeCapabilities;
  private identity = ''; private toolbox = ''; private enabled = false; private composing = false;
  private timer?: ReturnType<typeof setTimeout>; private pendingText = false; private pendingBlocks = false;
  private beforeText?: TextBoundary; private seen?: TextBoundary; private lastGraph = '';
  private mutating = 0; private prepared = 0; private epoch = 0; private disposed = false;
  private ownGroups = new Set<string>(); private history: ProjectBindingHistory;
  private nativeEvents: any[] = [];
  constructor(options: ProjectCodeBindingOptions) {
    this.options = options;
    this.history = new ProjectBindingHistory(options.B, options.workspace, () => options.context().binding, action => this.external(action));
    options.workspace.addChangeListener(this.blocks);
  }
  attachMonaco(editor: any) {
    if (this.editor === editor) { this.sync(); return; }
    this.detachMonaco(); this.editor = editor;
    this.subscriptions.push(editor.onDidChangeModelContent(this.text));
    if (editor.onDidChangeModel) this.subscriptions.push(editor.onDidChangeModel(() => this.sync()));
    if (editor.onDidBlurEditorText) this.subscriptions.push(editor.onDidBlurEditorText(this.abandonComposition));
    this.dom = editor.getDomNode?.(); this.dom?.addEventListener('compositionstart', this.compositionStart); this.dom?.addEventListener('compositionend', this.compositionEnd);
    this.dom?.addEventListener('blur', this.leaveInput, true); this.dom?.addEventListener('focusout', this.leaveInput);
    this.dom?.ownerDocument.defaultView?.addEventListener('blur', this.abandonComposition);
    this.sync();
  }
  detachMonaco(editor?: any) {
    if (editor && this.editor !== editor) return;
    this.dom?.removeEventListener('compositionstart', this.compositionStart); this.dom?.removeEventListener('compositionend', this.compositionEnd);
    this.dom?.removeEventListener('blur', this.leaveInput, true); this.dom?.removeEventListener('focusout', this.leaveInput);
    this.dom?.ownerDocument.defaultView?.removeEventListener('blur', this.abandonComposition); this.dom = undefined;
    for (const subscription of this.subscriptions) subscription.dispose(); this.subscriptions = [];
    this.editor = undefined; this.model = undefined; this.reset();
  }
  private reset() {
    clearTimeout(this.timer); this.timer = undefined; this.epoch++; this.prepared = 0;
    this.pendingText = this.pendingBlocks = false; this.beforeText = this.seen = undefined; this.nativeEvents = [];
    this.baseline = { scopes: {} }; this.caps = undefined; this.lastGraph = ''; this.history.clear(); this.ownGroups.clear(); this.composing = false;
  }
  private writable() { return !!this.editor?.getModel() && !this.editor.getRawOptions?.().readOnly; }
  sync() {
    if (this.disposed) return;
    const context = this.options.context(), model = this.editor?.getModel(), toolbox = this.options.toolbox();
    const enabled = context.enabled && this.writable();
    if (context.binding === this.identity && toolbox === this.toolbox && model === this.model && enabled === this.enabled) return;
    this.reset(); this.identity = context.binding; this.toolbox = toolbox; this.model = model; this.enabled = enabled;
    if (!enabled || !model) return;
    try {
      if (this.options.workspace.getAllBlocks(false).length > 5000) return;
      const templates = new NativeCodeTemplates(this.options.B, this.options.workspace, toolbox);
      try { this.caps = templates.capabilities; } finally { templates.dispose(); }
      this.seen = this.boundary();
      this.baseline = adoptBindingBaseline(model.getValue(), nativeCodeRoots(this.options.workspace), this.caps);
      this.lastGraph = codeGraph(this.options.B, this.options.workspace);
    } catch { this.caps = undefined; }
  }
  private boundary(): TextBoundary { return { text: this.model.getValue(), version: this.model.getAlternativeVersionId() }; }
  private compositionStart = () => { this.composing = true; clearTimeout(this.timer); };
  private compositionEnd = () => { if (!this.composing) return; this.composing = false; if (this.pendingText) this.schedule(); };
  private abandonComposition = () => {
    if (!this.composing) return;
    this.composing = false; clearTimeout(this.timer); this.timer = undefined;
    // A lost end/blur is cancellation, not a stable text/native commit. A later
    // real content/graph event may schedule the next projection normally.
  };
  private leaveInput = (event: FocusEvent) => {
    if (event.relatedTarget && event.relatedTarget === this.dom?.querySelector('textarea.inputarea')) return;
    this.abandonComposition();
  };
  private text = (_event: any) => {
    this.sync(); if (!this.enabled || !this.model) return;
    const before = this.seen, now = this.boundary(); this.seen = now;
    if (this.mutating || this.prepared || before?.text === now.text) return;
    if (!this.pendingText) this.beforeText = before;
    this.pendingText = true; this.schedule();
  };
  private blocks = (event: any) => {
    if (this.disposed || this.mutating || event.type === 'ui' || event.isUiEvent || this.ownGroups.has(event.group) && event.recordUndo !== false) return;
    this.sync(); if (!this.enabled || this.prepared) return;
    this.pendingBlocks = true; this.nativeEvents.push(event); if (this.nativeEvents.length > 64) this.nativeEvents.shift(); this.schedule();
  };
  private schedule() { clearTimeout(this.timer); if (!this.composing && !this.prepared) this.timer = setTimeout(() => this.flushText(), 100); }
  private busy() { const { B, workspace } = this.options; return this.composing || workspace.isDragging?.() || workspace.currentGesture_ || B.Events.getGroup?.() || !B.Events.isEnabled(); }
  private external(action: () => void) {
    this.mutating++;
    try { this.options.writeText(action); } finally { this.mutating--; if (this.model) this.seen = this.boundary(); }
  }
  private remember(group: string) { this.ownGroups.add(group); while (this.ownGroups.size > 64) this.ownGroups.delete(this.ownGroups.values().next().value!); }
  private advance() {
    if (!this.model || !this.caps) return;
    this.baseline = adoptBindingBaseline(this.model.getValue(), nativeCodeRoots(this.options.workspace), this.caps, this.baseline);
    this.lastGraph = codeGraph(this.options.B, this.options.workspace); this.seen = this.boundary();
    this.pendingText = this.pendingBlocks = false; this.beforeText = undefined; this.nativeEvents = [];
  }
  /** Synchronous context preparation before the FIM caller captures its request. */
  flushText() {
    clearTimeout(this.timer); this.timer = undefined; this.sync();
    if (!this.enabled || !this.caps || this.prepared || !this.model || !this.pendingText && !this.pendingBlocks) return;
    if (this.busy()) { this.schedule(); return; }
    const { B, workspace } = this.options, context = this.options.context(), model = this.model, before = this.boundary();
    let native: NativeProjectBindingTransaction | undefined;
    let edited = false, afterVersion = before.version, expectedAfter = before.text;
    const baselineBefore = this.baseline;
    try {
      const roots = nativeCodeRoots(workspace);
      if (workspace.getAllBlocks(false).length > 5000) return;
      const graphBefore = codeGraph(B, workspace), previousGraph = this.lastGraph;
      // Delivery/toolbox notifications (including recordUndo=false echoes of an
      // AI transaction) do not authorize a new dependency edit on the same graph.
      const userGraphChange = this.pendingBlocks && graphBefore !== previousGraph && this.nativeEvents.some(event => event.recordUndo !== false && !this.ownGroups.has(event.group));
      // Generator is read-only and used only on a stable native change, never per input key.
      const generated = this.pendingBlocks ? B.Arduino?.workspaceToCode?.(workspace) : undefined;
      const plan = planProjectBinding({ source: before.text, roots, capabilities: this.caps, baseline: this.baseline, allowInitialText: this.pendingText, allowInitialBlocks: userGraphChange, generated });
      // An empty/single-line source cannot reveal the native model's EOL. Match
      // executeEdits normalization before comparison/history; preserve before text.
      const eol = model.getEOL?.();
      if (eol === '\n' || eol === '\r\n') plan.patches = plan.patches.map(patch => ({ ...patch, text: patch.text.replace(/\r\n|\r|\n/g, eol) }));
      if (plan.ensureStart || plan.ensureLoop || plan.graph.length) native = new NativeProjectBindingTransaction(B, workspace, this.toolbox, plan);
      const result = applyBindingPatches(before.text, plan.patches);
      expectedAfter = result;
      if (model !== this.editor.getModel() || context.binding !== this.options.context().binding || context.revision !== this.options.context().revision || model.getAlternativeVersionId() !== before.version || model.getValue() !== before.text || native && !native.valid()) throw new Error('Binding snapshot expired');
      this.mutating++;
      try {
        if (native) { this.remember(native.group); native.commit(); }
        if (result !== before.text) {
          this.external(() => {
            this.editor.pushUndoStop();
            let accepted;
            try { accepted = this.editor.executeEdits('blocksense-project-binding', plan.patches.map(patch => {
              const a = model.getPositionAt(patch.start), b = model.getPositionAt(patch.end);
              return { range: { startLineNumber: a.lineNumber, startColumn: a.column, endLineNumber: b.lineNumber, endColumn: b.column }, text: patch.text, forceMoveMarkers: true };
            })); } finally { afterVersion = model.getAlternativeVersionId(); edited = model.getValue() !== before.text; }
            this.editor.pushUndoStop();
            if (accepted === false || model.getValue() !== result) throw new Error('Binding text edit failed');
          });
        }
      } finally { this.mutating--; }
      const afterGraph = codeGraph(B, workspace);
      if (native) {
        const start = this.beforeText ?? before;
        this.history.associate({ editor: this.editor, model, binding: context.binding, beforeText: start.text, afterText: result,
          beforeVersion: start.version, afterVersion, beforeGraph: graphBefore, afterGraph, boundary: { group: native.group } });
      } else if (edited) {
        const top = workspace.undoStack_?.at(-1), event = [...this.nativeEvents].reverse().find(event => top && (event.group ? top.group === event.group : top === event));
        if (top && event) this.history.associate({ editor: this.editor, model, binding: context.binding, beforeText: before.text, afterText: result,
          beforeVersion: before.version, afterVersion, beforeGraph: previousGraph, afterGraph, boundary: event.group ? { group: event.group } : { event } });
      }
      this.advance(); if (native || edited) this.options.changed?.();
    } catch {
      try { native?.rollback(); } catch { /* Preserve a later unrelated edit if exact compensation is impossible. */ }
      if (native) this.history.remove(native.group);
      if (edited && model === this.editor?.getModel() && model.getAlternativeVersionId() === afterVersion && model.getValue() === expectedAfter) {
        try { this.external(() => model.undo()); } catch { /* Native text history remains authoritative. */ }
      }
      this.baseline = baselineBefore; this.pendingText = this.pendingBlocks = false; this.beforeText = undefined;
      if (this.model) this.seen = this.boundary();
    }
  }
  prepare(edit: AcceptedCodeEdit): PreparedCodeSync<ProjectBindingPlan> {
    this.sync(); clearTimeout(this.timer);
    if (this.disposed || !this.enabled || !this.caps || this.busy() || this.prepared || !this.model || !Number.isSafeInteger(edit.offset) || edit.offset < 0 || edit.offset > edit.before.length || this.model.getValue() !== edit.before || edit.after !== edit.before.slice(0, edit.offset) + edit.insertion + edit.before.slice(edit.offset)) throw new Error('Project binding not ready');
    const { B, workspace } = this.options, model = this.model, context = this.options.context(), epoch = this.epoch;
    const beforeAlternativeVersion = model.getAlternativeVersionId();
    const graphBefore = codeGraph(B, workspace), baseline = this.baseline;
    let plan = planProjectBinding({ source: edit.after, roots: nativeCodeRoots(workspace), capabilities: this.caps, baseline, allowInitialText: true });
    let native: NativeProjectBindingTransaction | undefined;
    if (plan.ensureStart || plan.ensureLoop || plan.graph.length) {
      // An existing unsupported project/generator is a projection limitation,
      // never a gate on accepting valid text. Runtime mutation faults still roll back.
      try {
        if (typeof B.Arduino?.workspaceToCode?.(workspace) !== 'string') throw new Error('Native generator unavailable');
        native = new NativeProjectBindingTransaction(B, workspace, this.toolbox, plan);
      } catch {
        plan = { ...plan, status: 'partial', ensureStart: false, ensureLoop: false, graph: [], patches: [], conflicts: [...new Set([...plan.conflicts, ...plan.graph.map(change => change.scope)])] };
      }
    }
    let state: 'prepared' | 'committed' | 'rolledback' = 'prepared'; this.prepared++;
    const current = () => !this.disposed && epoch === this.epoch && this.enabled && this.writable() && this.toolbox === this.options.toolbox() && context.binding === this.options.context().binding && this.options.context().enabled && model === this.editor?.getModel() && !this.busy() && graphBefore === codeGraph(B, workspace);
    return {
      plan,
      valid: () => state === 'prepared' && current() && context.revision === this.options.context().revision && model.getAlternativeVersionId() === beforeAlternativeVersion && model.getValue() === edit.before && (!native || native.valid()),
      commit: (editor, beforeVersion, afterVersion) => {
        if (state !== 'prepared' || editor !== this.editor || !current() || beforeVersion !== beforeAlternativeVersion || model.getValue() !== edit.after || model.getAlternativeVersionId() !== afterVersion) throw new Error('Project binding acceptance expired');
        this.mutating++;
        try {
          if (native) { this.remember(native.group); native.commit(); }
          if (native) this.history.associate({ editor, model, binding: context.binding, beforeText: edit.before, afterText: edit.after,
            beforeVersion, afterVersion, beforeGraph: graphBefore, afterGraph: codeGraph(B, workspace), boundary: { group: native.group } });
          state = 'committed'; this.prepared = 0; this.advance(); if (native) this.options.changed?.();
        } finally { this.mutating--; }
      },
      rollback: () => {
        if (state === 'rolledback') return;
        state = 'rolledback'; this.mutating++;
        try { if (native) { this.history.remove(native.group); native.rollback(); } }
        finally { this.mutating--; if (epoch === this.epoch) { this.prepared = 0; this.baseline = baseline; this.pendingText = this.pendingBlocks = false; if (this.model) this.seen = this.boundary(); } }
      },
    };
  }
  dispose() { if (this.disposed) return; this.disposed = true; this.detachMonaco(); this.options.workspace.removeChangeListener(this.blocks); this.history.dispose(); }
}
