"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.IdeAuthController = exports.RateLimit = exports.IDE_CONFIG = exports.IDE_AUTH = void 0;
exports.sameOrigin = sameOrigin;
exports.authHeaders = authHeaders;
const common_1 = require("@nestjs/common");
const api_error_1 = require("../common/api-error");
const auth_1 = require("./auth");
const maker_1 = require("./maker");
exports.IDE_AUTH = Symbol('IDE_AUTH');
exports.IDE_CONFIG = Symbol('IDE_CONFIG');
class RateLimit {
    counters = new Map();
    window = 0;
    check(key, limit) {
        const window = Math.floor(Date.now() / 60_000);
        if (this.window !== window) {
            this.window = window;
            this.counters.clear();
        }
        const count = (this.counters.get(key) ?? 0) + 1;
        if (count > limit)
            throw new api_error_1.ApiError(429, 'RATE_LIMITED', 'Try again in a minute.');
        this.counters.set(key, count);
    }
}
exports.RateLimit = RateLimit;
function sameOrigin(request, origin) {
    const actual = request.get('origin');
    const site = request.get('sec-fetch-site');
    if ((actual && actual !== origin) || (site && site !== 'same-origin' && site !== 'none')) {
        throw new api_error_1.ApiError(403, 'FORBIDDEN', 'Use the IDE origin for this request.');
    }
}
function authHeaders(config) {
    return (request, response, next) => {
        response.set({ 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer' });
        if (/^\/sso-ticket\/?$/i.test(request.path)) {
            response.vary('Origin');
            if (request.get('origin') === config.portalOrigin) {
                response.set({
                    'Access-Control-Allow-Origin': config.portalOrigin,
                    'Access-Control-Allow-Methods': 'POST',
                    'Access-Control-Allow-Headers': 'Authorization, Content-Type',
                });
            }
        }
        next();
    };
}
function fields(value, allowEmpty = false) {
    if (allowEmpty && value === undefined)
        return {};
    if (typeof value !== 'object' || !value || Array.isArray(value))
        throw (0, api_error_1.invalid)('Provide a JSON object.');
    return value;
}
function text(value, key, max) {
    if (typeof value !== 'string' || !value.trim() || value.length > max)
        throw (0, api_error_1.invalid)('Invalid ' + key + '.', key);
    return value;
}
function optionalRefresh(value) {
    const refresh = fields(value, true).refresh;
    return refresh === undefined ? undefined : text(refresh, 'refresh', 8192);
}
let IdeAuthController = class IdeAuthController {
    auth;
    config;
    limits = new RateLimit();
    constructor(auth, config) {
        this.auth = auth;
        this.config = config;
    }
    login(body, request, response) {
        sameOrigin(request, this.config.publicOrigin);
        this.limits.check('login:' + request.ip, 10);
        const input = fields(body);
        return this.auth.login(text(input.username, 'username', 254), text(input.password, 'password', 1024), response);
    }
    async me(request) {
        return (await this.auth.principal(request)).user;
    }
    refresh(body, request, response) {
        sameOrigin(request, this.config.publicOrigin);
        return this.auth.refresh(request, optionalRefresh(body), response);
    }
    async logout(body, request, response) {
        sameOrigin(request, this.config.publicOrigin);
        // An invalid explicit token must not prevent removal of the browser cookies.
        let refresh;
        try {
            refresh = optionalRefresh(body);
        }
        catch { /* use the browser cookie */ }
        await this.auth.logout(request, refresh, response);
        return { ok: true };
    }
    preflight(request) {
        if (request.get('origin') !== this.config.portalOrigin)
            sameOrigin(request, this.config.publicOrigin);
    }
    ticket(request) {
        if (request.get('origin') !== this.config.portalOrigin)
            sameOrigin(request, this.config.publicOrigin);
        const token = (0, auth_1.bearer)(request);
        if (!token)
            throw (0, maker_1.unauthorized)();
        this.limits.check('sso:' + request.ip, 20);
        return this.auth.createTicket(token);
    }
    exchange(body, request, response) {
        sameOrigin(request, this.config.publicOrigin);
        const ticket = fields(body, true).ticket;
        if (typeof ticket !== 'string' || !/^[A-Za-z0-9_-]{43}$/.test(ticket)) {
            throw new api_error_1.ApiError(401, 'INVALID_SSO_TICKET', 'The SSO ticket is invalid or expired.');
        }
        return this.auth.exchange(ticket, response);
    }
};
exports.IdeAuthController = IdeAuthController;
__decorate([
    (0, common_1.Post)('login'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __param(2, (0, common_1.Res)({ passthrough: true }))
], IdeAuthController.prototype, "login", null);
__decorate([
    (0, common_1.Get)('me'),
    __param(0, (0, common_1.Req)())
], IdeAuthController.prototype, "me", null);
__decorate([
    (0, common_1.Post)('refresh'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __param(2, (0, common_1.Res)({ passthrough: true }))
], IdeAuthController.prototype, "refresh", null);
__decorate([
    (0, common_1.Post)('logout'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __param(2, (0, common_1.Res)({ passthrough: true }))
], IdeAuthController.prototype, "logout", null);
__decorate([
    (0, common_1.Options)('sso-ticket'),
    (0, common_1.HttpCode)(204),
    __param(0, (0, common_1.Req)())
], IdeAuthController.prototype, "preflight", null);
__decorate([
    (0, common_1.Post)('sso-ticket'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Req)())
], IdeAuthController.prototype, "ticket", null);
__decorate([
    (0, common_1.Post)('exchange'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __param(2, (0, common_1.Res)({ passthrough: true }))
], IdeAuthController.prototype, "exchange", null);
exports.IdeAuthController = IdeAuthController = __decorate([
    (0, common_1.Controller)('ide/auth'),
    __param(0, (0, common_1.Inject)(exports.IDE_AUTH)),
    __param(1, (0, common_1.Inject)(exports.IDE_CONFIG))
], IdeAuthController);
