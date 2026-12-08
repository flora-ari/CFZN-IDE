import { BOARD_REGISTRY_VERSION } from '../index.mjs';
export function builder(board = 'arduino') {
    const profile = { arduino: 'uno-avr', esp32: 'esp32-4mb-dio', fireBeetleEsp32E: 'firebeetle-esp32e-4mb' }[board];
    let counter = 0, order = 0;
    const ir = { schemaVersion: 1, source: { documentId: 1, editVersion: 0, pageId: 'page1', pageEditRevision: 0, adapterId: 'ccraft-c3-fixed-fixture', definitionSetSha256: '1'.repeat(64) }, board: { sourceId: board, profileId: profile, registryVersion: BOARD_REGISTRY_VERSION }, scopes: [{ id: 'global', parentId: null, ownerTargetId: null }], symbols: [], nodes: {}, procedures: [], roots: [], packages: [] };
    const api = { ir,
        scope(id, parentId = 'global', ownerTargetId = null) { ir.scopes.push({ id, parentId, ownerTargetId }); return id; },
        symbol(key, type, initialValue, scopeId = 'global', displayName = key) { ir.symbols.push({ key, scopeId, sourceVariableId: key, sourceTable: type === 'string' ? 'strings' : type === 'list-string' ? 'lists' : 'variables', displayName, type: { id: type }, initialValue }); return key; },
        node(sourceOpcode, config = {}) { const id = config.id || 'node' + ++counter; ir.nodes[id] = { id, sourceOpcode, reviewedRuleId: `c3:${sourceOpcode}:v1`, fields: {}, inputs: {}, nextId: null, scopeId: 'global', ...config }; return id; },
        number(value, scopeId = 'global') { return api.node('math_number', { scopeId, fields: { NUM: { value, sourceType: null } } }); },
        text(value, scopeId = 'global') { return api.node('text', { scopeId, fields: { TEXT: { value, sourceType: null } } }); },
        boolean(value, scopeId = 'global') { return api.node('literal_boolean', { scopeId, fields: { VALUE: { value, sourceType: null } } }); },
        input(id, kind = 'value', shadowId = null) { return { valueId: id, shadowId, kind, expectedTypeIds: [] }; },
        root(nodeId, phase = 'loop') { ir.roots.push({ nodeId, phase, order: order++ }); return nodeId; },
    };
    return api;
}
export function counterIR() {
    const b = builder();
    b.symbol('counter', 'number', { kind: 'number', value: 0 }, 'global', '计数器');
    const setup = b.node('data_setvariableto', { symbolKey: 'counter', inputs: { VALUE: b.input(b.number(1)) } });
    b.root(setup, 'setup');
    const increment = b.node('data_changevariableby', { symbolKey: 'counter', inputs: { VALUE: b.input(b.number(1)) } }), wait = b.node('control_wait', { inputs: { DURATION: b.input(b.number('0.1')) } });
    b.ir.nodes[increment].nextId = wait;
    b.root(increment);
    return b.ir;
}
