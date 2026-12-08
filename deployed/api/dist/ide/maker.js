"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MakerAccounts = exports.restricted = exports.unauthorized = exports.makerUnavailable = void 0;
exports.assertWritable = assertWritable;
const node_http_1 = require("node:http");
const node_https_1 = require("node:https");
const api_error_1 = require("../common/api-error");
const makerUnavailable = () => new api_error_1.ApiError(503, 'MAKER_UNAVAILABLE', 'The Maker account service is unavailable.');
exports.makerUnavailable = makerUnavailable;
const unauthorized = () => new api_error_1.ApiError(401, 'UNAUTHORIZED', 'Sign in to continue.');
exports.unauthorized = unauthorized;
const restricted = () => new api_error_1.ApiError(403, 'ACCOUNT_RESTRICTED', 'This account cannot write projects.');
exports.restricted = restricted;
function user(value) {
    const result = value;
    if (!result || (typeof result.id !== 'string' && typeof result.id !== 'number') ||
        (typeof result.id === 'number' && !Number.isSafeInteger(result.id)) ||
        !String(result.id).trim() || String(result.id).length > 256)
        throw (0, exports.makerUnavailable)();
    return result;
}
function credentials(value) {
    const result = value;
    if (!result || typeof result.access !== 'string' || !result.access ||
        typeof result.refresh !== 'string' || !result.refresh)
        throw (0, exports.makerUnavailable)();
    return { access: result.access, refresh: result.refresh };
}
async function readResponse(response) {
    const chunks = [];
    let size = 0;
    for await (const chunk of response) {
        size += chunk.length;
        if (size > 256 * 1024)
            throw new Error('Maker response exceeded the allowed size.');
        chunks.push(chunk);
    }
    return new Response(size === 0 ? null : Buffer.concat(chunks), { status: response.statusCode });
}
const requestMaker = (url, { method, headers, body, signal }) => {
    const send = url.startsWith('https:') ? node_https_1.request : node_http_1.request;
    return new Promise((resolve, reject) => {
        const request = send(url, { method, headers, signal }, (response) => {
            void readResponse(response).then(resolve, reject);
        });
        request.once('error', reject);
        request.end(body);
    });
};
class MakerAccounts {
    config;
    request;
    constructor(config, request = requestMaker) {
        this.config = config;
        this.request = request;
    }
    async login(username, password) {
        const value = await this.call('login', { username, password }, undefined, () => new api_error_1.ApiError(401, 'INVALID_CREDENTIALS', 'The username or password is incorrect.'));
        return { credentials: credentials(value), user: user(value?.user) };
    }
    async me(access) {
        return user(await this.call('me', undefined, access));
    }
    async refresh(refresh) {
        return credentials(await this.call('refresh', { refresh }));
    }
    async logout(refresh, access) {
        await this.call('logout', { refresh }, access);
    }
    async call(operation, body, bearer, rejected = exports.unauthorized) {
        const headers = { Accept: 'application/json' };
        if (this.config.makerHost)
            headers.Host = this.config.makerHost;
        const payload = body ? JSON.stringify(body) : undefined;
        if (payload) {
            headers['Content-Type'] = 'application/json';
            headers['Content-Length'] = String(Buffer.byteLength(payload));
        }
        if (bearer)
            headers.Authorization = 'Bearer ' + bearer;
        let response;
        try {
            response = await this.request(this.config.makerBaseUrl + '/api/v1/auth/' + operation + '/', {
                method: body ? 'POST' : 'GET',
                headers, body: payload,
                redirect: 'error', signal: AbortSignal.timeout(5000),
            });
        }
        catch {
            throw (0, exports.makerUnavailable)();
        }
        if (response.status === 429)
            throw new api_error_1.ApiError(429, 'RATE_LIMITED', 'Try again in a minute.');
        if (response.status === 403)
            throw (0, exports.restricted)();
        if (response.status === 400 || response.status === 401)
            throw rejected();
        if (!response.ok)
            throw (0, exports.makerUnavailable)();
        if (operation === 'logout')
            return undefined;
        try {
            return await response.json();
        }
        catch {
            throw (0, exports.makerUnavailable)();
        }
    }
}
exports.MakerAccounts = MakerAccounts;
function assertWritable(user) {
    if (user.is_banned === true || user.restriction)
        throw (0, exports.restricted)();
}
