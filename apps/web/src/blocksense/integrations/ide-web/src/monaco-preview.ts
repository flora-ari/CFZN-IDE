import type { TextCapture, TextPort } from './text.ts';
export class MonacoPreview {
  private port: TextPort; private widget: any; private node?: HTMLElement; private subscriptions: any[] = [];
  constructor(port: TextPort) { this.port = port; }
  show(text: string, capture: TextCapture, source: string) {
    this.hide(); if (/[\r\n]/.test(text) || !text || !this.port.atLineEnd()) return false;
    const editor = this.port.editor, node = editor.getDomNode().ownerDocument.createElement('span');
    node.className = 'blocksense-text-ghost'; node.dataset.testid = 'blocksense-text-ghost'; node.textContent = text; node.title = `${source} · Tab 接受`;
    const label = node.ownerDocument.createElement('small'); label.className = 'blocksense-source'; label.textContent = `  ${source} · Tab`; node.append(label);
    node.setAttribute('aria-hidden', 'true');
    const widget = { getId: () => 'blocksense.inline.v2', getDomNode: () => node, getPosition: () => ({ position: capture.model.getPositionAt(capture.offset), preference: [0] }) };
    this.node = node; this.widget = widget; editor.addContentWidget(widget);
    const layout = () => { editor.applyFontInfo?.(node); editor.layoutContentWidget(widget); };
    for (const event of ['onDidScrollChange', 'onDidLayoutChange', 'onDidChangeConfiguration']) { const stop = editor[event]?.(layout); if (stop) this.subscriptions.push(stop); }
    layout(); return true;
  }
  visible() { return !!this.node; }
  hide() { if (this.widget) this.port.editor.removeContentWidget(this.widget); this.node?.remove(); this.node = undefined; this.widget = undefined; for (const stop of this.subscriptions) stop.dispose(); this.subscriptions = []; }
  dispose() { this.hide(); }
}
