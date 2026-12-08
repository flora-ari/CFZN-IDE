"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listLocalPorts = listLocalPorts;
const promises_1 = require("node:fs/promises");
const api_error_1 = require("../common/api-error");
const process_1 = require("./process");
/** Enumeration only; does not create a serial connection or query board firmware. */
async function listLocalPorts() {
    if (process.platform === 'win32') {
        const script = '[Console]::OutputEncoding = [System.Text.UTF8Encoding]::new($false); Get-CimInstance Win32_SerialPort | Select-Object DeviceID,Name,PNPDeviceID | ConvertTo-Json -Compress';
        const result = await (0, process_1.runCommand)({ executable: 'powershell.exe', args: ['-NoLogo', '-NoProfile', '-NonInteractive', '-Command', script], timeoutMs: 15_000 });
        if (result.code !== 0 || result.timedOut)
            throw new api_error_1.ApiError(503, 'TOOLCHAIN_UNAVAILABLE', 'Local serial port enumeration failed.', result.stderr);
        const value = result.stdout.trim() ? JSON.parse(result.stdout) : [];
        return (Array.isArray(value) ? value : [value]).map((port) => {
            const ids = /VID_([\dA-F]{4}).*PID_([\dA-F]{4})/i.exec(port.PNPDeviceID ?? '');
            return { portId: port.DeviceID, displayName: port.Name ?? port.DeviceID,
                ...(ids ? { usbVendorId: ids[1], usbProductId: ids[2] } : {}) };
        }).sort((a, b) => a.portId.localeCompare(b.portId));
    }
    const names = await (0, promises_1.readdir)('/dev');
    return names.filter((name) => /^(tty(USB|ACM)\d+|cu\..+)$/.test(name))
        .sort().map((name) => ({ portId: `/dev/${name}`, displayName: name }));
}
