"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CustomModuleAccess = exports.CUSTOM_MODULE_ROUTE = void 0;
const node_crypto_1 = require("node:crypto");
const api_error_1 = require("../common/api-error");
exports.CUSTOM_MODULE_ROUTE = '/api/v1/custom-modules';
const defaultOrigins = ['http://127.0.0.1:5173', 'http://localhost:5173'];
const cookieLifetimeMs = 365 * 24 * 60 * 60 * 1000;
const digest = (parts) => (0, node_crypto_1.createHash)('sha256').update(JSON.stringify(parts)).digest('hex');
const scope = (parts) => digest(parts);
const authRequired = () => new api_error_1.ApiError(401, 'CUSTOM_MODULE_AUTH_REQUIRED', 'A valid custom module session is required.');
const originDenied = () => new api_error_1.ApiError(403, 'CUSTOM_MODULE_ORIGIN_FORBIDDEN', 'Use an approved same-origin editor address.');
class CustomModuleAccess {
    store;
    identity;
    origins;
    constructor(store, origins = process.env.CUSTOM_MODULE_ORIGINS?.split(',').map((value) => value.trim()) ?? defaultOrigins, identity) {
        this.store = store;
        this.identity = identity;
        this.origins = [...new Set(origins)].map((value) => {
            const url = URL.parse(value);
            if (!url || !['http:', 'https:'].includes(url.protocol) || url.origin !== value) {
                throw new Error('Provide exact HTTP(S) origins in CUSTOM_MODULE_ORIGINS.');
            }
            return url;
        });
    }
    async resolve(request, response, bootstrap) {
        const origin = this.requestOrigin(request);
        if (this.identity)
            return this.verifiedOwner(request);
        const name = `cfzn-module-session-${digest([origin.origin]).slice(0, 24)}`;
        const options = { path: exports.CUSTOM_MODULE_ROUTE, httpOnly: true, sameSite: 'strict', secure: origin.protocol === 'https:' };
        const prefix = `${name}=`;
        const cookies = request.get('cookie')?.split(';').map((cookie) => cookie.trim())
            .filter((cookie) => cookie.startsWith(prefix)) ?? [];
        if (cookies.length) {
            const token = cookies[0].slice(prefix.length);
            if (cookies.length === 1 && /^[0-9a-f]{64}$/.test(token)) {
                const owner = scope(['browser', origin.origin, token]);
                if (await this.store.hasBrowserOwner(owner))
                    return owner;
            }
            if (bootstrap)
                response.clearCookie(name, options);
            throw authRequired();
        }
        if (!bootstrap)
            throw authRequired();
        const token = (0, node_crypto_1.randomBytes)(32).toString('hex');
        const owner = scope(['browser', origin.origin, token]);
        if (!await this.store.reserveBrowserOwner(owner)) {
            throw new api_error_1.ApiError(503, 'CUSTOM_MODULE_IDENTITY_UNAVAILABLE', 'Try opening the custom module directory again.');
        }
        response.cookie(name, token, { ...options, maxAge: cookieLifetimeMs });
        return owner;
    }
    requestOrigin(request) {
        const supplied = request.get('origin');
        const site = request.get('sec-fetch-site');
        if (site && site !== 'same-origin' && site !== 'none')
            throw originDenied();
        // The same-origin reverse proxy preserves Host. Forwarded headers are not identity inputs.
        const candidates = this.origins.filter((origin) => origin.host === request.get('host'));
        const isRead = request.method === 'GET' || request.method === 'HEAD';
        if (supplied || !isRead) {
            const approved = candidates.find((origin) => origin.origin === supplied);
            if (approved)
                return approved;
        }
        else {
            const approved = candidates.length === 1 ? candidates[0] :
                candidates.find((origin) => origin.protocol === `${request.protocol}:`);
            if (approved)
                return approved;
        }
        throw originDenied();
    }
    async verifiedOwner(request) {
        let identity;
        try {
            identity = await this.identity?.resolve(request);
        }
        catch {
            throw new api_error_1.ApiError(503, 'CUSTOM_MODULE_IDENTITY_UNAVAILABLE', 'Custom module identity verification is unavailable.');
        }
        if (!identity || typeof identity.issuer !== 'string' || !identity.issuer.trim() ||
            typeof identity.subject !== 'string' || !identity.subject.trim() ||
            (identity.tenant !== undefined && (typeof identity.tenant !== 'string' || !identity.tenant.trim()))) {
            throw authRequired();
        }
        return scope(['account', identity.issuer, identity.tenant ?? '', identity.subject]);
    }
}
exports.CustomModuleAccess = CustomModuleAccess;
