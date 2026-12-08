import type { ArduinoRootFact, NativeCodeCapabilities, NativeCodeStatement, StatementFact } from '../../../contracts/accepted-code-sync.ts';
import { inspectCodeSource } from './code-block-plan.ts';
import type { CodeSourceFacts, CodeSourceScope, CodeSourceStatement } from './code-block-plan.ts';

export type BindingScope = 'setup' | 'loop';
export interface BindingRow { id: string; statement: NativeCodeStatement }
export interface BindingBaseline { scopes: Partial<Record<BindingScope, BindingRow[]>>; rootId?: string | null }
export interface BindingPatch { start: number; end: number; expected: string; text: string }
export interface BindingGraphChange { scope: BindingScope; before: BindingRow[]; after: { id: string | null; statement: NativeCodeStatement }[] }
export interface ProjectBindingPlan {
  status: 'ready' | 'partial' | 'deferred'; ensureStart: boolean; ensureLoop: boolean;
  graph: BindingGraphChange[]; patches: BindingPatch[]; conflicts: BindingScope[];
}
export interface BindingPlanningInput {
  source: string; roots: ArduinoRootFact[]; capabilities: NativeCodeCapabilities;
  baseline: BindingBaseline; allowInitialText?: boolean; allowInitialBlocks?: boolean; generated?: string;
}
const names: BindingScope[] = ['setup', 'loop'];
export const statementKey = (s: NativeCodeStatement) => s.kind === 'delay' ? `delay:${s.milliseconds}` : s.kind === 'pin-mode' ? `mode:${s.pin}:${s.mode}` : `write:${s.pin}:${s.level}`;
export function statementsEqual(a: readonly NativeCodeStatement[], b: readonly NativeCodeStatement[]) { return a.length === b.length && a.every((row, i) => statementKey(row) === statementKey(b[i])); }
export function rowsEqual(a: readonly BindingRow[], b: readonly BindingRow[]) { return a.length === b.length && a.every((row, i) => row.id === b[i].id && statementKey(row.statement) === statementKey(b[i].statement)); }
function rows(root: ArduinoRootFact | undefined, scope: BindingScope): StatementFact[] { return scope === 'setup' ? root?.setup ?? [] : root?.loop?.statements ?? []; }
function known(facts: StatementFact[]): BindingRow[] | null { return facts.every(row => row.statement !== null) ? facts as BindingRow[] : null; }
export function sourceScope(facts: CodeSourceFacts, name: BindingScope): CodeSourceScope | undefined {
  const list = facts.scopes.filter(scope => scope.name === name); return list.length === 1 && list[0].safe ? list[0] : undefined;
}
function sourceRows(facts: CodeSourceFacts, name: BindingScope): NativeCodeStatement[] | null {
  const list = facts.scopes.filter(scope => scope.name === name);
  return list.length === 0 ? [] : list.length === 1 && list[0].safe ? list[0].statements.map(row => row.statement) : null;
}
/** Advance only independently proven scopes, retaining a previous mapping across incomplete typing. */
export function adoptBindingBaseline(source: string, roots: ArduinoRootFact[], caps: NativeCodeCapabilities, previous: BindingBaseline = { scopes: {} }): BindingBaseline {
  const result: BindingBaseline = { scopes: { ...previous.scopes }, rootId: previous.rootId };
  if (roots.length > 1 || roots[0]?.ambiguous) return result;
  const facts = inspectCodeSource(source, caps, true); if (!facts.valid) return result;
  result.rootId = roots[0]?.id ?? null;
  for (const name of names) {
    const native = known(rows(roots[0], name)), text = sourceRows(facts, name);
    if (native && text && statementsEqual(native.map(row => row.statement), text)) result.scopes[name] = native.map(row => ({ id: row.id, statement: { ...row.statement } }));
  }
  return result;
}
/** Exact occurrences retain IDs through reordering; unmatched same-kind rows become field edits. */
function align(before: BindingRow[], after: NativeCodeStatement[]): BindingGraphChange['after'] {
  const available = new Set(before.map((_, i) => i));
  const result = after.map(statement => {
    const index = before.findIndex((row, i) => available.has(i) && statementKey(row.statement) === statementKey(statement));
    if (index >= 0) available.delete(index);
    return { id: index < 0 ? null : before[index].id, statement: { ...statement } };
  });
  result.forEach(row => {
    if (row.id) return;
    const index = before.findIndex((old, i) => available.has(i) && old.statement.kind === row.statement.kind);
    if (index >= 0) { row.id = before[index].id; available.delete(index); }
  });
  return result;
}
function patch(source: string, start: number, end: number, text: string): BindingPatch { return { start, end, expected: source.slice(start, end), text }; }
function trivia(source: string, row: CodeSourceStatement): string {
  let at = row.start, result = '';
  for (const token of row.tokens) { result += source.slice(at, token.start); at = token.end; }
  return result + source.slice(at, row.end);
}
function projectScope(source: string, scope: CodeSourceScope, generated: string, target: CodeSourceScope, eol: string): BindingPatch[] {
  const patches: BindingPatch[] = [], old = scope.statements, next = target.statements;
  const count = Math.min(old.length, next.length);
  for (let i = 0; i < count; i++) {
    const a = old[i], b = next[i];
    if (statementKey(a.statement) === statementKey(b.statement)) continue;
    // Equal token shapes preserve every space and comment, including comments inside calls.
    if (a.tokens.length === b.tokens.length) a.tokens.forEach((token, j) => {
      if (token.value !== b.tokens[j].value) patches.push(patch(source, token.start, token.end, b.tokens[j].value));
    });
    else patches.push(patch(source, a.start, a.end, trivia(source, a) + generated.slice(b.start, b.end)));
  }
  for (let i = count; i < old.length; i++) for (const token of old[i].tokens) patches.push(patch(source, token.start, token.end, ''));
  if (next.length > old.length) {
    const anchor = old.at(-1)?.end ?? scope.bodyStart;
    const line = source.slice(0, old[0]?.start ?? scope.bodyEnd).split(/\r?\n/).at(-1) ?? '';
    const indent = /^[\t ]*/.exec(line)?.[0] || '  ';
    const insertion = next.slice(old.length).map(row => generated.slice(row.start, row.end)).join(eol + indent);
    patches.push(patch(source, anchor, anchor, eol + indent + insertion + eol));
  }
  return patches;
}
export function applyBindingPatches(source: string, patches: readonly BindingPatch[]): string {
  const sorted = [...patches].sort((a, b) => a.start - b.start || a.end - b.end);
  let end = -1;
  for (const item of sorted) {
    if (!Number.isSafeInteger(item.start) || item.start < 0 || item.end < item.start || item.end > source.length || item.start < end || source.slice(item.start, item.end) !== item.expected) throw new Error('Stale/overlapping binding patch');
    end = item.end;
  }
  let result = source;
  for (const item of sorted.reverse()) result = result.slice(0, item.start) + item.text + result.slice(item.end);
  if (new TextEncoder().encode(result).length > 256 * 1024) throw new Error('Binding text budget');
  return result;
}
/** No native objects, mutation, network or editor dependencies. */
export function planProjectBinding(input: BindingPlanningInput): ProjectBindingPlan {
  const plan: ProjectBindingPlan = { status: 'ready', ensureStart: false, ensureLoop: false, graph: [], patches: [], conflicts: [] };
  const defer = () => ({ ...plan, status: 'deferred' as const, ensureStart: false, ensureLoop: false, graph: [], patches: [] });
  if (input.roots.length > 1 || input.roots[0]?.ambiguous || input.roots.reduce((n, root) => n + 1 + root.setup.length + (root.loop ? 1 + root.loop.statements.length : 0), 0) > 5000) return defer();
  const facts = inspectCodeSource(input.source, input.capabilities, true);
  if (!facts.valid) return defer();
  const generated = input.generated === undefined ? undefined : inspectCodeSource(input.generated, input.capabilities, true);
  const root = input.roots[0], eol = input.source.includes('\r\n') ? '\r\n' : '\n';
  // The startup's native header dependency is independent of body mapping. A
  // previous deferred/coalesced edit may already have adopted this root ID.
  if (input.allowInitialBlocks && root && generated?.valid) {
    if (!facts.headers.length && generated.headers.length) {
      const header = generated.headers[0], at = input.source.startsWith('\uFEFF') ? 1 : 0;
      plan.patches.push(patch(input.source, at, at, input.generated!.slice(header.start, header.end).replace(/\r?\n/g, eol) + eol));
    }
  }
  if (!root && input.allowInitialText && (facts.headers.length > 0 || facts.scopes.some(scope => scope.safe)) && input.capabilities.startup && !Object.values(input.baseline.scopes).some(scope => scope?.length)) plan.ensureStart = true;
  for (const name of names) {
    const text = sourceRows(facts, name), native = known(rows(root, name)), base = input.baseline.scopes[name];
    if (!text || !native) { plan.conflicts.push(name); continue; }
    if (statementsEqual(text, native.map(row => row.statement))) {
      if (input.allowInitialBlocks && root && root.id !== input.baseline.rootId && !facts.scopes.some(scope => scope.name === name) && generated?.valid && input.source.trim() === '') {
        const target = sourceScope(generated, name);
        if (target) plan.patches.push(patch(input.source, input.source.length, input.source.length, eol + input.generated!.slice(target.start, target.end).replace(/\r?\n/g, eol) + eol));
      }
      continue;
    }
    const nativeUnchanged = base && rowsEqual(base, native);
    const textUnchanged = base && statementsEqual(base.map(row => row.statement), text);
    const canInitialize = input.allowInitialText && (!root && plan.ensureStart || !!root && !base && native.length === 0);
    if ((nativeUnchanged || canInitialize) && !textUnchanged && sourceScope(facts, name)) {
      if (!root && !plan.ensureStart) { plan.conflicts.push(name); continue; }
      if (name === 'loop' && !root?.loop && text.length && !input.capabilities.loop) { plan.conflicts.push(name); continue; }
      plan.graph.push({ scope: name, before: native, after: align(native, text) });
      if (name === 'loop' && !root?.loop && text.length) plan.ensureLoop = true;
    } else if (textUnchanged && !nativeUnchanged && generated?.valid) {
      const target = sourceScope(generated, name), current = sourceScope(facts, name);
      if (!target || !statementsEqual(target.statements.map(row => row.statement), native.map(row => row.statement))) { plan.conflicts.push(name); continue; }
      if (current) plan.patches.push(...projectScope(input.source, current, input.generated!, target, eol));
      else if (!facts.scopes.some(scope => scope.name === name) && native.length) {
        // Only a generator-provided complete function is introduced, never a handwritten replacement file.
        plan.patches.push(patch(input.source, input.source.length, input.source.length, eol + input.generated!.slice(target.start, target.end).replace(/\r?\n/g, eol) + eol));
      } else plan.conflicts.push(name);
    } else plan.conflicts.push(name);
  }
  // Monaco receives one deterministic insertion at each offset.
  plan.patches.sort((a, b) => a.start - b.start || a.end - b.end);
  plan.patches = plan.patches.reduce<BindingPatch[]>((result, item) => {
    const prior = result.at(-1);
    if (prior && prior.start === prior.end && item.start === item.end && prior.start === item.start) prior.text += item.text;
    else result.push({ ...item });
    return result;
  }, []);
  let changes = Number(plan.ensureStart) + Number(plan.ensureLoop) + plan.patches.length;
  for (const change of plan.graph) {
    changes += change.before.filter(row => !change.after.some(next => next.id === row.id)).length;
    changes += change.after.filter((row, i) => !row.id || row.id !== change.before[i]?.id || statementKey(row.statement) !== statementKey(change.before[i].statement)).length;
  }
  if (changes > 64) return defer();
  try {
    const result = inspectCodeSource(applyBindingPatches(input.source, plan.patches), input.capabilities, true);
    for (const name of names) {
      if (!plan.patches.length || plan.conflicts.includes(name) || plan.graph.some(change => change.scope === name)) continue;
      const value = sourceRows(result, name), native = known(rows(root, name));
      if (!value || !native || !statementsEqual(value, native.map(row => row.statement))) return defer();
    }
  } catch { return defer(); }
  plan.status = plan.conflicts.length ? 'partial' : 'ready'; return plan;
}
