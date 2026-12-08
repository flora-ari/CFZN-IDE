"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CaseLibrary = exports.assetUnavailable = exports.libraryUnavailable = exports.CASE_LIBRARY = void 0;
exports.caseId = caseId;
exports.versionInput = versionInput;
const api_error_1 = require("../common/api-error");
const objects_1 = require("./objects");
const schema_1 = require("./schema");
exports.CASE_LIBRARY = Symbol('CASE_LIBRARY');
const libraryUnavailable = () => new api_error_1.ApiError(503, 'CASE_LIBRARY_UNAVAILABLE', 'The case library is unavailable.');
exports.libraryUnavailable = libraryUnavailable;
const assetUnavailable = () => new api_error_1.ApiError(503, 'CASE_ASSET_UNAVAILABLE', 'The case asset is unavailable.');
exports.assetUnavailable = assetUnavailable;
const notFound = () => new api_error_1.ApiError(404, 'CASE_NOT_FOUND', 'Case or variant not found.');
function caseId(value) {
    if (!schema_1.ID.test(value))
        throw (0, api_error_1.invalid)('Invalid case or variant ID.');
}
function versionInput(value, required = true) {
    if (value === undefined && !required)
        return undefined;
    if (typeof value !== 'string' || !schema_1.SHA.test(value))
        throw (0, api_error_1.invalid)('A valid catalog version is required.');
    return value;
}
class CaseLibrary {
    options;
    snapshot;
    loading;
    retryAt = 0;
    constructor(options = {}) {
        this.options = options;
    }
    async index(version) {
        if (!this.options.version || !schema_1.SHA.test(this.options.version) || !this.options.objects)
            throw (0, exports.libraryUnavailable)();
        if (version !== undefined && version !== this.options.version) {
            throw new api_error_1.ApiError(409, 'CASE_CATALOG_CHANGED', 'The case catalog changed. Refresh the catalog and select again.');
        }
        if (this.snapshot)
            return this.snapshot;
        if (!this.loading) {
            if (Date.now() < this.retryAt)
                throw (0, exports.libraryUnavailable)();
            this.loading = this.load().then((index) => (this.snapshot = index)).catch(() => {
                this.retryAt = Date.now() + 1000;
                throw (0, exports.libraryUnavailable)();
            }).finally(() => { this.loading = undefined; });
        }
        return this.loading;
    }
    async load() {
        const key = `cases/v1/catalogs/${this.options.version}.json`, objects = this.options.objects;
        const stat = await (0, objects_1.deadline)(objects.stat(key));
        if (!Number.isSafeInteger(stat.sizeBytes) || stat.sizeBytes < 1 || stat.sizeBytes > schema_1.MAX_INDEX_BYTES)
            throw (0, exports.libraryUnavailable)();
        const bytes = await (0, objects_1.readLimited)(await (0, objects_1.deadline)(objects.get(key)), schema_1.MAX_INDEX_BYTES);
        if (bytes.length !== stat.sizeBytes || (0, schema_1.digest)(bytes) !== this.options.version)
            throw (0, exports.libraryUnavailable)();
        return (0, schema_1.parseIndex)(JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes)));
    }
    async catalog() {
        const index = await this.index(), version = this.options.version;
        return { schemaVersion: 1, version, categories: index.categories,
            items: index.items.map((item) => (0, schema_1.publicItem)(item, version)) };
    }
    async explore(query) {
        const version = versionInput(query.v, false);
        const integer = (value, fallback, minimum, maximum = Number.MAX_SAFE_INTEGER) => {
            if (value === undefined)
                return fallback;
            if (typeof value !== 'string' || !/^(?:0|[1-9][0-9]*)$/.test(value))
                throw (0, api_error_1.invalid)('Invalid pagination parameter.');
            const result = Number(value);
            if (!Number.isSafeInteger(result) || result < minimum || result > maximum)
                throw (0, api_error_1.invalid)('Invalid pagination parameter.');
            return result;
        };
        const limit = integer(query.limit, 24, 1, 100), offset = integer(query.offset, 0, 0);
        if (query.category !== undefined && !schema_1.CATEGORIES.some((c) => c.id === query.category))
            throw (0, api_error_1.invalid)('Unknown case category.');
        const index = await this.index(version);
        const items = index.items.filter((item) => item.sources.some((s) => s.kind === 'scratch'
            && s.collections?.some((c) => c === 'explore' || c === 'popular'))
            && (query.category === undefined || item.categoryIds.includes(query.category)));
        return { schemaVersion: 1, version: this.options.version, total: items.length, limit, offset,
            nextOffset: offset < items.length && limit < items.length - offset ? offset + limit : null,
            items: items.slice(offset, offset + limit).map((item) => (0, schema_1.publicItem)(item, this.options.version)) };
    }
    async resource(id, version, variantId) {
        caseId(id);
        if (variantId !== undefined)
            caseId(variantId);
        const index = await this.index(version), item = index.items.find((item) => item.id === id);
        if (!item)
            throw notFound();
        if (variantId === undefined) {
            if (!item.cover)
                throw (0, exports.assetUnavailable)();
            return { asset: item.cover, fileName: undefined };
        }
        const variant = item.variants.find((v) => v.id === variantId);
        if (!variant)
            throw notFound();
        if (!variant.archive || variant.availability !== 'ready') {
            throw new api_error_1.ApiError(422, 'CASE_UNAVAILABLE', variant.unavailableReason ?? 'This case variant is unavailable.');
        }
        return { asset: variant.archive, fileName: variant.fileName };
    }
    get objects() { return this.options.objects; }
}
exports.CaseLibrary = CaseLibrary;
