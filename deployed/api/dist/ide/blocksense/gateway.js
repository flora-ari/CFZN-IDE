"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.readGatewayConfig = readGatewayConfig;
exports.serviceToken = serviceToken;
exports.createBlockSenseGateway = createBlockSenseGateway;
const express_1 = require("express");
const node_crypto_1 = require("node:crypto");
const request_schema_json_1 = __importDefault(require("./request.schema.json"));
const response_schema_json_1 = __importDefault(require("./response.schema.json"));
const state_request_schema_json_1 = __importDefault(require("./state-request.schema.json"));
const state_response_schema_json_1 = __importDefault(require("./state-response.schema.json"));
const schema_1 = require("./schema");
const inline_gateway_1 = require("./inline-gateway");
class GatewayError extends Error {
    status;
    code;
    constructor(status, code, message) {
        super(message);
        this.status = status;
        this.code = code;
    }
}
const fail = (status, code, message) => { throw new GatewayError(status, code, message); };
const sha256 = (value) => (0, node_crypto_1.createHash)('sha256').update(value).digest('hex');
const internalPath = '/internal/v1/completions';
const internalStatePath = '/internal/v2/state';
const maxBytes = 256 * 1024;
/** Only fixed loopback endpoints are supported in the first deployment. */
function readGatewayConfig(env = process.env) {
    if (!env.BLOCKSENSE_URL && !env.BLOCKSENSE_SERVICE_SECRET)
        return undefined;
    const url = URL.parse(env.BLOCKSENSE_URL ?? '');
    const secret = env.BLOCKSENSE_SERVICE_SECRET ?? '';
    if (!url || url.protocol !== 'http:' || !['127.0.0.1', '[::1]'].includes(url.hostname) ||
        url.username || url.password || url.search || url.hash || !['', '/'].includes(url.pathname) ||
        Buffer.byteLength(secret) < 32)
        throw new Error('Invalid BlockSense loopback configuration.');
    const textEngine = env.BLOCKSENSE_TEXT_ENGINE ?? 'legacy-v2';
    if (!['fim-v3', 'legacy-v2', 'disabled'].includes(textEngine))
        throw new Error('Invalid BlockSense text engine.');
    return { url: url.origin, secret, textEngine: textEngine };
}
function serviceToken(secret, owner, body, now = Math.floor(Date.now() / 1000), scope = 'complete') {
    const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
    const claims = {
        iss: 'cfzn-ide-ai-gateway', aud: 'blocksense-completion',
        sub: (0, node_crypto_1.createHmac)('sha256', secret).update('owner:' + owner).digest('hex'),
        iat: now, exp: now + 30, jti: (0, node_crypto_1.randomUUID)(), scope, method: 'POST', path: scope === 'state' ? internalStatePath : internalPath,
        body_sha256: sha256(body),
    };
    const payload = Buffer.from(JSON.stringify(claims)).toString('base64url');
    const signingInput = header + '.' + payload;
    return signingInput + '.' + (0, node_crypto_1.createHmac)('sha256', secret).update(signingInput).digest('base64url');
}
async function readResponse(response) {
    const stream = response.body;
    if (!stream || response.headers.get('content-type')?.split(';', 1)[0].trim() !== 'application/json') {
        return fail(502, 'COMPLETION_UPSTREAM_ERROR', '补全服务返回了无效响应。');
    }
    const reader = stream.getReader(), chunks = [];
    let size = 0;
    try {
        while (true) {
            const { done, value } = await reader.read();
            if (done)
                break;
            size += value.byteLength;
            if (size > 64 * 1024) {
                await reader.cancel();
                fail(502, 'COMPLETION_UPSTREAM_ERROR', '补全响应超过限制。');
            }
            chunks.push(value);
        }
        return JSON.parse(Buffer.concat(chunks).toString('utf8'));
    }
    catch (error) {
        if (error instanceof GatewayError)
            throw error;
        return fail(502, 'COMPLETION_UPSTREAM_ERROR', '补全服务返回了无效响应。');
    }
    finally {
        reader.releaseLock();
    }
}
function validateResult(result, input) {
    if (!(0, schema_1.matchesSchema)(result, response_schema_json_1.default) || result.requestId !== input.requestId ||
        (0, schema_1.canonicalJson)(result.snapshot) !== (0, schema_1.canonicalJson)(input.snapshot)) {
        fail(502, 'COMPLETION_UPSTREAM_ERROR', '补全响应与当前请求不一致。');
    }
    const ids = new Set(), sources = new Set();
    for (const candidate of result.candidates) {
        if (ids.has(candidate.id))
            fail(502, 'COMPLETION_UPSTREAM_ERROR', '补全候选无效。');
        ids.add(candidate.id);
        sources.add(candidate.source);
        const action = candidate.action;
        if (input.context.kind === 'blocks' ? action.kind !== 'insertBlock' ||
            !input.context.templates.some((item) => item.id === action.templateId) :
            action.kind !== 'insertText' || action.cursorOffset !== input.context.cursorOffset || action.sourceHash !== input.context.sourceHash) {
            fail(502, 'COMPLETION_UPSTREAM_ERROR', '补全候选不属于当前编辑上下文。');
        }
    }
    const actual = sources.size > 1 ? 'mixed' : sources.size ? [...sources][0] : 'none';
    if (actual !== result.provenance.source || sources.has('llm') !== (result.provenance.model !== null) ||
        result.provenance.degraded !== (result.provenance.reason !== null)) {
        fail(502, 'COMPLETION_UPSTREAM_ERROR', '补全来源无效。');
    }
}
function createBlockSenseGateway(options) {
    const router = (0, express_1.Router)();
    const counters = new Map(), active = new Set();
    let window = 0;
    router.use('/inline', (0, inline_gateway_1.createInlineGateway)(options, owner => {
        const now = Math.floor(Date.now() / 60_000);
        if (now !== window) {
            counters.clear();
            window = now;
        }
        const key = 'complete:' + owner, count = (counters.get(key) ?? 0) + 1;
        counters.set(key, count);
        return count <= 20;
    }));
    const authorize = (kind) => (request, response, next) => {
        response.set({ 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer' });
        void (async () => {
            if (request.get('origin') !== options.publicOrigin ||
                (request.get('sec-fetch-site') && request.get('sec-fetch-site') !== 'same-origin')) {
                fail(403, 'FORBIDDEN', '请从 IDE 页面请求代码提示。');
            }
            const principal = await options.principal(request);
            const expected = request.get('x-ide-account-id');
            if (!expected)
                fail(400, 'VALIDATION_ERROR', '缺少账号绑定。');
            if (expected !== encodeURIComponent(principal.owner))
                fail(409, 'ACCOUNT_CHANGED', '账号已切换，请重新进入编辑器。');
            options.assertEligible(principal.user);
            if (!options.config)
                fail(503, 'COMPLETION_UNAVAILABLE', '代码提示服务尚未配置。');
            if (request.get('content-encoding') && request.get('content-encoding') !== 'identity') {
                fail(415, 'UNSUPPORTED_MEDIA_TYPE', '代码提示仅支持未压缩的 JSON。');
            }
            if (request.get('content-type')?.split(';', 1)[0].trim().toLowerCase() !== 'application/json') {
                fail(415, 'UNSUPPORTED_MEDIA_TYPE', '代码提示需要 JSON 格式。');
            }
            const now = Math.floor(Date.now() / 60_000);
            if (now !== window) {
                counters.clear();
                window = now;
            }
            const counterKey = kind + ':' + principal.owner;
            const count = (counters.get(counterKey) ?? 0) + 1;
            if (count > (kind === 'state' ? 60 : 20)) {
                response.set('Retry-After', '60');
                fail(429, 'RATE_LIMITED', '请求较多，请稍后重试。');
            }
            counters.set(counterKey, count);
            if (kind === 'complete' && (active.has(principal.owner) || active.size >= 4))
                fail(503, 'SERVICE_BUSY', '代码提示正在处理其他请求。');
            if (kind === 'complete')
                active.add(principal.owner);
            const abort = new AbortController(), timer = setTimeout(() => abort.abort(), kind === 'complete' ? 23_000 : 10_000);
            const release = () => {
                clearTimeout(timer);
                if (kind === 'complete')
                    active.delete(principal.owner);
                abort.abort();
                response.off('finish', release);
                response.off('close', release);
            };
            response.once('finish', release);
            response.once('close', release);
            response.locals.blockSense = { principal, signal: abort.signal };
            if (response.destroyed) {
                release();
                return;
            }
            next();
        })().catch(next);
    };
    router.post('/completions', authorize('complete'), (0, express_1.json)({ limit: maxBytes, inflate: false, strict: true }), (request, response, next) => {
        void (async () => {
            const input = request.body;
            if (!(0, schema_1.matchesSchema)(input, request_schema_json_1.default))
                fail(400, 'VALIDATION_ERROR', '代码提示请求格式无效。');
            if (input.context.kind === 'text' && options.config?.textEngine && options.config.textEngine !== 'legacy-v2')
                fail(409, 'TEXT_ENGINE_CHANGED', '文本补全接口已更新。');
            if (sha256((0, schema_1.canonicalJson)(input.context)) !== input.snapshot.contextHash)
                fail(422, 'INVALID_CONTEXT', '编辑上下文摘要无效。');
            const { principal, signal } = response.locals.blockSense;
            const checkProject = () => {
                if (input.project.kind === 'cloud' && options.readProject(principal.owner, input.project.id).revision !== input.project.baseRevision) {
                    fail(412, 'REVISION_CONFLICT', '项目版本已变化，请重新请求代码提示。');
                }
            };
            checkProject();
            const body = JSON.stringify(input), config = options.config;
            const upstream = await (options.fetch ?? fetch)(config.url + internalPath, {
                method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + serviceToken(config.secret, principal.owner, body) },
                body, signal, redirect: 'error',
            });
            if (!upstream.ok) {
                await upstream.body?.cancel();
                if (upstream.status === 429) {
                    response.set('Retry-After', '60');
                    fail(429, 'RATE_LIMITED', '请求较多，请稍后重试。');
                }
                if (upstream.status === 503)
                    fail(503, 'SERVICE_BUSY', '代码提示服务繁忙，请稍后重试。');
                fail(502, 'COMPLETION_UPSTREAM_ERROR', '代码提示服务暂时不可用。');
            }
            const result = await readResponse(upstream);
            validateResult(result, input);
            const current = await options.principal(request);
            if (current.owner !== principal.owner)
                fail(409, 'ACCOUNT_CHANGED', '账号已切换，请重新进入编辑器。');
            options.assertEligible(current.user);
            checkProject();
            signal.throwIfAborted();
            response.status(200).json(result);
        })().catch(error => {
            if (error instanceof GatewayError || typeof error?.getStatus === 'function')
                return next(error);
            next(new GatewayError(503, 'COMPLETION_UNAVAILABLE', '暂时无法连接代码提示服务，请稍后重试。'));
        });
    });
    router.post('/state', authorize('state'), (0, express_1.json)({ limit: 4 * 1024, inflate: false, strict: true }), (request, response, next) => {
        void (async () => {
            const input = request.body;
            if (!(0, schema_1.matchesSchema)(input, state_request_schema_json_1.default))
                fail(400, 'VALIDATION_ERROR', '代码提示状态格式无效。');
            const { principal, signal } = response.locals.blockSense;
            const checkProject = () => {
                if (input.project.kind === 'cloud' && options.readProject(principal.owner, input.project.id).revision !== input.project.baseRevision) {
                    fail(412, 'REVISION_CONFLICT', '项目版本已变化。');
                }
            };
            checkProject();
            const body = JSON.stringify(input), config = options.config;
            const upstream = await (options.fetch ?? fetch)(config.url + internalStatePath, {
                method: 'POST', headers: { 'Content-Type': 'application/json',
                    Authorization: 'Bearer ' + serviceToken(config.secret, principal.owner, body, undefined, 'state') },
                body, signal, redirect: 'error',
            });
            if (!upstream.ok) {
                await upstream.body?.cancel();
                fail(502, 'COMPLETION_UPSTREAM_ERROR', '代码提示状态服务暂时不可用。');
            }
            const result = await readResponse(upstream);
            if (!(0, schema_1.matchesSchema)(result, state_response_schema_json_1.default))
                fail(502, 'COMPLETION_UPSTREAM_ERROR', '代码提示状态响应无效。');
            const current = await options.principal(request);
            if (current.owner !== principal.owner)
                fail(409, 'ACCOUNT_CHANGED', '账号已切换。');
            options.assertEligible(current.user);
            checkProject();
            signal.throwIfAborted();
            response.status(200).json(result);
        })().catch(error => {
            if (error instanceof GatewayError || typeof error?.getStatus === 'function')
                return next(error);
            next(new GatewayError(503, 'COMPLETION_UNAVAILABLE', '代码提示状态服务暂时不可用。'));
        });
    });
    router.all('/completions', (_request, response) => {
        response.set({ Allow: 'POST', 'Cache-Control': 'no-store' }).status(405).json({ error: { code: 'METHOD_NOT_ALLOWED', message: 'Use POST.' } });
    });
    router.all('/state', (_request, response) => {
        response.set({ Allow: 'POST', 'Cache-Control': 'no-store' }).status(405).json({ error: { code: 'METHOD_NOT_ALLOWED', message: 'Use POST.' } });
    });
    router.use((error, _request, response, next) => {
        if (response.destroyed)
            return;
        if (error instanceof GatewayError)
            return response.status(error.status).json({ error: { code: error.code, message: error.message } });
        if (error?.type === 'entity.too.large')
            return response.status(413).json({ error: { code: 'PAYLOAD_TOO_LARGE', message: '代码提示上下文超过限制。' } });
        if (error?.type === 'entity.parse.failed')
            return response.status(400).json({ error: { code: 'INVALID_JSON', message: '无效 JSON。' } });
        next(error);
    });
    return router;
}
