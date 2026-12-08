import type { BlockContext, BlockNode, BlockTemplate, ContextBase } from '../../../contracts/completion.ts';
import { canonicalJson, sha256 } from '../../../packages/sdk/src/index.ts';
import { argumentMap, semanticXml } from './semantic.ts';
import { HoverRegion } from './hover.ts';
import { arduinoBlockIssue } from './arduino-capability.ts';
export interface BlockCapture { context: BlockContext; templates: Map<string, Element>; anchor: any; fingerprint: string }
export function templateCopy(node: Element): Element {
  const copy = node.cloneNode(true) as Element;
  for (const block of [copy, ...copy.querySelectorAll('block,shadow')]) { block.removeAttribute('id'); block.removeAttribute('x'); block.removeAttribute('y'); }
  return copy;
}
const text = (value: string, limit: number) => [...value].slice(0, limit).join('');
export class BlocksPort {
  B: any; workspace: any;
  private xml: string; private isolated: any; private changed: () => void;
  private revision = 0; private hover: HoverRegion;
  private focusHost?: HTMLElement;
  private resolveSymbol?: (id: string) => string | null;
  constructor(B: any, workspace: any, xml: string, changed: () => void, resolveSymbol?: (id: string) => string | null) {
    this.B = B; this.workspace = workspace; this.xml = xml; this.changed = changed; this.resolveSymbol = resolveSymbol;
    this.isolated = new B.Workspace(); this.isolated.isFlyout = true; this.isolated.targetWorkspace = workspace;
    workspace.addChangeListener(this.listener); this.hover = new HoverRegion(() => workspace.getInjectionDiv(), workspace.getInjectionDiv().ownerDocument, changed, false,
      target => !!target.closest('.blocklyBlockCanvas,.blocklyMainBackground') && !target.closest('.blocklyFlyout'));
  }
  private listener = (event: any) => { if (event.type !== 'ui' || event.element === 'selected' && event.oldValue !== event.newValue) { this.revision++; this.changed(); } };
  setToolbox(xml: string) { if (xml !== this.xml) { this.xml = xml; this.revision++; this.changed(); } }
  busy() { return !!(this.workspace.isDragging?.() || this.workspace.currentGesture_); }
  selected() { const block = this.B.selected; return block?.workspace === this.workspace && !block.isShadow?.() ? block : null; }
  private tail(block: any) {
    if (!block || this.busy()) return null;
    const seen = new Set<any>();
    while (block.getNextBlock()) { if (seen.has(block) || seen.size >= 512) return null; seen.add(block); block = block.getNextBlock(); }
    return block.nextConnection && !block.nextConnection.isConnected() ? block : null;
  }
  anchor() {
    const selected = this.selected(); if (selected) return this.tail(selected);
    const candidates = this.workspace.getTopBlocks(false).map((block: any) => this.tail(block)).filter(Boolean);
    return candidates.length === 1 ? candidates[0] : null;
  }
  hovered() { return this.hover.hovered(); }
  pointerInside() { return this.hover.containsPointer(); }
  pointerTarget(target: EventTarget | null) {
    const element = target as Element | null;
    return !!element?.closest && this.host().contains(element) && !!element.closest('.blocklyBlockCanvas,.blocklyMainBackground') && !element.closest('.blocklyFlyout,input,textarea,select,[contenteditable=true]');
  }
  focus() {
    const host = this.host();
    if (!host.hasAttribute('tabindex')) { host.setAttribute('tabindex', '-1'); this.focusHost = host; }
    host.ownerDocument.defaultView?.focus(); this.workspace.markFocused?.(); host.focus({ preventScroll: true });
  }
  host() { return this.workspace.getInjectionDiv() as HTMLElement; }
  owns(target: EventTarget | null) {
    const element = target instanceof Element ? target : null;
    const host = this.workspace.getInjectionDiv();
    const ownedFocus = element === host.ownerDocument.body || element === host || element === this.workspace.getParentSvg?.() || this.pointerTarget(element);
    return this.hover.containsPointer() && ownedFocus && !!this.anchor() && !element?.closest('input,textarea,select,[contenteditable=true]');
  }
  fingerprint(full = false) {
    const content = full ? this.workspace.getTopBlocks(false).map((block: any) => this.B.Xml.domToText(this.B.Xml.blockToDom(block))).join('') : this.revision;
    return JSON.stringify([this.xml, this.selected()?.id ?? null, content, this.busy()]);
  }
  private symbol = (id: string) => { const scoped = this.resolveSymbol?.(id); if (scoped) return scoped; const variable = this.workspace.getVariableById(id); return variable ? canonicalJson({ name: variable.name, type: variable.type }) : id; };
  async capture(base: ContextBase, targetId: string): Promise<BlockCapture> {
    const B = this.B, workspace = this.workspace, selected = this.selected(), anchor = this.anchor();
    if (!anchor) throw new Error('No compatible active next connection');
    if (workspace.getAllBlocks(false).length > 5000) throw new Error('Workspace exceeds safe preview budget');
    const roots = workspace.getTopBlocks(false).map((block: any) => ({ block, xml: B.Xml.blockToDom(block) as Element }))
      .map((root: any) => ({ ...root, semantic: canonicalJson(semanticXml(root.xml, this.symbol)) }))
      .sort((a: any, b: any) => a.semantic < b.semantic ? -1 : a.semantic > b.semantic ? 1 : 0);
    const selectedRoot = (selected ?? anchor).getRootBlock(), picked = roots.find((root: any) => root.block === selectedRoot);
    if (!picked || roots.filter((root: any) => root.semantic === picked.semantic).length !== 1) throw new Error('Ambiguous active stack');
    const rows: { xml: Element; path: string; parent: string | null; next: string | null; inputs: { name: string; blockId: string | null; shadowId: string | null }[] }[] = [];
    const rawToPath = new Map<string, string>();
    const walk = (xml: Element, path: string, parent: string | null) => {
      const id = xml.getAttribute('id'); if (id) rawToPath.set(id, path);
      const args = argumentMap([...xml.children].find(node => node.localName === 'mutation') ?? null);
      const row = { xml, path, parent, next: null as string | null, inputs: [] as { name: string; blockId: string | null; shadowId: string | null }[] }; rows.push(row);
      const inputs = [...xml.children].filter(node => ['value', 'statement'].includes(node.localName)).sort((a, b) => (args.get(a.getAttribute('name') ?? '') ?? a.getAttribute('name') ?? '').localeCompare(args.get(b.getAttribute('name') ?? '') ?? b.getAttribute('name') ?? '', 'en'));
      inputs.forEach((input, index) => {
        const real = [...input.children].find(node => node.localName === 'block'), shadow = [...input.children].find(node => node.localName === 'shadow');
        const blockId = real ? `${path}/i${index}b` : null, shadowId = shadow ? `${path}/i${index}s` : null;
        row.inputs.push({ name: args.get(input.getAttribute('name') ?? '') ?? input.getAttribute('name') ?? '', blockId, shadowId });
        if (shadow) walk(shadow, shadowId!, path); if (real) walk(real, blockId!, path);
      });
      const next = [...xml.children].find(node => node.localName === 'next')?.firstElementChild;
      if (next) { row.next = `${path}/n`; walk(next, row.next, path); }
    };
    roots.forEach((root: any, i: number) => walk(root.xml, `r${i}`, null));
    const ids = new Map(await Promise.all(rows.map(async row => [row.path, await sha256(row.path)] as const)));
    const anchorPath = rawToPath.get(anchor.id)!, selectedPath = selected ? rawToPath.get(selected.id)! : anchorPath;
    const mandatory = new Set([selectedPath, anchorPath]);
    for (const path of [selectedPath, anchorPath]) { let parent = rows.find(row => row.path === path)?.parent; while (parent) { mandatory.add(parent); parent = rows.find(row => row.path === parent)?.parent; } }
    if (mandatory.size > 80 || !selectedPath || !anchorPath) throw new Error('Active stack exceeds context budget');
    const ordered = [...rows.filter(row => mandatory.has(row.path)), ...rows.filter(row => !mandatory.has(row.path))];
    const nodes: BlockNode[] = await Promise.all(ordered.slice(0, 80).map(async row => {
      const rawId = row.xml.getAttribute('id'), native = rawId && workspace.getBlockById(rawId), mutation = [...row.xml.children].find(node => node.localName === 'mutation');
      return { id: ids.get(row.path)!, type: row.xml.getAttribute('type')!, parentId: row.parent ? ids.get(row.parent)! : null, nextId: row.next ? ids.get(row.next)! : null,
        label: text(native?.toString() || row.xml.getAttribute('type') || '', 512),
        fields: [...row.xml.children].filter(node => node.localName === 'field').map(field => ({ name: text(field.getAttribute('name') ?? '', 128), value: text(field.textContent ?? '', 256) })).sort((a, b) => a.name.localeCompare(b.name, 'en')).slice(0, 16),
        inputs: row.inputs.slice(0, 16).map(input => ({ name: text(input.name, 128), blockId: input.blockId ? ids.get(input.blockId)! : null, shadowId: input.shadowId ? ids.get(input.shadowId)! : null })),
        mutationHash: mutation ? await sha256(canonicalJson(semanticXml(mutation, this.symbol))) : null };
    }));
    const candidates: { xml: Element; semantic: string; preferred: boolean; description: Omit<BlockTemplate, 'id'> }[] = [];
    const seen = new Set<string>(), document = new DOMParser().parseFromString(this.xml, 'application/xml');
    if (document.querySelector('parsererror')) throw new Error('Invalid native toolbox');
    B.Events.disable();
    try {
      for (const variable of workspace.getAllVariables()) {
        const existing = this.isolated.getVariableById(variable.getId());
        if (existing && (existing.name !== variable.name || existing.type !== variable.type)) this.isolated.deleteVariableById(variable.getId());
        if (!this.isolated.getVariableById(variable.getId())) this.isolated.createVariable(variable.name, variable.type, variable.getId());
      }
      const groups = [...document.getElementsByTagName('category')].filter(category => category.id !== 'cfzn-search-results').map(category => {
        const custom = category.getAttribute('custom'), callback = custom && workspace.getToolboxCategoryCallback(custom);
        return { category, entries: (callback ? callback(workspace) : [...category.children]).filter((entry: Element) => entry.nodeType === 1 && entry.localName === 'block') as Element[] };
      });
      const entries = Array.from({ length: Math.max(0, ...groups.map(group => group.entries.length)) }, (_, i) => groups.flatMap(group => group.entries[i] ? [{ category: group.category, entry: group.entries[i] }] : [])).flat();
      for (const { category, entry } of entries) {
        if (candidates.length >= 128) break;
        if (entry.getAttribute('disabled') === 'true' || category.getAttribute('disabled') === 'true') continue;
        const type = entry.getAttribute('type'); if (!type || !B.Blocks[type]) continue;
        const copy = templateCopy(entry), semantic = canonicalJson(semanticXml(copy, this.symbol));
        if (seen.has(semantic) || [copy, ...copy.querySelectorAll('block,shadow')].some(node => !B.Blocks[node.getAttribute('type') ?? ''])) continue;
        try {
          const block = B.Xml.domToBlock(copy.cloneNode(true), this.isolated);
          if (block.disabled || !block.previousConnection || !anchor.nextConnection.checkType_(block.previousConnection)) continue;
          const preferred = base.editorMode === 'upload' && !!base.boardId && !arduinoBlockIssue(B, block);
          candidates.push({ xml: copy, semantic, preferred, description: { type, label: text(block.toString() || type, 256), category: text(category.id || category.getAttribute('name') || '', 128), shape: 'statement' } }); seen.add(semantic);
        } catch { /* Unsupported templates fail closed. */ }
        finally { for (const root of this.isolated.getTopBlocks(false)) root.dispose(false); }
      }
    } finally { B.Events.enable(); }
    const templates = new Map<string, Element>(), descriptions: BlockTemplate[] = [];
    const preferred = candidates.filter(candidate => candidate.preferred);
    for (const candidate of preferred.length ? preferred : candidates) { const id = await sha256(candidate.semantic); templates.set(id, candidate.xml); descriptions.push({ id, ...candidate.description }); }
    descriptions.sort((a, b) => a.id.localeCompare(b.id, 'en'));
    return { context: { ...base, kind: 'blocks', targetId, selectedBlockId: selected ? ids.get(selectedPath)! : null, anchor: { kind: 'next', blockId: ids.get(anchorPath)! }, blocks: nodes, templates: descriptions,
      truncated: rows.length > 80 || rows.some(row => row.inputs.length > 16 || [...row.xml.children].filter(node => node.localName === 'field').length > 16 || [...row.xml.children].some(node => node.localName === 'field' && (node.textContent?.length ?? 0) > 256)) }, templates, anchor, fingerprint: this.fingerprint(true) };
  }
  insert(template: Element, captured: BlockCapture) {
    const B = this.B, workspace = this.workspace, anchor = captured.anchor;
    if (this.anchor() !== anchor || this.busy() || B.Events.getGroup?.() || this.fingerprint(true) !== captured.fingerprint) throw new Error('Expired connection');
    const before = new Set(workspace.getAllBlocks(false).map((block: any) => block.id));
    B.Events.setGroup(true);
    try {
      const block = B.Xml.domToBlock(templateCopy(template), workspace);
      if (!block.previousConnection || anchor.nextConnection.isConnected() || anchor.nextConnection.canConnectWithReason_(block.previousConnection) !== B.Connection.CAN_CONNECT) throw new Error('Incompatible connection');
      anchor.nextConnection.connect(block.previousConnection);
    } catch (error) { for (const block of workspace.getTopBlocks(false)) if (!before.has(block.id)) block.dispose(false); throw error; }
    finally { B.Events.setGroup(false); }
  }
  dispose() { if (this.focusHost?.getAttribute('tabindex') === '-1') this.focusHost.removeAttribute('tabindex'); this.workspace.removeChangeListener(this.listener); this.hover.dispose(); this.B.Events.disable(); try { this.isolated.dispose(); } finally { this.B.Events.enable(); } }
}
