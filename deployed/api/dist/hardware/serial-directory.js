"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SerialDirectory = void 0;
const node_crypto_1 = require("node:crypto");
const api_error_1 = require("../common/api-error");
const ownership_1 = require("./ownership");
class SerialDirectory {
    provider;
    devices = new Map();
    queue = Promise.resolve();
    onRemoved = () => { };
    constructor(provider) {
        this.provider = provider;
    }
    refresh() {
        const operation = this.queue.then(async () => {
            let ports;
            try {
                ports = await this.provider();
            }
            catch (cause) {
                if (cause instanceof api_error_1.ApiError)
                    throw cause;
                throw new api_error_1.ApiError(503, 'SERIAL_IO_ERROR', `Local OS enumeration failed: ${cause instanceof Error ? cause.message : String(cause)}`);
            }
            const next = new Map();
            for (const port of ports) {
                const key = (0, ownership_1.portKey)(port.portId);
                if (next.has(key))
                    throw new api_error_1.ApiError(503, 'SERIAL_IO_ERROR', 'OS enumeration returned duplicate port paths.');
                const old = this.devices.get(key);
                const same = old && JSON.stringify([old.identity, old.usbVendorId, old.usbProductId]) ===
                    JSON.stringify([port.identity, port.usbVendorId, port.usbProductId]);
                next.set(key, { ...port, deviceRef: same ? old.deviceRef : (0, node_crypto_1.randomUUID)() });
            }
            const removed = [...this.devices.values()].filter(old => next.get((0, ownership_1.portKey)(old.portId))?.deviceRef !== old.deviceRef);
            this.devices = next;
            for (const old of removed)
                this.onRemoved(old.deviceRef);
            return [...next.values()];
        });
        this.queue = operation.catch(() => { });
        return operation;
    }
    find(ref) {
        const device = [...this.devices.values()].find(device => device.deviceRef === ref);
        if (!device)
            throw new api_error_1.ApiError(409, 'PORT_STALE', 'The device reference expired. Refresh the local device list.');
        return device;
    }
    invalidate(ref) {
        for (const [key, device] of this.devices) {
            if (device.deviceRef === ref)
                this.devices.delete(key);
        }
    }
}
exports.SerialDirectory = SerialDirectory;
