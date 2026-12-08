"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SerialQueue = void 0;
exports.openIdeState = openIdeState;
exports.transaction = transaction;
const promises_1 = require("node:fs/promises");
const node_path_1 = require("node:path");
const node_sqlite_1 = require("node:sqlite");
async function openIdeState(directory) {
    await (0, promises_1.mkdir)(directory, { mode: 0o700, recursive: true });
    const database = new node_sqlite_1.DatabaseSync((0, node_path_1.join)(directory, 'state.sqlite'));
    try {
        database.exec(`
      PRAGMA journal_mode = WAL;
      PRAGMA busy_timeout = 5000;
      CREATE TABLE IF NOT EXISTS ide_sessions (
        id TEXT PRIMARY KEY, owner TEXT NOT NULL, maker_credentials TEXT NOT NULL,
        access_nonce TEXT NOT NULL, refresh_digest TEXT NOT NULL, expires INTEGER NOT NULL
      );
      CREATE TABLE IF NOT EXISTS ide_sso_tickets (
        digest TEXT PRIMARY KEY, owner TEXT NOT NULL UNIQUE, maker_credentials TEXT NOT NULL, expires INTEGER NOT NULL
      );
      CREATE TABLE IF NOT EXISTS ide_projects (
        owner TEXT NOT NULL, id TEXT NOT NULL, object_key TEXT NOT NULL UNIQUE,
        name TEXT NOT NULL, revision INTEGER NOT NULL, size INTEGER NOT NULL, checksum TEXT NOT NULL,
        created_at TEXT NOT NULL, updated_at TEXT NOT NULL, saved_at TEXT NOT NULL,
        PRIMARY KEY (owner, id)
      );
      CREATE TABLE IF NOT EXISTS ide_object_cleanup (object_key TEXT PRIMARY KEY);
    `);
        return database;
    }
    catch (error) {
        database.close();
        throw error;
    }
}
function transaction(database, work) {
    database.exec('BEGIN IMMEDIATE');
    try {
        const result = work();
        database.exec('COMMIT');
        return result;
    }
    catch (error) {
        database.exec('ROLLBACK');
        throw error;
    }
}
class SerialQueue {
    pending = new Map();
    async run(key, work) {
        const preceding = this.pending.get(key);
        let release;
        const current = new Promise((resolve) => { release = resolve; });
        this.pending.set(key, current);
        try {
            await preceding;
            return await work();
        }
        finally {
            release();
            if (this.pending.get(key) === current)
                this.pending.delete(key);
        }
    }
}
exports.SerialQueue = SerialQueue;
