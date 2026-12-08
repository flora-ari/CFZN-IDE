# Fixed Mind+ web resources v1

This package supplies pinned static data for the upload/realtime compatibility layer. The contract is `docs/design/mindplus-web-resources-v1-contract-20261207.md`. It does not execute source packages, select a board/version, install SDKs, invoke Link, or change project HTTP interfaces.

`source-lock.json` references original captured bytes in `objects/`. Four raw catalogs retain **all 1059 versions**. Exactly **464** captured package versions have real config/main references; **595** historical versions have `config:null`, `main:null`, `supply:descriptor-only`. There is no substitution of a newer version and no re-encoded raw row masquerading as config.json. `rawRecords()` / `resolveRawRecord()` recover each original record and its original array position by mode/kind/full version identity. Original raw and fetched config remain separate objects when their other fields differ. The native projection uses the raw row; consumers must not silently merge config metadata into it.

All ABI review states remain `unreviewed`. Tree and cover are null because complete resource trees and image bytes have not been pinned. These states describe supplied bytes, not import, generation, realtime, compile, or physical device support.

## Offline commands

```powershell
node packages/mindplus-web-resources/build.mjs
node packages/mindplus-web-resources/build.mjs --check
node packages/mindplus-web-resources/verify.mjs
node --test packages/mindplus-web-resources/test/catalog.test.mjs
```

Rebuilding needs only this package and Node >=22.12. `catalog.mjs` validates the exact source hashes, identities, source URLs, object paths/types/sizes, cross-record relationships and full coverage. `catalog.schema.json` documents the wire shape; JSON Schema alone cannot verify source bytes, raw positions, aggregate budgets, or exact config/main identity. Indexes are canonical UTF-8 JSON with a final newline. Their SHA is the directory name and is not self-embedded.

`import-sources.mjs` is an explicit **local-only** reconstruction of the source lock/objects from the reviewed `.runtime` captures. It has no fetch, subprocess, eval or target imports. It is unnecessary for a normal build and requires the exact original receipts and inputs; it does not find or download newer versions. `provenance.json` records those input identities. Research newest variants are not the product selector. Missing upload stage filter metadata is recorded as missing, not fetched or replaced with an empty object.

Budgets: index 8 MiB, each JSON/config and main 8 MiB, aggregate referenced source set 96 MiB. Project archive limits are unaffected. Objects can share a content path while retaining separate mode/version/source URL associations. Compiler indexes contain only metadata; no SDK, firmware archive, native executable or tool installation is supplied here.

## Integration by the controller

The controller copies **only `catalog/` and `objects/`** beneath `/mindplus-web/` in its authenticated web build. The package itself writes neither `public` nor `dist`. Pin the generated `/mindplus-web/catalog/<sha>/index.json` URL in the frontend; serve hash paths as immutable static bytes with the documented MIME types. No online latest pointer, arbitrary URL proxy, user embedded JavaScript, CommonJS module-ID sharing, or automatic hardware operation is introduced.

The existing UI and original VM/Blockly remain untouched. The subsequent reviewed external ABI adapter consumes these pinned objects. Missing precise historical bytes, unreviewed ABI and incomplete native/protocol resources must remain explicit boundaries.
