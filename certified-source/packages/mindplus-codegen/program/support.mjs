export class ProgramError extends Error {
    constructor(code, message, location = {}) { super(message); this.diagnostic = { severity: 'error', code, message, ...location }; }
}
export const fail = (code, message, location) => { throw new ProgramError(code, message, location); };
export const bytes = value => new TextEncoder().encode(value);
export const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);
export function demand(valid, code, message, location) { if (!valid)
    fail(code, message, location); }
export async function digest(text) {
    demand(globalThis.crypto?.subtle, 'CRYPTO_UNAVAILABLE', 'SHA-256 capability is required.');
    const value = await globalThis.crypto.subtle.digest('SHA-256', bytes(text));
    return [...new Uint8Array(value)].map(x => x.toString(16).padStart(2, '0')).join('');
}
export function cppString(value) {
    demand(typeof value === 'string', 'TYPE_MISMATCH', 'Expected an explicit string value.');
    let out = '"';
    for (let i = 0; i < value.length; i++) {
        const n = value.charCodeAt(i), c = value[i];
        if (n >= 0xd800 && n <= 0xdbff) {
            const next = value.charCodeAt(++i);
            demand(next >= 0xdc00 && next <= 0xdfff, 'INVALID_UNICODE', 'Unpaired string surrogate.');
            out += c + value[i];
        }
        else if (n >= 0xdc00 && n <= 0xdfff)
            fail('INVALID_UNICODE', 'Unpaired string surrogate.');
        else if (c === '"' || c === '\\')
            out += '\\' + c;
        else if (n < 32 || n === 127)
            out += '\\' + n.toString(8).padStart(3, '0');
        else
            out += c;
    }
    return out + '"';
}
export function numberCode(value, location) {
    demand(typeof value === 'number' && Number.isFinite(value) && Number.isFinite(Math.fround(value)), 'NUMBER_RANGE_UNSUPPORTED', 'Number must be finite and representable by the fixed float type.', location);
    return Object.is(value, -0) ? '-0.0' : String(value);
}
export function logicalPath(path) {
    demand(typeof path === 'string' && path && bytes(path).length <= 1024 && !/[\\:\x00-\x1f\x7f]/.test(path) && !path.startsWith('/') && path.split('/').every(p => p && p !== '.' && p !== '..'), 'INVALID_FILE_PATH', 'Unsafe output file path.');
    return path.normalize('NFC');
}
export function fragment(text, spans = []) { return { text: String(text), spans }; }
export function joinFragments(items, separator = '\n') {
    let text = '', spans = [];
    for (const item of items) {
        if (!item.text)
            continue;
        if (text)
            text += separator;
        const offset = text.length;
        text += item.text;
        for (const span of item.spans)
            spans.push({ ...span, startUtf16: span.startUtf16 + offset, endUtf16: span.endUtf16 + offset });
    }
    return { text, spans };
}
export function attributed(node, text, children = []) {
    const spans = [{ nodeId: node.id, sourceOpcode: node.sourceOpcode, startUtf16: 0, endUtf16: text.length, exact: true }], used = new Map();
    for (const child of children) {
        if (!child.text)
            continue;
        let at = text.indexOf(child.text, used.get(child.text) || 0);
        const word = c => !!c && /[A-Za-z0-9_.]/.test(c);
        if (at >= 0 && (text.indexOf(child.text, at + child.text.length) !== -1 || word(child.text[0]) && word(text[at - 1]) || word(child.text.at(-1)) && word(text[at + child.text.length])))
            at = -1;
        if (at >= 0)
            used.set(child.text, at + child.text.length);
        for (const span of child.spans)
            spans.push({ ...span, startUtf16: at >= 0 ? at + span.startUtf16 : 0, endUtf16: at >= 0 ? at + span.endUtf16 : text.length, exact: span.exact && at >= 0 });
    }
    return { text, spans };
}
/** Original 586 valueToCode: equal priorities are parenthesized except 0 and 99. */
export function parentheses(result, requested = 1) {
    const { code, order } = result;
    demand(Number.isFinite(order) && Number.isFinite(requested), 'INVALID_PRECEDENCE', 'Expression precedence is missing.');
    if (code !== '' && requested <= order && !(requested === order && (order === 0 || order === 99))) {
        return { ...result, code: '(' + code + ')', fragment: { text: '(' + result.fragment.text + ')', spans: result.fragment.spans.map(s => ({ ...s, startUtf16: s.startUtf16 + 1, endUtf16: s.endUtf16 + 1 })) } };
    }
    return result;
}
/** Original addInclude/addSetupMainTop: first writer wins; coverage replaces even with empty text. */
export class Sections {
    constructor() { this.includes = new Map(); this.setupTop = new Map(); this.files = new Map(); }
    register(table, id, code, coverage = false) { demand(typeof id === 'string' && typeof code === 'string', 'INVALID_SECTION', 'Section id/code must be strings.'); if (coverage || !table.has(id)) {
        table.set(id, code);
        return true;
    } return false; }
    addInclude(id, code, coverage = false) { return this.register(this.includes, id, code, coverage); }
    addSetupMainTop(id, code, coverage = false) { return this.register(this.setupTop, id, code, coverage); }
    addFile(path, language, content) { const normalized = logicalPath(path); demand(!this.files.has(normalized) && path !== 'sketch.ino' && ['cpp', 'header'].includes(language) && typeof content === 'string', 'FILE_CONFLICT', 'Duplicate/reserved output path or unsupported language.'); this.files.set(normalized, { path, language, content }); }
    includeCode() { return [...this.includes.values()].filter(Boolean).sort((a, b) => a.length - b.length).join('\n'); }
}
