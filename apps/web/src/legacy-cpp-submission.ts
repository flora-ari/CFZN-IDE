import type { HardwareSource } from './hardware-controller.ts';
import type { HardwareProfile } from './hardware-types.ts';
import { contentSha256, cppSnapshot, stableJson } from './compat/cpp/snapshot.ts';

export interface LegacyCppTicket {
  readonly sourceHash: string;
  readonly documentSnapshotSha256: string;
  readonly inputSha256: string;
}

/** The .15 endpoint accepts a single sketch, not an EngineHost work/bundle. */
export function validateLegacyCpp(source: HardwareSource, profile: HardwareProfile) {
  const program = source.cppProgram;
  if (!program) return;
  const result = program.result, entry = result.files?.[0];
  if (!result.ok || result.entryPoint !== 'sketch.ino' || !Array.isArray(result.files) || result.files.length !== 1 || entry?.path !== 'sketch.ino' || entry.language !== 'cpp') {
    throw new Error('当前编译接口仅支持完整的单个 sketch.ino；文件不能省略：' + (result.files ?? []).map(file => file.path).join('、'));
  }
  const expectedDevice = result.board.sourceId === 'arduino' ? 'arduinoUno' : result.board.sourceId === 'fireBeetleEsp32E' ? 'firebeetleEsp32E' : null;
  if (!expectedDevice || source.deviceId !== expectedDevice || profile.deviceId !== expectedDevice || result.board.profileId !== profile.id ||
      program.capture.project.device?.deviceId !== expectedDevice || program.capture.project.programMode !== 'upload' ||
      source.documentId !== result.source.documentId || source.editVersion !== result.source.editVersion ||
      stableJson(result.source) !== stableJson(program.capture.source)) throw new Error('生成程序与当前工程、主控或 Profile 不一致。');
  if (source.generationError || entry.content !== source.code) throw new Error('生成程序或当前源码已变化，请重新生成后编译。');
  if (!Number.isSafeInteger(entry.sizeBytes) || entry.sizeBytes < 1 || entry.sizeBytes > 1024 ** 2 ||
      new TextEncoder().encode(entry.content).length !== entry.sizeBytes || !/^[a-f0-9]{64}$/.test(entry.sha256)) throw new Error('生成源码的大小或摘要无效。');
  if (!Array.isArray(result.dependencies)) throw new Error('生成程序的依赖声明无效。');
  for (const dependency of result.dependencies) {
    if (dependency.id !== 'arduino-core' || dependency.version !== null || dependency.sourceSha256 !== null ||
        !Array.isArray(dependency.requiredBy) || !dependency.requiredBy.includes('profile:' + profile.id)) {
      throw new Error('当前编译接口尚无此依赖的精确映射：' + dependency.id);
    }
  }
  if (result.dependencies.length > 1) throw new Error('生成程序重复声明了 Arduino core 依赖。');
}

// Synchronous comparison around asynchronous digests. Covers all inputs that
// affect the legacy submission, not just code or the generation version header.
export function legacyCppFingerprint(source: HardwareSource, profile: HardwareProfile, linkInstanceId: string | undefined) {
  validateLegacyCpp(source, profile);
  return stableJson({deviceId: source.deviceId, code: source.code, documentId: source.documentId, editVersion: source.editVersion,
    moduleIds: source.moduleIds, libraries: source.libraries ?? [], realtime: source.realtime, programming: source.programming ?? false,
    generationError: source.generationError ?? '', cppProgram: source.cppProgram ?? null,
    profile: {id: profile.id, deviceId: profile.deviceId, chip: profile.chip, fqbn: profile.fqbn}, linkInstanceId: linkInstanceId ?? null});
}

/** Own every input before the first async digest; no token or new wire fields. */
export async function captureLegacyCpp(source: HardwareSource, profile: HardwareProfile, linkInstanceId: string | undefined): Promise<LegacyCppTicket | null> {
  if (!source.cppProgram) return null;
  const owned = structuredClone({ source, profile, linkInstanceId: linkInstanceId ?? null });
  validateLegacyCpp(owned.source, owned.profile);
  const program = owned.source.cppProgram!, result = program.result;
  const sourceHash = await contentSha256(new TextEncoder().encode(owned.source.code));
  if (sourceHash !== result.files[0]!.sha256) throw new Error('生成源码内容与 SHA256 不符。');
  const snapshot = await cppSnapshot({project: program.capture.project, editor: {codeMode: 'generated'},
    variableTypes: program.capture.variableTypes, modules: program.modules,
    board: {sourceId: result.board.sourceId, deviceId: owned.profile.deviceId, profileId: owned.profile.id, profileIdentitySha256: null},
    generator: {id: 'ccraft-mindplus-cpp-canonical', version: '1.0.0', definitionSetSha256: result.source.definitionSetSha256}});
  const identity = {sourceHash, documentSnapshotSha256: snapshot.sha256, capture: program.capture, result, modules: program.modules,
    binding: {deviceId: owned.source.deviceId, profile: {id: owned.profile.id, deviceId: owned.profile.deviceId, chip: owned.profile.chip, fqbn: owned.profile.fqbn},
      linkInstanceId: owned.linkInstanceId, moduleIds: owned.source.moduleIds, libraries: owned.source.libraries ?? [],
      realtime: owned.source.realtime, programming: owned.source.programming ?? false}};
  return Object.freeze({sourceHash, documentSnapshotSha256: snapshot.sha256, inputSha256: await contentSha256(new TextEncoder().encode(stableJson(identity)))});
}

export async function matchesLegacyCpp(ticket: LegacyCppTicket, source: HardwareSource, profile: HardwareProfile, linkInstanceId: string | undefined) {
  try {
    const current = await captureLegacyCpp(source, profile, linkInstanceId);
    return !!current && current.sourceHash === ticket.sourceHash && current.inputSha256 === ticket.inputSha256 && current.documentSnapshotSha256 === ticket.documentSnapshotSha256;
  } catch { return false; }
}
