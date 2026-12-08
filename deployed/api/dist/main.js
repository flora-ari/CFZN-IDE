"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = require("./app");
const config_1 = require("./config");
async function main() {
    const port = Number(process.env.PORT ?? config_1.DEFAULT_PORT);
    if (!Number.isInteger(port) || port < 1 || port > 65535) {
        throw new Error('PORT must be an integer from 1 to 65535.');
    }
    const app = await (0, app_1.createApp)();
    await app.listen(port, config_1.LOCAL_HOST);
    console.log(`CFZN-IDE API listening on http://${config_1.LOCAL_HOST}:${port}/api/v1`);
}
void main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
