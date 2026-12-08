"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DEFAULT_PORT = exports.LOCAL_HOST = exports.BINARY_MEDIA_TYPE = exports.OPENBLOCK_MEDIA_TYPE = exports.MAX_PROJECT_JSON_BYTES = exports.MAX_EXPANDED_BYTES = exports.MAX_ARCHIVE_BYTES = void 0;
exports.projectDataDir = projectDataDir;
const node_path_1 = require("node:path");
const MiB = 1024 * 1024;
exports.MAX_ARCHIVE_BYTES = 128 * MiB;
exports.MAX_EXPANDED_BYTES = 256 * MiB;
exports.MAX_PROJECT_JSON_BYTES = 5 * MiB;
exports.OPENBLOCK_MEDIA_TYPE = 'application/x.openblock.ob';
exports.BINARY_MEDIA_TYPE = 'application/octet-stream';
exports.LOCAL_HOST = '127.0.0.1';
exports.DEFAULT_PORT = 3001;
function projectDataDir() {
    return process.env.PROJECT_DATA_DIR
        ? (0, node_path_1.resolve)(process.env.PROJECT_DATA_DIR)
        : (0, node_path_1.resolve)(__dirname, '../../../.runtime/project-data');
}
