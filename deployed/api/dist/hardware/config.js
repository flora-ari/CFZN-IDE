"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PROFILES = void 0;
exports.loadHardwareConfig = loadHardwareConfig;
const promises_1 = require("node:fs/promises");
const node_path_1 = require("node:path");
exports.PROFILES = [
    { id: 'uno-avr', deviceId: 'arduinoUno', label: 'Arduino Uno', chip: 'avr', fqbn: 'arduino:avr:uno' },
    { id: 'esp32s3-default', deviceId: 'arduinoEsp32S3', label: 'ESP32-S3', chip: 'esp32s3', fqbn: 'esp32:esp32:esp32s3' },
    { id: 'aijite-esp32s3-default', deviceId: 'aijiteESP32S3', label: 'Aijite ESP32-S3', chip: 'esp32s3', fqbn: 'esp32:esp32:esp32s3' },
    { id: 'esp32-4mb-dio', deviceId: 'arduinoEsp32', label: 'ESP32 · 4 MB DIO', chip: 'esp32', fqbn: 'esp32:esp32:esp32:FlashMode=dio,FlashFreq=40,FlashSize=4M,PartitionScheme=default,UploadSpeed=115200' },
    { id: 'firebeetle-esp32e-4mb', deviceId: 'firebeetleEsp32E', label: 'FireBeetle ESP32-E · 4 MB', chip: 'esp32', fqbn: 'mindplus:esp32:fireBeetleEsp32E' },
];
const defaultRuntimeDir = (0, node_path_1.resolve)(__dirname, '../../../../.runtime/hardware');
async function loadHardwareConfig(env = process.env, defaultConfigPath = (0, node_path_1.resolve)(defaultRuntimeDir, 'hardware.local.json')) {
    const configPath = (0, node_path_1.resolve)(env.HARDWARE_CONFIG || defaultConfigPath);
    try {
        let contents;
        try {
            contents = await (0, promises_1.readFile)(configPath, 'utf8');
        }
        catch (error) {
            if (env.HARDWARE_CONFIG || error.code !== 'ENOENT')
                throw error;
            contents = '{}';
        }
        const input = JSON.parse(contents);
        if (input === null || typeof input !== 'object' || Array.isArray(input)) {
            throw new Error('Hardware configuration must be a JSON object.');
        }
        const runtimeDir = (0, node_path_1.resolve)(env.HARDWARE_RUNTIME_DIR ?? input.runtimeDir ?? defaultRuntimeDir);
        const toolchains = input.toolchains ?? {};
        const profiles = input.profiles ?? {};
        const origins = env.HARDWARE_ALLOWED_ORIGINS?.split(',').map((value) => value.trim()).filter(Boolean)
            ?? input.allowedOrigins ?? [];
        for (const [id, toolchain] of Object.entries(toolchains)) {
            if (!/^[a-z0-9-]+$/i.test(id) || !toolchain || !(0, node_path_1.isAbsolute)(toolchain.cliPath) || !(0, node_path_1.isAbsolute)(toolchain.sourceDataDir) ||
                !Array.isArray(toolchain.packages) || !toolchain.packages.every((name) => /^[a-z0-9_-]+$/i.test(name)) ||
                toolchain.builtinToolsDir !== undefined && !(0, node_path_1.isAbsolute)(toolchain.builtinToolsDir)) {
                throw new Error(`Invalid hardware toolchain configuration: ${id}`);
            }
        }
        for (const [id, binding] of Object.entries(profiles)) {
            if (!exports.PROFILES.some((profile) => profile.id === id) || !binding || !toolchains[binding.toolchain] ||
                typeof binding.coreVersion !== 'string' || !/^[\w.-]+$/.test(binding.coreVersion) ||
                binding.fqbn !== undefined && !/^[\w:.,=+-]+$/.test(binding.fqbn) ||
                binding.libraries !== undefined && (!Array.isArray(binding.libraries) || !binding.libraries.every(node_path_1.isAbsolute))) {
                throw new Error(`Invalid hardware profile configuration: ${id}`);
            }
        }
        for (const origin of origins) {
            const url = new URL(origin);
            if (!['http:', 'https:'].includes(url.protocol) || url.origin !== origin)
                throw new Error(`Invalid product origin: ${origin}`);
        }
        return { runtimeDir, toolchains, profiles, allowedOrigins: origins };
    }
    catch (error) {
        const reason = error instanceof Error ? error.message : String(error);
        throw new Error(`Failed to load hardware configuration "${configPath}": ${reason}`, { cause: error });
    }
}
