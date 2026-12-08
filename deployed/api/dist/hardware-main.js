"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = require("./hardware/app");
const config_1 = require("./hardware/config");
async function main() {
    const port = Number(process.env.HARDWARE_PORT ?? '3002');
    if (!Number.isInteger(port) || port < 1 || port > 65535)
        throw new Error('HARDWARE_PORT must be from 1 to 65535.');
    const app = await (0, app_1.createHardwareApp)(await (0, config_1.loadHardwareConfig)());
    app.enableShutdownHooks(['SIGINT', 'SIGTERM']);
    await app.listen(port, '127.0.0.1');
    console.log(`CFZN hardware executor listening on http://127.0.0.1:${port}/api/v1/hardware`);
}
void main().catch((error) => { console.error(error); process.exitCode = 1; });
