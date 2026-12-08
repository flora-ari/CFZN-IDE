"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MINDPLUS_DOCUMENT_ENTRY = void 0;
exports.documentJson = documentJson;
exports.validateMindplusDocument = validateMindplusDocument;
exports.assertDocumentSourcePreserved = assertDocumentSourcePreserved;
const node_crypto_1 = require("node:crypto");
const api_error_1 = require("../common/api-error");
const mindplus_document_schema_json_1 = __importDefault(require("./mindplus-document.schema.json"));
exports.MINDPLUS_DOCUMENT_ENTRY = 'cfzn/mindplus/document.json';
const MiB = 1024 ** 2;
const hash = (value) => (0, node_crypto_1.createHash)('sha256').update(value).digest('hex');
const object = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const fail = (message, path = exports.MINDPLUS_DOCUMENT_ENTRY) => {
    throw new api_error_1.ApiError(422, 'INVALID_MINDPLUS_DOCUMENT', message, { path });
};
const limit = (valid, message) => { if (!valid)
    throw (0, api_error_1.tooLarge)(message); };
const requireThat = (valid, message, path) => { if (!valid)
    fail(message, path); };
/** Duplicate keys and ambiguous metadata must not be accepted by JSON.parse's last-key-wins rule. */
function documentJson(bytes, path) {
    let text;
    try {
        text = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
    }
    catch {
        return fail('Document JSON is not valid UTF-8.', path);
    }
    let p = 0;
    const ws = () => { while (p < text.length && /[\x20\t\r\n]/.test(text[p]))
        p++; };
    const string = () => {
        const begin = p++;
        while (p < text.length) {
            const c = text[p++];
            if (c === '\\') {
                p++;
                continue;
            }
            if (c === '"')
                return JSON.parse(text.slice(begin, p));
        }
        throw new Error('unterminated string');
    };
    const frames = [];
    const value = () => {
        ws();
        if (text[p] === '{') {
            p++;
            frames.push({ kind: 'object', state: 'first-key', keys: new Set() });
            return;
        }
        if (text[p] === '[') {
            p++;
            frames.push({ kind: 'array', state: 'first-value' });
            return;
        }
        if (text[p] === '"') {
            string();
            return;
        }
        const begin = p;
        while (p < text.length && !/[\x20\t\r\n,\]}]/.test(text[p]))
            p++;
        if (!/^(?:null|true|false|-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?)$/.test(text.slice(begin, p)))
            throw new Error('JSON value');
    };
    try {
        value();
        while (frames.length) {
            const frame = frames[frames.length - 1];
            ws();
            if (frame.kind === 'object' && ['first-key', 'key'].includes(frame.state)) {
                if (frame.state === 'first-key' && text[p] === '}') {
                    p++;
                    frames.pop();
                    continue;
                }
                if (text[p] !== '"')
                    throw new Error('object key');
                const key = string();
                if (frame.keys.has(key))
                    throw new Error('duplicate JSON key');
                frame.keys.add(key);
                ws();
                if (text[p++] !== ':')
                    throw new Error('colon');
                frame.state = 'comma';
                value();
                continue;
            }
            if (frame.kind === 'array' && ['first-value', 'value'].includes(frame.state)) {
                if (frame.state === 'first-value' && text[p] === ']') {
                    p++;
                    frames.pop();
                    continue;
                }
                frame.state = 'comma';
                value();
                continue;
            }
            const next = text[p++];
            if (next === (frame.kind === 'object' ? '}' : ']')) {
                frames.pop();
                continue;
            }
            if (next !== ',')
                throw new Error('container separator');
            frame.state = frame.kind === 'object' ? 'key' : 'value';
        }
        ws();
        if (p !== text.length)
            throw new Error('trailing JSON');
        return JSON.parse(text);
    }
    catch {
        return fail('Document JSON is invalid or contains duplicate keys.', path);
    }
}
function shape(value, rule, path) {
    const root = mindplus_document_schema_json_1.default;
    if (rule.$ref)
        return shape(value, root.$defs[rule.$ref.split('/').at(-1)], path);
    if (rule.anyOf)
        return shape(value, rule.anyOf.find((r) => (r.type === 'null') === (value === null)), path);
    if (rule.enum)
        requireThat(rule.enum.includes(value), 'Unknown document enum value.', path);
    if (rule.type === 'null')
        requireThat(value === null, 'Expected null.', path);
    if (rule.type === 'object') {
        requireThat(object(value), 'Expected a document object.', path);
        const v = value, keys = Object.keys(v);
        requireThat(rule.required.every((k) => Object.hasOwn(v, k)) && keys.every(k => Object.hasOwn(rule.properties, k)), 'Missing or unknown document field.', path);
        for (const k of keys)
            shape(v[k], rule.properties[k], `${path}/${k}`);
    }
    if (rule.type === 'array') {
        requireThat(Array.isArray(value), 'Expected a document array.', path);
        const v = value;
        limit(v.length <= rule.maxItems, 'Document array exceeds its item limit.');
        requireThat(v.length >= (rule.minItems ?? 0), 'Document array is empty.', path);
        if (rule.uniqueItems)
            requireThat(new Set(v.map(x => JSON.stringify(x))).size === v.length, 'Duplicate document array value.', path);
        v.forEach((x, i) => shape(x, rule.items, `${path}/${i}`));
    }
    if (rule.type === 'integer')
        requireThat(Number.isSafeInteger(value) && value >= rule.minimum && value <= rule.maximum, 'Expected a bounded nonnegative integer.', path);
    if (rule.type === 'string') {
        requireThat(typeof value === 'string', 'Expected a document string.', path);
        const v = value;
        requireThat(!v.includes('\0') && v.length >= (rule.minLength ?? 0), 'Empty or NUL-containing document string.', path);
        limit(v.length <= (rule.maxLength ?? Infinity) && Buffer.byteLength(v) <= (rule['x-maxUtf8Bytes'] ?? Infinity), 'Document string exceeds its byte limit.');
        if (rule.pattern)
            requireThat(new RegExp(rule.pattern).test(v), 'Invalid document identifier or digest.', path);
    }
}
function safePath(path, storage = false, directory = false) {
    requireThat(typeof path === 'string' && !!path && Buffer.byteLength(path) <= (storage ? 240 : 1024), 'Invalid document path.', path);
    requireThat(!/[\\:\x00-\x1f\x7f]/.test(path) && !path.startsWith('/'), 'Unsafe document path.', path);
    if (directory) {
        requireThat(path.endsWith('/'), 'Directory path must end in /.', path);
        path = path.slice(0, -1);
    }
    requireThat(path.split('/').every(p => p && p !== '.' && p !== '..'), 'Unsafe document path segment.', path);
    if (storage)
        requireThat(/^[A-Za-z0-9._/-]+$/.test(path), 'Storage paths must use generated ASCII names.', path);
    return path.normalize('NFC');
}
function unique(values, key, message) {
    const result = new Map();
    for (const v of values) {
        const k = key(v);
        requireThat(!result.has(k), message, k);
        result.set(k, v);
    }
    return result;
}
function stable(value) {
    if (Array.isArray(value))
        return `[${value.map(stable).join(',')}]`;
    if (object(value))
        return `{${Object.keys(value).sort().map(k => JSON.stringify(k) + ':' + stable(value[k])).join(',')}}`;
    return JSON.stringify(value);
}
function valueKind(value) {
    return Array.isArray(value) ? 'list' : ['number', 'string', 'boolean'].includes(typeof value) ? typeof value : 'other';
}
async function validateMindplusDocument(archive) {
    const member = archive.members.get(exports.MINDPLUS_DOCUMENT_ENTRY);
    if (!member)
        return undefined;
    limit(member.sizeBytes <= 5 * MiB, 'Mind+ document manifest exceeds 5 MiB.');
    const d = documentJson(await archive.read(exports.MINDPLUS_DOCUMENT_ENTRY, 5 * MiB), exports.MINDPLUS_DOCUMENT_ENTRY);
    if (object(d) && (d.schemaVersion !== 1 || d.engineId !== 'mindplus-document'))
        throw new api_error_1.ApiError(422, 'DOCUMENT_VERSION_UNSUPPORTED', 'Unsupported Mind+ document engine or schema version.');
    if (object(d) && Array.isArray(d.pages) && d.pages.some((p) => object(p?.canonical) && p.canonical.kind !== 'openblock-v1'))
        throw new api_error_1.ApiError(422, 'DOCUMENT_VERSION_UNSUPPORTED', 'Unsupported canonical document kind.');
    shape(d, mindplus_document_schema_json_1.default, exports.MINDPLUS_DOCUMENT_ENTRY);
    limit(archive.members.size <= 40000, 'Too many document ZIP entries.');
    const actualFiles = [...archive.members.values()].filter(e => !e.directory);
    limit(actualFiles.length <= 20000, 'Too many document files.');
    const actualNames = new Map();
    for (const e of archive.members.values()) {
        const n = safePath(e.path, false, e.directory);
        requireThat(!e.link && (!e.directory || e.sizeBytes === 0) && !actualNames.has(n), 'Link, nonempty directory or colliding document entry.', e.path);
        actualNames.set(n, e.directory);
    }
    for (const name of actualNames.keys()) {
        const parts = name.split('/');
        parts.pop();
        while (parts.length) {
            requireThat(actualNames.get(parts.join('/')) !== false, 'A document file is used as a directory.', name);
            parts.pop();
        }
    }
    const files = unique(d.files, f => f.id, 'Duplicate document file id.');
    const physical = new Map();
    let metadataBytes = member.sizeBytes;
    const metadataRoles = new Set(['source-project', 'source-config', 'canonical-project', 'editor-metadata']);
    for (const f of files.values()) {
        requireThat(f.id === `sha256:${f.sha256}`, 'File id does not match its digest.');
        if (f.roles.some((r) => metadataRoles.has(r)))
            metadataBytes += f.sizeBytes;
        if (f.roles.includes('canonical-project') || f.roles.includes('source-project'))
            limit(f.sizeBytes <= 5 * MiB, 'Document project JSON exceeds 5 MiB.');
        if (f.roles.includes('source-config'))
            limit(f.sizeBytes <= MiB, 'Source config exceeds 1 MiB.');
        if (f.roles.includes('editor-metadata'))
            limit(f.sizeBytes <= 6 * MiB + 4096, 'Editor metadata exceeds its limit.');
        for (const path of [f.storagePath, ...f.aliases]) {
            const key = safePath(path, true);
            requireThat(path !== exports.MINDPLUS_DOCUMENT_ENTRY && !physical.has(key), 'Duplicate or reserved physical file path.', path);
            const e = archive.members.get(path);
            requireThat(e && !e.directory && e.sizeBytes === f.sizeBytes && e.sha256 === f.sha256, 'Document file size/digest does not match its entry.', path);
            physical.set(key, f.id);
        }
    }
    limit(metadataBytes <= 48 * MiB, 'Document metadata exceeds 48 MiB.');
    requireThat(actualFiles.length === physical.size + 1 && actualFiles.every(e => e.path === exports.MINDPLUS_DOCUMENT_ENTRY || physical.has(e.path.normalize('NFC'))), 'The document file table is not complete.');
    const file = (id, role) => {
        const f = files.get(id);
        requireThat(f && (!role || f.roles.includes(role)), 'Missing document file reference or role.', id);
        return f;
    };
    const bindings = (list) => {
        const map = unique(list, b => safePath(b.path), 'Duplicate logical resource path.');
        for (const b of map.values())
            file(b.fileId);
        return map;
    };
    const jsonCache = new Map();
    const json = async (id, role, max) => {
        const f = file(id, role);
        limit(f.sizeBytes <= max, 'Document JSON exceeds its role limit.');
        if (!jsonCache.has(id)) {
            const b = await archive.read(f.storagePath, max);
            requireThat(b.length === f.sizeBytes && hash(b) === f.sha256, 'Document JSON identity changed while reading.', f.storagePath);
            const value = documentJson(b, f.storagePath);
            requireThat(object(value), 'Document JSON must be an object.', f.storagePath);
            jsonCache.set(id, value);
        }
        return jsonCache.get(id);
    };
    const source = d.source;
    requireThat(!/[\/\\]/.test(source.fileName) && !['.', '..'].includes(source.fileName) && !/^[A-Za-z]:/.test(source.fileName), 'Source filename must be a basename.');
    const sourceEntries = bindings(source.entries);
    const sourceDirs = unique(source.directories, p => safePath(p, false, true), 'Duplicate source directory.');
    for (const p of sourceDirs.keys())
        requireThat(!sourceEntries.has(p), 'Source file/directory collision.', p);
    for (const p of [...sourceEntries.keys(), ...sourceDirs.keys()]) {
        const parts = p.split('/');
        parts.pop();
        while (parts.length) {
            requireThat(!sourceEntries.has(parts.join('/')), 'Source file is used as directory.', p);
            parts.pop();
        }
    }
    requireThat(sourceEntries.get('project.json')?.fileId === source.projectFileId, 'Raw source project entry mismatch.');
    const rawRoot = await json(source.projectFileId, 'source-project', 5 * MiB);
    let config;
    if (source.container === 'mpcode-single') {
        requireThat(source.family === 'mindplus2' && source.format === 'mpcode' && source.configFileId !== null, 'Inconsistent mpcode source identity.');
        requireThat(sourceEntries.get('config.json')?.fileId === source.configFileId, 'Raw config entry mismatch.');
        config = await json(source.configFileId, 'source-config', MiB);
        requireThat(object(config.appInfo) && typeof config.appInfo.id === 'string' && !!config.appInfo.id, 'Invalid source appInfo.');
    }
    else
        requireThat(source.family === 'mindplus1' && ['mp', 'sb3'].includes(source.format) && source.configFileId === null, 'Inconsistent legacy source identity.');
    const pageIds = source.container === 'legacy-paged' ? ['page0', 'page1', 'page2'].filter(id => Object.hasOwn(rawRoot, id)) : ['project'];
    requireThat(pageIds.length && d.pages.length === pageIds.length && d.pages.every((p, i) => p.id === pageIds[i]), 'Source page set/order is not preserved.');
    const originalActive = source.container === 'legacy-paged' ? pageIds.find(id => id === `page${rawRoot.pageIndex}`) ?? null : 'project';
    requireThat(source.originalActivePageId === originalActive, 'Original active page identity mismatch.');
    const packages = unique(d.packages, p => p.id, 'Duplicate package id.');
    for (const p of packages.values()) {
        const members = bindings(p.files);
        if (p.origin === 'reference')
            requireThat(p.files.length === 0 && p.contentSha256 === null, 'Reference package must not contain files or a content hash.');
        else {
            requireThat(p.files.length && p.contentSha256 !== null, 'Embedded package has no contents.');
            const tuples = [...members.values()].sort((a, b) => Buffer.compare(Buffer.from(a.path), Buffer.from(b.path))).map(b => [b.path, file(b.fileId).sha256, file(b.fileId).sizeBytes]);
            requireThat(hash(JSON.stringify(tuples)) === p.contentSha256, 'Embedded package content digest mismatch.', p.id);
        }
    }
    const packageRefs = (ids) => {
        const seen = new Set();
        for (const id of ids) {
            const p = packages.get(id);
            requireThat(p, 'Missing package reference.', id);
            const k = `${p.sourceId}\0${p.language ?? ''}`;
            requireThat(!seen.has(k), 'Conflicting package namespace.', id);
            seen.add(k);
        }
    };
    const activePaths = new Map();
    let canonicalBytes = 0;
    for (const page of d.pages) {
        const raw = source.container === 'legacy-paged' ? rawRoot[page.id] : rawRoot;
        requireThat(object(raw) && page.raw.projectFileId === source.projectFileId && page.raw.jsonPointer === (source.container === 'legacy-paged' ? '/' + page.id : ''), 'Raw page pointer does not select its source page.', page.id);
        packageRefs(page.packageIds);
        const declarations = [...(Array.isArray(raw.extensions) ? raw.extensions : []), ...(Array.isArray(raw.thirdExtensions) ? raw.thirdExtensions : [])];
        const declaredIds = new Set(declarations.filter(x => typeof x === 'string'));
        requireThat(declarations.every(x => typeof x === 'string') && page.packageIds.every((id) => declaredIds.has(packages.get(id).sourceId)) && [...declaredIds].every(id => page.packageIds.some((key) => packages.get(key).sourceId === id)), 'Raw package declarations are not preserved.', page.id);
        if (config)
            requireThat(page.mode.sourceMode === config.appInfo.id, 'Source mode does not match mpcode appInfo.', page.id);
        if (page.canonical === null) {
            requireThat(page.migration.state === 'raw-only' && page.migration.adapterId === null && page.migration.adapterVersion === null && page.migration.definitionSetSha256 === null && page.migration.steps.length === 0 && page.editRevision === 0, 'Invalid raw-only page state.', page.id);
            checkMedia(raw, sourceEntries, page.id, true);
            if (page.variableTypes !== null)
                checkVariables(page, raw, undefined);
            continue;
        }
        requireThat(page.migration.state === 'canonical' && page.migration.adapterId !== null && page.migration.adapterVersion !== null && page.migration.definitionSetSha256 !== null && page.variableTypes !== null, 'Canonical page lacks migration/type metadata.', page.id);
        requireThat(['realtime', 'cpp'].includes(page.mode.kind), 'Canonical v1 page has an unsupported mode.', page.id);
        packageRefs(page.canonical.packageIds);
        const project = await json(page.canonical.projectFileId, 'canonical-project', 5 * MiB);
        canonicalBytes += file(page.canonical.projectFileId).sizeBytes;
        requireThat(project.programMode === (page.mode.kind === 'cpp' ? 'upload' : 'realtime') && Array.isArray(project.targets), 'Canonical project mode/targets mismatch.', page.id);
        const editor = await json(page.canonical.editorFileId, 'editor-metadata', 6 * MiB + 4096);
        requireThat(editor.version === 1 && ['generated', 'manual'].includes(editor.codeMode) && (editor.manualSource === undefined || typeof editor.manualSource === 'string') && (editor.codeMode !== 'manual' || typeof editor.manualSource === 'string'), 'Invalid canonical editor metadata.', page.id);
        if (editor.manualSource !== undefined)
            limit(Buffer.byteLength(editor.manualSource) <= MiB, 'Manual source exceeds 1 MiB.');
        const resources = bindings(page.canonical.bindings);
        for (const b of resources.values())
            requireThat(b.path !== 'project.json' && b.path !== 'cfzn/editor.json' && !b.path.startsWith('cfzn/mindplus/'), 'Reserved canonical resource path.', b.path);
        checkMedia(project, resources, page.id);
        checkMedia(raw, sourceEntries, page.id, true);
        checkVariables(page, raw, project);
        if (page.id === d.activePageId) {
            activePaths.set('project.json', page.canonical.projectFileId);
            activePaths.set('cfzn/editor.json', page.canonical.editorFileId);
            for (const b of resources.values())
                activePaths.set(b.path, b.fileId);
        }
    }
    limit(canonicalBytes <= 15 * MiB, 'Canonical page JSON exceeds 15 MiB cumulatively.');
    requireThat(activePaths.has('project.json'), 'Active page is not a canonical page.');
    for (const [path, id] of activePaths)
        requireThat(physical.get(path.normalize('NFC')) === id, 'Active root projection does not match its canonical snapshot.', path);
    for (const f of files.values())
        for (const path of f.aliases)
            requireThat(activePaths.get(path) === f.id, 'An alias is not required by the active page.', path);
    return { sourceFingerprint: hash(stable(source)) };
}
function checkMedia(project, bindings, path, raw = false) {
    if (!raw)
        requireThat(Array.isArray(project.targets), 'Page targets must be an array.', path);
    const asset = (value) => {
        // An unactivated raw page is opaque. Only recognized media descriptors are interpreted.
        if (raw && (!object(value) || !(typeof value.md5ext === 'string' && value.md5ext ||
            typeof value.assetId === 'string' && value.assetId && typeof value.dataFormat === 'string' && value.dataFormat)))
            return;
        requireThat(object(value), 'Invalid page media descriptor.', path);
        const filename = value.md5ext || (value.assetId && value.dataFormat && `${value.assetId}.${value.dataFormat}`);
        requireThat(typeof filename === 'string' && bindings.has(safePath(filename)), 'Page media is missing its exact binding.', path);
        if (value.textLayerMD5)
            requireThat(typeof value.textLayerMD5 === 'string' && bindings.has(safePath(value.textLayerMD5)), 'Missing text layer binding.', path);
    };
    for (const t of Array.isArray(project.targets) ? project.targets : []) {
        if (raw && !object(t))
            continue;
        requireThat(object(t), 'Invalid page target.', path);
        for (const kind of ['costumes', 'sounds'])
            if (t[kind] !== undefined) {
                if (raw && !Array.isArray(t[kind]))
                    continue;
                requireThat(Array.isArray(t[kind]), 'Invalid page media collection.', path);
                t[kind].forEach(asset);
            }
    }
    if (project.assets !== undefined && (!raw || Array.isArray(project.assets))) {
        requireThat(Array.isArray(project.assets), 'Invalid page asset collection.', path);
        project.assets.forEach(asset);
    }
}
function checkVariables(page, raw, canonical) {
    const sources = new Set(), destinations = new Set();
    const expected = (project, source) => {
        const result = new Set();
        if (!project)
            return result;
        requireThat(Array.isArray(project.targets), 'Variable page lacks targets.', page.id);
        project.targets.forEach((t, i) => {
            for (const table of source ? ['variables', 'strings', 'mcvariables', 'lists'] : ['variables', 'lists']) {
                if (t[table] === undefined)
                    continue;
                requireThat(object(t[table]), 'Invalid variable table.', page.id);
                for (const id of Object.keys(t[table]))
                    result.add(`${i}\0${source ? table : table === 'lists' ? 'list' : 'scalar'}\0${id}`);
            }
        });
        return result;
    };
    const es = expected(raw, true), ec = expected(canonical, false);
    for (const v of page.variableTypes) {
        requireThat(v.source !== null || v.canonical !== null, 'Variable type has no source or canonical endpoint.', page.id);
        if (v.source !== null) {
            const a = v.source, key = `${a.targetIndex}\0${a.table}\0${a.variableId}`;
            requireThat(es.has(key) && !sources.has(key), 'Invalid or duplicate source variable anchor.', page.id);
            sources.add(key);
            const item = raw.targets[a.targetIndex][a.table][a.variableId];
            requireThat(Array.isArray(item) && item.length >= 2 && a.valueKind === valueKind(item[1]), 'Source variable initial type mismatch.', page.id);
            requireThat(a.declaredType === (typeof item[2] === 'string' ? item[2] : null), 'Source declared variable type mismatch.', page.id);
        }
        if (v.canonical !== null) {
            const a = v.canonical, key = `${a.targetIndex}\0${a.kind}\0${a.variableId}`;
            requireThat(canonical && ec.has(key) && !destinations.has(key), 'Invalid or duplicate canonical variable anchor.', page.id);
            destinations.add(key);
        }
    }
    requireThat(es.size === sources.size && ec.size === destinations.size, 'Variable type table does not cover its page.', page.id);
}
function assertDocumentSourcePreserved(previous, next) {
    if (previous && (!next || previous.sourceFingerprint !== next.sourceFingerprint))
        throw new api_error_1.ApiError(409, 'DOCUMENT_DOWNGRADE_BLOCKED', 'Keep the complete Mind+ document and its original source, or save as a new project.');
}
