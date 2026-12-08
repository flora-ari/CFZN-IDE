"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CasesController = void 0;
const common_1 = require("@nestjs/common");
const node_crypto_1 = require("node:crypto");
const node_stream_1 = require("node:stream");
const promises_1 = require("node:stream/promises");
const api_error_1 = require("../common/api-error");
const library_1 = require("./library");
const objects_1 = require("./objects");
function queryFields(query, fields) {
    if (Object.keys(query).some((key) => !fields.includes(key)))
        throw (0, api_error_1.invalid)('Unknown case query parameter.');
}
function headers(response, etag, cache = 'no-store') {
    response.set({ 'Cache-Control': cache, ETag: '"' + etag + '"', 'X-Content-Type-Options': 'nosniff' });
}
function matches(request, version) {
    return request.get('if-none-match')?.split(',').some((s) => s.trim() === '*' || s.trim().replace(/^W\//, '') === '"' + version + '"') ?? false;
}
let CasesController = class CasesController {
    library;
    constructor(library) {
        this.library = library;
    }
    async catalog(query, request, response) {
        response.set('Cache-Control', 'no-store');
        queryFields(query, []);
        const catalog = await this.library.catalog();
        headers(response, catalog.version, 'no-cache');
        if (matches(request, catalog.version))
            return response.status(304).end();
        return response.json(catalog);
    }
    async explore(query, response) {
        response.set({ 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
        queryFields(query, ['limit', 'offset', 'category', 'v']);
        return response.json(await this.library.explore(query));
    }
    async cover(id, query, response) {
        return this.resource(id, query, response);
    }
    async project(id, variantId, query, response) {
        return this.resource(id, query, response, variantId);
    }
    async resource(id, query, response, variantId) {
        response.set({ 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
        queryFields(query, ['v']);
        const { asset, fileName } = await this.library.resource(id, (0, library_1.versionInput)(query.v), variantId);
        let source;
        try {
            const stat = await (0, objects_1.deadline)(this.library.objects.stat(asset.key));
            if (stat.sizeBytes !== asset.sizeBytes)
                throw (0, library_1.assetUnavailable)();
            source = await (0, objects_1.deadline)(this.library.objects.get(asset.key));
        }
        catch {
            throw (0, library_1.assetUnavailable)();
        }
        if (response.destroyed) {
            source.destroy();
            return;
        }
        headers(response, asset.sha256);
        response.set({ 'Content-Type': asset.contentType, 'Content-Length': String(asset.sizeBytes) });
        if (fileName) {
            // Extension and ASCII fallback follow the actual archive format, never a user path.
            const extension = asset.key.endsWith('.sb3') ? 'sb3' : 'ob';
            const name = fileName.replace(/\.[^.]*$/, '') + '.' + extension;
            const encoded = encodeURIComponent(name).replace(/[!'()*]/g, (c) => '%' + c.charCodeAt(0).toString(16).toUpperCase());
            response.set('Content-Disposition', `attachment; filename="case.${extension}"; filename*=UTF-8''${encoded}`);
        }
        let size = 0, last;
        const hash = (0, node_crypto_1.createHash)('sha256');
        // Hold only the last stream chunk: a digest failure cannot complete Content-Length.
        const verify = new node_stream_1.Transform({
            transform(chunk, _encoding, done) {
                size += chunk.length;
                if (size > asset.sizeBytes)
                    return done((0, library_1.assetUnavailable)());
                hash.update(chunk);
                if (last)
                    this.push(last);
                last = chunk;
                done();
            },
            flush(done) {
                if (size !== asset.sizeBytes || hash.digest('hex') !== asset.sha256)
                    return done((0, library_1.assetUnavailable)());
                if (last)
                    this.push(last);
                done();
            },
        });
        const timer = setTimeout(() => source.destroy((0, library_1.assetUnavailable)()), 15000);
        const activity = () => timer.refresh();
        source.on('data', activity);
        try {
            await (0, promises_1.pipeline)(source, verify, response);
        }
        catch {
            response.destroy();
        }
        finally {
            clearTimeout(timer);
            source.off('data', activity);
            source.destroy();
        }
    }
};
exports.CasesController = CasesController;
__decorate([
    (0, common_1.Get)('cases'),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Req)()),
    __param(2, (0, common_1.Res)())
], CasesController.prototype, "catalog", null);
__decorate([
    (0, common_1.Get)('explore/projects'),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Res)())
], CasesController.prototype, "explore", null);
__decorate([
    (0, common_1.Get)('cases/:id/cover'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Query)()),
    __param(2, (0, common_1.Res)())
], CasesController.prototype, "cover", null);
__decorate([
    (0, common_1.Get)('cases/:id/variants/:variantId/project'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Param)('variantId')),
    __param(2, (0, common_1.Query)()),
    __param(3, (0, common_1.Res)())
], CasesController.prototype, "project", null);
exports.CasesController = CasesController = __decorate([
    (0, common_1.Controller)(),
    __param(0, (0, common_1.Inject)(library_1.CASE_LIBRARY))
], CasesController);
