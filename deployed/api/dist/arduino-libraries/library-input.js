"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isLibraryName = isLibraryName;
exports.isLibraryVersion = isLibraryVersion;
exports.libraryReferences = libraryReferences;
const api_error_1 = require("../common/api-error");
function isLibraryName(value) {
    return typeof value === 'string' && value.length <= 120 && value === value.trim() &&
        /^[a-z0-9][a-z0-9_.+ -]*$/i.test(value);
}
function isLibraryVersion(value) {
    return typeof value === 'string' && value.length <= 64 && /^\d[0-9a-z.+_-]*$/i.test(value);
}
function libraryReferences(value, field, max) {
    if (value === undefined)
        return [];
    if (!Array.isArray(value) || value.length > max) {
        throw (0, api_error_1.invalid)(`Select up to ${max} Arduino libraries.`, field);
    }
    const references = new Map();
    for (const [index, item] of value.entries()) {
        if (!item || typeof item !== 'object' || Array.isArray(item) ||
            Object.keys(item).some((key) => key !== 'name' && key !== 'version') ||
            !isLibraryName(item.name) || !isLibraryVersion(item.version)) {
            throw (0, api_error_1.invalid)('Select an Arduino library name and an exact version.', `${field}.${index}`);
        }
        const { name, version } = item;
        const key = name.toLowerCase();
        const previous = references.get(key);
        if (previous && (previous.version !== version || previous.name !== name)) {
            throw (0, api_error_1.invalid)(`Select one version of ${previous.name}. Found ${previous.name}@${previous.version} and ${name}@${version}.`, field);
        }
        references.set(key, { name, version });
    }
    return [...references.values()];
}
