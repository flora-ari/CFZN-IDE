// Accept code captured from the real fixed Blockly Arduino workspace generator only.
import assert from 'node:assert/strict';
export function verifyUnoBlinkCpp(code){assert.equal(typeof code,'string');assert.match(code,/pinMode\s*\(\s*13\s*,\s*OUTPUT\s*\)/);assert.match(code,/digitalWrite\s*\(\s*13\s*,\s*HIGH\s*\)/);assert.match(code,/digitalWrite\s*\(\s*13\s*,\s*LOW\s*\)/);assert.ok([...code.matchAll(/delay\s*\(\s*(?:500|0\.5\s*\*\s*1000)\s*\)/g)].length>=2);assert.match(code,/void\s+loop\s*\(\s*\)/);return true;}
