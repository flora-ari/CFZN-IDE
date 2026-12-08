"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.INLINE_IDLE_DELAY_MS = exports.INLINE_PROFILE_LIMITS = void 0;
/** Fixed server profiles; clients cannot choose arbitrary output budgets. */
exports.INLINE_PROFILE_LIMITS = {
    interactive: { targetLines: 6, maxLines: 8, maxUnits: 2048, maxBytes: 4096 },
    idle: { targetLines: 10, maxLines: 12, maxUnits: 4096, maxBytes: 8192 },
};
exports.INLINE_IDLE_DELAY_MS = 10000;
