# Source and transformation notices

The four generated core classes originate from MindPlus `1.8.1-202506121900`,
application webpackJsonp modules 3036/3037/3038/3039. The enclosing package declares
`BSD-3-Clause`; its unmodified package metadata and supplied English/Chinese
license documents are preserved in `notices/`. This records the source package's
declaration and does not generalize that license to all third-party dependencies
in the desktop distribution.

`source-lock.json` pins the original ASAR, renderer, source units and notices.
`manifest.json` records factory, descriptor, function body, parameter and output
digests, source ranges, allowed free identifiers and explicit transformations.
Native classes omit the Babel factory/constructor/import/export wrappers; no
Babel helper implementation is included. The unused util191 imports are omitted
only after AST reference checks. Source method parameters and bodies are retained
verbatim, including comments and original behavior.

This component does not include or modify OpenBlock VM, execute project-provided
JavaScript, instantiate the original application or provide native compilation.
