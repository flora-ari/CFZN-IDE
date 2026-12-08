import { invokeCore } from '../core/index.mjs';
import { validate } from './validate.mjs';
import { SourceFormatter } from './format.mjs';
import { CORE_RULES, LITERAL_RULES, TYPES, BOARDS, BOARD_REGISTRY_VERSION, NAMING_RULE, LIMITS } from './registry.mjs';
import { ProgramError, demand, fail, object, bytes, digest, cppString, numberCode, logicalPath, fragment, joinFragments, attributed, parentheses, Sections } from './support.mjs';
export { TYPES, BOARDS, BOARD_REGISTRY_VERSION, NAMING_RULE, LIMITS, Sections };
const typePrefix = { number: 'mind_n_', string: 'mind_s_', boolean: 'mind_b_', 'list-string': 'mind_l_' };
const checkTypes = { number: ['float'], string: ['string'], boolean: ['bool'], 'list-string': ['list'] };
const scalarInitial = symbol => symbol.type.id === 'string' ? cppString(symbol.initialValue.value) : symbol.type.id === 'boolean' ? String(symbol.initialValue.value) : numberCode(symbol.initialValue.value, { symbolKey: symbol.key });
const readable = name => name.replace(/[^A-Za-z0-9_]/g, '_').replace(/_+/g, '_').slice(0, 20).replace(/^_+|_+$/g, '') || 'symbol';
function registry(emitters = []) {
    const out = new Map();
    for (const emitter of emitters) {
        demand(object(emitter) && typeof emitter.opcode === 'string' && !Object.hasOwn(CORE_RULES, emitter.opcode) && !Object.hasOwn(LITERAL_RULES, emitter.opcode) && !out.has(emitter.opcode) && typeof emitter.emit === 'function' && ['statement', 'value', 'declaration'].includes(emitter.kind), 'TRUSTED_REGISTRY_INVALID', 'Trusted emitter must be a unique build-time function/ABI.');
        demand(object(emitter.inputs) && object(emitter.fields) && (emitter.kind !== 'value' || Object.hasOwn(TYPES, emitter.type)) && !['AsyncFunction', 'GeneratorFunction', 'AsyncGeneratorFunction'].includes(emitter.emit.constructor.name), 'TRUSTED_REGISTRY_INVALID', 'Trusted emitter requires a fixed synchronous ABI/output type.');
        for (const field of Object.values(emitter.fields))
            demand(object(field) && (Array.isArray(field.values) && field.values.length > 0 || ['number', 'string', 'boolean'].includes(field.type)), 'TRUSTED_REGISTRY_INVALID', 'Trusted fields require a fixed value set or primitive type.');
        for (const input of Object.values(emitter.inputs))
            demand(object(input) && ['value', 'statement'].includes(input.kind) && Array.isArray(input.types) && input.types.every(t => Object.hasOwn(TYPES, t)) && [null, 'empty', 'false'].includes(input.default), 'TRUSTED_REGISTRY_INVALID', 'Trusted input ABI is incomplete.');
        out.set(emitter.opcode, { ...emitter });
    }
    return out;
}
function budgets(request = {}) { const result = { ...LIMITS }; for (const [name, value] of Object.entries(request)) {
    demand(Object.hasOwn(LIMITS, name) && Number.isSafeInteger(value) && value > 0 && value <= LIMITS[name], 'INVALID_BUDGET', 'Budgets may only lower fixed limits.');
    result[name] = value;
} return result; }
class Context extends SourceFormatter {
    constructor(model, names, procedureNames) {
        super();
        this.model = model;
        this.names = names;
        this.procedureNames = procedureNames;
        this.sections = new Sections();
        this.dependencies = new Map();
        this.functions = new Map();
        this.headers = new Map();
        this.includeNodes = new Map();
        this.setupNodes = new Map();
        this.fileNodes = new Map();
        this.frame = null;
        this.currentCode = null;
        this.currentHeader = 'main';
        this.board = model.board.board;
        Object.assign(this, { ORDER_ATOMIC: 0, ORDER_UNARY_POSTFIX: 1, ORDER_UNARY_PREFIX: 2, ORDER_MULTIPLICATIVE: 3, ORDER_ADDITIVE: 4, ORDER_SHIFT: 5, ORDER_RELATIONAL: 6, ORDER_EQUALITY: 7, ORDER_BITWISE_AND: 8, ORDER_BITWISE_XOR: 9, ORDER_BITWISE_OR: 10, ORDER_LOGICAL_AND: 11, ORDER_LOGICAL_OR: 12, ORDER_CONDITIONAL: 13, ORDER_ASSIGNMENT: 14, ORDER_NONE: 99 });
        this.requireDependency('arduino-core', null, null, 'profile:' + model.ir.board.profileId);
    }
    loc() { return this.frame ? { nodeId: this.frame.id, sourceOpcode: this.frame.sourceOpcode } : {}; }
    requireDependency(id, version = null, sourceSha256 = null, reason = 'core') {
        const old = this.dependencies.get(id);
        demand(!old || old.version === version && old.sourceSha256 === sourceSha256, 'DEPENDENCY_CONFLICT', 'Conflicting dependency identity.', this.loc());
        if (old) {
            if (!old.requiredBy.includes(reason))
                old.requiredBy.push(reason);
            return;
        }
        this.dependencies.set(id, { id, version, sourceSha256, resolution: 'unresolved', requiredBy: [reason] });
    }
    getBoardSeries(board) { demand(board === this.board, 'BOARD_UNSUPPORTED', 'Context board identity changed.', this.loc()); return this.model.board.series; }
    transTextForVar(marker) {
        if (marker.startsWith('@s/')) {
            const name = this.names.get(marker.slice(3));
            demand(name, 'SYMBOL_UNKNOWN', 'Unknown symbol marker.', this.loc());
            return name.token;
        }
        if (marker.startsWith('@p/')) {
            const name = this.procedureNames.get(marker.slice(3));
            demand(name, 'PROCEDURE_UNKNOWN', 'Unknown procedure marker.', this.loc());
            return name.token;
        }
        fail('NAME_ABI', 'Core requested a name without a stable IR identity.', this.loc());
    }
    addVariable(id, name, kind) { const symbol = this.model.symbols.get(this.frame?.symbolKey), record = symbol && this.names.get(symbol.key); demand(record && id === record.token && name === record.token, 'SYMBOL_ABI', 'Core variable request lost its bound SymbolKey.', this.loc()); const expected = symbol.type.id === 'list-string' ? 'list' : symbol.type.id === 'string' ? 'string' : 'number'; demand(kind === expected, 'SYMBOL_ABI', 'Core requested a conflicting symbol kind.', this.loc()); if (kind === 'list')
        this.addInclude('SimpleList', '#include <SimpleList.h>'); return record.name; }
    addInclude(id, code, coverage = false) { if (id === 'SimpleList' || id === 'DFString')
        this.requireDependency(id, null, null, this.frame?.id || 'symbol'); const changed = this.sections.addInclude(id, code, coverage); if (changed && this.frame)
        this.includeNodes.set(id, this.frame); return changed; }
    addSetupMainTop(id, code, coverage = false) { if (id === 'dfrobotRandomSeed')
        this.requireDependency('dfrobotRandomSeed', null, null, this.frame?.id || 'core'); const changed = this.sections.addSetupMainTop(id, code, coverage); if (changed && this.frame)
        this.setupNodes.set(id, this.frame); return changed; }
    addFile(path, language, content) { this.sections.addFile(path, language, content); if (this.frame)
        this.fileNodes.set(logicalPath(path), this.frame); }
    getUserCustomFunction(id) { return this.functions.get(id); }
    addUserCustomFunction(info, header, coverage) {
        const proc = this.model.procedures.get(this.frame?.procedureKey), name = proc && this.procedureNames.get(proc.key);
        demand(proc && info.name === name.name && info.type === 'void', 'PROCEDURE_ABI', 'Core function identity/type changed.', this.loc());
        const expectedTypes = proc.arguments.map(a => TYPES[a.type.id]);
        demand(JSON.stringify(info.argTypeArrys) === JSON.stringify(expectedTypes), 'PROCEDURE_ABI', 'Core function parameter types changed.', this.loc());
        if (header) {
            const argNames = proc.arguments.map(a => this.names.get(a.symbolKey).name);
            demand(JSON.stringify(info.argArrys) === JSON.stringify(argNames), 'PROCEDURE_ABI', 'Core function argument names lost stable identity.', this.loc());
            if (coverage || !this.headers.has(header))
                this.headers.set(header, `void ${info.name}(${expectedTypes.map((t, i) => t + ' ' + argNames[i]).join(', ')})`);
        }
        this.functions.set(info.id, { funcInfo: info, header });
    }
    addCode(code) {
        if (Array.isArray(code)) {
            demand(code.length === 2 && Number.isFinite(code[1]), 'INVALID_CODE_RESULT', 'Malformed core code tuple.', this.loc());
            if (!this.currentCode)
                this.currentCode = [...code];
            else if (Array.isArray(this.currentCode))
                this.currentCode = [this.currentCode[0] + '\n\t' + code[0], code[1]];
            else
                this.currentCode = [this.currentCode + '\n\t' + code[0], code[1]];
        }
        else if (typeof code === 'string' || typeof code === 'number') {
            if (!this.currentCode)
                this.currentCode = String(code);
            else if (Array.isArray(this.currentCode))
                this.currentCode = this.currentCode[0] + '\n\t' + String(code);
            else
                this.currentCode += '\n\t' + String(code);
        }
        else
            fail('INVALID_CODE_RESULT', 'Core emitted unsupported code.', this.loc());
    }
}
function surface(node, model) {
    const proc = model.procedures.get(node.procedureKey);
    const procCode = proc ? '@p/' + proc.key + (proc.arguments.length ? ' ' + proc.arguments.map(a => ({ string: '%s', number: '%n', boolean: '%b' })[a.type.id]).join(' ') : '') : null;
    return { type: node.sourceOpcode, category_: node.sourceOpcode.split('_')[0], count: node.fields.COUNT?.value, procCode_: procCode,
        getFieldValue(name) { demand(Object.hasOwn(node.fields, name), 'FIELD_ABI', 'Unknown bound field.', { nodeId: node.id }); return node.fields[name].value; },
        getField(name) { demand(name === model.rules.get(node.id).symbolField && node.symbolKey, 'FIELD_ABI', 'Unbound symbol field.', { nodeId: node.id }); return { text_: '@s/' + node.symbolKey }; },
        getInputTargetBlock(name) { demand(name === 'custom_block' && proc, 'PROCEDURE_ABI', 'Unknown procedure prototype input.', { nodeId: node.id }); return { procCode_: procCode, displayNames_: proc.arguments.map(a => '@s/' + a.symbolKey) }; } };
}
class Walker {
    constructor(model, context, limits) { this.model = model; this.context = context; this.limits = limits; this.visits = 0; this.visited = new Map(); this.generatedBytes = 0; }
    tick(node) { this.visited.set(node.id, node); demand(++this.visits <= this.limits.visits, 'TRAVERSAL_BUDGET', 'IR traversal exceeds bounded visits.', { nodeId: node.id }); }
    account(text, node) { this.generatedBytes += bytes(text).length; demand(this.generatedBytes <= this.limits.outputBytes * 4, 'TRAVERSAL_OUTPUT_BUDGET', 'Intermediate output exceeds budget.', { nodeId: node.id }); }
    chain(id) { const items = []; while (id !== null) {
        const result = this.node(id);
        demand(!result.value, 'STATEMENT_ABI', 'Reporter encountered in statement chain.', { nodeId: id });
        items.push(result.fragment);
        id = this.model.nodes.get(id).nextId;
    } return joinFragments(items); }
    node(id) {
        const node = this.model.nodes.get(id), rule = this.model.rules.get(id);
        this.tick(node);
        const context = this.context;
        if (rule.literal) {
            const raw = node.fields[rule.literal === 'number' ? 'NUM' : rule.literal === 'string' ? 'TEXT' : 'VALUE'].value;
            let code;
            if (rule.literal === 'number')
                code = raw === '' ? 0 : raw;
            else if (rule.literal === 'string')
                code = cppString(raw);
            else
                code = raw;
            return { value: true, code, order: 0, type: rule.type, parType: rule.literal === 'boolean' ? 'bool' : node.sourceOpcode, codeType: typeof code, fragment: attributed(node, String(code)) };
        }
        if (rule.argument) {
            const code = context.names.get(node.symbolKey).name;
            return { value: true, code, order: 0, type: rule.type, parType: node.sourceOpcode, codeType: 'string', fragment: attributed(node, code) };
        }
        const parameters = {}, children = [];
        for (const [name, abi] of Object.entries(rule.inputs)) {
            const input = node.inputs[name], selected = input?.valueId ?? input?.shadowId ?? null;
            if (selected === null) {
                parameters[name] = abi.default === 'false' ? { code: false, parType: 'bool', codeType: 'number', checkType: undefined } : { code: '', parType: node.sourceOpcode === 'control_loop' ? 'string' : undefined, codeType: node.sourceOpcode === 'control_loop' ? 'string' : undefined, checkType: undefined };
                continue;
            }
            if (abi.kind === 'statement') {
                const body = this.chain(selected);
                children.push(body);
                parameters[name] = { code: body.text, parType: this.model.nodes.get(selected).sourceOpcode, codeType: 'string', checkType: undefined };
            }
            else {
                const expression = parentheses(this.node(selected), 1);
                children.push(expression.fragment);
                parameters[name] = { code: expression.code, parType: expression.parType, codeType: expression.codeType, checkType: checkTypes[expression.type] };
            }
        }
        for (const [name, value] of Object.entries(node.fields))
            if (name !== 'COUNT')
                parameters[name] = { code: value.value, parType: 'menu', codeType: typeof value.value, checkType: undefined };
        const priorFrame = context.frame, priorCode = context.currentCode;
        context.frame = node;
        context.currentCode = null;
        try {
            if (rule.family)
                invokeCore(rule.family, rule.method, context, surface(node, this.model), parameters);
            else {
                for (const dep of rule.dependencies || [])
                    context.requireDependency(dep.id, dep.version ?? null, dep.sourceSha256 ?? null, node.id);
                const returned = rule.emit(context, surface(node, this.model), parameters, node);
                demand(returned === undefined, 'EMITTER_ASYNC_UNSUPPORTED', 'Trusted emitter must synchronously emit through its context.', { nodeId: id });
            }
            const output = context.currentCode ?? '', value = rule.kind === 'value';
            demand(value ? Array.isArray(output) : typeof output === 'string', 'INVALID_CODE_RESULT', 'Emitter result differs from registered value/statement ABI.', { nodeId: id });
            const code = value ? output[0] : output, text = String(code);
            this.account(text, node);
            return { value, code, order: value ? output[1] : null, type: this.model.types.get(id), parType: node.sourceOpcode, codeType: typeof code, fragment: attributed(node, text, children) };
        }
        catch (error) {
            if (error instanceof ProgramError)
                throw error;
            fail('EMITTER_FAILED', 'Fixed emitter violated its block/context ABI.', { nodeId: id, sourceOpcode: node.sourceOpcode });
        }
        finally {
            context.frame = priorFrame;
            context.currentCode = priorCode;
        }
    }
}
/** Pure program construction: only the caller-supplied immutable IR and fixed trusted registry are read. */
export async function generateProgram(ir, options = {}) {
    let model, context;
    try {
        const limits = budgets(options.limits), trusted = registry(options.emitters), names = new Map(), procedureNames = new Map(), used = new Set();
        model = validate(ir, trusted, limits);
        for (const symbol of model.symbols.values()) {
            const token = readable(symbol.displayName) + '_' + (await digest(JSON.stringify([NAMING_RULE, 'symbol', symbol.scopeId, symbol.key]))).slice(0, 20), name = typePrefix[symbol.type.id] + token;
            demand(!used.has(name), 'NAME_COLLISION', 'Stable symbol digest collision.', { symbolKey: symbol.key });
            used.add(name);
            names.set(symbol.key, { token, name });
        }
        for (const proc of model.procedures.values()) {
            const token = readable(proc.displayName) + '_' + (await digest(JSON.stringify([NAMING_RULE, 'procedure', proc.scopeId, proc.key]))).slice(0, 20), name = 'DF_' + token;
            demand(!used.has(name), 'NAME_COLLISION', 'Stable procedure digest collision.');
            used.add(name);
            procedureNames.set(proc.key, { token, name });
        }
        context = new Context(model, names, procedureNames);
        const walker = new Walker(model, context, limits);
        // Predeclare all void signatures before any call/body, so recursion is a call edge rather than graph recursion.
        for (const root of model.roots.filter(r => r.phase === 'procedure')) {
            context.currentHeader = 'procedure:' + model.nodes.get(root.nodeId).procedureKey;
            walker.node(root.nodeId);
        }
        context.currentHeader = 'main';
        const globals = [], locals = new Map(), globalInitializers = [];
        for (const symbol of model.symbols.values()) {
            if (model.parameterKeys.has(symbol.key))
                continue;
            const type = symbol.type.id, name = names.get(symbol.key).name, procedure = model.procedureScopes.get(symbol.scopeId);
            const declaration = (type === 'number' && !procedure ? 'volatile ' : '') + TYPES[type] + ' ' + name + (type === 'list-string' ? ';' : ' = ' + scalarInitial(symbol) + ';');
            const lines = [declaration];
            if (type === 'list-string') {
                context.addInclude('SimpleList', '#include <SimpleList.h>');
                const pushes = symbol.initialValue.items.map(v => name + '.push_back(' + cppString(v.value) + ');');
                if (procedure)
                    lines.push(...pushes);
                else
                    globalInitializers.push(...pushes);
            }
            if (procedure) {
                if (!locals.has(procedure.key))
                    locals.set(procedure.key, []);
                locals.get(procedure.key).push(...lines);
            }
            else
                globals.push(...lines);
        }
        const setup = [], loop = [], declarations = [], procedures = [];
        for (const root of model.roots) {
            const node = model.nodes.get(root.nodeId);
            if (root.phase === 'procedure') {
                const proc = model.procedures.get(node.procedureKey);
                context.currentHeader = 'procedure:' + proc.key;
                const body = proc.bodyId === null ? fragment('') : walker.chain(proc.bodyId), header = context.headers.get(context.currentHeader);
                demand(header, 'PROCEDURE_ABI', 'Procedure header is missing.');
                const contents = joinFragments([fragment((locals.get(proc.key) || []).join('\n')), body]), definition = joinFragments([fragment(header + ' {'), contents, fragment('}')]);
                procedures.push(attributed(node, definition.text, [definition]));
            }
            else {
                context.currentHeader = 'main';
                const code = walker.chain(root.nodeId);
                (root.phase === 'setup' ? setup : root.phase === 'loop' ? loop : declarations).push(code);
            }
        }
        const registered = (entries, origins) => joinFragments(entries.filter(([, code]) => code).map(([id, code]) => origins.has(id) ? attributed(origins.get(id), code) : fragment(code)));
        const setupBody = joinFragments([registered([...context.sections.setupTop], context.setupNodes), fragment(globalInitializers.join('\n')), ...setup]);
        const source = joinFragments([fragment('#include <Arduino.h>'), registered([...context.sections.includes].sort((a, b) => a[1].length - b[1].length), context.includeNodes), ...declarations, fragment(globals.join('\n')), fragment([...context.headers.values()].map(h => h + ';').join('\n')),
            joinFragments([fragment('void setup() {'), setupBody, fragment('}')]), joinFragments([fragment('void loop() {'), ...loop, fragment('}')]), ...procedures]);
        source.text += '\n';
        demand(bytes(source.text).length <= limits.entryBytes, 'ENTRY_OUTPUT_BUDGET', 'Generated sketch exceeds 1 MiB.');
        const files = [{ path: 'sketch.ino', language: 'cpp', content: source.text }, ...context.sections.files.values()];
        let total = 0;
        for (const file of files) {
            logicalPath(file.path);
            total += bytes(file.content).length;
        }
        demand(total <= limits.outputBytes, 'TOTAL_OUTPUT_BUDGET', 'Generated text exceeds 8 MiB.');
        const output = [];
        for (const file of files)
            output.push({ ...file, sizeBytes: bytes(file.content).length, sha256: await digest(file.content) });
        const dependencies = [...context.dependencies.values()], diagnostics = dependencies.map(d => ({ severity: 'warning', code: 'DEPENDENCY_UNRESOLVED', message: 'Native resource not resolved by this pure generator: ' + d.id, dependencyId: d.id }));
        const lineStarts = [0];
        for (let at = source.text.indexOf('\n'); at !== -1; at = source.text.indexOf('\n', at + 1))
            lineStarts.push(at + 1);
        const lineAt = position => { let low = 0, high = lineStarts.length; while (low < high) {
            const mid = (low + high) >>> 1;
            if (lineStarts[mid] <= position)
                low = mid + 1;
            else
                high = mid;
        } return low; };
        const nodeSpans = source.spans.map(span => ({ ...span, path: 'sketch.ino', lineStart: lineAt(span.startUtf16), lineEnd: lineAt(span.endUtf16) }));
        for (const file of files.slice(1)) {
            const node = context.fileNodes.get(logicalPath(file.path));
            if (node)
                nodeSpans.push({ nodeId: node.id, sourceOpcode: node.sourceOpcode, path: file.path, startUtf16: 0, endUtf16: file.content.length, lineStart: 1, lineEnd: file.content.split('\n').length, exact: true });
        }
        const located = new Set(nodeSpans.map(s => s.nodeId));
        for (const node of walker.visited.values())
            if (!located.has(node.id))
                nodeSpans.push({ nodeId: node.id, sourceOpcode: node.sourceOpcode, path: 'sketch.ino', startUtf16: 0, endUtf16: source.text.length, lineStart: 1, lineEnd: source.text.split('\n').length, exact: false });
        return { ok: true, schemaVersion: 1, source: { ...model.ir.source }, board: { ...model.ir.board }, namingRule: NAMING_RULE, entryPoint: 'sketch.ino', files: output, dependencies, diagnostics, nodeSpans,
            symbols: [...model.symbols.values()].map(s => ({ symbolKey: s.key, scopeId: s.scopeId, displayName: s.displayName, typeId: s.type.id, cppName: names.get(s.key).name })), procedures: [...model.procedures.values()].map(p => ({ procedureKey: p.key, displayName: p.displayName, cppName: procedureNames.get(p.key).name })) };
    }
    catch (error) {
        return { ok: false, schemaVersion: 1, files: [], dependencies: context ? [...context.dependencies.values()] : [], diagnostics: [error instanceof ProgramError ? error.diagnostic : { severity: 'error', code: 'INVALID_IR', message: 'IR/emitter failed its fixed structural or output contract.' }], nodeSpans: [] };
    }
}
