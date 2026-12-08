# Direct import / Link .15 candidate

2026-12-07. Resumed by the user's explicit instruction. Product changes are frozen for the controller's single authenticated build; this branch did not run prepare/build/deploy or touch generated public/dist.

## Product freezes

- Compile: `.runtime/link015-frontend-20261207/source-freeze.json` (two files). Both product SHAs rechecked unchanged after resumption. C3 single-INO/core-only uses legacy builds/real buildId/uploads. The synchronous full fingerprint is compared around the actual asynchronous digest, including capture/files/dependencies/modules/profile/moduleIds/libraries/Link instance. Unknown submission, cancellation and own-terminal restoration remain covered.
- Import: `.runtime/mindplus-web-import-frontend-20261207/source-freeze.json` (App.tsx / project-import.ts). Current App SHA `2d2f005d224ecae049bd6019eb91b7137a23f9d14cc7e4d00ff50b66e36ff1a4`; project-import SHA `909cd801ec1b9c09f416ec10c5304561c297e0d3b873d00b30927140603233c9`. The superseded first freeze is retained as source-freeze-revision1.json.

New Mind+ originals read actual programMode via GET_PROJECT_JSON, validate original metadata, select the corresponding page and preserve all raw pages/resources in C1. No import mode prompt or automatic mode switch. Ordinary OB/standard SB3/existing complete documents retain their previous path. Numeric invalid indices, missing pages, unsupported modes and conversion failures reject before LOAD.

The independent review reproduced a late-edit loss window in the first candidate: the final mode read happened after replacement confirmation. The revision moves that read before the final confirmation; late same-mode dirty/document changes are therefore checked by the confirmation, with no newly inserted await between confirmation and LOAD. The actual App function regression injects dirty=true/documentId=2/editVersion=2 during the last GET_PROJECT_JSON and confirms cancellation never LOADs or detaches.

## Completed checks

- Compile freeze: 43 related tests PASS, 0 skip; typecheck PASS. Existing logs in its freeze directory.
- Import before the late-edit adjustment: 32 related tests PASS, 0 skip, typecheck PASS. `targeted-real-sensor.txt` uses MINDPLUS_SENSOR_SAMPLE pointing to the existing real WXWork gas archive. The preceding log's two skips were both gas tests whose old `.runtime/mindplus-sensor-20261207/samples/sensor-project.mp` default no longer exists; they are not counted as passing in that preceding run.
- After the isolated App timing adjustment: 11 project-import tests PASS, 0 skip; typecheck PASS. `targeted-revision2.txt` and `typecheck-revision2.txt` are the final related results. No unchanged compile suite rerun.
- GUI runner scripts pass node --check. No GUI result is claimed yet.

Actual project tests use the community UnoBlink and user-provided WXWork gas MP; synthetic metadata/conditional mutations are labelled as derived boundaries. App-function tests execute the function extracted from the actual current App with a controlled bridge. They do not constitute a real browser/physical-device result.

## Final-bundle GUI command, pending controller build

```powershell
node apps/web/scripts/verify-mode-preservation-runtime.mjs --bundle=<absolute-final-web-directory> --import-mindplus-direct
```

This extends the existing immutable-bundle runner. It captures final App/editor/original GUI bytes, uses guest mode, blocks camera/microphone and all external resource requests, forbids job POSTs, and supplies only fake local RPC. It checks mode mismatch preservation, real Uno toolbar import and gas via the actual GUI-provided import callback, no prompt dialogs, complete raw export/reimport, and a labelled derived realtime page. A plain reviewed archive establishes the starting upload-mode fixture; that setup is not claimed as a user import. It does not run code or compile/upload.

The full-directory next step is still a design: `docs/design/mindplus-web-selector-frontend-20261207.md`. Its selector/project-binding/ABI decisions require the controller's unified freeze before product integration. Static config/main supply does not prove editing, generator or realtime execution compatibility.

## Final 1.2 increment (supersedes the two-file import-only freeze)

The controller approved the narrow original-web empty upload exception and a new current migration identity. Final five-product freeze: `.runtime/mindplus-web-import-frontend-20261207/source-freeze-v12.json`. It includes the unchanged race-fixed App/project-import plus mindplus-project.ts, session.ts and the new import-v1.2-definition-set.json. The empty predicate was ultimately inlined into mindplus-project.ts; no new helper file remains. The 14-path recipe is the prior 13 logical paths at their current bytes plus session.ts, without the new JSON itself.

Final adapter version `1.2.0`, definitionSetSha256 `9fdd854ee08ea9e371f8760a1b8888d76b5913f63d75c91895f3cda699b78c1c`. New imports and first migrations of raw-only pages use it. Existing canonical 1.0/1.1 remain unchanged and readable. No API/storage whitelist was introduced. Root-owned read-only `cpp-definition-set.mjs` verification passed for historical/current definitions without --write.

Root's actual original-web upload-empty.mpcode and realtime-empty.mpcode are now covered; default variables/strings/media and all raw entries are preserved, with no board or hat invented. Nonempty blocks, code, unsupported extensions or actual device references do not use the empty exception. 26 related import/document checks passed, including actual previous GUI-exported 1.0/1.1 complete OBs; after mechanical predicate inlining, the 13 affected import checks and final typecheck passed again. Final logs: `targeted-v12.txt`, `typecheck-v12.txt` in the freeze directory. No unchanged compile suite rerun.

The GUI runner now also includes those actual web files instead of a derived realtime fixture. It remains prepared, syntax-checked and awaiting the controller's final bundle; no final GUI PASS is claimed here.

Separately approved selector-only products are frozen in `.runtime/mindplus-web-selector-frontend-20261207/source-freeze.json`: types/catalog-source/selector, 7 tests PASS, typecheck PASS. They do not register raw packages or change UI. Read-only VM ID/C1 persistence findings are in `docs/design/mindplus-web-project-id-frontend-20261207.md` with original source evidence `vm-id-static.json`; actual registration/persistent bindings still await a separate contract.
