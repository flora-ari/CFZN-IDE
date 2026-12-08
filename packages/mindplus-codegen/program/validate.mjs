import { CORE_RULES, LITERAL_RULES, TYPES, BOARDS, BOARD_REGISTRY_VERSION, LIMITS } from './registry.mjs';
import { demand, fail, object, bytes, cppString, numberCode } from './support.mjs';
const own = (o, k) => Object.hasOwn(o, k);
function closed(o, required, optional = [], location) { demand(object(o) && required.every(k => own(o, k)) && Object.keys(o).every(k => required.includes(k) || optional.includes(k)), 'INVALID_IR', 'Missing/unknown IR object field.', location); }
function id(value, location) { demand(typeof value === 'string' && value.length > 0 && bytes(value).length <= 1024 && !value.includes('\0'), 'INVALID_ID', 'ID must be a nonempty bounded string.', location); return value; }
function array(value, max, label) { demand(Array.isArray(value) && value.length <= max, 'IR_LIMIT', label + ' must be a bounded array.'); return value; }
function unique(items, key, label) { const out = new Map(); for (const item of items) {
    const k = id(item[key]);
    demand(!out.has(k), 'DUPLICATE_ID', 'Duplicate ' + label + ': ' + k);
    out.set(k, item);
} return out; }
const typeId = (value, location) => { closed(value, ['id'], [], location); demand(own(TYPES, value.id), 'TYPE_UNSUPPORTED', 'Unknown fixed type ID.', location); return value.id; };
function initial(value, type, symbolKey) {
    const loc = { symbolKey };
    demand(object(value), 'INITIAL_VALUE_REQUIRED', 'An explicit initializer is required.', loc);
    if (type === 'list-string') {
        closed(value, ['kind', 'items'], [], loc);
        demand(value.kind === 'list', 'TYPE_MISMATCH', 'List initializer must be a list.', loc);
        array(value.items, 100000, 'List items');
        for (const v of value.items) {
            demand(object(v) && v.kind === 'string' && typeof v.value === 'string' && Object.keys(v).every(k => ['kind', 'value'].includes(k)), 'LIST_INITIAL_TYPE_UNSUPPORTED', 'Only explicit string list initializers are supported.', loc);
            cppString(v.value);
        }
        return;
    }
    closed(value, ['kind', 'value'], [], loc);
    demand(value.kind === type, 'TYPE_MISMATCH', 'Initializer kind does not match fixed type.', loc);
    if (type === 'number')
        numberCode(value.value, loc);
    else if (type === 'string')
        cppString(value.value);
    else
        demand(typeof value.value === 'boolean', 'TYPE_MISMATCH', 'Boolean initializer must be boolean.', loc);
}
export function rulesFor(node, procedures, trusted) {
    const base = (own(CORE_RULES, node.sourceOpcode) ? CORE_RULES[node.sourceOpcode] : null) || (own(LITERAL_RULES, node.sourceOpcode) ? LITERAL_RULES[node.sourceOpcode] : null) || trusted.get(node.sourceOpcode);
    demand(base, 'OPCODE_UNSUPPORTED', 'Opcode is not registered.', { nodeId: node.id, sourceOpcode: node.sourceOpcode });
    const rule = { ...base, inputs: { ...(base.inputs || {}) }, fields: { ...(base.fields || {}) } };
    if (node.sourceOpcode === 'control_if_else_special') {
        const value = node.fields.COUNT?.value;
        demand((Number.isInteger(value) && value >= 1 && value <= 32) || (typeof value === 'string' && /^(?:[1-9]|[12]\d|3[0-2])e?$/.test(value)), 'INVALID_MUTATION', 'Conditional count must be 1–32 in the source number/number-e form.', { nodeId: node.id });
        rule.fields.COUNT = {};
        const len = parseInt(value), lastElse = !String(value).includes('e');
        for (let i = 0; i < len; i++) {
            const suffix = i ? String(i + 1) : '';
            if (!(lastElse && i > 0 && i === len - 1))
                rule.inputs['CONDITION' + suffix] = { kind: 'value', types: ['boolean', 'number'], default: 'false' };
            rule.inputs['SUBSTACK' + suffix] = { kind: 'statement', types: [], default: 'empty' };
        }
    }
    if (['procedures_definition', 'procedures_call'].includes(node.sourceOpcode)) {
        const proc = procedures.get(node.procedureKey);
        demand(proc, 'PROCEDURE_UNKNOWN', 'Procedure node has no known procedure identity.', { nodeId: node.id });
        if (node.sourceOpcode === 'procedures_call')
            proc.arguments.forEach((arg, index) => { rule.inputs['ARG' + index] = { kind: 'value', types: [arg.type.id], default: null }; });
    }
    return rule;
}
export function validate(ir, trusted, limits) {
    // Reject non-JSON values before JSON.stringify could silently discard functions or coerce special objects.
    const pending = [ir], seen = new Set();
    while (pending.length) {
        const v = pending.pop();
        if (v === null || typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean')
            continue;
        demand(typeof v === 'object' && (Array.isArray(v) || Object.getPrototypeOf(v) === Object.prototype || Object.getPrototypeOf(v) === null), 'INVALID_IR', 'IR accepts JSON data only.');
        if (seen.has(v))
            continue;
        seen.add(v);
        const descriptors = Object.values(Object.getOwnPropertyDescriptors(v));
        demand(descriptors.every(d => Object.hasOwn(d, 'value')), 'INVALID_IR', 'IR cannot contain accessors.');
        for (const descriptor of descriptors)
            pending.push(descriptor.value);
    }
    let serialized;
    try {
        serialized = JSON.stringify(ir);
    }
    catch {
        fail('INVALID_IR', 'IR is not JSON serializable.');
    }
    demand(bytes(serialized).length <= limits.inputBytes, 'INPUT_BUDGET', 'IR exceeds the 5 MiB JSON budget.');
    ir = structuredClone(ir); // Own the graph before any async yield; retain finite numeric values such as -0.
    closed(ir, ['schemaVersion', 'source', 'board', 'scopes', 'symbols', 'nodes', 'procedures', 'roots', 'packages']);
    demand(ir.schemaVersion === 1, 'IR_VERSION_UNSUPPORTED', 'Unsupported IR schema.');
    closed(ir.source, ['documentId', 'editVersion', 'pageId', 'pageEditRevision', 'adapterId', 'definitionSetSha256']);
    for (const key of ['documentId', 'editVersion', 'pageEditRevision'])
        demand(Number.isSafeInteger(ir.source[key]) && ir.source[key] >= 0, 'INVALID_SNAPSHOT', 'Snapshot version must be a nonnegative safe integer.');
    demand(['page0', 'page1', 'page2', 'project'].includes(ir.source.pageId) && typeof ir.source.adapterId === 'string' && /^[a-f0-9]{64}$/.test(ir.source.definitionSetSha256), 'INVALID_SNAPSHOT', 'Invalid page/provenance identity.');
    closed(ir.board, ['sourceId', 'profileId', 'registryVersion']);
    const board = BOARDS[ir.board.sourceId];
    demand(board && ir.board.registryVersion === BOARD_REGISTRY_VERSION && ir.board.profileId === board.profileId, 'BOARD_UNSUPPORTED', 'Board/profile is not in the fixed C3 registry.');
    const scopes = unique(array(ir.scopes, limits.scopes, 'Scopes'), 'id', 'scope'), symbols = unique(array(ir.symbols, limits.symbols, 'Symbols'), 'key', 'symbol'), procedures = unique(array(ir.procedures, limits.procedures, 'Procedures'), 'key', 'procedure');
    demand(object(ir.nodes) && Object.keys(ir.nodes).length <= limits.nodes, 'IR_LIMIT', 'Node map exceeds budget.');
    const nodes = new Map(Object.entries(ir.nodes));
    for (const scope of scopes.values()) {
        closed(scope, ['id', 'parentId', 'ownerTargetId']);
        demand(scope.parentId === null || scopes.has(scope.parentId), 'SCOPE_UNKNOWN', 'Missing parent scope.');
        demand(scope.ownerTargetId === null || typeof scope.ownerTargetId === 'string', 'INVALID_SCOPE', 'Invalid target scope identity.');
    }
    function ancestor(parent, child) { let cursor = child, visited = new Set(); while (cursor !== null) {
        demand(!visited.has(cursor), 'SCOPE_CYCLE', 'Scope cycle.');
        visited.add(cursor);
        if (cursor === parent)
            return true;
        cursor = scopes.get(cursor)?.parentId ?? null;
    } return false; }
    for (const scope of scopes.values()) {
        const chain = new Set();
        let p = scope.id;
        while (p !== null) {
            demand(!chain.has(p), 'SCOPE_CYCLE', 'Scope cycle.');
            chain.add(p);
            p = scopes.get(p).parentId;
        }
    }
    const parameterKeys = new Set(), procedureScopes = new Map();
    for (const proc of procedures.values()) {
        closed(proc, ['key', 'scopeId', 'displayName', 'sourceProcCode', 'arguments', 'returnType', 'bodyId']);
        demand(scopes.has(proc.scopeId) && !procedureScopes.has(proc.scopeId), 'INVALID_PROCEDURE', 'Procedure requires a unique known scope.');
        procedureScopes.set(proc.scopeId, proc);
        demand(proc.returnType === null && typeof proc.displayName === 'string' && typeof proc.sourceProcCode === 'string', 'PROCEDURE_RETURN_UNSUPPORTED', 'C3 supports explicit void procedures only.');
        const placeholders = [...proc.sourceProcCode.matchAll(/%([snb])/g)].map(m => ({ s: 'string', n: 'number', b: 'boolean' })[m[1]]);
        demand(!/%(?![snb])/.test(proc.sourceProcCode) && placeholders.length === proc.arguments.length, 'PROCEDURE_SIGNATURE', 'Source placeholder signature mismatch.');
        array(proc.arguments, 256, 'Procedure arguments');
        proc.arguments.forEach((arg, i) => { closed(arg, ['symbolKey', 'type']); const type = typeId(arg.type, { symbolKey: arg.symbolKey }); demand(type !== 'list-string' && type === placeholders[i] && !parameterKeys.has(arg.symbolKey), 'PROCEDURE_SIGNATURE', 'Argument identity/type is invalid.', { symbolKey: arg.symbolKey }); parameterKeys.add(arg.symbolKey); const symbol = symbols.get(arg.symbolKey); demand(symbol && symbol.scopeId === proc.scopeId && symbol.type.id === type, 'PROCEDURE_SIGNATURE', 'Argument symbol does not match procedure scope/type.', { symbolKey: arg.symbolKey }); });
    }
    for (const scope of scopes.values())
        if (scope.parentId !== null)
            demand(!procedureScopes.has(scope.parentId), 'LOCAL_SCOPE_UNSUPPORTED', 'Block-local scope needs a reviewed declaration anchor; C3 supports target and procedure scopes.');
    for (const symbol of symbols.values()) {
        closed(symbol, ['key', 'scopeId', 'sourceVariableId', 'sourceTable', 'displayName', 'type', 'initialValue']);
        demand(scopes.has(symbol.scopeId), 'SCOPE_UNKNOWN', 'Symbol scope is missing.', { symbolKey: symbol.key });
        id(symbol.sourceVariableId);
        demand(typeof symbol.displayName === 'string' && ['variables', 'strings', 'mcvariables', 'lists', 'derived'].includes(symbol.sourceTable), 'INVALID_SYMBOL', 'Invalid symbol metadata.', { symbolKey: symbol.key });
        const type = typeId(symbol.type, { symbolKey: symbol.key });
        if (parameterKeys.has(symbol.key))
            demand(symbol.initialValue === null, 'PARAMETER_INITIALIZER', 'Procedure parameters must not acquire an initializer.', { symbolKey: symbol.key });
        else
            initial(symbol.initialValue, type, symbol.key);
    }
    const rules = new Map(), types = new Map();
    for (const [key, node] of nodes) {
        closed(node, ['id', 'sourceOpcode', 'reviewedRuleId', 'fields', 'inputs', 'nextId', 'scopeId'], ['symbolKey', 'procedureKey'], { nodeId: key });
        demand(node.id === key && scopes.has(node.scopeId), 'INVALID_NODE', 'Node key/id/scope mismatch.', { nodeId: key });
        id(key);
        demand(typeof node.sourceOpcode === 'string' && node.reviewedRuleId === `c3:${node.sourceOpcode}:v1`, 'RULE_ID_UNSUPPORTED', 'Node rule identity is not the fixed reviewed ABI.', { nodeId: key, sourceOpcode: node.sourceOpcode });
        demand(object(node.fields) && object(node.inputs), 'INVALID_NODE', 'Node fields/inputs must be objects.', { nodeId: key });
        const rule = rulesFor(node, procedures, trusted);
        rules.set(key, rule);
        if (rule.symbolKind || rule.argument) {
            const symbol = symbols.get(node.symbolKey);
            demand(symbol && ancestor(symbol.scopeId, node.scopeId), 'SYMBOL_UNKNOWN', 'Symbol is not visible in this scope.', { nodeId: key, symbolKey: node.symbolKey });
            if (rule.argument)
                demand(parameterKeys.has(symbol.key) && symbol.type.id === rule.type && symbol.scopeId === node.scopeId, 'ARGUMENT_TYPE', 'Argument reporter does not match a current procedure parameter.', { nodeId: key, symbolKey: symbol.key });
            else
                demand(rule.symbolKind === 'scalar' ? ['number', 'boolean'].includes(symbol.type.id) : symbol.type.id === rule.symbolKind, 'TYPE_MISMATCH', 'Data block does not match symbol type.', { nodeId: key, symbolKey: symbol.key });
        }
        let type = rule.type === 'symbol' ? symbols.get(node.symbolKey).type.id : rule.type;
        if (rule.literal) {
            const field = rule.literal === 'number' ? 'NUM' : rule.literal === 'string' ? 'TEXT' : 'VALUE';
            closed(node.fields, [field], [], { nodeId: key });
            closed(node.fields[field], ['value', 'sourceType'], [], { nodeId: key });
            const value = node.fields[field].value;
            if (rule.literal === 'number') {
                demand(typeof value === 'number' || typeof value === 'string' && (/^-?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(value) || value === ''), 'INVALID_LITERAL', 'Numeric field is not a finite decimal.', { nodeId: key });
                numberCode(value === '' ? 0 : Number(value), { nodeId: key });
            }
            else if (rule.literal === 'string')
                cppString(value);
            else
                demand(typeof value === 'boolean', 'INVALID_LITERAL', 'Boolean literal must be explicit.', { nodeId: key });
        }
        else {
            demand(Object.keys(node.fields).every(k => own(rule.fields, k)) && Object.keys(rule.fields).every(k => own(node.fields, k)), 'FIELD_ABI', 'Fields do not match the registered source ABI.', { nodeId: key });
            for (const [k, v] of Object.entries(node.fields)) {
                closed(v, ['value', 'sourceType'], [], { nodeId: key });
                demand(v.sourceType === null || typeof v.sourceType === 'string', 'FIELD_ABI', 'Field source type must be recorded or null.', { nodeId: key });
                if (rule.fields[k].values)
                    demand(rule.fields[k].values.includes(v.value), 'FIELD_ABI', 'Unknown field menu value.', { nodeId: key });
                if (rule.fields[k].type)
                    demand(typeof v.value === rule.fields[k].type && (typeof v.value !== 'number' || Number.isFinite(v.value)), 'FIELD_ABI', 'Field value does not match fixed trusted type.', { nodeId: key });
            }
        }
        types.set(key, type);
        demand(rule.kind === 'statement' || rule.kind === 'declaration' || node.nextId === null, 'REPORTER_NEXT', 'Reporter cannot own a next statement.', { nodeId: key });
        demand(Object.keys(node.inputs).every(k => own(rule.inputs, k)), 'INPUT_ABI', 'Unknown input name.', { nodeId: key });
        if (node.sourceOpcode === 'procedures_definition')
            demand(node.scopeId === procedures.get(node.procedureKey).scopeId && node.nextId === null, 'PROCEDURE_SIGNATURE', 'Definition scope/next mismatch.', { nodeId: key });
    }
    const incoming = new Map([...nodes.keys()].map(k => [k, 0])), edges = new Map([...nodes.keys()].map(k => [k, []]));
    function edge(from, to, statement) { if (to === null)
        return; demand(nodes.has(to), 'NODE_UNKNOWN', 'Graph reference is missing.', { nodeId: from }); edges.get(from)?.push(to); if (statement)
        incoming.set(to, incoming.get(to) + 1); }
    for (const [key, node] of nodes) {
        const rule = rules.get(key);
        if (node.nextId !== null) {
            demand(nodes.has(node.nextId) && rules.get(node.nextId).kind === 'statement' && nodes.get(node.nextId).scopeId === node.scopeId, 'STATEMENT_ABI', 'next must select a same-scope command.', { nodeId: key });
            edge(key, node.nextId, true);
        }
        for (const [name, abi] of Object.entries(rule.inputs)) {
            const input = node.inputs[name];
            if (!input) {
                demand(abi.default !== null, 'INPUT_REQUIRED', 'Input has no source-authorized default: ' + name, { nodeId: key });
                continue;
            }
            closed(input, ['valueId', 'shadowId', 'kind', 'expectedTypeIds'], [], { nodeId: key });
            demand(input.kind === abi.kind && Array.isArray(input.expectedTypeIds) && input.expectedTypeIds.every(t => own(TYPES, t)), 'INPUT_ABI', 'Input kind/type set differs from ABI.', { nodeId: key });
            const selected = input.valueId ?? input.shadowId;
            if (selected === null)
                demand(abi.default !== null, 'INPUT_REQUIRED', 'Required input is empty: ' + name, { nodeId: key });
            for (const target of new Set([input.valueId, input.shadowId].filter(v => v !== null))) {
                demand(nodes.has(target), 'NODE_UNKNOWN', 'Input graph reference is missing.', { nodeId: key });
                const targetRule = rules.get(target);
                demand(targetRule.kind === abi.kind && ancestor(nodes.get(target).scopeId, node.scopeId), 'INPUT_ABI', 'Input node kind/scope mismatch.', { nodeId: key });
                if (abi.kind === 'value')
                    demand(abi.types.includes(types.get(target)) && (!input.expectedTypeIds.length || input.expectedTypeIds.includes(types.get(target))), 'TYPE_MISMATCH', 'Input type does not satisfy the reviewed ABI.', { nodeId: key, sourceOpcode: node.sourceOpcode });
                edge(key, target, abi.kind === 'statement');
            }
        }
    }
    const roots = array(ir.roots, limits.nodes, 'Roots'), rootKeys = new Set(), orders = new Set(), procedureDefinitions = new Set();
    for (const root of roots) {
        closed(root, ['nodeId', 'phase', 'order']);
        demand(nodes.has(root.nodeId) && !rootKeys.has(root.nodeId) && Number.isSafeInteger(root.order) && root.order >= 0 && ['setup', 'loop', 'procedure', 'declaration'].includes(root.phase), 'ROOT_INVALID', 'Invalid/duplicate root.');
        rootKeys.add(root.nodeId);
        const orderKey = root.phase + ':' + root.order;
        demand(!orders.has(orderKey), 'ROOT_INVALID', 'Duplicate phase order.');
        orders.add(orderKey);
        const node = nodes.get(root.nodeId), rule = rules.get(root.nodeId);
        if (root.phase === 'procedure') {
            demand(node.sourceOpcode === 'procedures_definition' && !procedureDefinitions.has(node.procedureKey), 'PROCEDURE_SIGNATURE', 'Procedure root must own one definition.');
            procedureDefinitions.add(node.procedureKey);
        }
        else
            demand(rule.kind === (root.phase === 'declaration' ? 'declaration' : 'statement') && node.sourceOpcode !== 'procedures_definition' && !procedureScopes.has(node.scopeId), 'ROOT_INVALID', 'Root phase does not match its node.');
        incoming.set(root.nodeId, incoming.get(root.nodeId) + 1);
    }
    for (const proc of procedures.values()) {
        demand(procedureDefinitions.has(proc.key), 'PROCEDURE_SIGNATURE', 'Procedure has no unique definition root.');
        if (proc.bodyId !== null) {
            demand(nodes.has(proc.bodyId) && rules.get(proc.bodyId).kind === 'statement' && nodes.get(proc.bodyId).scopeId === proc.scopeId, 'PROCEDURE_SIGNATURE', 'Invalid procedure body.');
            incoming.set(proc.bodyId, incoming.get(proc.bodyId) + 1);
        }
    }
    const colors = new Map(), depths = new Map();
    for (const key of nodes.keys()) {
        if (colors.get(key) === 2)
            continue;
        const stack = [{ id: key, index: 0 }];
        colors.set(key, 1);
        while (stack.length) {
            demand(stack.length <= limits.depth, 'GRAPH_DEPTH_BUDGET', 'Graph nesting exceeds budget.', { nodeId: key });
            const frame = stack.at(-1), list = edges.get(frame.id);
            if (frame.index === list.length) {
                const depth = 1 + Math.max(0, ...list.map(k => depths.get(k)));
                demand(depth <= limits.depth, 'GRAPH_DEPTH_BUDGET', 'Graph path exceeds budget.', { nodeId: frame.id });
                depths.set(frame.id, depth);
                colors.set(frame.id, 2);
                stack.pop();
                continue;
            }
            const next = list[frame.index++];
            demand(colors.get(next) !== 1, 'GRAPH_CYCLE', 'Input/next graph contains a cycle.', { nodeId: next });
            if (colors.get(next) !== 2) {
                colors.set(next, 1);
                stack.push({ id: next, index: 0 });
            }
        }
    }
    for (const [key, rule] of rules)
        if (rule.kind !== 'value')
            demand(incoming.get(key) === 1, 'STATEMENT_OWNERSHIP', 'Statement must have exactly one owner.', { nodeId: key });
    array(ir.packages, 10000, 'Packages').forEach(p => { closed(p, ['sourceId', 'version', 'sourceSha256', 'reviewedRegistryId']); demand(typeof p.sourceId === 'string' && typeof p.reviewedRegistryId === 'string' && (p.version === null || typeof p.version === 'string') && (p.sourceSha256 === null || /^[a-f0-9]{64}$/.test(p.sourceSha256)), 'INVALID_PACKAGE', 'Invalid package provenance.'); });
    const freezePending = [ir];
    while (freezePending.length) {
        const value = freezePending.pop();
        if (value !== null && typeof value === 'object') {
            for (const child of Object.values(value))
                freezePending.push(child);
            Object.freeze(value);
        }
    }
    return { ir, board, scopes, symbols, procedures, nodes, rules, types, parameterKeys, procedureScopes, ancestor, roots: [...roots].sort((a, b) => a.order - b.order) };
}
