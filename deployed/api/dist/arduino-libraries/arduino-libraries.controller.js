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
exports.ArduinoLibrariesController = void 0;
const common_1 = require("@nestjs/common");
const library_index_1 = require("./library-index");
let ArduinoLibrariesController = class ArduinoLibrariesController {
    index;
    constructor(index) {
        this.index = index;
    }
    async search(query) {
        return { items: await this.index.search(query) };
    }
};
exports.ArduinoLibrariesController = ArduinoLibrariesController;
__decorate([
    (0, common_1.Get)('search'),
    __param(0, (0, common_1.Query)('q'))
], ArduinoLibrariesController.prototype, "search", null);
exports.ArduinoLibrariesController = ArduinoLibrariesController = __decorate([
    (0, common_1.Controller)('arduino/libraries'),
    __param(0, (0, common_1.Inject)(library_index_1.ARDUINO_LIBRARY_INDEX))
], ArduinoLibrariesController);
