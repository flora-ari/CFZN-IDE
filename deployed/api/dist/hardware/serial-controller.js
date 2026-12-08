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
exports.SerialController = exports.SERIAL_MANAGER = void 0;
const common_1 = require("@nestjs/common");
const serial_input_1 = require("./serial-input");
exports.SERIAL_MANAGER = Symbol('SERIAL_MANAGER');
let SerialController = class SerialController {
    manager;
    constructor(manager) {
        this.manager = manager;
    }
    client(request) { return this.manager.client(request.get('origin'), request.get('X-CCraft-Serial-Token')); }
    create(request, body) {
        return this.manager.createClient(request.get('origin'), body);
    }
    devices(request) { return this.manager.devices(this.client(request)); }
    open(request, body) { return this.manager.open(this.client(request), body); }
    status(request, id) { return this.manager.status(this.client(request), id); }
    async read(request, response, id, query) {
        const client = this.client(request);
        const fields = (0, serial_input_1.serialObject)(query, ['after', 'waitMs']);
        const after = (0, serial_input_1.serialQueryInteger)(fields.after, 'after', Number.MAX_SAFE_INTEGER);
        const waitMs = (0, serial_input_1.serialQueryInteger)(fields.waitMs, 'waitMs', 15000, 15000);
        const abort = new AbortController();
        const disconnected = () => { if (!response.writableEnded)
            abort.abort(); };
        response.on('close', disconnected);
        try {
            return await this.manager.read(client, id, after, waitMs, abort.signal);
        }
        finally {
            response.off('close', disconnected);
        }
    }
    write(request, id, body) {
        return this.manager.write(this.client(request), id, body);
    }
    close(request, id, body) {
        return this.manager.close(this.client(request), id, body);
    }
};
exports.SerialController = SerialController;
__decorate([
    (0, common_1.Post)('clients'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)())
], SerialController.prototype, "create", null);
__decorate([
    (0, common_1.Get)('devices'),
    __param(0, (0, common_1.Req)())
], SerialController.prototype, "devices", null);
__decorate([
    (0, common_1.Post)('sessions'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)())
], SerialController.prototype, "open", null);
__decorate([
    (0, common_1.Get)('sessions/:id'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id'))
], SerialController.prototype, "status", null);
__decorate([
    (0, common_1.Get)('sessions/:id/read'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __param(2, (0, common_1.Param)('id')),
    __param(3, (0, common_1.Query)())
], SerialController.prototype, "read", null);
__decorate([
    (0, common_1.Post)('sessions/:id/write'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)())
], SerialController.prototype, "write", null);
__decorate([
    (0, common_1.Post)('sessions/:id/close'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)())
], SerialController.prototype, "close", null);
exports.SerialController = SerialController = __decorate([
    (0, common_1.Controller)('serial'),
    __param(0, (0, common_1.Inject)(exports.SERIAL_MANAGER))
], SerialController);
