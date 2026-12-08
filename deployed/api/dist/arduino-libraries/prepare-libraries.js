"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.readLibraryProperties = readLibraryProperties;
exports.prepareLibraries = prepareLibraries;
const node_crypto_1 = require("node:crypto");
const node_fs_1 = require("node:fs");
const promises_1 = require("node:fs/promises");
const node_path_1 = require("node:path");
const promises_2 = require("node:stream/promises");
const yauzl_1 = require("yauzl");
const api_error_1 = require("../common/api-error");
const library_index_1 = require("./library-index");
const MIB = 1024 ** 2;
const MAX_PACKAGE_BYTES = 32 * MIB;
const MAX_DOWNLOAD_BYTES = 96 * MIB;
const MAX_EXPANDED_BYTES = 192 * MIB;
const MAX_ENTRIES = 20_000;
const MAX_PROPERTIES_BYTES = 64 * 1024;
const DOWNLOAD_TIMEOUT = 90_000;
function openArchive(bytes) {
    return new Promise((resolve, reject) => {
        (0, yauzl_1.fromBuffer)(bytes, { lazyEntries: true, autoClose: false, strictFileNames: true, validateEntrySizes: true }, (error, zip) => {
            if (error)
                reject(error);
            else
                resolve(zip);
        });
    });
}
function safeSegment(name) {
    return name.length > 0 && name.length <= 255 && !/[<>:"\\|?*\p{Cc}]/u.test(name) && !/[. ]$/.test(name) &&
        !/^(con|prn|aux|nul|conin\$|conout\$|com[1-9¹²³]|lpt[1-9¹²³])$/i.test(name.split('.')[0].trimEnd());
}
function archiveEntries(zip, budget, signal) {
    const paths = new Map();
    const entries = [];
    return new Promise((resolve, reject) => {
        zip.on('error', reject);
        zip.once('end', () => resolve(entries));
        zip.on('entry', (entry) => {
            try {
                signal.throwIfAborted();
                budget.bytes -= entry.uncompressedSize;
                if (budget.bytes < 0)
                    throw new Error('Extracted libraries exceed the job byte limit.');
                const directory = entry.fileName.endsWith('/');
                const path = directory ? entry.fileName.slice(0, -1) : entry.fileName;
                const segments = path.split('/');
                if (path.length > 900 || segments.length > 32 || segments.some((name) => !safeSegment(name))) {
                    throw new Error('ZIP contains an unsafe library path.');
                }
                const mode = (entry.externalFileAttributes >>> 16) & 0o170000;
                if ((mode && mode !== (directory ? 0o040000 : 0o100000)) ||
                    (entry.externalFileAttributes & 0x400) || (directory && entry.uncompressedSize !== 0)) {
                    throw new Error('ZIP contains a link or unsupported entry type.');
                }
                let prefix = '';
                for (const [index, segment] of segments.entries()) {
                    prefix = prefix ? `${prefix}/${segment}` : segment;
                    const key = prefix.toLowerCase().normalize('NFC');
                    const explicit = index === segments.length - 1;
                    const isDir = !explicit || directory;
                    const previous = paths.get(key);
                    if (previous && (previous.path !== prefix || previous.directory !== isDir || (previous.explicit && explicit))) {
                        throw new Error('ZIP contains conflicting or duplicate paths.');
                    }
                    if (!previous && --budget.entries < 0)
                        throw new Error('Extracted libraries exceed the job entry limit.');
                    if (!previous || explicit)
                        paths.set(key, { path: prefix, directory: isDir, explicit });
                }
                entries.push({ entry, segments, directory });
                zip.readEntry();
            }
            catch (error) {
                reject(error);
            }
        });
        zip.readEntry();
    });
}
function libraryPrefix(entries) {
    const properties = entries.filter(({ segments, directory }) => !directory &&
        segments.length <= 2 && segments.at(-1) === 'library.properties');
    if (properties.length !== 1 || properties[0].entry.uncompressedSize > MAX_PROPERTIES_BYTES) {
        throw new Error('ZIP must contain one valid library.properties file at its library root.');
    }
    const { segments } = properties[0];
    if (segments.length === 1)
        return 0;
    if (entries.some(({ segments: parts }) => parts[0] !== segments[0])) {
        throw new Error('ZIP must contain all files under one library root.');
    }
    return 1;
}
async function readLibraryProperties(path, signal) {
    const metadata = await (0, promises_1.readFile)((0, node_path_1.join)(path, 'library.properties'), { encoding: 'utf8', signal });
    const fields = new Map();
    for (const line of metadata.split(/\r?\n/)) {
        const equals = line.indexOf('=');
        if (equals > 0)
            fields.set(line.slice(0, equals).trim(), line.slice(equals + 1).trim());
    }
    return fields;
}
async function extractLibrary(bytes, path, selected, budget, signal) {
    const zip = await openArchive(bytes);
    try {
        const entries = await archiveEntries(zip, budget, signal);
        const prefix = libraryPrefix(entries);
        for (const { entry, segments, directory } of entries) {
            signal.throwIfAborted();
            const destination = (0, node_path_1.join)(path, ...segments.slice(prefix));
            if (directory)
                await (0, promises_1.mkdir)(destination, { recursive: true });
            else {
                await (0, promises_1.mkdir)((0, node_path_1.join)(path, ...segments.slice(prefix, -1)), { recursive: true });
                const source = await new Promise((resolve, reject) => {
                    zip.openReadStream(entry, (error, stream) => error ? reject(error) : resolve(stream));
                });
                await (0, promises_2.pipeline)(source, (0, node_fs_1.createWriteStream)(destination, { flags: 'wx' }), { signal });
            }
        }
    }
    finally {
        zip.close();
    }
    const fields = await readLibraryProperties(path, signal);
    if (fields.get('name') !== selected.name || fields.get('version') !== selected.version) {
        throw new Error('The library name or version in the ZIP does not match the official index.');
    }
}
async function prepareLibraries(selections, directory, index, fetcher, signal) {
    if (!selections.length)
        return [];
    const packages = await index.resolve(selections, signal);
    if (packages.some(({ size }) => size > MAX_PACKAGE_BYTES) ||
        packages.reduce((sum, { size }) => sum + size, 0) > MAX_DOWNLOAD_BYTES) {
        throw new api_error_1.ApiError(422, 'ARDUINO_LIBRARY_TOO_LARGE', 'Selected Arduino packages exceed the library download limits.');
    }
    const root = (0, node_path_1.join)(directory, 'l');
    const budget = { bytes: MAX_EXPANDED_BYTES, entries: MAX_ENTRIES };
    const prepared = [];
    try {
        await (0, promises_1.mkdir)(root, { mode: 0o700 });
        for (const [position, selected] of packages.entries()) {
            const { name, version, sha256, url, size } = selected;
            const downloadSignal = AbortSignal.any([signal, AbortSignal.timeout(DOWNLOAD_TIMEOUT)]);
            try {
                signal.throwIfAborted();
                const response = await fetcher(url, { redirect: 'error', signal: downloadSignal });
                const bytes = await (0, library_index_1.readBoundedResponse)(response, size, downloadSignal);
                if (bytes.length !== size || (0, node_crypto_1.createHash)('sha256').update(bytes).digest('hex') !== sha256) {
                    throw new Error('Downloaded ZIP size or SHA-256 differs from the official index.');
                }
                const folderName = name.replace(/[^a-z0-9_.-]/gi, '_');
                const path = (0, node_path_1.join)(root, String(position), safeSegment(folderName) ? folderName : 'library');
                await extractLibrary(bytes, path, selected, budget, signal);
                prepared.push({ name, version, sha256, path });
            }
            catch (error) {
                signal.throwIfAborted();
                const message = error instanceof Error ? error.message : String(error);
                throw new api_error_1.ApiError(422, 'ARDUINO_LIBRARY_PREPARATION_FAILED', `Could not prepare ${name}@${version}: ${message}`);
            }
        }
    }
    catch (error) {
        await (0, promises_1.rm)(root, { recursive: true, force: true }).catch(() => undefined);
        throw error;
    }
    return prepared;
}
