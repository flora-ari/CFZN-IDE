"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.storageError = exports.preconditionRequired = exports.invalidProject = exports.unsupportedMedia = exports.tooLarge = exports.conflict = exports.notFound = exports.invalid = exports.ApiError = void 0;
const common_1 = require("@nestjs/common");
class ApiError extends common_1.HttpException {
    constructor(status, code, message, details) {
        const body = { error: { code, message } };
        if (details !== undefined)
            body.error.details = details;
        super(body, status);
    }
}
exports.ApiError = ApiError;
const invalid = (message, field) => new ApiError(400, 'VALIDATION_ERROR', message, field ? { field } : undefined);
exports.invalid = invalid;
const notFound = () => new ApiError(404, 'PROJECT_NOT_FOUND', 'Project not found.');
exports.notFound = notFound;
const conflict = (currentRevision) => new ApiError(412, 'REVISION_CONFLICT', 'The project has changed. Reload it or save as a new project.', {
    currentRevision,
});
exports.conflict = conflict;
const tooLarge = (message) => new ApiError(413, 'PAYLOAD_TOO_LARGE', message);
exports.tooLarge = tooLarge;
const unsupportedMedia = (message) => new ApiError(415, 'UNSUPPORTED_MEDIA_TYPE', message);
exports.unsupportedMedia = unsupportedMedia;
const invalidProject = (message) => new ApiError(422, 'INVALID_PROJECT', message);
exports.invalidProject = invalidProject;
const preconditionRequired = () => new ApiError(428, 'PRECONDITION_REQUIRED', 'A quoted revision in If-Match is required.');
exports.preconditionRequired = preconditionRequired;
const storageError = () => new ApiError(500, 'STORAGE_ERROR', 'The project storage operation failed.');
exports.storageError = storageError;
