import { canonicalJson, sha256 } from '../../../packages/sdk/src/index.ts';

const scalar = (value: unknown): string => typeof value === 'string' ? value : String(value ?? '');
function argumentIds(value: unknown): string[] {
  try { const parsed = typeof value === 'string' ? JSON.parse(value) : value; return Array.isArray(parsed) ? parsed.map(String) : []; } catch { return []; }
}
export function argumentMap(mutation: Element | null): Map<string, string> {
  return new Map(argumentIds(mutation?.getAttribute('argumentids')).map((id, i) => [id, `argument:${i}`]));
}
export function semanticXml(node: Element, symbols: (id: string) => string = id => id): unknown {
  const argumentsById = argumentMap(node.querySelector(':scope > mutation'));
  const visit = (element: Element): unknown => {
    const attrs = [...element.attributes].filter(attr => !(['block', 'shadow'].includes(element.localName) && ['id', 'x', 'y'].includes(attr.name)))
      .map(attr => {
        let value = attr.value;
        if (element.localName === 'field' && attr.name === 'id') value = symbols(value);
        if (attr.name === 'argumentids') value = canonicalJson(argumentIds(value).map((_, i) => `argument:${i}`));
        if (['value', 'statement'].includes(element.localName) && attr.name === 'name') value = argumentsById.get(value) ?? value;
        return [attr.name, value];
      }).sort((a, b) => a[0].localeCompare(b[0], 'en'));
    return { tag: element.localName, attrs, text: element.children.length ? '' : element.textContent ?? '',
      children: [...element.children].filter(child => child.localName !== 'comment').map(child => ['block', 'shadow'].includes(child.localName) ? semanticXml(child, symbols) : visit(child)) };
  };
  return visit(node);
}

// Complete project code projection. Scratch IDs and runtime variable values are
// eliminated before hashing; input/shadow/field/mutation semantics remain.
export function projectSemantics(serialized: string | Record<string, any>, metadata: unknown, resources: string): unknown {
  const project = typeof serialized === 'string' ? JSON.parse(serialized) : serialized;
  const targets: any[] = project.targets ?? [];
  const globalSymbols = new Map<string, string>();
  function declarations(target: any, scope: string) {
    return ['variables', 'lists'].flatMap(kind => Object.entries(target[kind] ?? {}).map(([id, raw]) => {
      const entry = raw as any[], name = scalar(entry[0]); globalSymbols.set(id, canonicalJson({ scope, kind, name }));
      return { kind, name, cloud: kind === 'variables' && entry[2] === true };
    })).sort((a, b) => canonicalJson(a).localeCompare(canonicalJson(b), 'en'));
  }
  const declared = targets.map((target, i) => declarations(target, target.isStage ? 'stage' : `sprite:${i}:${target.name ?? ''}`));
  const symbol = (id: unknown) => globalSymbols.get(scalar(id)) ?? scalar(id);
  const projected = targets.map((target, targetIndex) => {
    const blocks: Record<string, any> = target.blocks ?? {}, active = new Set<string>();
    const build = (id: string): unknown => {
      if (active.has(id) || active.size > 256) throw new Error('Invalid or oversized project graph');
      const block = blocks[id]; if (!block) throw new Error('Incomplete project graph');
      if (Array.isArray(block)) return block.map((value, i) => i === 2 && globalSymbols.has(scalar(value)) ? symbol(value) : scalar(value));
      active.add(id);
      const mutation = { ...(block.mutation ?? {}) }, args = argumentIds(mutation.argumentids), argNames = new Map(args.map((value, i) => [value, `argument:${i}`]));
      if ('argumentids' in mutation) mutation.argumentids = args.map((_, i) => `argument:${i}`);
      delete mutation.blockId;
      const inputValue = (value: any): unknown => {
        if (typeof value === 'string' && blocks[value]) return build(value);
        if (Array.isArray(value)) return value.map((part, i) => i === 2 && globalSymbols.has(scalar(part)) ? symbol(part) : inputValue(part));
        return typeof value === 'number' ? scalar(value) : value ?? null;
      };
      const fields = Object.entries(block.fields ?? {}).map(([name, value]) => {
        const pair = Array.isArray(value) ? value : [(value as any)?.value ?? value, (value as any)?.id];
        return { name, value: scalar(pair[0]), symbol: pair[1] ? symbol(pair[1]) : null };
      }).sort((a, b) => a.name.localeCompare(b.name, 'en'));
      const inputs = Object.entries(block.inputs ?? {}).map(([name, value]) => ({ name: argNames.get(name) ?? name, value: inputValue(value) })).sort((a, b) => a.name.localeCompare(b.name, 'en'));
      const result = { type: block.opcode ?? '', shadow: !!block.shadow, fields, inputs, mutation, next: block.next ? build(block.next) : null };
      active.delete(id); return result;
    };
    const roots = Object.keys(blocks).filter(id => !blocks[id]?.parent).map(build).sort((a, b) => canonicalJson(a).localeCompare(canonicalJson(b), 'en'));
    return { target: target.isStage ? 'stage' : `sprite:${targetIndex}:${target.name ?? ''}`, declarations: declared[targetIndex], roots };
  });
  return { version: 2, targets: projected, metadata, device: project.device?.deviceId ?? null,
    programMode: project.programMode ?? null, extensions: [...(project.extensions ?? [])].sort(), deviceExtensions: [...(project.deviceExtensions ?? [])].sort(), resources };
}
export const codeHash = (serialized: string | Record<string, any>, metadata: unknown, resources: string) => sha256(canonicalJson(projectSemantics(serialized, metadata, resources)));
