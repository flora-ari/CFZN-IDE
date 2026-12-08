import { codeGraph } from './native-code-facts.ts';

export interface ProjectBindingHistoryLink {
  editor: any; model: any; binding: string; beforeText: string; afterText: string;
  beforeVersion: number; afterVersion: number; beforeGraph: string; afterGraph: string;
  boundary: { group?: string; event?: any };
}
/** Native history remains authoritative; a link is usable only at exact dual boundaries. */
export class ProjectBindingHistory {
  private B: any; private workspace: any; private binding: () => string; private write: (action: () => void) => void;
  private links: (ProjectBindingHistoryLink & { bytes: number })[] = []; private bytes = 0; private replaying = false;
  private editor: any; private subscription?: { dispose(): void }; private timer?: ReturnType<typeof setTimeout>;
  constructor(B: any, workspace: any, binding: () => string, write: (action: () => void) => void) {
    this.B = B; this.workspace = workspace; this.binding = binding; this.write = write; workspace.addChangeListener(this.blocks);
  }
  associate(link: ProjectBindingHistoryLink) {
    if (this.editor !== link.editor || this.links.some(item => item.binding !== link.binding || item.model !== link.model)) this.clear();
    if (!this.subscription) {
      this.editor = link.editor;
      this.subscription = link.editor.onDidChangeModelContent((event: any) => { if (!this.replaying && (event.isUndoing || event.isRedoing)) this.text(!!event.isRedoing); });
    }
    const bytes = new TextEncoder().encode(link.beforeText + link.afterText + link.beforeGraph + link.afterGraph).length;
    if (bytes > 8 * 1024 * 1024) return;
    this.links.push({ ...link, bytes }); this.bytes += bytes;
    while (this.links.length > 16 || this.bytes > 8 * 1024 * 1024) this.bytes -= this.links.shift()!.bytes;
  }
  private top(redo: boolean, link: ProjectBindingHistoryLink) {
    const event = (redo ? this.workspace.redoStack_ : this.workspace.undoStack_)?.at(-1);
    return !!event && (link.boundary.group ? event.group === link.boundary.group : event === link.boundary.event);
  }
  private current(link: ProjectBindingHistoryLink) { return link.binding === this.binding() && link.editor.getModel() === link.model; }
  private text(redo: boolean) {
    const model = this.editor?.getModel(), version = model?.getAlternativeVersionId();
    const link = [...this.links].reverse().find(item => this.current(item) && (redo ? item.afterVersion : item.beforeVersion) === version && model.getValue() === (redo ? item.afterText : item.beforeText) && this.top(redo, item));
    if (!link || codeGraph(this.B, this.workspace) !== (redo ? link.beforeGraph : link.afterGraph)) return;
    this.replaying = true;
    try { this.workspace.undo(redo); } finally { this.replaying = false; }
  }
  private blocks = (event: any) => {
    if (this.replaying || !this.links.length || event.type === 'ui' || event.isUiEvent || event.recordUndo !== false) return;
    clearTimeout(this.timer);
    this.timer = setTimeout(() => {
      const model = this.editor?.getModel(), version = model?.getAlternativeVersionId();
      const graph = codeGraph(this.B, this.workspace);
      for (const redo of [false, true]) {
        const link = [...this.links].reverse().find(item => this.current(item) && (redo ? item.beforeVersion : item.afterVersion) === version && model.getValue() === (redo ? item.beforeText : item.afterText) && this.top(!redo, item) && graph === (redo ? item.afterGraph : item.beforeGraph));
        if (!link) continue;
        this.replaying = true;
        try { this.write(() => { if (redo) model.redo(); else model.undo(); }); } finally { this.replaying = false; }
        break;
      }
    }, 0);
  };
  remove(group: string) { this.links = this.links.filter(link => { if (link.boundary.group !== group) return true; this.bytes -= link.bytes; return false; }); }
  clear() { clearTimeout(this.timer); this.subscription?.dispose(); this.subscription = undefined; this.editor = undefined; this.links = []; this.bytes = 0; }
  dispose() { this.clear(); this.workspace.removeChangeListener(this.blocks); }
}
