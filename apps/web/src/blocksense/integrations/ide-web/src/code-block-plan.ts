import type {
  AcceptedCodeInput, CodeBlockOperation, CodeBlockPlan, NativeCodeCapabilities,
  NativeCodeStatement, StatementFact, UnmappedCode,
} from '../../../contracts/accepted-code-sync.ts';

// Pure local planning only. No Blockly/Monaco/DOM/XML/provider dependencies or side effects.
const MAX_BYTES = 256 * 1024;
const MAX_CREATIONS = 64;
const MAX_TOKENS = 65536;
type ScopeName = 'setup' | 'loop';
interface Token { kind: 'id' | 'number' | 'punct' | 'opaque' | 'directive'; value: string; start: number; end: number }
export interface CodeSourceStatement { statement: NativeCodeStatement; start: number; end: number; tokens: { start: number; end: number; value: string }[]; arguments: { start: number; end: number }[] }
export interface CodeSourceScope { name: ScopeName; start: number; end: number; bodyStart: number; bodyEnd: number; statements: CodeSourceStatement[]; safe: boolean }
type Scope = CodeSourceScope;
export interface CodeSourceFacts { valid: boolean; intent: boolean; intentRange: { start: number; end: number }; headers: { start: number; end: number }[]; scopes: CodeSourceScope[]; unmapped: UnmappedCode[] }
interface Scan { tokens: Token[]; conditional: UnmappedCode[]; macros: boolean }
const invalid = (): CodeBlockPlan => ({ status: 'invalid', rootId: null, operations: [], unmapped: [] });

function unicode(value: string): boolean {
  for (let i = 0; i < value.length; i++) {
    const c = value.charCodeAt(i);
    if (c >= 0xd800 && c <= 0xdbff) { const next = value.charCodeAt(++i); if (!(next >= 0xdc00 && next <= 0xdfff)) return false; }
    else if (c >= 0xdc00 && c <= 0xdfff) return false;
  }
  return true;
}
function boundary(value: string, at: number): boolean {
  return !(at > 0 && at < value.length && (/[\uD800-\uDBFF]/.test(value[at - 1]) && /[\uDC00-\uDFFF]/.test(value[at]) || value[at - 1] === '\r' && value[at] === '\n'));
}
function lineEnd(source: string, at: number): number {
  let end = source.indexOf('\n', at);
  while (end >= 0) {
    const last = source[end - 1] === '\r' ? end - 2 : end - 1;
    if (source[last] !== '\\') return end;
    end = source.indexOf('\n', end + 1);
  }
  return source.length;
}
function lex(source: string): Token[] {
  const tokens: Token[] = []; let at = 0, lineTrivia = true;
  const add = (kind: Token['kind'], start: number, end: number) => {
    tokens.push({ kind, value: source.slice(start, end), start, end });
    if (tokens.length > MAX_TOKENS) throw new RangeError('Token budget');
  };
  while (at < source.length) {
    const c = source[at], next = source[at + 1];
    if (/\s/.test(c)) { if (c === '\n') lineTrivia = true; at++; continue; }
    if (c === '/' && next === '/') { at = lineEnd(source, at + 2); continue; }
    if (c === '/' && next === '*') {
      const end = source.indexOf('*/', at + 2);
      if (end < 0) { add('opaque', at, source.length); break; }
      if (source.slice(at, end + 2).includes('\n')) lineTrivia = true;
      at = end + 2; continue;
    }
    if (c === '#' && lineTrivia) { const end = lineEnd(source, at); add('directive', at, end); at = end; lineTrivia = false; continue; }
    const raw = /^(?:u8|u|U|L)?R"([^\s()\\]{0,16})\(/.exec(source.slice(at, at + 24));
    if (raw) {
      const close = ')' + raw[1] + '"', end = source.indexOf(close, at + raw[0].length);
      const after = end < 0 ? source.length : end + close.length;
      add('opaque', at, after); at = after; lineTrivia = false; continue;
    }
    const quoted = /^(?:u8|u|U|L)?(["'])/.exec(source.slice(at, at + 4));
    if (quoted) {
      const start = at, quote = quoted[1]; at += quoted[0].length;
      while (at < source.length) { const char = source[at++]; if (char === '\\') at = Math.min(source.length, at + 1); else if (char === quote) break; }
      add('opaque', start, at); lineTrivia = false; continue;
    }
    const id = /^[A-Za-z_][A-Za-z_\d]*/.exec(source.slice(at));
    if (id) { add('id', at, at + id[0].length); at += id[0].length; lineTrivia = false; continue; }
    const number = /^\d[A-Za-z_\d'.]*/.exec(source.slice(at));
    if (number) { add('number', at, at + number[0].length); at += number[0].length; lineTrivia = false; continue; }
    add('punct', at, at + 1); at++; lineTrivia = false;
  }
  return tokens;
}
function scan(source: string): Scan {
  const active: Token[] = [], conditional: UnmappedCode[] = [];
  let depth = 0, start = 0, macros = false;
  for (const token of lex(source)) {
    if (token.kind === 'directive') {
      const name = /^#\s*([A-Za-z_]+)/.exec(token.value)?.[1] ?? '';
      if (['if', 'ifdef', 'ifndef'].includes(name)) { if (depth++ === 0) start = token.start; continue; }
      if (name === 'endif') {
        if (depth === 0) conditional.push({ start: token.start, end: token.end, reason: 'conditional-code' });
        else if (--depth === 0) conditional.push({ start, end: token.end, reason: 'conditional-code' });
        continue;
      }
      if (name === 'else' || name === 'elif') { if (depth === 0) conditional.push({ start: token.start, end: token.end, reason: 'conditional-code' }); continue; }
      if (name === 'define' || name === 'undef') macros = true;
    }
    if (depth === 0) active.push(token);
  }
  if (depth > 0) conditional.push({ start, end: source.length, reason: 'conditional-code' });
  return { tokens: active, conditional, macros };
}
function arduinoHeader(token: Token): boolean {
  if (token.kind !== 'directive') return false;
  const code = token.value.replace(/\\\r?\n/g, '').trim();
  const match = /^#\s*include\s*(?:<Arduino\.h>|"Arduino\.h")([\s\S]*)$/.exec(code);
  if (!match) return false;
  let rest = match[1].trim();
  while (rest.startsWith('/*')) { const end = rest.indexOf('*/', 2); if (end < 0) return false; rest = rest.slice(end + 2).trim(); }
  return rest === '' || rest.startsWith('//');
}
function integer(token: Token | undefined): number | null {
  if (!token || token.kind !== 'number' || !/^(?:0|[1-9]\d*)$/.test(token.value)) return null;
  const number = Number(token.value); return Number.isSafeInteger(number) ? number : null;
}
type Parsed = { statement: NativeCodeStatement | null; reason: UnmappedCode['reason'] | null; recognized: boolean };
function statement(tokens: Token[], capabilities: NativeCodeCapabilities, nativeConstants = false): Parsed {
  const no = (reason: UnmappedCode['reason'] = 'unsupported-code', recognized = false): Parsed => ({ statement: null, reason, recognized });
  const name = tokens[0]?.value;
  if (!['pinMode', 'digitalWrite', 'delay'].includes(name)) return no();
  if (tokens[0]?.kind !== 'id' || tokens[1]?.value !== '(' || tokens.at(-2)?.value !== ')' || tokens.at(-1)?.value !== ';') return no('unsupported-code', true);
  if (name === 'delay') {
    let value = tokens.length === 5 ? integer(tokens[2]) : null;
    // Binding can also read the exact constant form emitted by the pinned native
    // control_wait generator. Legacy AI insertion parsing keeps its old grammar.
    if (nativeConstants && tokens.length === 7 && tokens[3].value === '*' && tokens[4].value === '1000' && /^(?:0|[1-9]\d*)(?:\.\d+)?$/.test(tokens[2].value)) {
      const milliseconds = Number(tokens[2].value) * 1000;
      if (Number.isSafeInteger(milliseconds)) value = milliseconds;
    }
    if (value === null || value > 0xffffffff) return no('unsupported-code', true);
    // Native control_wait stores seconds. Reject this scope if its real number
    // representation cannot round-trip milliseconds exactly (e.g. 1001ms).
    if (Number(String(value / 1000)) * 1000 !== value) return no('unsupported-capability', true);
    return capabilities.delay ? { statement: { kind: 'delay', milliseconds: value }, reason: null, recognized: true } : no('unsupported-capability', true);
  }
  if (tokens.length !== 7 || tokens[3].value !== ',' || !['number', 'id'].includes(tokens[2].kind) || tokens[4].kind !== 'id') return no('unsupported-code', true);
  const pin = tokens[2].value, value = tokens[4].value;
  if (tokens[2].kind === 'number' && integer(tokens[2]) === null) return no('unsupported-code', true);
  if (name === 'pinMode') {
    if (!capabilities.pinModes.some(item => item.pin === pin && item.modes.includes(value))) return no('unsupported-capability', true);
    return { statement: { kind: 'pin-mode', pin, mode: value }, reason: null, recognized: true };
  }
  if (value !== 'HIGH' && value !== 'LOW') return no('unsupported-code', true);
  if (!capabilities.digitalLevels || !capabilities.outputPins.includes(pin)) return no('unsupported-capability', true);
  return { statement: { kind: 'digital-write', pin, level: value }, reason: null, recognized: true };
}
function closing(tokens: Token[], opening: number): number {
  let depth = 0;
  for (let at = opening; at < tokens.length; at++) { if (tokens[at].value === '{') depth++; if (tokens[at].value === '}' && --depth === 0) return at; }
  return -1;
}
function unknownEnd(tokens: Token[], start: number): number {
  let braces = 0, parentheses = 0;
  for (let at = start; at < tokens.length; at++) {
    const token = tokens[at];
    if (at > start && token.kind === 'directive' && braces === 0 && parentheses === 0) return at;
    if (token.value === '(') parentheses++;
    else if (token.value === ')') parentheses--;
    else if (token.value === '{') braces++;
    else if (token.value === '}') { if (braces === 0) return at + 1; if (--braces === 0 && parentheses === 0) return at + 1; }
    else if (token.value === ';' && braces === 0 && parentheses === 0) return at + 1;
  }
  return tokens.length;
}
function same(a: NativeCodeStatement, b: NativeCodeStatement): boolean {
  if (a.kind !== b.kind) return false;
  if (a.kind === 'delay' && b.kind === 'delay') return a.milliseconds === b.milliseconds;
  if (a.kind === 'pin-mode' && b.kind === 'pin-mode') return a.pin === b.pin && a.mode === b.mode;
  return a.kind === 'digital-write' && b.kind === 'digital-write' && a.pin === b.pin && a.level === b.level;
}
function reconcile(scope: Scope, existing: readonly StatementFact[]): CodeBlockOperation[] | null {
  const matched = new Map<number, string>(); let after = 0;
  for (const fact of existing) {
    if (!fact.statement) return null;
    while (after < scope.statements.length && !same(scope.statements[after].statement, fact.statement)) after++;
    if (after >= scope.statements.length) return null;
    matched.set(after, fact.id); after++;
  }
  const operations: CodeBlockOperation[] = []; let beforeId: string | null = null;
  for (let index = scope.statements.length - 1; index >= 0; index--) {
    if (matched.has(index)) { beforeId = matched.get(index)!; continue; }
    operations.push({ kind: 'insert', scope: scope.name, beforeId, statement: { ...scope.statements[index].statement } });
  }
  return operations.reverse();
}

export function planAcceptedCode(input: AcceptedCodeInput): CodeBlockPlan {
  try { return plan(input); } catch (error) {
    if (error instanceof RangeError && typeof input?.after === 'string') return { status: 'unsupported', rootId: null, operations: [], unmapped: [{ start: 0, end: input.after.length, reason: 'unsupported-code' }] };
    return invalid();
  }
}
function plan(input: AcceptedCodeInput): CodeBlockPlan {
  if (!input || ![input.before, input.after, input.insertion].every(value => typeof value === 'string' && unicode(value) && !value.includes('\0')) ||
      !Number.isSafeInteger(input.offset) || input.offset < 0 || input.offset > input.before.length || !boundary(input.before, input.offset) ||
      input.after !== input.before.slice(0, input.offset) + input.insertion + input.before.slice(input.offset) || !Array.isArray(input.roots)) return invalid();
  if (new TextEncoder().encode(input.before).length > MAX_BYTES || new TextEncoder().encode(input.after).length > MAX_BYTES || input.roots.length > 5000 ||
      input.roots.reduce((count, root) => count + 1 + root.setup.length + (root.loop ? 1 + root.loop.statements.length : 0), 0) > 5000) {
    return { status: 'unsupported', rootId: null, operations: [], unmapped: [{ start: 0, end: input.after.length, reason: 'unsupported-code' }] };
  }
  const { capabilities } = input;
  if (!capabilities || !['startup', 'loop', 'delay', 'digitalLevels'].every(key => typeof capabilities[key as keyof NativeCodeCapabilities] === 'boolean') ||
      !Array.isArray(capabilities.pinModes) || !Array.isArray(capabilities.outputPins) || capabilities.pinModes.length > 1024 || capabilities.outputPins.length > 1024) return invalid();
  const ids = new Set<string>();
  const addId = (id: string) => { if (typeof id !== 'string' || !id.length || ids.has(id) || ids.size >= 5000) throw new Error('Invalid fact IDs'); ids.add(id); };
  for (const root of input.roots) { addId(root.id); for (const fact of root.setup) addId(fact.id); if (root.loop) { addId(root.loop.id); for (const fact of root.loop.statements) addId(fact.id); } }
  if (input.roots.length > 1 || input.roots[0]?.ambiguous) return { status: 'ambiguous', rootId: null, operations: [], unmapped: [{ start: 0, end: input.after.length, reason: 'existing-structure-conflict' }] };
  const root = input.roots[0] ?? null;
  const { intent, intentRange, scopes, unmapped } = inspectSource(input.after, capabilities);
  const operations: CodeBlockOperation[] = [];
  if (!intent) return finish('unsupported', root?.id ?? null, operations, unmapped);
  if (!root && !capabilities.startup) { unmapped.push({ ...intentRange, reason: 'unsupported-capability' }); return finish('unsupported', null, operations, unmapped); }
  if (!root) operations.push({ kind: 'ensure-start' });
  for (const name of ['setup', 'loop'] as const) {
    const matching = scopes.filter(scope => scope.name === name);
    if (matching.length > 1) { for (const scope of matching) unmapped.push({ start: scope.start, end: scope.end, reason: 'existing-structure-conflict' }); continue; }
    const scope = matching[0]; if (!scope?.safe) continue;
    const existing = name === 'setup' ? root?.setup ?? [] : root?.loop?.statements ?? [];
    const inserts = reconcile(scope, existing);
    if (!inserts) { unmapped.push({ start: scope.start, end: scope.end, reason: 'existing-structure-conflict' }); continue; }
    if (name === 'loop' && !root?.loop && scope.statements.length) {
      if (!capabilities.loop) { unmapped.push({ start: scope.start, end: scope.end, reason: 'unsupported-capability' }); continue; }
      if (operations.length + inserts.length + 1 > MAX_CREATIONS) { unmapped.push({ start: scope.start, end: scope.end, reason: 'unsupported-code' }); continue; }
      operations.push({ kind: 'ensure-loop' });
    }
    if (operations.length + inserts.length > MAX_CREATIONS) { unmapped.push({ start: scope.start, end: scope.end, reason: 'unsupported-code' }); continue; }
    operations.push(...inserts);
  }
  return finish(unmapped.length ? 'partial' : 'ready', root?.id ?? null, operations, unmapped);
}

/** Read-only source locations shared with project binding. Old insertion semantics are unchanged. */
export function inspectCodeSource(source: string, capabilities: NativeCodeCapabilities, nativeConstants = false): CodeSourceFacts {
  try {
    if (typeof source !== 'string' || !unicode(source) || source.includes('\0') || new TextEncoder().encode(source).length > MAX_BYTES) throw new Error('Invalid source');
    return inspectSource(source, capabilities, nativeConstants);
  } catch { return { valid: false, intent: false, intentRange: { start: 0, end: 0 }, headers: [], scopes: [], unmapped: [] }; }
}
function inspectSource(source: string, capabilities: NativeCodeCapabilities, nativeConstants = false): CodeSourceFacts {
  const scanned = scan(source), tokens = scanned.tokens, unmapped: UnmappedCode[] = [...scanned.conditional];
  const scopes: Scope[] = [];
  const headers: CodeSourceFacts['headers'] = [];
  let intent = false, intentRange = { start: 0, end: source.length };
  for (let at = 0; at < tokens.length;) {
    const token = tokens[at];
    if (arduinoHeader(token)) { intent = true; intentRange = token; headers.push({ start: token.start, end: token.end }); at++; continue; }
    const name = tokens[at + 1]?.value;
    let opening = at + 4;
    if (tokens[at + 3]?.value === 'void') opening++;
    if (token.value === 'void' && (name === 'setup' || name === 'loop') && tokens[at + 2]?.value === '(' && tokens[opening - 1]?.value === ')' && tokens[opening]?.value === '{') {
      intent = true; intentRange = token;
      const close = closing(tokens, opening), end = close < 0 ? source.length : tokens[close].end;
      const scope: Scope = { name, start: token.start, end, bodyStart: tokens[opening].end, bodyEnd: close < 0 ? source.length : tokens[close].start, statements: [], safe: close >= 0 && !scanned.macros };
      const body = tokens.slice(opening + 1, close < 0 ? tokens.length : close);
      const conditional = scanned.conditional.some(range => range.start < end && range.end > tokens[opening].start);
      if (conditional) scope.safe = false;
      if (close < 0 || scanned.macros) unmapped.push({ start: scope.start, end: scope.end, reason: 'unsupported-code' });
      for (let from = 0; from < body.length;) {
        const to = unknownEnd(body, from), part = body.slice(from, to), parsed = statement(part, capabilities, nativeConstants);
        if (parsed.statement) scope.statements.push({ statement: parsed.statement, start: part[0].start, end: part.at(-1)!.end,
          tokens: part.map(({ start, end, value }) => ({ start, end, value })), arguments: [part[2], ...(parsed.statement.kind === 'delay' ? [] : [part[4]])].map(({ start, end }) => ({ start, end })) });
        else { scope.safe = false; unmapped.push({ start: part[0].start, end: part.at(-1)!.end, reason: parsed.reason ?? 'unsupported-code' }); }
        from = to;
      }
      scopes.push(scope); at = close < 0 ? tokens.length : close + 1; continue;
    }
    const end = token.kind === 'directive' ? at + 1 : unknownEnd(tokens, at), part = tokens.slice(at, end);
    const parsed = statement(part, capabilities);
    if (parsed.recognized && parsed.statement) { intent = true; intentRange = token; }
    unmapped.push({ start: token.start, end: part.at(-1)!.end, reason: parsed.reason ?? 'unsupported-code' }); at = end;
  }
  return { valid: true, intent, intentRange, headers, scopes, unmapped };
}
function finish(status: CodeBlockPlan['status'], rootId: string | null, operations: CodeBlockOperation[], ranges: UnmappedCode[]): CodeBlockPlan {
  const seen = new Set<string>();
  const unmapped = ranges.filter(range => { const key = `${range.start}:${range.end}:${range.reason}`; if (seen.has(key)) return false; seen.add(key); return true; })
    .map(range => ({ start: range.start, end: range.end, reason: range.reason }))
    .sort((a, b) => a.start - b.start || a.end - b.end || a.reason.localeCompare(b.reason));
  return { status, rootId, operations, unmapped };
}
