"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HardwareOwnership = exports.portKey = void 0;
const api_error_1 = require("../common/api-error");
const portKey = (path) => process.platform === 'win32' ? path.toUpperCase() : path;
exports.portKey = portKey;
/** Synchronous reservations span every asynchronous enumeration and driver operation. */
class HardwareOwnership {
    cli;
    transactions = 0;
    writes = 0;
    ports = new Map();
    beginSerial(closing = false) {
        if (!closing)
            this.assertNoCli();
        this.transactions++;
        return this.release(() => { this.transactions--; });
    }
    beginWrite() {
        this.assertNoCli();
        this.writes++;
        return this.release(() => { this.writes--; });
    }
    beginCli(kind, port) {
        if (this.cli || this.transactions || this.writes) {
            throw new api_error_1.ApiError(409, 'HARDWARE_BUSY', 'A hardware job or serial transaction is still active.');
        }
        this.cli = { kind, port: port && (0, exports.portKey)(port) };
        return this.release(() => { this.cli = undefined; });
    }
    hold(path, sessionId) {
        this.assertPortFree(path);
        this.ports.set((0, exports.portKey)(path), sessionId);
    }
    free(path, sessionId) {
        if (this.ports.get((0, exports.portKey)(path)) === sessionId)
            this.ports.delete((0, exports.portKey)(path));
    }
    assertPortFree(path) {
        if (this.ports.has((0, exports.portKey)(path)))
            throw new api_error_1.ApiError(409, 'SERIAL_PORT_BUSY', 'The selected OS port is held by a serial session.');
    }
    isUploading(path) { return this.cli?.kind === 'upload' && this.cli.port === (0, exports.portKey)(path); }
    assertNoCli() {
        if (this.cli)
            throw new api_error_1.ApiError(409, 'HARDWARE_BUSY', 'A hardware build/upload is still active.');
    }
    release(action) {
        let released = false;
        return () => { if (!released) {
            released = true;
            action();
        } };
    }
}
exports.HardwareOwnership = HardwareOwnership;
