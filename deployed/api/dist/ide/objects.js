"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MinioProjectObjects = exports.storageUnavailable = void 0;
const minio_1 = require("minio");
const api_error_1 = require("../common/api-error");
const config_1 = require("../config");
const storageUnavailable = () => new api_error_1.ApiError(503, 'STORAGE_UNAVAILABLE', 'Project object storage is unavailable.');
exports.storageUnavailable = storageUnavailable;
class MinioProjectObjects {
    config;
    client;
    constructor(config) {
        this.config = config;
        const endpoint = new URL(config.minioEndpoint);
        const useSSL = endpoint.protocol === 'https:';
        this.client = new minio_1.Client({
            endPoint: endpoint.hostname.replace(/^\[|\]$/g, ''),
            port: endpoint.port ? Number(endpoint.port) : useSSL ? 443 : 80,
            useSSL,
            accessKey: config.minioAccessKey,
            secretKey: config.minioSecretKey,
        });
    }
    async probe() {
        try {
            if (await this.client.bucketExists(this.config.minioBucket))
                return;
        }
        catch {
            throw (0, exports.storageUnavailable)();
        }
        throw (0, exports.storageUnavailable)();
    }
    async put(key, archive) {
        try {
            await this.client.putObject(this.config.minioBucket, key, archive, archive.length, {
                'Content-Type': config_1.OPENBLOCK_MEDIA_TYPE,
            });
        }
        catch {
            throw (0, exports.storageUnavailable)();
        }
    }
    async get(key) {
        try {
            return await this.client.getObject(this.config.minioBucket, key);
        }
        catch {
            throw (0, exports.storageUnavailable)();
        }
    }
    async remove(key) {
        try {
            await this.client.removeObject(this.config.minioBucket, key);
        }
        catch {
            throw (0, exports.storageUnavailable)();
        }
    }
}
exports.MinioProjectObjects = MinioProjectObjects;
