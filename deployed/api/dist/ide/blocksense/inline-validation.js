"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.validInlineCancel = void 0;
exports.validInlineRequest = validInlineRequest;
exports.validInlineEvent = validInlineEvent;
const node_crypto_1 = require("node:crypto");
const schema_1 = require("./schema");
const inline_request_schema_json_1 = __importDefault(require("./inline-request.schema.json"));
const inline_cancel_schema_json_1 = __importDefault(require("./inline-cancel.schema.json"));
const inline_event_schema_json_1 = __importDefault(require("./inline-event.schema.json"));
const inline_contract_1 = require("./inline-contract");
const hash = (text) => (0, node_crypto_1.createHash)('sha256').update(text).digest('hex');
function validInlineRequest(value) {
    if (!(0, schema_1.matchesSchema)(value, inline_request_schema_json_1.default))
        return false;
    const input = value, { document, relatedSnippets } = input.context;
    if (Buffer.byteLength(document.text) > 128 * 1024 || hash(document.text) !== document.sourceHash ||
        hash((0, schema_1.canonicalJson)(input.context)) !== input.snapshot.contextHash)
        return false;
    const { line, character, offset } = document.cursor;
    if (offset > document.text.length)
        return false;
    const lines = document.text.split('\n');
    const lineText = line < lines.length - 1 ? lines[line]?.replace(/\r$/, '') : lines[line];
    if (line >= lines.length || character > lineText.length ||
        lines.slice(0, line).reduce((sum, text) => sum + text.length + 1, 0) + character !== offset)
        return false;
    if (offset > 0 && offset < document.text.length &&
        ((/[\uD800-\uDBFF]/.test(document.text[offset - 1]) && /[\uDC00-\uDFFF]/.test(document.text[offset])) ||
            (document.text[offset - 1] === '\r' && document.text[offset] === '\n')))
        return false;
    const seen = new Set([document.uri]);
    let total = 0;
    for (const snippet of relatedSnippets) {
        const size = Buffer.byteLength(snippet.text);
        total += size;
        if (seen.has(snippet.uri) || size > 4096 || total > 16384 || hash(snippet.text) !== snippet.contentHash)
            return false;
        seen.add(snippet.uri);
    }
    return true;
}
const validInlineCancel = (value) => (0, schema_1.matchesSchema)(value, inline_cancel_schema_json_1.default);
exports.validInlineCancel = validInlineCancel;
function validInlineEvent(value, input) {
    if (!(0, schema_1.matchesSchema)(value, inline_event_schema_json_1.default))
        return false;
    const frame = value;
    if (frame.data.requestId !== input.requestId)
        return false;
    if ('snapshot' in frame.data && (0, schema_1.canonicalJson)(frame.data.snapshot) !== (0, schema_1.canonicalJson)(input.snapshot))
        return false;
    if (frame.event === 'candidate') {
        const c = frame.data.candidate, doc = input.context.document;
        const limits = inline_contract_1.INLINE_PROFILE_LIMITS[input.trigger.kind === 'idle' ? 'idle' : 'interactive'];
        if (c.range.startOffset !== doc.cursor.offset || c.range.endOffset !== doc.cursor.offset ||
            c.sourceHash !== doc.sourceHash || c.modelEpoch !== doc.modelEpoch || c.modelVersion !== doc.modelVersion ||
            c.text.length > limits.maxUnits || Buffer.byteLength(c.text) > limits.maxBytes ||
            c.text.split('\n').length > limits.maxLines || /[\x00-\x08\x0b-\x1f\x7f\u2028\u2029]/.test(c.text))
            return false;
    }
    return true;
}
