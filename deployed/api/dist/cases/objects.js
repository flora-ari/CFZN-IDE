"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.MinioCaseObjects = void 0;
exports.deadline = deadline;
exports.readLimited = readLimited;
const minio_1 = require("minio");
const http = __importStar(require("node:http"));
const https = __importStar(require("node:https"));
function restricted(key) {
    if (!/^cases\/v1\/(?:projects\/[a-f0-9]{64}\.(?:sb3|ob)|covers\/[a-f0-9]{64}\.(?:png|jpg|webp)|catalogs\/[a-f0-9]{64}\.json)$/.test(key)) {
        throw new Error('Invalid case object key.');
    }
}
class MinioCaseObjects {
    config;
    client;
    constructor(config) {
        this.config = config;
        const endpoint = new URL(config.minioEndpoint), useSSL = endpoint.protocol === 'https:';
        if (!['http:', 'https:'].includes(endpoint.protocol) || endpoint.username || endpoint.password || endpoint.pathname !== '/' || endpoint.search || endpoint.hash) {
            throw new Error('Invalid IDE_MINIO_ENDPOINT.');
        }
        const request = ((...args) => {
            const pending = (useSSL ? https.request : http.request)(...args);
            const timer = setTimeout(() => pending.destroy(new Error('Case storage timed out.')), 15000);
            pending.once('response', () => clearTimeout(timer));
            pending.once('error', () => clearTimeout(timer));
            pending.once('close', () => clearTimeout(timer));
            return pending;
        });
        this.client = new minio_1.Client({ endPoint: endpoint.hostname.replace(/^\[|\]$/g, ''),
            port: endpoint.port ? Number(endpoint.port) : useSSL ? 443 : 80, useSSL,
            accessKey: config.minioAccessKey, secretKey: config.minioSecretKey, transport: { request },
            retryOptions: { disableRetry: true } });
    }
    async stat(key) {
        restricted(key);
        const stat = await this.client.statObject(this.config.minioBucket, key);
        return { sizeBytes: stat.size, contentType: stat.metaData?.['content-type'] };
    }
    async get(key) {
        restricted(key);
        return this.client.getObject(this.config.minioBucket, key);
    }
    async put(key, bytes, contentType) {
        restricted(key);
        await this.client.putObject(this.config.minioBucket, key, bytes, bytes.length, { 'Content-Type': contentType });
    }
}
exports.MinioCaseObjects = MinioCaseObjects;
/** A late object stream must not survive a request that has already timed out. */
function deadline(operation, ms = 15000) {
    return new Promise((resolve, reject) => {
        let expired = false;
        const timer = setTimeout(() => { expired = true; reject(new Error('Case storage timed out.')); }, ms);
        operation.then((value) => {
            clearTimeout(timer);
            if (expired)
                value?.destroy?.();
            else
                resolve(value);
        }, (error) => { clearTimeout(timer); reject(error); });
    });
}
async function readLimited(stream, maximum, ms = 15000) {
    const timer = setTimeout(() => stream.destroy(new Error('Case read timed out.')), ms);
    const chunks = [];
    let size = 0;
    try {
        for await (const chunk of stream) {
            const bytes = Buffer.from(chunk);
            size += bytes.length;
            if (size > maximum)
                throw new Error('Case object exceeds size limit.');
            chunks.push(bytes);
        }
        return Buffer.concat(chunks);
    }
    finally {
        clearTimeout(timer);
        stream.destroy();
    }
}
