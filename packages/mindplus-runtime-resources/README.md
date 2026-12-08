# Mind+ C++ library resources

`cpp/SimpleList` and `cpp/DFString` preserve the installed `D:/Mind+/Arduino/libraries/` files byte for byte. `manifest.json` records each original relative path, size, SHA256, UTF-8 status and the EngineHost bundle tree digest. Source library versions are unspecified and remain null. The original `config.json` is preserved as board metadata; the host does not execute it.

These resources supply the original list and string implementations to the typed C++ adapter. Capture alone does not establish compiler compatibility. The frontend must include the exact files as a bundle dependency and verify its tree digest; the selected profile still requires an actual compile check. `dfrobotRandomSeed` and other module dependencies are separate and are not replaced by empty functions.

The controlled C3 fixed-IR program (352 bytes, SHA256 `e812df1deb5fbbebeacfcc2b17ded0945be77afc60fbb55cc30e0824db0c3ff8`) passed a real EngineHost build with both exact library trees on `firebeetle-esp32e-4mb`, FQBN `esp32:esp32:dfrobot_firebeetle2_esp32e`, core 2.0.17. Evidence: `D:/CFZN/CCraft Link/tests/evidence/engine-host-real-cpp-463eced9.json`; real build ID `4b25c0e6-4716-4995-8ee2-74e39f682922`. This is a fixed-IR/compiler proof; no GUI or physical board was exercised. Other profile results remain separate from file availability.

Per-file license notices are retained if present in the original directory. These two directories contain no separate license file; the enclosing application source notices are recorded in `packages/mindplus-codegen/core/notices/`. No per-file license is inferred from the enclosing package declaration.
