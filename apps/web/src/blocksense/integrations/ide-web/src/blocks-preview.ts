import type { BlocksPort, BlockCapture } from './blocks.ts';
import { templateCopy } from './blocks.ts';
let sequence = 0;
function scopeIds(svg: SVGElement) {
  const prefix = `blocksense-ghost-${++sequence}-`, ids = new Map<string, string>();
  for (const node of svg.querySelectorAll('[id]')) { ids.set(node.id, prefix + node.id); node.id = prefix + node.id; }
  for (const node of [svg, ...svg.querySelectorAll('*')]) for (const attr of [...node.attributes]) {
    if (attr.name.startsWith('on') || attr.name === 'tabindex') node.removeAttribute(attr.name);
    else if (attr.localName === 'href' && attr.value.startsWith('#')) node.setAttributeNS(attr.namespaceURI, attr.name, '#' + (ids.get(attr.value.slice(1)) ?? attr.value.slice(1)));
    else if (attr.value.includes('url(#')) node.setAttribute(attr.name, attr.value.replace(/url\(#([^)]+)\)/g, (_, id) => `url(#${ids.get(id) ?? id})`));
  }
}

/** Owns a separate read-only renderer and a DOM-only ghost, never a VM block. */
export class BlocksPreview {
  private port: BlocksPort; private host?: HTMLElement; private isolated: any;
  private svg?: SVGSVGElement; private group?: SVGGElement; private capture?: BlockCapture;
  private offset = { x: 0, y: 0 }; private raf = 0;
  constructor(port: BlocksPort) { this.port = port; }
  private renderer() {
    if (this.isolated) return this.isolated;
    const B = this.port.B, document = this.port.workspace.getInjectionDiv().ownerDocument;
    const host = document.createElement('div'); host.className = 'blocksense-offscreen'; document.body.append(host); this.host = host;
    const main = B.mainWorkspace, selected = B.selected, toolbox = B.Blocks.defaultToolbox, bounds = B.DropDownDiv.boundsElement_, cache = B.Field.cacheReference_;
    B.Events.disable();
    try {
      B.Blocks.defaultToolbox = null;
      this.isolated = B.inject(host, { toolbox: null, readOnly: true, sounds: false, scrollbars: false, media: '/static/blocks-media/', zoom: { controls: false, wheel: false, startScale: 1 } });
    } finally {
      B.Blocks.defaultToolbox = toolbox; B.mainWorkspace = main; B.DropDownDiv.boundsElement_ = bounds;
      while (B.Field.cacheReference_ > cache) B.Field.stopCache();
      if (selected?.workspace && B.selected !== selected) selected.select(); B.Events.enable();
    }
    return this.isolated;
  }
  show(template: Element, capture: BlockCapture, source: string) {
    this.hide(); const B = this.port.B, workspace = this.renderer(), document = this.port.workspace.getInjectionDiv().ownerDocument;
    const main = B.mainWorkspace, selected = B.selected, bounds = B.DropDownDiv.boundsElement_, cache = B.Field.cacheReference_;
    B.Events.disable();
    try {
      for (const root of workspace.getTopBlocks(false)) root.dispose(false);
      for (const variable of this.port.workspace.getAllVariables()) {
        const existing = workspace.getVariableById(variable.getId());
        if (existing && existing.name !== variable.name) workspace.deleteVariableById(variable.getId());
        if (!workspace.getVariableById(variable.getId())) workspace.createVariable(variable.name, variable.type, variable.getId());
      }
      const block = B.Xml.domToBlock(templateCopy(template), workspace); block.render(false);
      if (!block.previousConnection) throw new Error('Missing preview connection');
      const position = block.getRelativeToSurfaceXY();
      this.offset = { x: block.previousConnection.x_ - position.x, y: block.previousConnection.y_ - position.y };
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.classList.add('blocksense-svg-ghost'); svg.dataset.testid = 'blocksense-block-ghost'; svg.setAttribute('aria-hidden', 'true');
      const defs = workspace.getParentSvg().querySelector('defs'); if (defs) svg.append(defs.cloneNode(true));
      const group = document.createElementNS(svg.namespaceURI, 'g') as SVGGElement;
      const clone = block.getSvgRoot().cloneNode(true) as SVGGElement; clone.removeAttribute('transform'); group.append(clone); svg.append(group); scopeIds(svg);
      const label = document.createElementNS(svg.namespaceURI, 'text'); label.setAttribute('x', String(block.getHeightWidth().width + 8)); label.setAttribute('y', '20'); label.setAttribute('class', 'blocksense-source'); label.textContent = `${source} · Tab`; group.append(label);
      const title = document.createElementNS(svg.namespaceURI, 'title'); title.textContent = `${source} · Tab 接受`; svg.append(title);
      document.body.append(svg); this.svg = svg; this.group = group; this.capture = capture;
    } finally {
      B.mainWorkspace = main; B.DropDownDiv.boundsElement_ = bounds;
      while (B.Field.cacheReference_ > cache) B.Field.stopCache();
      if (selected?.workspace && B.selected !== selected) selected.select(); B.Events.enable();
    }
    const position = () => {
      if (!this.svg || !this.group || !this.capture) return;
      const anchor = this.capture.anchor, connection = anchor.nextConnection, matrix = this.port.workspace.getCanvas().getScreenCTM();
      if (!matrix || !connection || connection.isConnected() || this.port.busy()) { this.hide(); return; }
      const m = matrix.translate(connection.x_ - this.offset.x, connection.y_ - this.offset.y);
      this.group.setAttribute('transform', `matrix(${m.a},${m.b},${m.c},${m.d},${m.e},${m.f})`);
      const box = this.port.workspace.getInjectionDiv().getBoundingClientRect();
      this.svg.style.clipPath = `inset(${Math.max(0, box.top)}px ${Math.max(0, innerWidth - box.right)}px ${Math.max(0, innerHeight - box.bottom)}px ${Math.max(0, box.left)}px)`;
      this.raf = requestAnimationFrame(position);
    };
    position();
  }
  visible() { return !!this.svg; }
  hide() { cancelAnimationFrame(this.raf); this.svg?.remove(); this.svg = undefined; this.group = undefined; this.capture = undefined; }
  dispose() {
    this.hide(); const B = this.port.B, main = B.mainWorkspace, selected = B.selected, bounds = B.DropDownDiv.boundsElement_;
    B.Events.disable(); try { this.isolated?.dispose(); } finally { B.mainWorkspace = main; B.DropDownDiv.boundsElement_ = bounds; if (selected?.workspace && B.selected !== selected) selected.select(); B.Events.enable(); this.host?.remove(); }
  }
}
