"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LocalProjectStore = void 0;
const common_1 = require("@nestjs/common");
const node_crypto_1 = require("node:crypto");
const promises_1 = require("node:fs/promises");
const node_path_1 = require("node:path");
const api_error_1 = require("../common/api-error");
const project_input_1 = require("./project-input");
const project_archive_validator_1 = require("./project-archive.validator");
function isMissing(error) {
    return error?.code === 'ENOENT';
}
class LocalProjectStore {
    projects;
    staging;
    trash;
    locks = new Map();
    logger = new common_1.Logger(LocalProjectStore.name);
    constructor(dataDir) {
        this.projects = (0, node_path_1.join)(dataDir, 'projects');
        this.staging = (0, node_path_1.join)(dataDir, 'staging');
        this.trash = (0, node_path_1.join)(dataDir, 'trash');
    }
    async initialize() {
        await Promise.all([this.projects, this.staging, this.trash].map((directory) => (0, promises_1.mkdir)(directory, { recursive: true })));
    }
    list() {
        return this.storage(async () => {
            const entries = await (0, promises_1.readdir)(this.projects, { withFileTypes: true });
            const items = [];
            for (const entry of entries) {
                if (!entry.isDirectory() || !project_input_1.UUID_PATTERN.test(entry.name))
                    continue;
                const stored = await this.locked(entry.name, () => this.readStored(entry.name));
                if (stored)
                    items.push(stored.project);
            }
            return items.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt) || a.id.localeCompare(b.id));
        });
    }
    read(id) {
        return this.storage(() => this.locked(id, async () => (await this.requireStored(id)).project));
    }
    readContent(id, expectedRevision) {
        return this.storage(() => this.locked(id, async () => {
            const { project, archiveFile } = await this.requireStored(id, expectedRevision);
            const archive = await (0, promises_1.readFile)((0, node_path_1.join)(this.projects, id, archiveFile));
            if (archive.length !== project.sizeBytes)
                throw new Error('Archive size differs from project metadata');
            return { project, archive };
        }));
    }
    create(name, archive) {
        return this.storage(async () => {
            const id = (0, node_crypto_1.randomUUID)();
            const now = new Date().toISOString();
            const project = {
                id, name, revision: 1, format: 'openblock', sizeBytes: archive.length, createdAt: now, updatedAt: now,
            };
            const archiveFile = `${(0, node_crypto_1.randomUUID)()}.ob`;
            const stagingDir = await (0, promises_1.mkdtemp)((0, node_path_1.join)(this.staging, 'project-'));
            try {
                await this.writeNew((0, node_path_1.join)(stagingDir, archiveFile), archive);
                await this.writeNew((0, node_path_1.join)(stagingDir, 'metadata.json'), this.serialize({ project, archiveFile }));
                // Only fully written directories become visible to list and reads.
                await (0, promises_1.rename)(stagingDir, (0, node_path_1.join)(this.projects, id));
            }
            catch (error) {
                await this.cleanup(stagingDir, true);
                throw error;
            }
            return project;
        });
    }
    rename(id, expectedRevision, name) {
        return this.storage(() => this.locked(id, async () => {
            const stored = await this.requireStored(id, expectedRevision);
            const project = { ...this.advance(stored.project), name };
            await this.commitMetadata((0, node_path_1.join)(this.projects, id), { ...stored, project });
            return project;
        }));
    }
    replaceContent(id, expectedRevision, archive) {
        return this.storage(() => this.locked(id, async () => {
            const stored = await this.requireStored(id, expectedRevision);
            const previous = await (0, promises_1.readFile)((0, node_path_1.join)(this.projects, id, stored.archiveFile));
            if (previous.length !== stored.project.sizeBytes)
                throw new Error('Stored archive size differs from metadata');
            await (0, project_archive_validator_1.assertProjectDocumentUpgrade)(previous, archive);
            const project = { ...this.advance(stored.project), sizeBytes: archive.length };
            const directory = (0, node_path_1.join)(this.projects, id);
            const archiveFile = `${(0, node_crypto_1.randomUUID)()}.ob`;
            const archivePath = (0, node_path_1.join)(directory, archiveFile);
            try {
                await this.writeNew(archivePath, archive);
                // Replacing this pointer is the single commit step. The old archive is still readable until then.
                await this.commitMetadata(directory, { project, archiveFile });
            }
            catch (error) {
                await this.cleanup(archivePath);
                throw error;
            }
            await this.cleanup((0, node_path_1.join)(directory, stored.archiveFile));
            return project;
        }));
    }
    delete(id, expectedRevision) {
        return this.storage(() => this.locked(id, async () => {
            await this.requireStored(id, expectedRevision);
            const deleted = (0, node_path_1.join)(this.trash, (0, node_crypto_1.randomUUID)());
            await (0, promises_1.rename)((0, node_path_1.join)(this.projects, id), deleted);
            await this.cleanup(deleted, true);
        }));
    }
    async locked(id, operation) {
        const previous = this.locks.get(id);
        let release;
        const current = new Promise((resolve) => { release = resolve; });
        this.locks.set(id, current);
        try {
            await previous;
            return await operation();
        }
        finally {
            release();
            if (this.locks.get(id) === current)
                this.locks.delete(id);
        }
    }
    async requireStored(id, expectedRevision) {
        const stored = await this.readStored(id);
        if (!stored)
            throw (0, api_error_1.notFound)();
        if (expectedRevision !== undefined && stored.project.revision !== expectedRevision) {
            throw (0, api_error_1.conflict)(stored.project.revision);
        }
        return stored;
    }
    async readStored(id) {
        const directory = (0, node_path_1.join)(this.projects, id);
        let json;
        try {
            json = await (0, promises_1.readFile)((0, node_path_1.join)(directory, 'metadata.json'), 'utf8');
        }
        catch (error) {
            if (!isMissing(error))
                throw error;
            try {
                await (0, promises_1.stat)(directory);
            }
            catch (directoryError) {
                if (isMissing(directoryError))
                    return undefined;
                throw directoryError;
            }
            throw error;
        }
        const { project, archiveFile } = JSON.parse(json);
        const { id: storedId, name, revision, format, sizeBytes, createdAt, updatedAt } = project;
        if (storedId !== id || typeof name !== 'string' || !Number.isSafeInteger(revision) || revision < 1 ||
            format !== 'openblock' || !Number.isSafeInteger(sizeBytes) || sizeBytes < 0 ||
            typeof createdAt !== 'string' || !Number.isFinite(Date.parse(createdAt)) ||
            typeof updatedAt !== 'string' || !Number.isFinite(Date.parse(updatedAt)) ||
            typeof archiveFile !== 'string' || !archiveFile.endsWith('.ob') ||
            !project_input_1.UUID_PATTERN.test(archiveFile.slice(0, -3))) {
            throw new Error('Invalid stored project metadata');
        }
        return { project: { id, name, revision, format, sizeBytes, createdAt, updatedAt }, archiveFile };
    }
    advance(project) {
        return {
            ...project,
            revision: project.revision + 1,
            updatedAt: new Date(Math.max(Date.now(), Date.parse(project.updatedAt) + 1)).toISOString(),
        };
    }
    writeNew(path, value) {
        return (0, promises_1.writeFile)(path, value, { flag: 'wx', flush: true });
    }
    serialize(value) {
        return `${JSON.stringify(value, null, 2)}\n`;
    }
    async commitMetadata(directory, value) {
        const pending = (0, node_path_1.join)(directory, `${(0, node_crypto_1.randomUUID)()}.tmp`);
        try {
            await this.writeNew(pending, this.serialize(value));
            await (0, promises_1.rename)(pending, (0, node_path_1.join)(directory, 'metadata.json'));
        }
        catch (error) {
            await this.cleanup(pending);
            throw error;
        }
    }
    async cleanup(path, recursive = false) {
        try {
            await (0, promises_1.rm)(path, { force: true, recursive });
        }
        catch (error) {
            this.logger.warn('Could not remove an unreferenced project file or directory.', error);
        }
    }
    async storage(operation) {
        try {
            return await operation();
        }
        catch (error) {
            if (error instanceof api_error_1.ApiError)
                throw error;
            this.logger.error('Project file operation failed', error instanceof Error ? error.stack : undefined);
            throw (0, api_error_1.storageError)();
        }
    }
}
exports.LocalProjectStore = LocalProjectStore;
