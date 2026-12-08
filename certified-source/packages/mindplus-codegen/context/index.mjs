import { SourceMethods } from './source-methods.mjs';
import { invokeModule } from '../modules/index.mjs';
export const CODE_KEY_VERSION = 'ccraft-code-key-v1';
export const SOURCE_BOARDS = Object.freeze(['arduino', 'arduinonano', 'mega2560', 'leonardo', 'microbit', 'esp32', 'fireBeetleEsp32E', 'telloesp32', 'pico']);
export class SourceContextError extends Error {
    constructor(code, message, node) { super(message); this.code = code; this.node = node; }
}
const encode = s => new TextEncoder().encode(s), frozen = v => { if (v && typeof v === 'object') {
    Object.values(v).forEach(frozen);
    Object.freeze(v);
} return v; };
const integerKey = k => /^(?:0|[1-9]\d*)$/.test(k) && Number(k) < 4294967295 && String(Number(k)) === k;
const sectionMethods = [['prompts', 'getPromptsCode'], ['labels', 'getLableCode'], ['include', 'getIncludeCode'], ['define', 'getDefineCode'], ['variables', 'getVariableCode'], ['declarations', 'getFuncDeclarationCode'], ['threadDeclarations', 'getThreadDeclarationCode'], ['constants', 'getConstantCode'], ['objects', 'getObjectCode'], ['setup', 'getSetupCode'], ['loop', 'getLoopCode'], ['threads', 'getThreadCode'], ['custom', 'getCustomFuncCode'], ['events', 'getEventFuncCode'], ['constantFunctions', 'getConstantFunctionCode']];
export class SourceContext extends SourceMethods {
    constructor({ snapshot, sourceBoard, namespace = { kind: 'builtin' }, hostProfileId = null, limits = {} } = {}) {
        super();
        if (!snapshot || !['documentId', 'editVersion', 'pageEditRevision'].every(k => Number.isSafeInteger(snapshot[k]) && snapshot[k] >= 0) || !['page0', 'page1', 'page2', 'project'].includes(snapshot.pageId))
            throw new SourceContextError('SNAPSHOT_INVALID', 'A captured numeric snapshot is required.');
        if (!SOURCE_BOARDS.includes(sourceBoard))
            throw new SourceContextError('SOURCE_BOARD_UNSUPPORTED', 'Unknown reviewed source board.');
        if (hostProfileId !== null && (typeof hostProfileId !== 'string' || !hostProfileId || hostProfileId.length > 256))
            throw new SourceContextError('HOST_PROFILE_INVALID', 'Host profile is optional provenance, not source board capability.');
        this.hostProfileId = hostProfileId;
        this.snapshot = frozen(structuredClone(snapshot));
        this.sourceBoard = sourceBoard;
        this.board = sourceBoard === 'fireBeetleEsp32E' ? 'firebeetleesp32e' : sourceBoard;
        this.namespace = this.validNamespace(namespace);
        this.budgets = { entryBytes: 1024 ** 2, outputBytes: 8 * 1024 ** 2, intermediateBytes: 32 * 1024 ** 2 };
        for (const [k, v] of Object.entries(limits)) {
            if (!Object.hasOwn(this.budgets, k) || !Number.isSafeInteger(v) || v <= 0 || v > this.budgets[k])
                throw new SourceContextError('BUDGET_INVALID', 'Limits may only lower fixed budgets.');
            this.budgets[k] = v;
        }
        this.keyOrder = new Map();
        this.stack = [];
        this.frame = null;
        this.intermediate = 0;
        this.diagnostics = [];
        this.failed = false;
        this.logs = [];
        this.moduleState = this.record();
        for (const k of ['include', 'constant', 'newTask', 'constantFunction', 'userCustomFunction', 'variableList', 'thread', 'function', 'variable', 'object', 'funcDeclaration', 'array', 'comment', 'defineCode', 'objPromptValue', 'mqttTopicEventIndex', 'bitBoardMap'])
            this[k] = this.record();
        this.currentHeader = '';
        this.threadNames = [];
        this.events = [];
        this.errPrompts = [];
        this.helpPrompts = [];
        this.codeLable = ['MindPlus', this.getBoardName(sourceBoard), ''];
        this.currentCode = null;
        this.opcodeList = [];
        this.blockidList = [];
        this.bitBoardList = [];
        this.ChartWidgetID = 1;
        this.mqttEventIndex = { Topic_0: 0, Topic_1: 0, Topic_2: 0, Topic_3: 0, Topic_4: 0 };
        this.thirdexAuthor = namespace.kind === 'third-party' ? namespace.author : '';
        this.thirdexId = namespace.kind === 'third-party' ? namespace.extensionId : '';
        this.thread.main = this.newThread();
        Object.assign(this, { ORDER_ATOMIC: 0, ORDER_UNARY_POSTFIX: 1, ORDER_UNARY_PREFIX: 2, ORDER_MULTIPLICATIVE: 3, ORDER_ADDITIVE: 4, ORDER_SHIFT: 5, ORDER_RELATIONAL: 6, ORDER_EQUALITY: 7, ORDER_BITWISE_AND: 8, ORDER_BITWISE_XOR: 9, ORDER_BITWISE_OR: 10, ORDER_LOGICAL_AND: 11, ORDER_LOGICAL_OR: 12, ORDER_CONDITIONAL: 13, ORDER_ASSIGNMENT: 14, ORDER_NONE: 99 });
    }
    validNamespace(ns) { if (ns?.kind === 'builtin')
        return frozen({ kind: 'builtin' }); if (ns?.kind !== 'third-party' || typeof ns.author !== 'string' || !ns.author || typeof ns.extensionId !== 'string' || !ns.extensionId)
        throw new SourceContextError('NAMESPACE_INVALID', 'Third party identity requires author and extensionId.'); return frozen({ kind: ns.kind, author: ns.author, extensionId: ns.extensionId }); }
    record() { return new Proxy(Object.create(null), { ownKeys: target => Reflect.ownKeys(target).sort((a, b) => { const x = this.keyOrder.get(a) ?? a, y = this.keyOrder.get(b) ?? b, xi = typeof x === 'string' && integerKey(x), yi = typeof y === 'string' && integerKey(y); return xi && yi ? Number(x) - Number(y) : xi ? -1 : yi ? 1 : 0; }) }); }
    newThread() { return { setupCode: [], loopCode: [], setupInitCode: this.record(), setupTopCode: this.record() }; }
    getCodeId(id) { if (!['string', 'number'].includes(typeof id) || String(id).includes('\0'))
        this.raise('CODE_ID_INVALID', 'Code ID must be a string/number.'); const raw = String(id), n = this.namespace, key = n.kind === 'builtin' ? raw : JSON.stringify([CODE_KEY_VERSION, n.author, n.extensionId, raw]); this.keyOrder.set(key, n.kind === 'builtin' ? raw : n.author + n.extensionId + raw); return key; }
    raise(code, message) { this.failed = true; const e = new SourceContextError(code, message, this.frame); this.diagnostics.push({ severity: 'error', code, message, ...(this.frame || {}) }); throw e; }
    getFormatMessage(message, args = []) { let text = message.default; if (typeof text !== 'string')
        this.raise('MESSAGE_INVALID', 'Source default message missing.'); args.forEach((a, i) => { text = text.replaceAll('%' + (i + 1), String(a)); }); return text; }
    enterHeader({ id, kind }) {
        if (typeof id !== 'string' || !id || !['main', 'event', 'custom', 'thread'].includes(kind) || kind === 'main' && id !== 'main')
            this.raise('HEADER_INVALID', 'Header requires explicit validated id/kind.');
        if (kind === 'thread' && !/^[A-Za-z_]\w*$/.test(id))
            this.raise('HEADER_INVALID', 'Thread name must be a C++ identifier.');
        const old = this.function[id];
        if (old && old.type !== kind)
            this.raise('HEADER_CONFLICT', 'Header kind cannot change.');
        if (kind === 'event' || kind === 'custom') {
            if (!old)
                this.function[id] = { func: '', code: [], type: kind };
        }
        if (kind === 'thread' && !this.threadNames.includes(id)) {
            this.threadNames.push(id);
            this.thread[id] = this.newThread();
        }
        const handle = Object.freeze({});
        this.stack.push({ handle, id, kind, previous: this.currentHeader });
        this.currentHeader = id;
        return handle;
    }
    leaveHeader(handle) { const top = this.stack.at(-1); if (!top || top.handle !== handle)
        this.raise('HEADER_HANDLE_INVALID', 'Header handle is foreign, stale or out of order.'); this.stack.pop(); this.currentHeader = top.previous; }
    beginNode(node) { if (!node || typeof node.nodeId !== 'string' || !node.nodeId)
        this.raise('NODE_INVALID', 'Source node identity is required.'); this.frame = { nodeId: node.nodeId, ...(node.sourceOpcode ? { sourceOpcode: node.sourceOpcode } : {}) }; this.currentCode = null; this.consumed = false; }
    readCode() { return this.currentCode === null ? null : structuredClone(this.currentCode); }
    callModule(registryId, method, block, parameters, node) { this.beginNode(node); const prior = this.namespace, author = this.thirdexAuthor, id = this.thirdexId; this.namespace = frozen({ kind: 'builtin' }); this.thirdexAuthor = ''; this.thirdexId = ''; try {
        const returnValue = invokeModule(registryId, 'instance', method, this, [block, parameters]);
        return { returnValue, code: this.readCode() };
    }
    catch (e) {
        if (e instanceof SourceContextError)
            throw e;
        this.raise(e.code || 'MODULE_CALL_FAILED', e.message);
    }
    finally {
        this.namespace = prior;
        this.thirdexAuthor = author;
        this.thirdexId = id;
    } }
    appendCurrentCode(phase) {
        const top = this.stack.at(-1);
        if (!top || this.currentHeader !== top.id)
            this.raise('HEADER_REQUIRED', 'Driver must enter a validated header before assigning code.');
        if (this.consumed)
            this.raise('CODE_ALREADY_CONSUMED', 'Node output already assigned.');
        if (Array.isArray(this.currentCode))
            this.raise('REPORTER_AS_STATEMENT', 'Reporter tuple cannot be appended as a statement.');
        const code = this.currentCode ?? '';
        if (typeof code !== 'string')
            this.raise('CODE_INVALID', 'Statement code must be a string.');
        if (phase === 'body' && ['event', 'custom'].includes(top.kind))
            this.function[top.id].code.push(code);
        else if (['setup', 'loop'].includes(phase) && ['main', 'thread'].includes(top.kind))
            this.thread[top.kind === 'main' ? 'main' : top.id][phase === 'setup' ? 'setupCode' : 'loopCode'].push(code);
        else
            this.raise('ROOT_PHASE_INVALID', 'Header and root phase do not match.');
        this.consumed = true;
    }
    account(value) { let text; try {
        text = typeof value === 'string' ? value : JSON.stringify(value);
    }
    catch {
        this.raise('SOURCE_STATE_INVALID', 'Collector state is not serializable.');
    } this.intermediate += text ? encode(text).length : 0; if (this.intermediate > this.budgets.intermediateBytes)
        this.raise('INTERMEDIATE_BUDGET', 'Intermediate generated text exceeds budget.'); }
    finishSections() {
        if (this.failed)
            return frozen({ ok: false, sections: [], fragments: [], text: '', dependencies: [], diagnostics: structuredClone(this.diagnostics) });
        try {
            if (this.stack.length)
                this.raise('HEADER_UNCLOSED', 'All driver header handles must be closed before finish.');
            const sections = [];
            for (const [kind, method] of sectionMethods) {
                const text = this[method]();
                if (typeof text !== 'string')
                    this.raise('SOURCE_OUTPUT_INVALID', 'Source section must be a string.');
                sections.push({ kind, text });
            }
            const text = sections.map(s => s.text).join('');
            if (encode(text).length > this.budgets.entryBytes)
                this.raise('ENTRY_BUDGET', 'Entry exceeds generated text budget.');
            if (encode(text).length > this.budgets.outputBytes)
                this.raise('OUTPUT_BUDGET', 'Total output exceeds generated text budget.');
            const dependencies = [...new Set([...text.matchAll(/#\s*include\s*[<"]([^>"]+)[>"]/g)].map(m => m[1]))].map(header => ({ header, resolution: 'unresolved' }));
            const fragments = [];
            for (const log of this.logs) {
                if (!log.nodeId)
                    continue;
                let at = log.code ? text.indexOf(log.code) : -1;
                const unique = at >= 0 && text.indexOf(log.code, at + log.code.length) < 0;
                fragments.push({ nodeId: log.nodeId, sourceOpcode: log.sourceOpcode, operation: log.operation, startUtf16: unique ? at : 0, endUtf16: unique ? at + log.code.length : text.length, exact: unique });
            }
            return frozen({ ok: true, snapshot: structuredClone(this.snapshot), sourceBoard: this.sourceBoard, hostProfileId: this.hostProfileId, sections, fragments, text, dependencies, diagnostics: structuredClone(this.diagnostics) });
        }
        catch (e) {
            if (!(e instanceof SourceContextError)) {
                try {
                    this.raise('SOURCE_OUTPUT_INVALID', 'Original collector state cannot produce complete sections.');
                }
                catch { }
            }
            return frozen({ ok: false, sections: [], fragments: [], text: '', dependencies: [], diagnostics: structuredClone(this.diagnostics) });
        }
    }
}
// Wrap original calls for explicit invalid-boundary diagnostics and bounded work, without changing valid return values.
for (const name of Object.getOwnPropertyNames(SourceMethods.prototype).filter(n => n !== 'constructor' && n !== 'getBoardName')) {
    const original = SourceMethods.prototype[name];
    Object.defineProperty(SourceContext.prototype, name, { value: function (...args) {
            try {
                if (this.failed)
                    throw new SourceContextError('CONTEXT_FAILED', 'Generation already failed.', this.frame);
                if (['addEvent', 'addUserCustomFunction'].includes(name) && !this.function[this.currentHeader])
                    this.raise('HEADER_REQUIRED', 'Source event/procedure container is not entered.');
                const value = original.apply(this, args);
                if (name.startsWith('add') || name === 'pushArray') {
                    this.account(args);
                    this.logs.push({ ...this.frame, operation: name, code: typeof args[1] === 'string' ? args[1] : name === 'addCode' && typeof args[0] === 'string' ? args[0] : '' });
                }
                else if (name === 'getArray')
                    this.account(value.code);
                return value;
            }
            catch (e) {
                if (e instanceof SourceContextError)
                    throw e;
                this.raise('SOURCE_CALL_INVALID', 'Invalid source collector call: ' + name);
            }
        }, configurable: true, writable: true });
}
export function createSourceContext(options) { return new SourceContext(options); }
