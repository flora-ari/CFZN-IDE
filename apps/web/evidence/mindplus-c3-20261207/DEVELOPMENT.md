# C3 frontend — source frozen, final GUI PASS, Host/publication pending

Final immutable `073659` GUI passed without candidate replacements. See `revision3-final/REPORT.md`, `gui-cpp.json` and `artifact-manifest.json`. Actual production Worker entry is 795 bytes, SHA `a07686818b1940e98f3ae0e1bad5e0586b42b32547df35c0fdf5c6e534305d0c`; the final capture/IR/program/SnapshotParts in that directory supersede all earlier Host inputs. Event flags were balanced; page errors, physical opens and jobs were all zero. Root retains actual Native.16 Uno compile and deployment responsibility.

## Current revision 3 handoff

Freeze revision 3 keeps the same 33-file scope. Current graph identity is `fffd229828733f6f12f7bbae634e44ac89a0f8da5158ae224a5e041bae36ea59`; import 1.1 identity is `95c7a19da5ad845b5818980aa292e7432fed405d5901f724715193aa93a944a3`.

The `071124` original-GUI component preflight, replacing **only our external blocks.mjs** in memory, now passes with zero page errors, hardware opens and jobs: `revision3-component/gui-cpp.json` (SHA `44db200d1bf5e119c35cbd0a2490a715ddf3bc63804ca5ed85857965eadde3e4`). It proves initial parent/shadow CREATE closure; each new condition's real zero shadow has matching VM parent/input references; mutation and field values agree; automatic child operations do not create separate undo steps; the menu's user-child MOVE, mutation and field changes share a group. A real user wait block survives branch removal as a detached block and reconnects on undo. Types, add/type undo/redo and complete OB/raw roundtrip also pass.

The original VM explicitly ignores shadow DELETE to retain obscured shadow caches. The earlier absolute-absence assertion was incorrect and is withdrawn. Actual traces prove retired `CONDITION2=[3,null,[4,'0']]` and `SUBSTACK2=[1,null]` with consistent COUNT/mutation. The read-only graph candidate recognizes only these inactive defaults/empty slots outside the current dynamic ABI, records their locations, and keeps the complete captured project unchanged. Active connected zero, nonzero/expressions, unknown names and mismatched mutation remain errors. The source candidate over the actual settled GUI capture passes in `revision3-component/interim-retired-cache-graph.json`. That particular check uses the new source graph; the old immutable production Worker is explicitly not patched. Full Worker verification remains mandatory on root's new package.

Revision 3 relevant tests: 16 PASS; typecheck, definition-set verification and exact frozen resource verification PASS. No repeat full suite. Current code changes after revision 2 are limited to `graph-to-ir.ts`, the external C3 `blocks.js`, and two generated identity files. VM/Blockly source and factories remain untouched.

Next final command remains the same, without `--cpp-definition-candidate`; output is now isolated under `revision3-final/`. Its production Worker capture/IR/program/SnapshotParts will supersede all earlier Host inputs. `064720` and `071124` remain unpublished failed candidates.

## Revision 2 after actual final-bundle GUI findings

The original `064720` candidate remains unpublished. Actual GUI testing proved: an edited branch field changed to `2e` while VM mutation stayed `1e`; its empty new value input later caused a native `setEnabled` traversal error during toolbox refresh. The external C3 block now emits the ordinary mutation change event and creates a real zero shadow for the reviewed false default. No Blockly method/factory is patched. The same GUI also allowed a typed C1 Uno page without the new module to select generic ESP32 and revert to native float generation. A cheap source-identity accessor now keeps reviewed Uno/Fire page ownership in the C3 worker across a host-board change; unsupported boards receive its explicit diagnostic. Plain generic ESP32/manual/OB retain their existing path.

The updated 33-file freeze is revision 2; five hashes changed (three product code files and two generated identity manifests). A 29-case affected run and then 18 document/lifecycle cases including the actual extracted `cppKey` ownership boundary passed, as did typecheck and both identity/resource checks. The final GUI must rerun on root's replacement package; the existing GUI captures and `.ino` are **pre-fix evidence**, not a final PASS. The runner now connects the edited branch into the loop, so saved mutation and generated IR are checked on an executing graph.

Read-only final `064720` GUI byte audit: `.runtime/mindplus-c3-frontend-20261207/gui-protection-final.json`, using `scripts/verify-cpp-gui-protection.mjs`. For immutable original, bundle legacy and bundle fast, all 178 VM and 15 Blockly protected full chunks and factory expressions are byte-identical. The single new GUI guard is in outer module 1940; removing it makes legacy identical to certified C1. The replacement package still needs its own audit.

Historical revision 2 identities were graph `d8d5cab386982ea79dbdd495cc7533d8a86553904461eaa216b9523e2185a910` and import `1a4d0b7e3c70c6dd2560d880b4f9c58735b0f5f4c8f1211ba8051008cc1cd68a`. These belong only to unpublished `071124` and are superseded by revision 3. The former `0870c46c…35a9` / `43729d66…8357` pair belongs only to unpublished `064720`. Old C0/C1 import 1.0 remains readable.

The external adapter owns immutable canonical captures, stable variable/procedure references and setup/loop roots, then invokes the frozen core/program package in a module Worker. Unknown opcodes, mutations, unsupported source boards and missing resources fail explicitly. Runtime monitor values do not initialize C++; used strings are typed from source table/explicit canonical type. Uno and FireBeetle-E source identities are separate from the host Profile. Generic ESP32 remains the existing native path.

`mindplusCppCore` supplies the reviewed missing Blockly definitions and dynamic branch shape without dummy Arduino generators. Type controls write C1 canonical metadata and use external Blockly undo events. Existing OB/manual/native paths remain. The hardware controller submits full deterministic Work ZIPs to EngineHost, reconciles a lost response under the original UUID, keeps cancellation pending until terminal state, and passes the actual executor buildId into the existing upload/release/restore flow. Header/dependency/runtime/page identity changes invalidate that handoff.

## Checks already executed

- Core targeted run: 32 PASS; subsequent added hardware-handoff regression in the lifecycle file: 5/5 PASS (33 distinct core targeted cases total).
- Relevant existing module/catalog tests after adapting their fixed catalog assumptions: 9/9 PASS.
- TypeScript `tsc --noEmit`: PASS after final product edits and lifecycle regression.
- One complete web suite: 267 PASS, 3 failed old module/catalog assumptions, 2 existing optional sample-path SKIP. The three failed assertions were updated and reverified in the 9/9 run; the complete suite was not repeated.
- Definition-set check and exact five-file SimpleList/DFString source closure: PASS. No per-Profile historical QA whitelist.
- Real original Uno and gas-project C1 canonical graphs generate through frozen C3: PASS. Outputs and IR are in `.runtime/mindplus-c3-frontend-20261207/pure/`. These pure-fixture identities are explicitly distinct from the final production identity.
- Syntax checks for the expanded immutable-bundle GUI runner: PASS. No final-bundle GUI PASS yet.

## Next handoff

Root exclusively builds/prepares/packages. On that final bundle run:

```text
node apps/web/scripts/verify-mode-preservation-runtime.mjs --bundle=<absolute final web bundle> --import-mindplus-c3
```

The runner uses the actual App in guest mode, captured original GUI/React/VM and production Worker. It imports the actual Uno project, then an explicitly derived typed string/list/parameterized-procedure fixture, edits types and branch shape through real UI/Blockly, verifies undo/redo and complete OB export/reimport with immutable raw source. Camera/mic access is blocked; no project execution or hardware job is requested. A final GUI result, real EngineHost compilation and public release remain separate pending layers. The root's earlier successful library compile does not certify these new GUI programs.

The actual Obloq string-variable and S3 zero-argument procedure ABI evidence is retained under `tests/evidence/mindplus-full-20261207/c3/`. Their whole source projects remain unsupported; the parameterized/list fixture is derived, not mislabeled as an original example.
