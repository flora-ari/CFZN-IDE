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
exports.ProjectsController = exports.HealthController = void 0;
exports.mediaType = mediaType;
exports.onlyName = onlyName;
exports.attachmentName = attachmentName;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const api_error_1 = require("../common/api-error");
const config_1 = require("../config");
const project_archive_validator_1 = require("./project-archive.validator");
const project_input_1 = require("./project-input");
const project_store_1 = require("./project-store");
function mediaType(request) {
    return request.get('content-type')?.split(';', 1)[0].trim().toLowerCase();
}
function onlyName(body) {
    if (!body || typeof body !== 'object' || Array.isArray(body) || Object.keys(body).some((key) => key !== 'name')) {
        throw (0, api_error_1.invalid)('Provide a single name field.', 'name');
    }
    return (0, project_input_1.projectName)(body.name);
}
function setRevision(response, project) {
    response.set({ ETag: `"${project.revision}"`, 'Cache-Control': 'no-store' });
}
function attachmentName(name) {
    const safeName = Buffer.from(name.replace(/[/\\]/g, '_'), 'utf8').toString('utf8');
    const encoded = encodeURIComponent(`${safeName}.ob`).replace(/[!'()*]/g, (char) => `%${char.charCodeAt(0).toString(16).toUpperCase()}`);
    return `attachment; filename="project.ob"; filename*=UTF-8''${encoded}`;
}
let HealthController = class HealthController {
    health() {
        return { status: 'ok', storage: 'local', auth: 'none' };
    }
};
exports.HealthController = HealthController;
__decorate([
    (0, common_1.Get)()
], HealthController.prototype, "health", null);
exports.HealthController = HealthController = __decorate([
    (0, common_1.Controller)('health')
], HealthController);
let ProjectsController = class ProjectsController {
    store;
    constructor(store) {
        this.store = store;
    }
    async list() {
        return { items: await this.store.list() };
    }
    async create(request, body, file, response) {
        if (mediaType(request) !== 'multipart/form-data')
            throw (0, api_error_1.unsupportedMedia)('Use multipart/form-data to create a project.');
        const name = onlyName(body);
        if (!file)
            throw (0, api_error_1.invalid)('The multipart file field is required.', 'file');
        await (0, project_archive_validator_1.validateProjectArchive)(file.buffer);
        const project = await this.store.create(name, file.buffer);
        setRevision(response, project);
        response.set('Location', `/api/v1/projects/${project.id}`);
        return { project };
    }
    async read(id, response) {
        const project = await this.store.read((0, project_input_1.projectId)(id));
        setRevision(response, project);
        return { project };
    }
    async rename(id, ifMatch, request, body, response) {
        const key = (0, project_input_1.projectId)(id);
        const revision = (0, project_input_1.revisionHeader)(ifMatch, true);
        if (mediaType(request) !== 'application/json')
            throw (0, api_error_1.unsupportedMedia)('Use application/json to rename a project.');
        const project = await this.store.rename(key, revision, onlyName(body));
        setRevision(response, project);
        return { project };
    }
    async delete(id, ifMatch) {
        await this.store.delete((0, project_input_1.projectId)(id), (0, project_input_1.revisionHeader)(ifMatch, true));
    }
    async readContent(id, ifMatch, response) {
        const { project, archive } = await this.store.readContent((0, project_input_1.projectId)(id), (0, project_input_1.revisionHeader)(ifMatch, false));
        setRevision(response, project);
        response.status(200).set({
            'Content-Type': config_1.OPENBLOCK_MEDIA_TYPE,
            'Content-Disposition': attachmentName(project.name),
            'Content-Length': String(archive.length),
        }).end(archive);
    }
    async replaceContent(id, ifMatch, request, body, response) {
        const key = (0, project_input_1.projectId)(id);
        const revision = (0, project_input_1.revisionHeader)(ifMatch, true);
        const media = mediaType(request);
        if (media !== config_1.BINARY_MEDIA_TYPE && media !== config_1.OPENBLOCK_MEDIA_TYPE) {
            throw (0, api_error_1.unsupportedMedia)(`Use ${config_1.BINARY_MEDIA_TYPE} or ${config_1.OPENBLOCK_MEDIA_TYPE} to upload project content.`);
        }
        const archive = Buffer.isBuffer(body) ? body : Buffer.alloc(0);
        await (0, project_archive_validator_1.validateProjectArchive)(archive);
        const project = await this.store.replaceContent(key, revision, archive);
        setRevision(response, project);
        return { project };
    }
};
exports.ProjectsController = ProjectsController;
__decorate([
    (0, common_1.Get)()
], ProjectsController.prototype, "list", null);
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('file', {
        // Busboy marks the file truncated when it reaches fileSize, so permit the inclusive maximum.
        limits: { fileSize: config_1.MAX_ARCHIVE_BYTES + 1, files: 1, fields: 1, fieldSize: 2048 },
    })),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.UploadedFile)()),
    __param(3, (0, common_1.Res)({ passthrough: true }))
], ProjectsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Res)({ passthrough: true }))
], ProjectsController.prototype, "read", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Headers)('if-match')),
    __param(2, (0, common_1.Req)()),
    __param(3, (0, common_1.Body)()),
    __param(4, (0, common_1.Res)({ passthrough: true }))
], ProjectsController.prototype, "rename", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(204),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Headers)('if-match'))
], ProjectsController.prototype, "delete", null);
__decorate([
    (0, common_1.Get)(':id/content'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Headers)('if-match')),
    __param(2, (0, common_1.Res)())
], ProjectsController.prototype, "readContent", null);
__decorate([
    (0, common_1.Put)(':id/content'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Headers)('if-match')),
    __param(2, (0, common_1.Req)()),
    __param(3, (0, common_1.Body)()),
    __param(4, (0, common_1.Res)({ passthrough: true }))
], ProjectsController.prototype, "replaceContent", null);
exports.ProjectsController = ProjectsController = __decorate([
    (0, common_1.Controller)('projects'),
    __param(0, (0, common_1.Inject)(project_store_1.PROJECT_STORE))
], ProjectsController);
