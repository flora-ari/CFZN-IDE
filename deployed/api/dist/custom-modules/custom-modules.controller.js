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
exports.CustomModulesController = void 0;
const common_1 = require("@nestjs/common");
const definition_1 = require("./definition");
const local_module_store_1 = require("./local-module.store");
let CustomModulesController = class CustomModulesController {
    store;
    constructor(store) {
        this.store = store;
    }
    async list(response) {
        return { items: await this.store.list(response.locals.customModuleOwner) };
    }
    async create(body, response) {
        return { item: await this.store.create(response.locals.customModuleOwner, (0, definition_1.moduleFromBody)(body)) };
    }
    async read(id, response) {
        return { item: await this.store.read(response.locals.customModuleOwner, id) };
    }
    async hide(id, response) {
        await this.store.hide(response.locals.customModuleOwner, id);
    }
};
exports.CustomModulesController = CustomModulesController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Res)({ passthrough: true }))
], CustomModulesController.prototype, "list", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)({ passthrough: true }))
], CustomModulesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Res)({ passthrough: true }))
], CustomModulesController.prototype, "read", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(204),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Res)({ passthrough: true }))
], CustomModulesController.prototype, "hide", null);
exports.CustomModulesController = CustomModulesController = __decorate([
    (0, common_1.Controller)('custom-modules'),
    __param(0, (0, common_1.Inject)(local_module_store_1.CUSTOM_MODULE_STORE))
], CustomModulesController);
