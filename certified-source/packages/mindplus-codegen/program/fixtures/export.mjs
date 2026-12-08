// Controlled fixture export only; the pure generator never imports node:fs.
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { generateProgram } from '../index.mjs';
import { counterIR } from './ir.mjs';
const directory = resolve(dirname(fileURLToPath(import.meta.url)), 'counter');
const ir = counterIR(), result = await generateProgram(ir);
if (!result.ok)
    throw new Error(JSON.stringify(result.diagnostics));
await mkdir(directory, { recursive: true });
await writeFile(resolve(directory, 'input.json'), JSON.stringify(ir, null, 2) + '\n');
await writeFile(resolve(directory, 'result.json'), JSON.stringify(result, null, 2) + '\n');
for (const file of result.files)
    await writeFile(resolve(directory, file.path), file.content);
console.log(JSON.stringify({ fixture: 'controlled-core-counter', entryPoint: resolve(directory, result.entryPoint), files: result.files.map(({ content, ...metadata }) => metadata), status: 'generated-awaiting-independent-native-compile', hardwareOpened: false }, null, 2));
