# Mind+ fixed web resource supply

This package is self-contained. `raw/` preserves the exact two upstream indexes and reviewed map proposal. `construct.cjs` checks the locked input digests, enumerates all 677 download records, checks all 534 archive identities and produces deterministic derived indexes. Only download-record URL fields change; restoring those fields reproduces each entire original JSON tree, including value types.

Run `node build.cjs --check` to compare outputs without rewriting. `node --test test/*.test.cjs` checks construction and raw identities. `provenance.json` identifies the map and derived indexes without a self-referential digest. Every public archive alias is `https://ide.xiaodaiyang.top/runtime-assets/mindplus/web/<sha256>/<encodeURIComponent(fileName)>`.

The API reads this directory through `IDE_MINDPLUS_SUPPLY_PACKAGE_DIR` (absolute production package path). Development defaults to the repository package location. No `.runtime` research file is a production input. Deploy this entire package beside the API; no SDK archive is bundled here.

`IDE_MINDPLUS_ASSET_DIR` configures a separate persistent cache. Without it, static indexes remain readable and archive prepare returns `MINDPLUS_ASSET_UNAVAILABLE`. GET/HEAD never download. A user-triggered explicit empty JSON POST to `/api/v1/mindplus-assets/objects/<sha256>/prepare` queues one shared task; status is read-only. Only complete, size/SHA-verified files are published. Production limits are two simultaneous fetches, 1 GiB per archive, 20 GiB cache, 2 GiB free space, six hours total and five minutes without positive byte progress. Redirects are refused. Cache objects are never evicted automatically.

Caches use `objects/<sha256>` and private `parts/<sha256>.<uuid>.part` files with ownership records. Restart never replays old downloads. A new manager hashes existing plain files before ready; same-instance verified stat identities may be reused. Before a new explicit task, only that SHA's recorded owned stale parts can be removed; unowned private bytes remain counted against capacity. Symlinks/junctions and non-plain files are rejected. Cache roots must be service-owned and must not be shared with another concurrent API instance.

No server SDK unpacking, compilation, user-code execution, hardware status or board support is implied. CLI sidecar/signature/default-index behavior and a real production cold archive download remain separate root integration checks.
