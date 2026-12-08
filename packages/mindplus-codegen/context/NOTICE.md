# Source notice

Original collector functions and board-series literals originate from the pinned
MindPlus `1.8.1-202506121900` application. The enclosing package declares
BSD-3-Clause. Preserve `../core/NOTICE.md` and the unmodified supplied notices in
`../core/notices/` when distributing these components. This does not generalize
the package declaration to native SDK libraries.

`source-manifest.json` records original function/body digests, UTF-16 ranges,
init/finish provenance and board data. Original function expressions are retained;
only the Babel typeof helper is replaced by modern native typeof. No original
factory, dynamic import, application bootstrap or user extension script is run.
