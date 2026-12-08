# Fixed Mind+ web resources v1

This package supplies pinned static data for the upload/realtime compatibility layer. The contract is `docs/design/mindplus-web-resources-v1-contract-20261207.md`. It does not execute source packages, select a board/version, install SDKs, invoke Link, or change project HTTP interfaces.

R2 is the exact 59-pair append approved by `docs/design/mindplus-web-resources-r2-contract-20261207.md`. `source-lock.json` references original captured bytes in `objects/`. Four raw catalogs retain **all 1059 versions**. Exactly **523** captured package versions have real config/main references; **536** versions have `config:null`, `main:null`, `supply:descriptor-only`. The original 464 pairs and all four raw/filter/native indexes are unchanged. There is no substitution of a newer version and no re-encoded raw row masquerading as config.json. `rawRecords()` / `resolveRawRecord()` recover each original record and its original array position by mode/kind/full version identity. Original raw and fetched config remain separate objects when their other fields differ. The native projection uses the raw row; consumers must not silently merge config metadata into it.

`history/r1/` preserves the original source lock, provenance, verification, source freeze, changed producer and tests/README as exact historical bytes. The old `catalog/4d6f8c0fb6243081eb77369334b2e80a0a13e0fcb8c68b387f83f4f736e00b52/index.json` remains available. The current producer admits only the audited 464 and 523 pair counts; its pure algorithm rebuilds the historical catalog byte for byte. `node append-r2.mjs` independently reconstructs both old and new locks/catalogs from this package alone, without research files or HTTP. `provenance/r2/` retains original fixed capture/additions/review evidence, including the initial strict 117+1 finding and root archival admission. DFR0715@0.0.2 still omits `isDevice` exactly as its raw row/config do; kind provenance is the catalog and source URL, with no synthesized field and no ABI claim.

R3 retains the exact R2 `source-lock.json` bytes/SHA and adds a separate `asset-lock.json` with 523 cover associations and 417 original PNG/JPEG objects. `createCatalog(lock, reader)` still reconstructs R1/R2 byte for byte; the explicit third parameter enables R3. `build.mjs` and `verify.mjs` explicitly read this asset lock. Each cover is tied to mode/kind/full resource ID, original config SHA/cover URL and original body SHA/size/type/dimensions. Eleven source .png/HTTP image/png bodies are actually JPEG; they stay unmodified and use actual `image/jpeg`/`asset.jpg` refs. Capture records and conflicts are retained in `provenance/r3/`.

All ABI review states remain `unreviewed`. Tree remains null; the 536 descriptor-only entries also retain null cover. These states describe supplied bytes, not import, generation, realtime, compile, or physical device support. `history/r2/` retains changed producer/build/verify/schema/README and all original R2 manifest/freeze bytes; both historical catalogs remain served alongside R3.

## Offline commands

```powershell
node packages/mindplus-web-resources/build.mjs
node packages/mindplus-web-resources/build.mjs --check
node packages/mindplus-web-resources/verify.mjs
node --test packages/mindplus-web-resources/test/catalog.test.mjs
```

Rebuilding needs only this package and Node >=22.12. `catalog.mjs` validates the exact source hashes, identities, source URLs, object paths/types/sizes, cross-record relationships and full coverage. `catalog.schema.json` documents the wire shape; JSON Schema alone cannot verify source bytes, raw positions, aggregate budgets, or exact config/main identity. Indexes are canonical UTF-8 JSON with a final newline. Their SHA is the directory name and is not self-embedded.

`import-sources.mjs` is an explicit **local-only** reconstruction of the source lock/objects from the reviewed `.runtime` captures. It has no fetch, subprocess, eval or target imports. It is unnecessary for a normal build and requires the exact original receipts and inputs; it does not find or download newer versions. `provenance.json` records those input identities. Research newest variants are not the product selector. Missing upload stage filter metadata is recorded as missing, not fetched or replaced with an empty object.

Budgets: index and each JSON/main/image object 8 MiB; unique code/JSON 96 MiB, unique images 128 MiB, aggregate 192 MiB. Current code/JSON is 38,917,775 B, images 70,324,043 B, aggregate 109,241,818 B. Project archive and Native/SDK limits are unaffected. Objects can share a content path while retaining separate mode/version/source URL associations. Compiler indexes contain only metadata; no SDK, firmware archive, native executable or tool installation is supplied here. Image header/metadata checks do not assert final GUI rendering or ABI readiness.

## Integration by the controller

The controller copies **only `catalog/` and `objects/`** beneath `/mindplus-web/` in its authenticated web build. The package itself writes neither `public` nor `dist`. Pin the generated `/mindplus-web/catalog/<sha>/index.json` URL in the frontend; serve hash paths as immutable static bytes with the documented MIME types. No online latest pointer, arbitrary URL proxy, user embedded JavaScript, CommonJS module-ID sharing, or automatic hardware operation is introduced.

The existing UI and original VM/Blockly remain untouched. The subsequent reviewed external ABI adapter consumes these pinned objects. Missing precise historical bytes, unreviewed ABI and incomplete native/protocol resources must remain explicit boundaries.
