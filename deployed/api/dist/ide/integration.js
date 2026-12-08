"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseIdeJson = parseIdeJson;
exports.prepareIde = prepareIde;
const express_1 = require("express");
const api_error_1 = require("../common/api-error");
const auth_1 = require("./auth");
const auth_controller_1 = require("./auth.controller");
const maker_1 = require("./maker");
const objects_1 = require("./objects");
const projects_1 = require("./projects");
const projects_controller_1 = require("./projects.controller");
const state_1 = require("./state");
const gateway_1 = require("./blocksense/gateway");
function parseIdeJson(limit) {
    const parser = (0, express_1.json)({ limit, inflate: false });
    return (request, response, next) => parser(request, response, (error) => {
        if (error?.status === 400)
            return next(new api_error_1.ApiError(400, 'INVALID_JSON', 'The request body is not valid JSON.'));
        next(error);
    });
}
async function prepareIde(options) {
    const { config, makerFetch } = options;
    const objects = options.objects ?? new objects_1.MinioProjectObjects(config);
    const db = await (0, state_1.openIdeState)(config.stateDir);
    const projects = new projects_1.MinioProjects(db, config, objects);
    try {
        await projects.initialize();
    }
    catch (error) {
        db.close();
        throw error;
    }
    let closed = false;
    const close = () => {
        if (closed)
            return;
        closed = true;
        db.close();
    };
    const auth = new auth_1.IdeAuth(db, config, new maker_1.MakerAccounts(config, makerFetch));
    const limits = new auth_controller_1.RateLimit();
    let uploads = 0;
    const authorizeProject = (request, response, next) => {
        response.set('Cache-Control', 'no-store');
        void auth.principal(request).then((principal) => {
            const expected = request.get('x-ide-account-id');
            if (expected !== undefined && expected !== encodeURIComponent(principal.owner)) {
                throw new api_error_1.ApiError(409, 'ACCOUNT_CHANGED', 'The signed-in account changed. Reload and try again.');
            }
            limits.check('projects:' + principal.owner, 600);
            if (request.method !== 'GET' && request.method !== 'HEAD') {
                if (!request.get('authorization'))
                    (0, auth_controller_1.sameOrigin)(request, config.publicOrigin);
                (0, maker_1.assertWritable)(principal.user);
            }
            if (request.method === 'POST' || request.method === 'PUT') {
                if (uploads >= 4)
                    throw new api_error_1.ApiError(503, 'UPLOAD_BUSY', 'Too many uploads are processing. Try again shortly.');
                uploads++;
                const release = () => {
                    uploads--;
                    response.off('finish', release);
                    response.off('close', release);
                };
                if (response.destroyed) {
                    release();
                    return;
                }
                response.once('finish', release);
                response.once('close', release);
            }
            response.locals.idePrincipal = principal;
            next();
        }).catch(next);
    };
    return {
        close,
        config,
        controllers: [auth_controller_1.IdeAuthController, projects_controller_1.IdeHealthController, projects_controller_1.IdeProjectsController],
        providers: [
            { provide: auth_controller_1.IDE_AUTH, useValue: auth },
            { provide: auth_controller_1.IDE_CONFIG, useValue: config },
            { provide: projects_controller_1.IDE_PROJECTS, useValue: projects },
            { provide: Symbol('IDE_STATE_LIFECYCLE'), useValue: { onModuleDestroy: close } },
        ],
        authRoute: auth_1.IDE_AUTH_ROUTE,
        authHeaders: (0, auth_controller_1.authHeaders)(config),
        authParser: parseIdeJson('16kb'),
        nameParser: parseIdeJson('8kb'),
        authorizeProject,
        blocksense: (0, gateway_1.createBlockSenseGateway)({
            publicOrigin: config.publicOrigin, principal: request => auth.principal(request),
            assertEligible: maker_1.assertWritable, readProject: (owner, id) => projects.read(owner, id), config: (0, gateway_1.readGatewayConfig)(),
        }),
    };
}
