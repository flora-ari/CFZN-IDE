"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var ApiExceptionFilter_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiExceptionFilter = void 0;
const common_1 = require("@nestjs/common");
const api_error_1 = require("./api-error");
let ApiExceptionFilter = ApiExceptionFilter_1 = class ApiExceptionFilter {
    logger = new common_1.Logger(ApiExceptionFilter_1.name);
    catch(exception, host) {
        const response = host.switchToHttp().getResponse();
        if (response.headersSent)
            return;
        const error = this.toApiError(exception);
        response.status(error.getStatus()).json(error.getResponse());
    }
    toApiError(exception) {
        if (exception instanceof api_error_1.ApiError)
            return exception;
        const status = exception instanceof common_1.HttpException
            ? exception.getStatus()
            : exception instanceof Error && 'status' in exception ? exception.status : undefined;
        if (status === 400)
            return (0, api_error_1.invalid)('Malformed request body or multipart fields.');
        if (status === 404)
            return new api_error_1.ApiError(404, 'NOT_FOUND', 'API endpoint not found.');
        if (status === 413)
            return (0, api_error_1.tooLarge)('The request body exceeds the allowed size.');
        if (status === 415)
            return (0, api_error_1.unsupportedMedia)('Unsupported request media type or encoding.');
        this.logger.error('Unexpected API error', exception instanceof Error ? exception.stack : undefined);
        return new api_error_1.ApiError(500, 'INTERNAL_ERROR', 'An unexpected API error occurred.');
    }
};
exports.ApiExceptionFilter = ApiExceptionFilter;
exports.ApiExceptionFilter = ApiExceptionFilter = ApiExceptionFilter_1 = __decorate([
    (0, common_1.Catch)()
], ApiExceptionFilter);
