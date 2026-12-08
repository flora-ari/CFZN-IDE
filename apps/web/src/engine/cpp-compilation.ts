import type{GraphCapture}from'../compat/cpp/types.ts';
import type{ProgramSuccess,PackageProvenance}from'../../../../packages/mindplus-codegen/program/index.d.ts';
import type{EngineTarget}from'./cpp-work.ts';
import type{SnapshotParts}from'../compat/cpp/snapshot.ts';
export interface CppCompilation {
  capture:GraphCapture;result:ProgramSuccess;modules:PackageProvenance[];
}
export function compilationParts(program:CppCompilation,target:EngineTarget):SnapshotParts{
  return{project:program.capture.project,editor:{codeMode:'generated'},variableTypes:program.capture.variableTypes,modules:program.modules,
    board:{sourceId:program.result.board.sourceId,deviceId:target.deviceId,profileId:target.profileId,profileIdentitySha256:target.profileIdentitySha256},
    generator:{id:'ccraft-mindplus-cpp-canonical',version:'1.0.0',definitionSetSha256:program.result.source.definitionSetSha256}};
}
