import { codeGraph } from './native-code-facts.ts';
export interface CodeHistoryLink {
  editor: any; model: any; beforeText: string; afterText: string; beforeVersion: number; afterVersion: number;
  group: string; beforeGraph: string; afterGraph: string; binding: string;
}
/** Known native boundaries remain suspended through unrelated edits, never guessed. */
export class CodeSyncHistory {
  private links: (CodeHistoryLink & { bytes: number })[] = []; private bytes = 0; private replaying = false;
  private subscription?: { dispose(): void }; private timer?: ReturnType<typeof setTimeout>;
  private B: any; private workspace: any; private binding: () => string; private editor: any;
  constructor(B: any, workspace: any, binding: () => string) { this.B = B; this.workspace = workspace; this.binding = binding; workspace.addChangeListener(this.blocks); }
  associate(link: CodeHistoryLink) {
    if (this.editor !== link.editor || this.links.some(item => item.model !== link.model || item.binding !== link.binding)) this.clear();
    if (!this.subscription) {
      this.editor = link.editor;
      this.subscription = link.editor.onDidChangeModelContent((event: any) => {
        if (!this.replaying && (event.isUndoing || event.isRedoing)) this.textHistory(!!event.isRedoing);
      });
    }
    const bytes = new TextEncoder().encode(link.beforeText + link.afterText + link.beforeGraph + link.afterGraph).length;
    if (bytes > 8 * 1024 * 1024) throw new Error('Native history budget');
    this.links.push({ ...link, bytes }); this.bytes += bytes;
    while (this.links.length > 16 || this.bytes > 8 * 1024 * 1024) this.bytes -= this.links.shift()!.bytes;
  }
  private current(link: CodeHistoryLink) { return this.binding() === link.binding && link.editor.getModel() === link.model; }
  private top(redo: boolean, group: string) { return (redo ? this.workspace.redoStack_ : this.workspace.undoStack_)?.at(-1)?.group === group; }
  private textHistory(redo: boolean) {
    if (!this.links.length) return;
    const model = this.editor.getModel(), version = model?.getAlternativeVersionId();
    const link = [...this.links].reverse().find(item => item.model === model && (redo ? item.afterVersion : item.beforeVersion) === version && this.current(item));
    if (!link || model.getValue() !== (redo ? link.afterText : link.beforeText) || !this.top(redo, link.group) || codeGraph(this.B, this.workspace) !== (redo ? link.beforeGraph : link.afterGraph)) return;
    this.replaying = true;
    try { this.workspace.undo(redo); } finally { this.replaying = false; }
  }
  private blocks = (event: any) => {
    if (!this.links.length || this.replaying || event.type === 'ui' || event.recordUndo !== false) return;
    clearTimeout(this.timer);
    // A native undo emits new recordUndo=false events, often with an empty group.
    // Authority comes from the original group now on the opposite native stack.
    this.timer = setTimeout(() => {
      const model = this.editor?.getModel(), version = model?.getAlternativeVersionId();
      for (const redo of [false, true]) {
        const link = [...this.links].reverse().find(item => item.model === model && (redo ? item.beforeVersion : item.afterVersion) === version && this.current(item) && this.top(!redo, item.group));
        if (!link || model.getValue() !== (redo ? link.beforeText : link.afterText) || codeGraph(this.B, this.workspace) !== (redo ? link.afterGraph : link.beforeGraph)) continue;
        this.replaying = true;
        try { if (redo) model.redo(); else model.undo(); } finally { this.replaying = false; }
        return;
      }
    }, 0);
  };
  remove(group: string) { this.links = this.links.filter(link => { if (link.group !== group) return true; this.bytes -= link.bytes; return false; }); }
  clear() { clearTimeout(this.timer); this.subscription?.dispose(); this.subscription = undefined; this.links = []; this.bytes = 0; this.editor = undefined; }
  dispose() { this.clear(); this.workspace.removeChangeListener(this.blocks); }
}
