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
exports.createHardwareApp = createHardwareApp;
require("reflect-metadata");
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const express_1 = require("express");
const api_exception_filter_1 = require("../common/api-exception.filter");
const executor_1 = require("./executor");
const ownership_1 = require("./ownership");
const serial_directory_1 = require("./serial-directory");
const serial_driver_1 = require("./serial-driver");
const serial_manager_1 = require("./serial-manager");
const serial_controller_1 = require("./serial-controller");
const ports_1 = require("./ports");
const EXECUTOR = Symbol('HARDWARE_EXECUTOR');
let HardwareController = class HardwareController {
    executor;
    serial;
    constructor(executor, serial) {
        this.executor = executor;
        this.serial = serial;
    }
    capabilities() { return { ...this.executor.capabilities(), serial: this.serial.capabilities() }; }
    ports() { return this.executor.ports(); }
    build(body) { return this.executor.startBuild(body); }
    upload(body) { return this.executor.startUpload(body); }
    read(id, cursor) { return this.executor.read(id, cursor); }
    cancel(id, body) { return this.executor.cancel(id, body); }
};
__decorate([
    (0, common_1.Get)('capabilities')
], HardwareController.prototype, "capabilities", null);
__decorate([
    (0, common_1.Get)('ports')
], HardwareController.prototype, "ports", null);
__decorate([
    (0, common_1.Post)('builds'),
    (0, common_1.HttpCode)(202),
    __param(0, (0, common_1.Body)())
], HardwareController.prototype, "build", null);
__decorate([
    (0, common_1.Post)('uploads'),
    (0, common_1.HttpCode)(202),
    __param(0, (0, common_1.Body)())
], HardwareController.prototype, "upload", null);
__decorate([
    (0, common_1.Get)('jobs/:id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Query)('afterLog'))
], HardwareController.prototype, "read", null);
__decorate([
    (0, common_1.Post)('jobs/:id/cancel'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)())
], HardwareController.prototype, "cancel", null);
HardwareController = __decorate([
    (0, common_1.Controller)(),
    __param(0, (0, common_1.Inject)(EXECUTOR)),
    __param(1, (0, common_1.Inject)(serial_controller_1.SERIAL_MANAGER))
], HardwareController);
let HardwareModule = class HardwareModule {
};
HardwareModule = __decorate([
    (0, common_1.Module)({ controllers: [HardwareController, serial_controller_1.SerialController] })
], HardwareModule);
async function createHardwareApp(config, options = {}) {
    const native = options.serialDriver === undefined ? await (0, serial_driver_1.loadSerialDriver)() : { driver: options.serialDriver ?? undefined };
    const ownership = options.ownership ?? new ownership_1.HardwareOwnership();
    const directory = options.directory ?? new serial_directory_1.SerialDirectory(options.ports ?? native.driver?.list ?? ports_1.listLocalPorts);
    const executor = await executor_1.HardwareExecutor.create(config, { ...options, ownership, directory });
    const serial = new serial_manager_1.SerialManager(directory, ownership, native.driver, native.reason, options.serialOptions);
    const app = await core_1.NestFactory.create({ module: HardwareModule, providers: [
            { provide: EXECUTOR, useValue: executor },
            { provide: serial_controller_1.SERIAL_MANAGER, useValue: serial },
            { provide: 'HARDWARE_SHUTDOWN', useValue: { onModuleDestroy: async () => { await executor.close(); await serial.shutdown(); } } },
        ] }, { bodyParser: false });
    app.setGlobalPrefix('api/v1/hardware');
    app.useGlobalFilters(new api_exception_filter_1.ApiExceptionFilter());
    const express = app.getHttpAdapter().getInstance();
    express.disable('etag');
    express.disable('x-powered-by');
    const origins = new Set(['http://127.0.0.1:5173', 'http://localhost:5173', ...config.allowedOrigins]);
    const serialPath = (path) => path.toLowerCase().replace(/\/+$/, '');
    const isSerialPath = (path) => serialPath(path) === '/api/v1/hardware/serial' || serialPath(path).startsWith('/api/v1/hardware/serial/');
    const access = (request, response, next) => {
        response.set('Cache-Control', 'no-store');
        const hostname = request.hostname;
        if (!['127.0.0.1', 'localhost', '[::1]', '::1'].includes(hostname)) {
            response.status(400).json({ error: { code: 'VALIDATION_ERROR', message: 'Use the local loopback executor address.' } });
            return;
        }
        const origin = request.get('origin');
        const isSerial = isSerialPath(request.path);
        if (isSerial && (!origin || !origins.has(origin))) {
            response.status(403).json({ error: { code: 'SERIAL_ORIGIN_FORBIDDEN', message: 'Use an exact allowed Origin for serial requests.' } });
            return;
        }
        if (origin && !origins.has(origin)) {
            response.status(400).json({ error: { code: 'VALIDATION_ERROR', message: 'This origin is not configured for the local executor.' } });
            return;
        }
        if (origin)
            response.set({ 'Access-Control-Allow-Origin': origin, Vary: 'Origin',
                'Access-Control-Allow-Methods': 'GET,POST,OPTIONS', 'Access-Control-Allow-Headers': isSerial ? 'Content-Type,X-CCraft-Serial-Token' : 'Content-Type',
                'Access-Control-Allow-Private-Network': 'true' });
        if (request.method === 'OPTIONS') {
            response.status(204).end();
            return;
        }
        if (isSerial && !(request.method === 'POST' && serialPath(request.path) === '/api/v1/hardware/serial/clients')) {
            try {
                serial.client(origin, request.get('X-CCraft-Serial-Token'));
            }
            catch (cause) {
                next(cause);
                return;
            }
        }
        if (request.method === 'POST' && request.get('content-type')?.split(';', 1)[0].trim().toLowerCase() !== 'application/json') {
            response.status(400).json({ error: { code: 'VALIDATION_ERROR', message: 'Hardware operations require application/json.' } });
            return;
        }
        next();
    };
    app.use(access);
    const parseSerial = (0, express_1.json)({ limit: '96kb', inflate: false });
    const parseGeneral = (0, express_1.json)({ limit: '7mb', inflate: false });
    const parseBody = (request, response, next) => isSerialPath(request.path) ? parseSerial(request, response, next) : parseGeneral(request, response, next);
    app.use(parseBody);
    return app;
}
