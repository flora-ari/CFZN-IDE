"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createApp = createApp;
require("reflect-metadata");
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const express_1 = require("express");
const arduino_libraries_controller_1 = require("./arduino-libraries/arduino-libraries.controller");
const library_index_1 = require("./arduino-libraries/library-index");
const api_error_1 = require("./common/api-error");
const controller_1 = require("./cases/controller");
const library_1 = require("./cases/library");
const objects_1 = require("./cases/objects");
const schema_1 = require("./cases/schema");
const api_exception_filter_1 = require("./common/api-exception.filter");
const config_1 = require("./config");
const custom_modules_controller_1 = require("./custom-modules/custom-modules.controller");
const definition_1 = require("./custom-modules/definition");
const local_module_store_1 = require("./custom-modules/local-module.store");
const module_access_1 = require("./custom-modules/module-access");
const config_2 = require("./ide/config");
const local_project_store_1 = require("./projects/local-project.store");
const project_store_1 = require("./projects/project-store");
const projects_controller_1 = require("./projects/projects.controller");
let ApiModule = class ApiModule {
};
ApiModule = __decorate([
    (0, common_1.Module)({})
], ApiModule);
async function createApp(dataDir = (0, config_1.projectDataDir)(), options = {}) {
    const moduleStore = new local_module_store_1.LocalModuleStore(dataDir);
    const moduleAccess = new module_access_1.CustomModuleAccess(moduleStore, options.customModuleOrigins, options.customModuleIdentity);
    await moduleStore.initialize();
    const ideConfig = options.ide?.config ?? (0, config_2.readIdeConfig)(dataDir);
    let caseOptions = options.cases;
    if (!caseOptions) {
        const version = ideConfig?.caseLibraryVersion ?? process.env.IDE_CASE_LIBRARY_VERSION;
        caseOptions = { version };
        // No probe or index read during startup. A broken/unconfigured library is isolated.
        if (version && schema_1.SHA.test(version) && ideConfig) {
            try {
                caseOptions.objects = new objects_1.MinioCaseObjects(ideConfig);
            }
            catch { /* case routes return 503 */ }
        }
    }
    const ide = ideConfig
        ? await (await import('./ide/integration.js')).prepareIde(options.ide ?? { config: ideConfig })
        : undefined;
    const store = ide ? undefined : new local_project_store_1.LocalProjectStore(dataDir);
    await store?.initialize();
    const app = await core_1.NestFactory.create({
        module: ApiModule,
        controllers: [...(ide?.controllers ?? [projects_controller_1.HealthController, projects_controller_1.ProjectsController]), custom_modules_controller_1.CustomModulesController, arduino_libraries_controller_1.ArduinoLibrariesController, controller_1.CasesController],
        providers: [
            ...(ide?.providers ?? [{ provide: project_store_1.PROJECT_STORE, useValue: store }]),
            { provide: local_module_store_1.CUSTOM_MODULE_STORE, useValue: moduleStore },
            { provide: library_index_1.ARDUINO_LIBRARY_INDEX, useValue: new library_index_1.ArduinoLibraryIndex(options.arduinoLibraryFetch) },
            { provide: library_1.CASE_LIBRARY, useValue: new library_1.CaseLibrary(caseOptions) },
        ],
    }, { bodyParser: false, abortOnError: false }).catch((error) => {
        ide?.close();
        throw error;
    });
    app.setGlobalPrefix('api/v1');
    app.useGlobalFilters(new api_exception_filter_1.ApiExceptionFilter());
    const express = app.getHttpAdapter().getInstance();
    express.disable('etag');
    express.disable('x-powered-by');
    if (ide) {
        express.set('trust proxy', 'loopback');
        app.use(ide.authRoute, ide.authHeaders, ide.authParser);
        app.use('/api/v1/projects', ide.authorizeProject);
        app.use('/api/v1/blocksense', ide.blocksense);
    }
    const parseName = ide?.nameParser ?? (0, express_1.json)({ limit: '8kb', inflate: false });
    const parseArchive = (0, express_1.raw)({
        type: [config_1.BINARY_MEDIA_TYPE, config_1.OPENBLOCK_MEDIA_TYPE],
        limit: ide?.config.maxBytes ?? config_1.MAX_ARCHIVE_BYTES,
        inflate: false,
    });
    const parseBody = (request, response, next) => {
        if (request.method === 'PATCH')
            return parseName(request, response, next);
        if (request.method === 'PUT')
            return parseArchive(request, response, next);
        next();
    };
    app.use('/api/v1/projects', parseBody);
    const parseModule = (0, express_1.json)({ limit: definition_1.MAX_CUSTOM_MODULE_BYTES, inflate: false });
    const privateModuleAccess = (request, response, next) => {
        response.set('Cache-Control', 'no-store');
        const bootstrap = request.method === 'GET' && request.path === '/';
        void moduleAccess.resolve(request, response, bootstrap).then((owner) => {
            response.locals.customModuleOwner = owner;
            if (request.method !== 'POST')
                return next();
            if (request.get('content-type')?.split(';', 1)[0].trim().toLowerCase() !== 'application/json') {
                throw (0, api_error_1.unsupportedMedia)('Use application/json to create a custom module.');
            }
            return parseModule(request, response, next);
        }).catch(next);
    };
    app.use(module_access_1.CUSTOM_MODULE_ROUTE, privateModuleAccess);
    return app;
}
