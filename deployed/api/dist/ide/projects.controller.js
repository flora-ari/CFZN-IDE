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
exports.IdeProjectsController = exports.IdeHealthController = exports.IDE_PROJECTS = void 0;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const promises_1 = require("node:stream/promises");
const api_error_1 = require("../common/api-error");
const config_1 = require("../config");
const project_archive_validator_1 = require("../projects/project-archive.validator");
const project_input_1 = require("../projects/project-input");
const projects_controller_1 = require("../projects/projects.controller");
const auth_controller_1 = require("./auth.controller");
const config_2 = require("./config");
exports.IDE_PROJECTS = Symbol('IDE_PROJECTS');
function owner(response) {
    return response.locals.idePrincipal.owner;
}
function revision(value, required) {
    try {
        return required ? (0, project_input_1.revisionHeader)(value, true) : (0, project_input_1.revisionHeader)(value, false);
    }
    catch (error) {
        if (value === undefined)
            throw error;
        throw new api_error_1.ApiError(400, 'INVALID_IF_MATCH', 'If-Match must contain a single quoted positive revision.');
    }
}
function etag(response, value) {
    response.set('ETag', '"' + value + '"');
}
let IdeHealthController = class IdeHealthController {
    projects;
    constructor(projects) {
        this.projects = projects;
    }
    health() {
        return this.projects.health();
    }
};
exports.IdeHealthController = IdeHealthController;
__decorate([
    (0, common_1.Get)()
], IdeHealthController.prototype, "health", null);
exports.IdeHealthController = IdeHealthController = __decorate([
    (0, common_1.Controller)('health'),
    __param(0, (0, common_1.Inject)(exports.IDE_PROJECTS))
], IdeHealthController);
let IdeProjectsController = class IdeProjectsController {
    projects;
    config;
    constructor(projects, config) {
        this.projects = projects;
        this.config = config;
    }
    list(response) {
        return { items: this.projects.list(owner(response)) };
    }
    async create(request, body, file, response) {
        if ((0, projects_controller_1.mediaType)(request) !== 'multipart/form-data')
            throw (0, api_error_1.unsupportedMedia)('Use multipart/form-data to create a project.');
        if (!file)
            throw (0, api_error_1.invalid)('The multipart file field is required.', 'file');
        const name = (0, projects_controller_1.onlyName)(body);
        await this.validate(file.buffer);
        const project = await this.projects.create(owner(response), name, file.buffer);
        etag(response, project.revision);
        response.set('Location', '/api/v1/projects/' + project.id);
        return { project };
    }
    read(id, response) {
        const project = this.projects.read(owner(response), id);
        etag(response, project.revision);
        return { project };
    }
    async rename(id, ifMatch, request, body, response) {
        if ((0, projects_controller_1.mediaType)(request) !== 'application/json')
            throw (0, api_error_1.unsupportedMedia)('Use application/json to rename a project.');
        const project = await this.projects.rename(owner(response), id, revision(ifMatch, false), (0, projects_controller_1.onlyName)(body));
        etag(response, project.revision);
        return { project };
    }
    async delete(id, ifMatch, response) {
        await this.projects.delete(owner(response), id, revision(ifMatch, false));
    }
    async content(id, ifMatch, response) {
        const { project, archive } = await this.projects.readContent(owner(response), id, revision(ifMatch, false));
        etag(response, project.revision);
        response.status(200).set({
            'Content-Type': config_1.OPENBLOCK_MEDIA_TYPE,
            'Content-Disposition': (0, projects_controller_1.attachmentName)(project.name),
            'Content-Length': String(project.size),
            'X-Content-Type-Options': 'nosniff',
        });
        await (0, promises_1.pipeline)(archive, response);
    }
    async replace(id, ifMatch, request, body, response) {
        const expected = revision(ifMatch, true);
        const media = (0, projects_controller_1.mediaType)(request);
        if (media !== config_1.OPENBLOCK_MEDIA_TYPE && media !== config_1.BINARY_MEDIA_TYPE) {
            throw (0, api_error_1.unsupportedMedia)('Use ' + config_1.OPENBLOCK_MEDIA_TYPE + ' to upload project content.');
        }
        const archive = Buffer.isBuffer(body) ? body : Buffer.alloc(0);
        await this.validate(archive);
        const project = await this.projects.replace(owner(response), id, expected, archive);
        etag(response, project.revision);
        return { project };
    }
    async validate(archive) {
        if (archive.length === 0)
            throw new api_error_1.ApiError(400, 'EMPTY_PROJECT', 'The project archive is empty.');
        await (0, project_archive_validator_1.validateProjectArchive)(archive, this.config.maxBytes);
    }
};
exports.IdeProjectsController = IdeProjectsController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Res)({ passthrough: true }))
], IdeProjectsController.prototype, "list", null);
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('file', {
        limits: { fileSize: config_2.MAX_IDE_ARCHIVE_BYTES + 1, files: 1, fields: 1, fieldSize: 2048 },
    })),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.UploadedFile)()),
    __param(3, (0, common_1.Res)({ passthrough: true }))
], IdeProjectsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Res)({ passthrough: true }))
], IdeProjectsController.prototype, "read", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Headers)('if-match')),
    __param(2, (0, common_1.Req)()),
    __param(3, (0, common_1.Body)()),
    __param(4, (0, common_1.Res)({ passthrough: true }))
], IdeProjectsController.prototype, "rename", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(204),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Headers)('if-match')),
    __param(2, (0, common_1.Res)({ passthrough: true }))
], IdeProjectsController.prototype, "delete", null);
__decorate([
    (0, common_1.Get)(':id/content'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Headers)('if-match')),
    __param(2, (0, common_1.Res)())
], IdeProjectsController.prototype, "content", null);
__decorate([
    (0, common_1.Put)(':id/content'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Headers)('if-match')),
    __param(2, (0, common_1.Req)()),
    __param(3, (0, common_1.Body)()),
    __param(4, (0, common_1.Res)({ passthrough: true }))
], IdeProjectsController.prototype, "replace", null);
exports.IdeProjectsController = IdeProjectsController = __decorate([
    (0, common_1.Controller)('projects'),
    __param(0, (0, common_1.Inject)(exports.IDE_PROJECTS)),
    __param(1, (0, common_1.Inject)(auth_controller_1.IDE_CONFIG))
], IdeProjectsController);
