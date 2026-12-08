"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LocalModuleStore = exports.CUSTOM_MODULE_STORE = void 0;
const node_crypto_1 = require("node:crypto");
const promises_1 = require("node:fs/promises");
const node_path_1 = require("node:path");
const api_error_1 = require("../common/api-error");
const definition_1 = require("./definition");
exports.CUSTOM_MODULE_STORE = Symbol('CUSTOM_MODULE_STORE');
const missing = (error) => error?.code === 'ENOENT';
const exists = (error) => error?.code === 'EEXIST';
const notFound = () => new api_error_1.ApiError(404, 'CUSTOM_MODULE_NOT_FOUND', 'Custom module not found.');
class LocalModuleStore {
    owners;
    constructor(dataDir) {
        this.owners = (0, node_path_1.join)(dataDir, 'private-modules');
    }
    async initialize() {
        await this.storage(() => (0, promises_1.mkdir)(this.owners, { recursive: true, mode: 0o700 }));
    }
    async reserveBrowserOwner(owner) {
        return this.storage(async () => {
            try {
                await (0, promises_1.mkdir)(this.ownerDir(owner), { mode: 0o700 });
                return true;
            }
            catch (error) {
                if (exists(error))
                    return false;
                throw error;
            }
        });
    }
    hasBrowserOwner(owner) {
        return this.storage(async () => (await this.entry(this.ownerDir(owner)))?.isDirectory() ?? false);
    }
    list(owner) {
        return this.storage(async () => {
            const ownerDir = this.ownerDir(owner);
            const directory = await this.entry(ownerDir);
            if (!directory?.isDirectory())
                return [];
            const entries = await (0, promises_1.readdir)(ownerDir, { withFileTypes: true });
            const items = [];
            for (const entry of entries) {
                if (!entry.isDirectory() || !definition_1.CUSTOM_MODULE_ID.test(entry.name))
                    continue;
                const versionDir = this.versionDir(owner, entry.name);
                if (await this.entry((0, node_path_1.join)(versionDir, 'hidden')))
                    continue;
                items.push(await this.readSnapshot(versionDir, entry.name));
            }
            return items.sort((a, b) => b.createdAt.localeCompare(a.createdAt) || a.id.localeCompare(b.id));
        });
    }
    create(owner, definition) {
        return this.storage(async () => {
            const directory = this.ownerDir(owner);
            await (0, promises_1.mkdir)(directory, { recursive: true, mode: 0o700 });
            const item = {
                id: `custom${(0, node_crypto_1.randomBytes)(16).toString('hex')}`,
                definition,
                createdAt: new Date().toISOString(),
            };
            const staging = await (0, promises_1.mkdtemp)((0, node_path_1.join)(directory, '.stage-'));
            const temporarySnapshot = (0, node_path_1.join)(staging, 'version.json');
            try {
                await (0, promises_1.writeFile)(temporarySnapshot, JSON.stringify(item), { flag: 'wx', flush: true, mode: 0o600 });
                // Only a fully written directory can become a version. Existing versions are nonempty.
                await (0, promises_1.rename)(staging, this.versionDir(owner, item.id));
            }
            catch (error) {
                await (0, promises_1.rm)(temporarySnapshot, { force: true }).catch(() => undefined);
                await (0, promises_1.rmdir)(staging).catch(() => undefined);
                throw error;
            }
            return item;
        });
    }
    read(owner, id) {
        return this.storage(async () => this.readSnapshot(await this.requireVersion(owner, id), id));
    }
    hide(owner, id) {
        return this.storage(async () => {
            const directory = await this.requireVersion(owner, id);
            try {
                // The presence of the marker is the commit. The snapshot is never rewritten.
                await (0, promises_1.mkdir)((0, node_path_1.join)(directory, 'hidden'), { mode: 0o700 });
            }
            catch (error) {
                if (!exists(error))
                    throw error;
            }
        });
    }
    ownerDir(owner) {
        if (!/^[0-9a-f]{64}$/.test(owner))
            throw new Error('Invalid internal owner key.');
        return (0, node_path_1.join)(this.owners, owner);
    }
    versionDir(owner, id) {
        if (!definition_1.CUSTOM_MODULE_ID.test(id))
            throw notFound();
        return (0, node_path_1.join)(this.ownerDir(owner), id);
    }
    async requireVersion(owner, id) {
        const directory = this.versionDir(owner, id);
        if (!(await this.entry(this.ownerDir(owner)))?.isDirectory() ||
            !(await this.entry(directory))?.isDirectory())
            throw notFound();
        return directory;
    }
    async readSnapshot(directory, id) {
        const item = JSON.parse(await (0, promises_1.readFile)((0, node_path_1.join)(directory, 'version.json'), 'utf8'));
        if (item.id !== id || !item.definition || !Number.isFinite(Date.parse(item.createdAt))) {
            throw new Error('Invalid stored module snapshot.');
        }
        return { id, definition: item.definition, createdAt: item.createdAt };
    }
    async entry(path) {
        try {
            return await (0, promises_1.lstat)(path);
        }
        catch (error) {
            if (missing(error))
                return undefined;
            throw error;
        }
    }
    async storage(operation) {
        try {
            return await operation();
        }
        catch (error) {
            if (error instanceof api_error_1.ApiError)
                throw error;
            throw new api_error_1.ApiError(500, 'CUSTOM_MODULE_STORAGE_ERROR', 'The custom module storage operation failed.');
        }
    }
}
exports.LocalModuleStore = LocalModuleStore;
