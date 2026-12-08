"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.digest = void 0;
exports.toolIdentity = toolIdentity;
exports.discoverProfiles = discoverProfiles;
const node_crypto_1 = require("node:crypto");
const promises_1 = require("node:fs/promises");
const node_path_1 = require("node:path");
const config_1 = require("./config");
const process_1 = require("./process");
const digest = (value) => (0, node_crypto_1.createHash)('sha256').update(value).digest('hex');
exports.digest = digest;
async function linkDirectory(source, destination) {
    await (0, promises_1.access)(source);
    await (0, promises_1.mkdir)((0, node_path_1.resolve)(destination, '..'), { recursive: true });
    try {
        const existing = await (0, promises_1.realpath)(destination);
        if (existing !== await (0, promises_1.realpath)(source))
            throw new Error(`Runtime tool link points to a different installation: ${destination}`);
    }
    catch (error) {
        if (error.code !== 'ENOENT')
            throw error;
        await (0, promises_1.symlink)(source, destination, process.platform === 'win32' ? 'junction' : 'dir');
    }
}
async function toolIdentity(profile) {
    const files = [profile.cliPath, (0, node_path_1.join)(profile.platformPath, 'boards.txt'), (0, node_path_1.join)(profile.platformPath, 'platform.txt')];
    for (const library of profile.binding.libraries ?? [])
        files.push((0, node_path_1.join)(library, 'library.properties'));
    return (0, exports.digest)(JSON.stringify({ cliVersion: profile.cliVersion, fqbn: profile.view.fqbn, binding: profile.binding,
        files: await Promise.all(files.map(async (file) => [file, (0, exports.digest)(await (0, promises_1.readFile)(file))])) }));
}
/** Config and mutable CLI data are isolated; no install/update command ever targets a source installation. */
async function prepare(config, id, source) {
    // Old Windows GCC expands ../lib/... includes before normalization and hits MAX_PATH.
    const root = (0, node_path_1.join)(config.runtimeDir, 't', (0, exports.digest)(id).slice(0, 8));
    const data = (0, node_path_1.join)(root, 'data');
    await Promise.all(['data/packages', 'user', 'downloads', 'cache', 'tmp'].map((part) => (0, promises_1.mkdir)((0, node_path_1.join)(root, part), { recursive: true })));
    for (const packageName of source.packages) {
        const original = (0, node_path_1.join)(source.sourceDataDir, 'packages', packageName);
        const tools = (0, node_path_1.join)(original, 'tools');
        try {
            await linkDirectory(tools, (0, node_path_1.join)(data, 'packages', packageName, 'tools'));
        }
        catch (error) {
            if (error.code !== 'ENOENT')
                throw error;
        }
    }
    for (const profile of config_1.PROFILES) {
        const binding = config.profiles[profile.id];
        if (!binding || binding.toolchain !== id)
            continue;
        const [vendor, arch] = (binding.fqbn ?? profile.fqbn).split(':');
        if (!source.packages.includes(vendor))
            throw new Error(`Package ${vendor} must be explicitly listed for ${id}`);
        const suffix = (0, node_path_1.join)(vendor, 'hardware', arch, binding.coreVersion);
        try {
            await linkDirectory((0, node_path_1.join)(source.sourceDataDir, 'packages', suffix), (0, node_path_1.join)(data, 'packages', suffix));
        }
        catch (error) {
            if (error.code !== 'ENOENT')
                throw error;
        }
    }
    // Discovery tools may maintain installation state, so copy builtin rather than link it.
    const builtin = source.builtinToolsDir ?? (0, node_path_1.join)(source.sourceDataDir, 'packages', 'builtin');
    try {
        await (0, promises_1.cp)(builtin, (0, node_path_1.join)(data, 'packages', 'builtin'), { recursive: true, force: false, errorOnExist: false });
    }
    catch (error) {
        if (error.code !== 'ENOENT')
            throw error;
    }
    for (const filename of await (0, promises_1.readdir)(source.sourceDataDir)) {
        if (/^(package.*\.json(?:\.sig)?|library_index\.json(?:\.sig)?)$/.test(filename)) {
            await (0, promises_1.cp)((0, node_path_1.join)(source.sourceDataDir, filename), (0, node_path_1.join)(data, filename));
        }
    }
    try {
        await (0, promises_1.access)((0, node_path_1.join)(data, 'library_index.json'));
    }
    catch {
        await (0, promises_1.writeFile)((0, node_path_1.join)(data, 'library_index.json'), '{"libraries":[]}');
    }
    const configPath = (0, node_path_1.join)(root, 'arduino-cli.json');
    await (0, promises_1.writeFile)(configPath, JSON.stringify({
        directories: { data, user: (0, node_path_1.join)(root, 'user'), downloads: (0, node_path_1.join)(root, 'downloads') },
        build_cache: { path: (0, node_path_1.join)(root, 'cache') },
        metrics: { enabled: false }, updater: { enable_notification: false },
        logging: { level: 'error' }, output: { no_color: true }, locale: 'en',
    }, null, 2));
    const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => !key.toUpperCase().startsWith('ARDUINO_')));
    Object.assign(env, { TMP: (0, node_path_1.join)(root, 'tmp'), TEMP: (0, node_path_1.join)(root, 'tmp'), TMPDIR: (0, node_path_1.join)(root, 'tmp'),
        ARDUINO_DIRECTORIES_DATA: data, ARDUINO_DIRECTORIES_USER: (0, node_path_1.join)(root, 'user'), ARDUINO_DIRECTORIES_DOWNLOADS: (0, node_path_1.join)(root, 'downloads'),
        ARDUINO_BUILD_CACHE_PATH: (0, node_path_1.join)(root, 'cache'), ARDUINO_UPDATER_ENABLE_NOTIFICATION: 'false' });
    return { configPath, env };
}
async function discoverProfiles(config, runner = process_1.runCommand) {
    const ready = new Map();
    const prepared = new Map();
    let cliVersion = null;
    const views = [];
    for (const base of config_1.PROFILES) {
        const binding = config.profiles[base.id];
        const view = { ...base, fqbn: binding?.fqbn ?? base.fqbn,
            compileAvailable: false, uploadAvailable: false, realtimeAvailable: false };
        views.push(view);
        try {
            if (!binding)
                throw new Error('No toolchain configured for this profile.');
            const source = config.toolchains[binding.toolchain];
            if (!prepared.has(binding.toolchain)) {
                try {
                    const executable = await (0, promises_1.stat)(source.cliPath);
                    if (!executable.isFile())
                        throw new Error('Configured CLI is not a file.');
                    const preparedData = await prepare(config, binding.toolchain, source);
                    const version = await runner({ executable: source.cliPath, args: ['version'], env: preparedData.env, timeoutMs: 15_000 });
                    if (version.code !== 0 || version.timedOut)
                        throw new Error(`CLI version query failed: ${version.stderr}`);
                    prepared.set(binding.toolchain, { ...preparedData, cliVersion: version.stdout.trim() });
                }
                catch (error) {
                    prepared.set(binding.toolchain, error instanceof Error ? error : new Error(String(error)));
                }
            }
            const tool = prepared.get(binding.toolchain);
            if (tool instanceof Error)
                throw tool;
            cliVersion ??= tool.cliVersion;
            const [vendor, arch, board] = view.fqbn.split(':');
            const platformPath = (0, node_path_1.join)(source.sourceDataDir, 'packages', vendor, 'hardware', arch, binding.coreVersion);
            const boards = await (0, promises_1.readFile)((0, node_path_1.join)(platformPath, 'boards.txt'), 'utf8');
            if (!boards.split(/\r?\n/).some((line) => line.startsWith(`${board}.name=`)))
                throw new Error(`Board ${board} is not installed in core ${binding.coreVersion}.`);
            const details = await runner({ executable: source.cliPath, args: ['board', 'details', '--fqbn', view.fqbn, '--config-file', tool.configPath, '--json'], env: tool.env, timeoutMs: 30_000 });
            if (details.code !== 0 || details.timedOut)
                throw new Error(`Board/tool validation failed: ${(details.stderr || details.stdout).slice(-2000)}`);
            for (const library of binding.libraries ?? [])
                await (0, promises_1.access)(library);
            view.compileAvailable = true;
            view.uploadAvailable = true;
            const profile = { view, binding: { ...binding, libraries: [...binding.libraries ?? []] }, cliPath: source.cliPath,
                ...tool, platformPath };
            ready.set(view.id, { ...profile, identity: await toolIdentity(profile) });
        }
        catch (error) {
            view.compileAvailable = false;
            view.uploadAvailable = false;
            view.reason = error instanceof Error ? error.message : String(error);
        }
    }
    return { views, ready, cliVersion };
}
