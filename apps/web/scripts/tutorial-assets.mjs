// The pinned GUI's tutorial catalog is its own non-VM module. Keep its table slot/export.
export function emptyTutorialCatalog(source) {
  const header = '/* 160 */\n/***/ (function(module, __webpack_exports__, __webpack_require__) {';
  const boundary = '\n/***/ }),\n/* 161 */';
  const start = source.indexOf(header), end = source.indexOf(boundary, start);
  if (start < 0 || end < start || source.indexOf(header, start + header.length) !== -1 ||
    !source.slice(start, end).includes('_thumbnails_getting_started_jpg__WEBPACK_IMPORTED_MODULE_2__')) {
    throw new Error('Pinned tutorial catalog module changed.');
  }
  return source.slice(0, start + header.length) + '\n\n"use strict";\n/* harmony default export */ __webpack_exports__["a"] = {};\n' + source.slice(end);
}

// Source-map ownership identifies exact output paths, including deduplicated/shared files.
export function tutorialAssetExclusions(mainMap, chunkMaps) {
  const owned = path => path.includes('/src/lib/libraries/decks/');
  const references = new Map();
  for (const map of [mainMap, ...chunkMaps.map(chunk => chunk.map)]) {
    map.sources.forEach((path, index) => {
      const match = (map.sourcesContent[index] ?? '').match(/^module\.exports = "\/static\/(assets\/[a-f0-9]{32}\.[a-z0-9]+)";$/);
      if (!match) return;
      const owners = references.get(match[1]) ?? [];
      owners.push(path); references.set(match[1], owners);
    });
  }
  const exclusions = new Set([...references].filter(([, paths]) => paths.every(owned)).map(([path]) => path));
  for (const chunk of chunkMaps) {
    if (chunk.map.sources.length && chunk.map.sources.every(owned)) {
      exclusions.add(`chunks/${chunk.name}`);
      exclusions.add(`chunks/${chunk.name.slice(0, -4)}`);
    }
  }
  return exclusions;
}
