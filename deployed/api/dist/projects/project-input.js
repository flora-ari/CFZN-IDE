"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UUID_PATTERN = void 0;
exports.projectId = projectId;
exports.projectName = projectName;
exports.revisionHeader = revisionHeader;
const api_error_1 = require("../common/api-error");
exports.UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function projectId(id) {
    if (!exports.UUID_PATTERN.test(id))
        throw (0, api_error_1.invalid)('Project id must be a UUID.', 'id');
    return id.toLowerCase();
}
function projectName(value) {
    if (typeof value !== 'string')
        throw (0, api_error_1.invalid)('A project name is required.', 'name');
    const name = value.trim();
    if (!name || Array.from(name).length > 100 || /\p{Cc}/u.test(name)) {
        throw (0, api_error_1.invalid)('Project name must contain 1 to 100 characters and no control characters.', 'name');
    }
    return name;
}
function revisionHeader(value, required) {
    if (value === undefined) {
        if (required)
            throw (0, api_error_1.preconditionRequired)();
        return undefined;
    }
    if (!/^"[1-9][0-9]*"$/.test(value)) {
        throw (0, api_error_1.invalid)('If-Match must be a single quoted revision, such as "1".', 'If-Match');
    }
    const revision = Number(value.slice(1, -1));
    if (!Number.isSafeInteger(revision))
        throw (0, api_error_1.invalid)('Invalid revision in If-Match.', 'If-Match');
    return revision;
}
