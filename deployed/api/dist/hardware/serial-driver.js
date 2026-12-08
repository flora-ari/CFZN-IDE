"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadSerialDriver = loadSerialDriver;
async function loadSerialDriver() {
    try {
        const { SerialPort } = await import('serialport');
        return { driver: {
                list: async () => (await SerialPort.list()).map((port) => ({
                    portId: port.path,
                    displayName: port.friendlyName || port.manufacturer || port.path,
                    ...(port.vendorId ? { usbVendorId: port.vendorId } : {}),
                    ...(port.productId ? { usbProductId: port.productId } : {}),
                    identity: JSON.stringify([port.serialNumber, port.pnpId, port.locationId, port.vendorId, port.productId]),
                })),
                create: (path, options) => new SerialPort({
                    path, baudRate: options.baudRate, dataBits: options.dataBits, stopBits: options.stopBits,
                    parity: options.parity, rtscts: options.flowControl === 'hardware', autoOpen: false,
                }),
            } };
    }
    catch (error) {
        return { reason: `Native serial binding is unavailable: ${error instanceof Error ? error.message : String(error)}` };
    }
}
