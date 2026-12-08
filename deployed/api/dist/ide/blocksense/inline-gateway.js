"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.inlineServiceToken = inlineServiceToken;
exports.createInlineGateway = createInlineGateway;
const express_1 = require("express");
const node_crypto_1 = require("node:crypto");
const inline_validation_1 = require("./inline-validation");
const inline_stream_1 = require("./inline-stream");
const completePath = '/internal/v3/inline/completions', cancelPath = '/internal/v3/inline/cancel';
class InlineError extends Error {
    status;
    code;
    constructor(status, code, message) {
        super(message);
        this.status = status;
        this.code = code;
    }
}
const fail = (status, code, message) => { throw new InlineError(status, code, message); };
function inlineServiceToken(secret, owner, body, path, deadlineAtMs) {
    const now = Math.floor(Date.now() / 1000);
    const head = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
    const payload = Buffer.from(JSON.stringify({ iss: 'cfzn-ide-ai-gateway', aud: 'blocksense-completion',
        sub: (0, node_crypto_1.createHmac)('sha256', secret).update('owner:' + owner).digest('hex'), iat: now, exp: now + 5,
        jti: (0, node_crypto_1.randomUUID)(), scope: path === completePath ? 'inline:complete' : 'inline:cancel', method: 'POST', path,
        body_sha256: (0, node_crypto_1.createHash)('sha256').update(body).digest('hex'), deadlineAtMs })).toString('base64url');
    const text = head + '.' + payload;
    return text + '.' + (0, node_crypto_1.createHmac)('sha256', secret).update(text).digest('base64url');
}
function bounded(work, signal) {
    return new Promise((resolve, reject) => {
        const abort = () => reject(new InlineError(503, 'COMPLETION_TIMEOUT', '代码提示请求已结束。'));
        if (signal.aborted) {
            abort();
            return;
        }
        signal.addEventListener('abort', abort, { once: true });
        work.then(resolve, reject).finally(() => signal.removeEventListener('abort', abort));
    });
}
function createInlineGateway(options, rate) {
    const router = (0, express_1.Router)();
    const checkProject = (owner, project) => {
        if (project.kind === 'cloud' && options.readProject(owner, project.id).revision !== project.baseRevision)
            fail(412, 'REVISION_CONFLICT', '项目版本已变化。');
    };
    const authorize = async (request, signal) => {
        let sameOrigin = request.get('origin') === options.publicOrigin;
        // Browsers normally omit Origin on same-origin GET; require its actual fetch/referrer context instead.
        if (!request.get('origin') && request.method === 'GET' && request.get('sec-fetch-site') === 'same-origin') {
            try {
                sameOrigin = new URL(request.get('referer') ?? '').origin === options.publicOrigin;
            }
            catch {
                sameOrigin = false;
            }
        }
        if (!sameOrigin ||
            (request.get('sec-fetch-site') && request.get('sec-fetch-site') !== 'same-origin'))
            fail(403, 'FORBIDDEN', '请从 IDE 页面请求。');
        const principal = await bounded(options.principal(request), signal);
        if (request.get('x-ide-account-id') !== encodeURIComponent(principal.owner))
            fail(409, 'ACCOUNT_CHANGED', '账号已变化。');
        options.assertEligible(principal.user);
        signal.throwIfAborted();
        return principal;
    };
    const run = (handler) => (request, response, next) => {
        const start = Date.now(), deadline = start + 3000, abort = new AbortController();
        response.set({ 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer', 'X-Accel-Buffering': 'no' });
        const timer = setTimeout(() => abort.abort(), 3000);
        const close = () => { if (!response.writableEnded)
            abort.abort(); };
        request.once('aborted', close);
        response.once('close', close);
        void handler(request, response, abort.signal, deadline, start).catch(error => {
            if (response.destroyed || response.writableEnded)
                return;
            if (response.headersSent) {
                response.end('event: error\ndata: ' + JSON.stringify({ requestId: request.body?.requestId ?? '',
                    error: { code: error instanceof InlineError ? error.code : 'COMPLETION_UNAVAILABLE', message: '代码提示请求已结束。' } }) + '\n\n');
                return;
            }
            if (error instanceof InlineError)
                response.status(error.status).json({ error: { code: error.code, message: error.message } });
            else if (error?.type === 'entity.too.large')
                response.status(413).json({ error: { code: 'PAYLOAD_TOO_LARGE', message: '请求超过限制。' } });
            else if (error?.type === 'entity.parse.failed')
                response.status(400).json({ error: { code: 'INVALID_JSON', message: '无效 JSON。' } });
            else if (typeof error?.getStatus === 'function')
                next(error);
            else
                response.status(503).json({ error: { code: 'COMPLETION_UNAVAILABLE', message: '代码提示暂时不可用。' } });
        }).finally(() => { clearTimeout(timer); request.off('aborted', close); response.off('close', close); abort.abort(); });
    };
    const parse = (request, response, signal, limit = 256 * 1024) => bounded(new Promise((resolve, reject) => {
        if (request.get('content-type')?.split(';', 1)[0].trim().toLowerCase() !== 'application/json' ||
            (request.get('content-encoding') && request.get('content-encoding') !== 'identity')) {
            reject(new InlineError(415, 'UNSUPPORTED_MEDIA_TYPE', '需要 JSON。'));
            return;
        }
        (0, express_1.json)({ limit, inflate: false, strict: true })(request, response, error => error ? reject(error) : resolve());
    }), signal);
    router.get('/capabilities', run(async (request, response, signal) => {
        await authorize(request, signal);
        response.json({ schemaVersion: '3', textEngine: options.config ? (options.config.textEngine ?? 'legacy-v2') : 'disabled' });
    }));
    router.post('/completions', run(async (request, response, signal, deadline, start) => {
        const principal = await authorize(request, signal);
        if (!options.config || options.config.textEngine !== 'fim-v3')
            fail(503, 'COMPLETION_UNAVAILABLE', '文本补全未启用。');
        if (!rate(principal.owner))
            fail(429, 'RATE_LIMITED', '请求较多，请稍后重试。');
        await parse(request, response, signal);
        if (!(0, inline_validation_1.validInlineRequest)(request.body))
            fail(422, 'INVALID_CONTEXT', '文本上下文无效。');
        const input = request.body;
        checkProject(principal.owner, input.project);
        const body = JSON.stringify(input), config = options.config;
        const upstream = await bounded((options.fetch ?? fetch)(config.url + completePath, { method: 'POST', body, signal,
            redirect: 'error', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + inlineServiceToken(config.secret, principal.owner, body, completePath, deadline) } }), signal);
        if (!upstream.ok || !upstream.body || upstream.headers.get('content-type')?.split(';', 1)[0] !== 'text/event-stream') {
            await upstream.body?.cancel();
            fail(upstream.status === 429 ? 429 : upstream.status === 503 ? 503 : 502, 'COMPLETION_UNAVAILABLE', '文本补全暂时不可用。');
        }
        let meta = false, terminal = false, candidate = false, seq = 0, firstContent = null;
        const send = async (frame) => {
            signal.throwIfAborted();
            if (!response.headersSent) {
                response.status(200).type('text/event-stream');
                response.flushHeaders();
            }
            if (!response.write('event: ' + frame.event + '\ndata: ' + JSON.stringify(frame.data) + '\n\n'))
                await bounded(new Promise(resolve => response.once('drain', resolve)), signal);
        };
        await (0, inline_stream_1.consumeInlineSse)(upstream.body, signal, async (event, data) => {
            const raw = { event, data };
            if (!(0, inline_validation_1.validInlineEvent)(raw, input) || terminal)
                fail(502, 'COMPLETION_UPSTREAM_ERROR', '补全流格式无效。');
            const frame = raw;
            if (frame.event === 'meta') {
                if (meta)
                    fail(502, 'COMPLETION_UPSTREAM_ERROR', '重复状态。');
                meta = true;
            }
            else if (!meta)
                fail(502, 'COMPLETION_UPSTREAM_ERROR', '缺少状态。');
            if (frame.event === 'delta') {
                if (candidate || frame.data.sequence !== ++seq)
                    fail(502, 'COMPLETION_UPSTREAM_ERROR', '补全序号无效。');
                if (frame.data.text.length && firstContent === null)
                    firstContent = Date.now() - start;
            }
            if (frame.event === 'candidate') {
                if (candidate)
                    fail(502, 'COMPLETION_UPSTREAM_ERROR', '重复候选。');
                const current = await bounded(options.principal(request), signal);
                if (current.owner !== principal.owner)
                    fail(409, 'ACCOUNT_CHANGED', '账号已变化。');
                options.assertEligible(current.user);
                checkProject(principal.owner, input.project);
                signal.throwIfAborted();
                candidate = true;
            }
            if (frame.event === 'done') {
                if ((frame.data.reason === 'complete') !== candidate)
                    fail(502, 'COMPLETION_UPSTREAM_ERROR', '补全终态无效。');
                frame.data.metrics.gatewayToFirstContentMs = firstContent;
                frame.data.metrics.gatewayToCandidateMs = candidate ? Date.now() - start : null;
                terminal = true;
            }
            if (frame.event === 'error')
                terminal = true;
            await send(frame);
        });
        if (!terminal)
            fail(502, 'COMPLETION_UPSTREAM_ERROR', '补全流未完成。');
        response.end();
    }));
    router.post('/cancel', run(async (request, response, signal, deadline) => {
        const principal = await authorize(request, signal);
        await parse(request, response, signal, 4096);
        if (!(0, inline_validation_1.validInlineCancel)(request.body))
            fail(400, 'VALIDATION_ERROR', '取消请求无效。');
        checkProject(principal.owner, request.body.project);
        if (!options.config || options.config.textEngine !== 'fim-v3') {
            response.sendStatus(204);
            return;
        }
        const body = JSON.stringify(request.body), config = options.config;
        const upstream = await bounded((options.fetch ?? fetch)(config.url + cancelPath, { method: 'POST', body, signal,
            redirect: 'error', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + inlineServiceToken(config.secret, principal.owner, body, cancelPath, deadline) } }), signal);
        await upstream.body?.cancel();
        if (upstream.status !== 204)
            fail(502, 'COMPLETION_UPSTREAM_ERROR', '取消请求失败。');
        response.sendStatus(204);
    }));
    router.all(['/capabilities', '/completions', '/cancel'], (_request, response) => response.status(405).json({ error: { code: 'METHOD_NOT_ALLOWED', message: 'Unsupported method.' } }));
    return router;
}
