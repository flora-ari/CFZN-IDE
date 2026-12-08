"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MinioProjects = void 0;
const common_1 = require("@nestjs/common");
const node_crypto_1 = require("node:crypto");
const api_error_1 = require("../common/api-error");
const config_1 = require("../config");
const state_1 = require("./state");
const project_archive_validator_1 = require("../projects/project-archive.validator");
const checksum = (data) => (0, node_crypto_1.createHash)('sha256').update(data).digest('hex');
function project(row) {
    return {
        id: row.id, name: row.name, revision: row.revision, size: row.size, checksum: row.checksum,
        contentType: config_1.OPENBLOCK_MEDIA_TYPE, createdAt: row.created_at, updatedAt: row.updated_at, savedAt: row.saved_at,
    };
}
function updatedAt(row) {
    return new Date(Math.max(Date.now(), Date.parse(row.updated_at) + 1)).toISOString();
}
class MinioProjects {
    db;
    config;
    objects;
    queue = new state_1.SerialQueue();
    logger = new common_1.Logger(MinioProjects.name);
    constructor(db, config, objects) {
        this.db = db;
        this.config = config;
        this.objects = objects;
    }
    async initialize() {
        await this.objects.probe();
        const abandoned = this.db.prepare('SELECT object_key FROM ide_object_cleanup').all();
        for (const row of abandoned)
            await this.cleanup(row.object_key);
    }
    async health() {
        await this.objects.probe();
        return { status: 'ok', storage: 'minio', auth: 'maker' };
    }
    list(owner) {
        return this.db.prepare('SELECT id, name, revision, size, updated_at AS updatedAt FROM ide_projects WHERE owner = ? ORDER BY updated_at DESC, id ASC').all(owner);
    }
    read(owner, id) {
        return project(this.require(owner, id));
    }
    async readContent(owner, id, expected) {
        return this.queue.run(owner, async () => {
            const row = this.require(owner, id, expected);
            return { project: project(row), archive: await this.objects.get(row.object_key) };
        });
    }
    async create(owner, name, archive) {
        const id = (0, node_crypto_1.randomUUID)();
        return this.queue.run(owner, async () => {
            this.checkQuota(owner, archive.length, true);
            return this.upload(owner, id, archive, (key, hash) => {
                this.checkQuota(owner, archive.length, true);
                const now = new Date().toISOString();
                this.db.prepare('INSERT INTO ide_projects VALUES (?, ?, ?, ?, 1, ?, ?, ?, ?, ?)').run(owner, id, key, name, archive.length, hash, now, now, now);
                return { result: project(this.require(owner, id)) };
            });
        });
    }
    async rename(owner, id, expected, name) {
        return this.queue.run(owner, async () => (0, state_1.transaction)(this.db, () => {
            const row = this.require(owner, id, expected);
            this.db.prepare('UPDATE ide_projects SET name = ?, updated_at = ? WHERE owner = ? AND id = ?')
                .run(name, updatedAt(row), owner, id);
            return project(this.require(owner, id));
        }));
    }
    async replace(owner, id, expected, archive) {
        return this.queue.run(owner, async () => {
            const prior = this.require(owner, id, expected);
            this.checkQuota(owner, archive.length - prior.size);
            const chunks = [];
            let size = 0;
            for await (const value of await this.objects.get(prior.object_key)) {
                const chunk = Buffer.isBuffer(value) ? value : Buffer.from(value);
                size += chunk.length;
                if (size > prior.size || size > this.config.maxBytes)
                    throw new api_error_1.ApiError(500, 'STORAGE_ERROR', 'Stored archive exceeds its recorded size.');
                chunks.push(chunk);
            }
            const previous = Buffer.concat(chunks);
            if (size !== prior.size || checksum(previous) !== prior.checksum)
                throw new api_error_1.ApiError(500, 'STORAGE_ERROR', 'Stored archive identity differs from metadata.');
            await (0, project_archive_validator_1.assertProjectDocumentUpgrade)(previous, archive);
            return this.upload(owner, id, archive, (key, hash) => {
                const row = this.require(owner, id, expected);
                this.checkQuota(owner, archive.length - row.size);
                const updated = updatedAt(row);
                this.db.prepare('UPDATE ide_projects SET object_key = ?, revision = revision + 1, size = ?, checksum = ?, updated_at = ?, saved_at = ? WHERE owner = ? AND id = ?').run(key, archive.length, hash, updated, updated, owner, id);
                return { result: project(this.require(owner, id)), retired: row.object_key };
            });
        });
    }
    async delete(owner, id, expected) {
        await this.queue.run(owner, async () => {
            const key = (0, state_1.transaction)(this.db, () => {
                const row = this.require(owner, id, expected);
                this.db.prepare('DELETE FROM ide_projects WHERE owner = ? AND id = ?').run(owner, id);
                this.pendingCleanup(row.object_key);
                return row.object_key;
            });
            await this.cleanup(key);
        });
    }
    require(owner, id, expected) {
        const row = this.db.prepare('SELECT * FROM ide_projects WHERE owner = ? AND id = ?')
            .get(owner, id);
        if (!row)
            throw new api_error_1.ApiError(404, 'NOT_FOUND', 'Project not found.');
        if (expected !== undefined && expected !== row.revision) {
            throw new api_error_1.ApiError(412, 'REVISION_MISMATCH', 'The project changed. Reload and try again.', { currentRevision: row.revision });
        }
        return row;
    }
    checkQuota(owner, change, adding = false) {
        const usage = this.db.prepare('SELECT COUNT(*) AS count, COALESCE(SUM(size), 0) AS bytes FROM ide_projects WHERE owner = ?')
            .get(owner);
        if (adding && usage.count >= this.config.maxCount) {
            throw new api_error_1.ApiError(409, 'PROJECT_LIMIT_REACHED', 'The project count limit has been reached.');
        }
        if (change > 0 && usage.bytes + change > this.config.quotaBytes) {
            throw new api_error_1.ApiError(413, 'STORAGE_QUOTA_EXCEEDED', 'The account storage quota has been reached.');
        }
    }
    async upload(owner, id, archive, commit) {
        const key = 'projects/v1/' + checksum(owner) + '/' + id + '/' + (0, node_crypto_1.randomUUID)() + '.ob';
        this.pendingCleanup(key);
        let committed;
        try {
            const hash = checksum(archive);
            await this.objects.put(key, archive);
            committed = (0, state_1.transaction)(this.db, () => {
                const value = commit(key, hash);
                this.db.prepare('DELETE FROM ide_object_cleanup WHERE object_key = ?').run(key);
                if (value.retired)
                    this.pendingCleanup(value.retired);
                return value;
            });
        }
        catch (error) {
            await this.cleanup(key);
            throw error;
        }
        if (committed.retired)
            await this.cleanup(committed.retired);
        return committed.result;
    }
    pendingCleanup(key) {
        this.db.prepare('INSERT OR IGNORE INTO ide_object_cleanup VALUES (?)').run(key);
    }
    async cleanup(key) {
        try {
            if (!this.db.prepare('SELECT 1 FROM ide_projects WHERE object_key = ?').get(key)) {
                await this.objects.remove(key);
            }
            this.db.prepare('DELETE FROM ide_object_cleanup WHERE object_key = ?').run(key);
        }
        catch {
            this.logger.warn('A project object remained queued for cleanup after storage failed.');
        }
    }
}
exports.MinioProjects = MinioProjects;
