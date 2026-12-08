// Fixed source 4b81bbf107a07f88e9e1368a5ba1ce37f318f44b6cd23ece8b3253a8f887d58d; bootstrap is explicit, never module-import work.
export function createFreshRealm(){
let loaded=false,disposed=false,Ctor;
return {construct(runtime,instanceId){
if(disposed)throw new Error('WEB_PACKAGE_REALM_DISPOSED');
if(!loaded){const module={exports:{}};const exports=module.exports;
module.exports=function(modules){var installedModules={};function __webpack_require__(moduleId){if(installedModules[moduleId])return installedModules[moduleId].exports;var module=installedModules[moduleId]={i:moduleId,l:!1,exports:{}};return modules[moduleId].call(module.exports,module,module.exports,__webpack_require__),module.l=!0,module.exports}return __webpack_require__.m=modules,__webpack_require__.c=installedModules,__webpack_require__.d=function(exports,name,getter){__webpack_require__.o(exports,name)||Object.defineProperty(exports,name,{enumerable:!0,get:getter})},__webpack_require__.r=function(exports){"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(exports,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(exports,"__esModule",{value:!0})},__webpack_require__.t=function(value,mode){if(1&mode&&(value=__webpack_require__(value)),8&mode)return value;if(4&mode&&"object"==typeof value&&value&&value.__esModule)return value;var ns=Object.create(null);if(__webpack_require__.r(ns),Object.defineProperty(ns,"default",{enumerable:!0,value:value}),2&mode&&"string"!=typeof value)for(var key in value)__webpack_require__.d(ns,key,function(key){return value[key]}.bind(null,key));return ns},__webpack_require__.n=function(module){var getter=module&&module.__esModule?function getDefault(){return module.default}:function getModuleExports(){return module};return __webpack_require__.d(getter,"a",getter),getter},__webpack_require__.o=function(object,property){return Object.prototype.hasOwnProperty.call(object,property)},__webpack_require__.p="",__webpack_require__(__webpack_require__.s="./src/index.js")}({"./node_modules/@babel/runtime/helpers/classCallCheck.js":
/*!***************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/classCallCheck.js ***!
  \***************************************************************/
/*! no static exports found */function(module,exports){function _classCallCheck(instance, Constructor) {
  if (!(instance instanceof Constructor)) {
    throw new TypeError("Cannot call a class as a function");
  }
}

module.exports = _classCallCheck;

//# sourceURL=webpack:///./node_modules/@babel/runtime/helpers/classCallCheck.js?
},"./node_modules/@babel/runtime/helpers/createClass.js":
/*!************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/createClass.js ***!
  \************************************************************/
/*! no static exports found */function(module,exports){function _defineProperties(target, props) {
  for (var i = 0; i < props.length; i++) {
    var descriptor = props[i];
    descriptor.enumerable = descriptor.enumerable || false;
    descriptor.configurable = true;
    if ("value" in descriptor) descriptor.writable = true;
    Object.defineProperty(target, descriptor.key, descriptor);
  }
}

function _createClass(Constructor, protoProps, staticProps) {
  if (protoProps) _defineProperties(Constructor.prototype, protoProps);
  if (staticProps) _defineProperties(Constructor, staticProps);
  return Constructor;
}

module.exports = _createClass;

//# sourceURL=webpack:///./node_modules/@babel/runtime/helpers/createClass.js?
},"./node_modules/@babel/runtime/helpers/interopRequireDefault.js":
/*!**********************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/interopRequireDefault.js ***!
  \**********************************************************************/
/*! no static exports found */function(module,exports){function _interopRequireDefault(obj) {
  return obj && obj.__esModule ? obj : {
    "default": obj
  };
}

module.exports = _interopRequireDefault;

//# sourceURL=webpack:///./node_modules/@babel/runtime/helpers/interopRequireDefault.js?
},"./node_modules/@babel/runtime/helpers/typeof.js":
/*!*******************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/typeof.js ***!
  \*******************************************************/
/*! no static exports found */function(module,exports){function _typeof(obj) {
  "@babel/helpers - typeof";

  if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") {
    module.exports = _typeof = function _typeof(obj) {
      return typeof obj;
    };
  } else {
    module.exports = _typeof = function _typeof(obj) {
      return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj;
    };
  }

  return _typeof(obj);
}

module.exports = _typeof;

//# sourceURL=webpack:///./node_modules/@babel/runtime/helpers/typeof.js?
},"./src/extension-support/argument-type.js":
/*!************************************************!*\
  !*** ./src/extension-support/argument-type.js ***!
  \************************************************/
/*! no static exports found */function(module,exports,__webpack_require__){"use strict";

/**
 * Block argument types
 * @enum {string}
 */
var ArgumentType = {
  /**
   * Numeric value with angle picker
   */
  ANGLE: 'angle',

  /**
   * Boolean value with hexagonal placeholder
   */
  BOOLEAN: 'Boolean',

  /**
   * Numeric value with color picker
   */
  COLOR: 'color',

  /**
   * Numeric value with text field
   */
  NUMBER: 'number',

  /**
   * String value with text field
   */
  STRING: 'string',

  /**
   * String value with matrix field
   */
  MATRIX: 'matrix',

  /**
   * MIDI note number with note picker (piano) field
   */
  NOTE: 'note',

  /**
   * Inline image on block (as part of the label)
   */
  IMAGE: 'image',
  SETTINGS: 'settings',
  FORMSETTING: 'form_settings',
  TEXTPREVIEW: 'text_preview',
  IMGPREVIEW: 'img_preview',
  RANGE: 'range',
  IMGSETTINGS: 'img_setting',
  ONLINEIMGSETTING: 'online_img_setting',
  DIRSETTINGS: 'dir_setting',
  COLORPALETTE: 'colour_palette',
  PIANO: 'piano',
  MATRIXICONS: 'matrix_icons',
  INFRAREDTEXT: 'infraredBtn',
  SLIDER: 'slider',
  TEXTAREA: 'textarea',
  BUILTINIMG: 'builtin_img',
  OBLOQPARAMETER: 'obloq_initial_parameter',
  MQTTPARAMETER: 'mqtt_setting_parameter'
};
module.exports = ArgumentType;

//# sourceURL=webpack:///./src/extension-support/argument-type.js?
},"./src/extension-support/block-type.js":
/*!*********************************************!*\
  !*** ./src/extension-support/block-type.js ***!
  \*********************************************/
/*! no static exports found */function(module,exports,__webpack_require__){"use strict";

/**
 * Types of block
 * @enum {string}
 */
var BlockType = {
  /**
   * Boolean reporter with hexagonal shape
   */
  BOOLEAN: 'Boolean',

  /**
   * A button (not an actual block) for some special action, like making a variable
   */
  BUTTON: 'button',

  /**
   * Command block
   */
  COMMAND: 'command',

  /**
   * Specialized command block which may or may not run a child branch
   * The thread continues with the next block whether or not a child branch ran.
   */
  CONDITIONAL: 'conditional',

  /**
   * Specialized hat block with no implementation function
   * This stack only runs if the corresponding event is emitted by other code.
   */
  EVENT: 'event',

  /**
   * Hat block which conditionally starts a block stack
   */
  HAT: 'hat',

  /**
   * Specialized command block which may or may not run a child branch
   * If a child branch runs, the thread evaluates the loop block again.
   */
  LOOP: 'loop',

  /**
   * General reporter with numeric or string value
   */
  REPORTER: 'reporter'
};
module.exports = BlockType;

//# sourceURL=webpack:///./src/extension-support/block-type.js?
},"./src/image/block.svg":
/*!*****************************!*\
  !*** ./src/image/block.svg ***!
  \*****************************/
/*! exports provided: default */function(module,__webpack_exports__,__webpack_require__){"use strict";__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("data:image/svg+xml;base64,PHN2ZyB2ZXJzaW9uPSIxLjIiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgdmlld0JveD0iMCAwIDc0IDcxIiB3aWR0aD0iNzQiIGhlaWdodD0iNzEiPg0KCTx0aXRsZT50ZWxsbzwvdGl0bGU+DQoJPGRlZnM+DQoJCTxpbWFnZSAgd2lkdGg9IjczIiBoZWlnaHQ9IjcxIiBpZD0iaW1nMSIgaHJlZj0iZGF0YTppbWFnZS9wbmc7YmFzZTY0LGlWQk9SdzBLR2dvQUFBQU5TVWhFVWdBQUFFa0FBQUJIQ0FNQUFBQjhwNXFlQUFBQUFYTlNSMElCMmNrc2Z3QUFBWUJRVEZSRi8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vRCtXSSt3QUFBSUIwVWs1VEFFcko0OS92LytUUG4zaFhaSWZMNi9mNGV5Qi81K2pjek1EdzBKQ28zZk9QRUlqeUxqenBmTEJBTUlDZ1lPQlF2L1g4L1hUMGtyaXljT29mdnErci9wejZ3cGpiem43SDdDM0lnYXFLck5MeFQyOC8xWVNXYWwvVHc1SG11WUtYUGZuaDJXYWoxdTF4OXFYWXV1WDdqTnBJc2VLem91N1hPb25Fbm10ZHQ0NTc0Rk85QUFBSWMwbEVRVlI0bktXWWYyeFQxeFhIejQyTEhjaE1DSTROVGt6TGc4VDQrVWN5U0tFMWFVdm9FSU4yNnpyUmRhdVl0cXF0QnVxcWxxcmFOTzIvL2JFL3RrbFRwVWtWYmJlMjZwWU9SZjJ4ZFJYUXNXcHAwdUJGV1FDVFlNZDJISWZGYmhvN2prTzhCT3drOXM1OXYrK0x2VTNpU0liaytyN1B1K2ZjYzcvbjNCRFFHbEZ0RWFyWWwvRExtd0FieUZMZEhQT3MrcU9Ga0JzQW0zQWlrRmtvVmlNWndWb3k0RHUvQUxDVGZIWXRpY3N2Z05WRWtnWGh0NWJwcW10cWpZbi9PNjl2SnhQUVJCSTZFaCtyMlZFVEFrK3NPVkhwOGJWbXliZGVBNHM5V25hTk1DUmZ4TFVjcHNBNEgxUW5aL1dQMTltVTkvZ2lPK2tEN2h1WmpiTWFramRxcVJYbkdHMUoyZDJhS2ZjVkZtVFBldVpsbERjcVJwS3JpeHB1S2lSZnhEa3FUODdkVXFaNnJ1bkN2b2VNMU5nbFZITnBXcG1JZm9xazlyQkZIbFVDeFUyWDJuS2JoMWpTdml1N0w0c0xBQzRsUEM2aGFFaVF4RTI1ODRyNzdXRWhVQWhxblNPYlFybzR1U2IyWEJKUjdXRWhUQ0sxbUhZa0tNbVJWZ2Z4WFEwekFzaHBIdTRJNkVCZ01jMVpNc0ppOXY5VDR6a2Z4K2dTM0U0bFNOU01tSlB1aVZKSGRLRnhXZzhDOEE4N0NzSm1HWm5VZGFUTldZS1JNV3QzKzY3cHZibVl0VDVzSjRVMVNRQjArOHgyM0t6T29YWnREQzE1VzVKQVU1bDU5ejJYOXcxYU40WDhGWHdUbnJuejZxbzNhdU1HNyszVERydml5NFNQN3hyUmpuVU8rWmNXUSs1WUpkK29kVjNzQ0hpam5RTjdCN1NqdUFGRTV4eU5nR01DbXNzVmZSUDlhN25aR1BSL3lneGlVaEM3OVNvNzg4SFA3aHovU3IvbTBPajlNN24vaGpSZGdyUmxpQjEwYnV4SUZuMlJBeGVxZ1FBTzl4NWNHTlk1QW5ZZ1JpWUgwSnlUWGIwUGtuUFZTWENvcnoxNDZDdzc1cG9nUmpucmo5WUV2M3kyL2o1eS9paEpCY3YxWmpudGVWYy93QVBrUGZrWm55SGtEenp5WWVtYkUrTzFDMThuSTZLYjlpd3hkcTdrQVRSZU82UHRzN1h6MmRKalovQ1greTRhWkFVN1J0NmhuSENOcXp5eWRjNm4zZkNTRnd3anBHTUVMQUQxQnJocjJUWmxidWc1ZWpYMTdkL2pTZ1NXZnhpY2hpS2VKZmU2YkJvZTdSRTVBTi82ODNlbUJrejV3K3NhKzlmajJjV1laWUdvTW9MbUhqLzJ4eWZmQVNIRGZHVHM4UjcvdjVTejNlbnNmcnhINE9BMGVLS3ZjT1R2R25sOXVwczQwdW9CNHFac3BzUXpiNjhheEdUMUxVMTkvM1YxY3VmUXRnM0N1RHRtZTVpOHlzY2xnUkdleEh5U1pFUXdxZ3Jjd1Qvc25jeUlLRStNU1J0cGN4Qmt0RjVwdmVaSVAzVmEvZ29waEVzcGFVREZBZldFRDNKRkVlV0pNYUlwa2lnb2dlcTI2OSs1Sjg0cldqejNPY0V4cVp4UXhZUHBFbVZJcUVva0VTVE1XSW5MaTZES1JEQjhVa2FoYnlSbXRRaCtvUXkyaGlxUkpKQlFDWnBXWkkwVTlRblRVMGo5OXJDdElkSW9DNjZBV2t0U1FOU2o2RE9maGJZbHBDVlI5YldZNkRxNEpMK24yNm9xTjBVUlBhbXNBZEdWSERrdkZEWCtCaXFIVXMxLytMcXhZTHVsT1plSWVxQ2ZKZDNmWjJXS2hEZHk0aldsQmlnazQ0bXBJU05UeWJuaTFoR1c1SSt4MVFiRC9sQmdSazk2OU96SmJwMVNjQ20yWXpHQ1hwVzRybTVGRk5TdTU0V3pNZERacVZlUXhFOXVEOU1QWGZadjlETmVKTCtXZnlUNjc3UW03QjMyRE5PdUNabzVSclhzVnJEL1RlSU5xMkg2dVgwUzhHSHhjM3NrM0dOSDJqbUtGUzU1K3lUL3NIUFVFNk9RLzVOME1teDlWLy9sRDk2aWVjY2x4STk3ZkZ0Y053R3pRQ25WYW1ZQ3NNV1lObWlnNldKUWRFQmY0ZTFaWDl1YmV0STN6alhrMk1UelJYWmZaa203TDdNdjgwYTdlcDk4VFVQeWYwSFhiNzY3NGNKS1NBdHlyc1paMGs1RFZJUGlISVBPWE5tVW9KMzhyRUR5UlFUOTVlUFBuY20waGpTZ1VWNVBDbnRWbEtaYkV5U09vRlJ1U1FsZm9TNS9xS0I4RWV3OW1aNWFJSUdDUXBEdHB0eXQyV2NkQ1NJMzF0Uy84UEZMWWJGUjkwV3NWQmlZZmZjUFU1bDJUUWdvanNxMDBxM3g4WTRBZ1RhNHFyejArZmVLR2NxVlFDeEp6SGhSNHJucHpmVmhUYmZXUExOQ0xIbDFhNXN6TzIrWkZncFpHUVROQndvcXlUUXF2RkpBYmNueFFZdW1FL1VQdHhEOHFJcHJEbTFiT1A2bmVobmtTekwzb0xxdm5wRlFYYjMzOUlPMkU4VmJETUZLcFEycUxmbmM2dTlFRURZQnEvczFWN2pORncxaTI0RW9NR2ZaVHZTbEFtbmF1aDB6b1ZlaVAvdGJ3ODdvc1g4azVLWUVHTU5XUVdCeGkvUFlyVW02NStZQlBnVlBnQmpWdmNtVHNqa0FLM2U4OEN2Z1RhRTFISUUxbTZXdEZmYlN4MCtEbnprN3BLRjVGZmRvQmVEaFQ4cW9peWVEZ1VhN04xaVpJd1JnUGx1K2QzQjlZZk11Ykg0NzYzZDlCQ1draE5yR2lIb05FKzBuSDA4dXd0TjkvMFUvK054YytidmR1dUt3SlVmVTI1VmtKOTk0NmE4YnA4YXJrK3IyN1JnYjJqM0lEdjcwbzdXOUw1ZmFrbHgzOE9QcXBQMTMveVZoL05IUDJVSHNmZVc3bzJLblhubjJaVStzOGwyRG1pZUdiVkhxK0p2c3FORkdsR09uakFIcVczTXRxZUtmZTN6SEdEeHlYdmRYQUx5ekVIb04wbzRkN24zeFhMaDF4anV3VXBuVWpJcmtpNXg2dVdsU080cHREMEZGV05hTzJlWi8vUDU4WTJwOXVySi8xRGM4bGsvOW92Rno3WERUeGpHQ2ZSTWpxUWNIOEtZNG4ybFpTRytzY0FlaXZqblNlSnFNM2t1YVlTcVdlRkxheEhaS01xTnZHQitZbiszcTFkL3hKZC9xb3JTeVAzOWFFeWd1YVV0UjlSVnVzYkpKSW9Nb1oxUmZhNmg0ZE9RRkVHZ2xSTHhKMDRxZ0VXZGNwempEblNOSDMzYm8vaktDaW1RUlFlaW1Ha2RmaEM2RmtzVDJWRFJGWkN5bVk2K2UraVZMT2xGY1BTT3ZIMk1zamZKeEt5MEVRcjFEQlcrUmtxcXRxRTRBKzNXV1pIVUhsT1lkYjc3U2lzYkUzbE9zbk80Ym1hKzlMNFpKVmU3MTMvdEVsNTJ0TTd4eTNPUkFlV0tTd0VvMW1MdVZkUmREQUdzeXZxcUpnZUlUSmVlaUdFMmxtdnV2enhxT2ZMRG1GRlkzREJSZUdsMUVyb2hxMThQVnpjMXVXUEtOSGVudGdySTMrVVkxZ3ZYUWhmdHJBTTd0eFNXNVZwZVU3ZFgyVDV6bGdOS1MxbWVxa1dvZjY1RitlcWo5WjVweGZTZm1MbTlhdUtOSTlIL2tZWXlycGY4dTY3YmpQMkVxd3ZITk0yT3ZBQUFBQUVsRlRrU3VRbUNDIi8+DQoJPC9kZWZzPg0KCTxzdHlsZT4NCgk8L3N0eWxlPg0KCTx1c2UgaWQ9IkJhY2tncm91bmQiIGhyZWY9IiNpbWcxIiB4PSIwIiB5PSIwIi8+DQo8L3N2Zz4=");

//# sourceURL=webpack:///./src/image/block.svg?
},"./src/image/menu.svg":
/*!****************************!*\
  !*** ./src/image/menu.svg ***!
  \****************************/
/*! exports provided: default */function(module,__webpack_exports__,__webpack_require__){"use strict";__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("data:image/svg+xml;base64,PHN2ZyB2ZXJzaW9uPSIxLjIiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgdmlld0JveD0iMCAwIDc0IDcxIiB3aWR0aD0iNzQiIGhlaWdodD0iNzEiPg0KCTx0aXRsZT50ZWxsbzwvdGl0bGU+DQoJPGRlZnM+DQoJCTxpbWFnZSAgd2lkdGg9IjczIiBoZWlnaHQ9IjcxIiBpZD0iaW1nMSIgaHJlZj0iZGF0YTppbWFnZS9wbmc7YmFzZTY0LGlWQk9SdzBLR2dvQUFBQU5TVWhFVWdBQUFFa0FBQUJIQ0FNQUFBQjhwNXFlQUFBQUFYTlNSMElCMmNrc2Z3QUFBWUJRVEZSRjZ5K1c2eStXNnkrVzZ5K1c2eStXNnkrVzZ5K1c2eStXNnkrVzZ5K1c2eStXNnkrVzZ5K1c2eStXNnkrVzZ5K1c2eStXNnkrVzZ5K1c2eStXNnkrVzZ5K1c2eStXNnkrVzZ5K1c2eStXNnkrVzZ5K1c2eStXNnkrVzZ5K1c2eStXNnkrVzZ5K1c2eStXNnkrVzZ5K1c2eStXNnkrVzZ5K1c2eStXNnkrVzZ5K1c2eStXNnkrVzZ5K1c2eStXNnkrVzZ5K1c2eStXNnkrVzZ5K1c2eStXNnkrVzZ5K1c2eStXNnkrVzZ5K1c2eStXNnkrVzZ5K1c2eStXNnkrVzZ5K1c2eStXNnkrVzZ5K1c2eStXNnkrVzZ5K1c2eStXNnkrVzZ5K1c2eStXNnkrVzZ5K1c2eStXNnkrVzZ5K1c2eStXNnkrVzZ5K1c2eStXNnkrVzZ5K1c2eStXNnkrVzZ5K1c2eStXNnkrVzZ5K1c2eStXNnkrVzZ5K1c2eStXNnkrVzZ5K1c2eStXNnkrVzZ5K1c2eStXNnkrVzZ5K1c2eStXNnkrVzZ5K1c2eStXNnkrVzZ5K1c2eStXNnkrVzZ5K1c2eStXNnkrVzZ5K1c2eStXNnkrVzZ5K1c2eStXNnkrVzZ5K1c2eStXNnkrVzZ5K1c2eStXNnkrVzZ5K1c2eStXdk5kdEdBQUFBSUIwVWs1VEFFcko0OS92LytUUG4zaFhaSWZMNi9mNGV5Qi81K2pjek1EdzBKQ28zZk9QRUlqeUxqenBmTEJBTUlDZ1lPQlF2L1g4L1hUMGtyaXljT29mdnErci9wejZ3cGpiem43SDdDM0lnYXFLck5MeFQyOC8xWVNXYWwvVHc1SG11WUtYUGZuaDJXYWoxdTF4OXFYWXV1WDdqTnBJc2VLem91N1hPb25Fbm10ZHQ0NTc0Rk85QUFBSWMwbEVRVlI0bktXWWYyeFQxeFhIejQyTEhjaE1DSTROVGt6TGc4VDQrVWN5U0tFMWFVdm9FSU4yNnpyUmRhdVl0cXF0QnVxcWxxcmFOTzIvL2JFL3RrbFRwVWtWYmJlMjZwWU9SZjJ4ZFJYUXNXcHAwdUJGV1FDVFlNZDJISWZGYmhvN2prTzhCT3drOXM1OXYrK0x2VTNpU0liaytyN1B1K2ZjYzcvbjNCRFFHbEZ0RWFyWWwvRExtd0FieUZMZEhQT3MrcU9Ga0JzQW0zQWlrRmtvVmlNWndWb3k0RHUvQUxDVGZIWXRpY3N2Z05WRWtnWGh0NWJwcW10cWpZbi9PNjl2SnhQUVJCSTZFaCtyMlZFVEFrK3NPVkhwOGJWbXliZGVBNHM5V25hTk1DUmZ4TFVjcHNBNEgxUW5aL1dQMTltVTkvZ2lPK2tEN2h1WmpiTWFramRxcVJYbkdHMUoyZDJhS2ZjVkZtVFBldVpsbERjcVJwS3JpeHB1S2lSZnhEa3FUODdkVXFaNnJ1bkN2b2VNMU5nbFZITnBXcG1JZm9xazlyQkZIbFVDeFUyWDJuS2JoMWpTdml1N0w0c0xBQzRsUEM2aGFFaVF4RTI1ODRyNzdXRWhVQWhxblNPYlFybzR1U2IyWEJKUjdXRWhUQ0sxbUhZa0tNbVJWZ2Z4WFEwekFzaHBIdTRJNkVCZ01jMVpNc0ppOXY5VDR6a2Z4K2dTM0U0bFNOU01tSlB1aVZKSGRLRnhXZzhDOEE4N0NzSm1HWm5VZGFUTldZS1JNV3QzKzY3cHZibVl0VDVzSjRVMVNRQjArOHgyM0t6T29YWnREQzE1VzVKQVU1bDU5ejJYOXcxYU40WDhGWHdUbnJuejZxbzNhdU1HNyszVERydml5NFNQN3hyUmpuVU8rWmNXUSs1WUpkK29kVjNzQ0hpam5RTjdCN1NqdUFGRTV4eU5nR01DbXNzVmZSUDlhN25aR1BSL3lneGlVaEM3OVNvNzg4SFA3aHovU3IvbTBPajlNN24vaGpSZGdyUmxpQjEwYnV4SUZuMlJBeGVxZ1FBTzl4NWNHTlk1QW5ZZ1JpWUgwSnlUWGIwUGtuUFZTWENvcnoxNDZDdzc1cG9nUmpucmo5WUV2M3kyL2o1eS9paEpCY3YxWmpudGVWYy93QVBrUGZrWm55SGtEenp5WWVtYkUrTzFDMThuSTZLYjlpd3hkcTdrQVRSZU82UHRzN1h6MmRKalovQ1greTRhWkFVN1J0NmhuSENOcXp5eWRjNm4zZkNTRnd3anBHTUVMQUQxQnJocjJUWmxidWc1ZWpYMTdkL2pTZ1NXZnhpY2hpS2VKZmU2YkJvZTdSRTVBTi82ODNlbUJrejV3K3NhKzlmajJjV1laWUdvTW9MbUhqLzJ4eWZmQVNIRGZHVHM4UjcvdjVTejNlbnNmcnhINE9BMGVLS3ZjT1R2R25sOXVwczQwdW9CNHFac3BzUXpiNjhheEdUMUxVMTkvM1YxY3VmUXRnM0N1RHRtZTVpOHlzY2xnUkdleEh5U1pFUXdxZ3Jjd1Qvc25jeUlLRStNU1J0cGN4Qmt0RjVwdmVaSVAzVmEvZ29waEVzcGFVREZBZldFRDNKRkVlV0pNYUlwa2lnb2dlcTI2OSs1Sjg0cldqejNPY0V4cVp4UXhZUHBFbVZJcUVva0VTVE1XSW5MaTZES1JEQjhVa2FoYnlSbXRRaCtvUXkyaGlxUkpKQlFDWnBXWkkwVTlRblRVMGo5OXJDdElkSW9DNjZBV2t0U1FOU2o2RE9maGJZbHBDVlI5YldZNkRxNEpMK24yNm9xTjBVUlBhbXNBZEdWSERrdkZEWCtCaXFIVXMxLytMcXhZTHVsT1plSWVxQ2ZKZDNmWjJXS2hEZHk0aldsQmlnazQ0bXBJU05UeWJuaTFoR1c1SSt4MVFiRC9sQmdSazk2OU96SmJwMVNjQ20yWXpHQ1hwVzRybTVGRk5TdTU0V3pNZERacVZlUXhFOXVEOU1QWGZadjlETmVKTCtXZnlUNjc3UW03QjMyRE5PdUNabzVSclhzVnJEL1RlSU5xMkg2dVgwUzhHSHhjM3NrM0dOSDJqbUtGUzU1K3lUL3NIUFVFNk9RLzVOME1teDlWLy9sRDk2aWVjY2x4STk3ZkZ0Y053R3pRQ25WYW1ZQ3NNV1lObWlnNldKUWRFQmY0ZTFaWDl1YmV0STN6alhrMk1UelJYWmZaa203TDdNdjgwYTdlcDk4VFVQeWYwSFhiNzY3NGNKS1NBdHlyc1paMGs1RFZJUGlISVBPWE5tVW9KMzhyRUR5UlFUOTVlUFBuY20waGpTZ1VWNVBDbnRWbEtaYkV5U09vRlJ1U1FsZm9TNS9xS0I4RWV3OW1aNWFJSUdDUXBEdHB0eXQyV2NkQ1NJMzF0Uy84UEZMWWJGUjkwV3NWQmlZZmZjUFU1bDJUUWdvanNxMDBxM3g4WTRBZ1RhNHFyejArZmVLR2NxVlFDeEp6SGhSNHJucHpmVmhUYmZXUExOQ0xIbDFhNXN6TzIrWkZncFpHUVROQndvcXlUUXF2RkpBYmNueFFZdW1FL1VQdHhEOHFJcHJEbTFiT1A2bmVobmtTekwzb0xxdm5wRlFYYjMzOUlPMkU4VmJETUZLcFEycUxmbmM2dTlFRURZQnEvczFWN2pORncxaTI0RW9NR2ZaVHZTbEFtbmF1aDB6b1ZlaVAvdGJ3ODdvc1g4azVLWUVHTU5XUVdCeGkvUFlyVW02NStZQlBnVlBnQmpWdmNtVHNqa0FLM2U4OEN2Z1RhRTFISUUxbTZXdEZmYlN4MCtEbnprN3BLRjVGZmRvQmVEaFQ4cW9peWVEZ1VhN04xaVpJd1JnUGx1K2QzQjlZZk11Ykg0NzYzZDlCQ1draE5yR2lIb05FKzBuSDA4dXd0TjkvMFUvK054YytidmR1dUt3SlVmVTI1VmtKOTk0NmE4YnA4YXJrK3IyN1JnYjJqM0lEdjcwbzdXOUw1ZmFrbHgzOE9QcXBQMTMveVZoL05IUDJVSHNmZVc3bzJLblhubjJaVStzOGwyRG1pZUdiVkhxK0p2c3FORkdsR09uakFIcVczTXRxZUtmZTN6SEdEeHlYdmRYQUx5ekVIb04wbzRkN24zeFhMaDF4anV3VXBuVWpJcmtpNXg2dVdsU080cHREMEZGV05hTzJlWi8vUDU4WTJwOXVySi8xRGM4bGsvOW92Rno3WERUeGpHQ2ZSTWpxUWNIOEtZNG4ybFpTRytzY0FlaXZqblNlSnFNM2t1YVlTcVdlRkxheEhaS01xTnZHQitZbiszcTFkL3hKZC9xb3JTeVAzOWFFeWd1YVV0UjlSVnVzYkpKSW9Nb1oxUmZhNmg0ZE9RRkVHZ2xSTHhKMDRxZ0VXZGNwempEblNOSDMzYm8vaktDaW1RUlFlaW1Ha2RmaEM2RmtzVDJWRFJGWkN5bVk2K2UraVZMT2xGY1BTT3ZIMk1zamZKeEt5MEVRcjFEQlcrUmtxcXRxRTRBKzNXV1pIVUhsT1lkYjc3U2lzYkUzbE9zbk80Ym1hKzlMNFpKVmU3MTMvdEVsNTJ0TTd4eTNPUkFlV0tTd0VvMW1MdVZkUmREQUdzeXZxcUpnZUlUSmVlaUdFMmxtdnV2enhxT2ZMRG1GRlkzREJSZUdsMUVyb2hxMThQVnpjMXVXUEtOSGVudGdySTMrVVkxZ3ZYUWhmdHJBTTd0eFNXNVZwZVU3ZFgyVDV6bGdOS1MxbWVxa1dvZjY1RitlcWo5WjVweGZTZm1MbTlhdUtOSTlIL2tZWXlycGY4dTY3YmpQMkVxd3ZITk0yT3ZBQUFBQUVsRlRrU3VRbUNDIi8+DQoJPC9kZWZzPg0KCTxzdHlsZT4NCgk8L3N0eWxlPg0KCTx1c2UgaWQ9IkJhY2tncm91bmQiIGhyZWY9IiNpbWcxIiB4PSIwIiB5PSIwIi8+DQo8L3N2Zz4=");

//# sourceURL=webpack:///./src/image/menu.svg?
},"./src/index.js":
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
/*! no static exports found */function(module,exports,__webpack_require__){"use strict";

var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ "./node_modules/@babel/runtime/helpers/interopRequireDefault.js");

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;

var _classCallCheck2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/classCallCheck */ "./node_modules/@babel/runtime/helpers/classCallCheck.js"));

var _createClass2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/createClass */ "./node_modules/@babel/runtime/helpers/createClass.js"));

var _argumentType = _interopRequireDefault(__webpack_require__(/*! ./extension-support/argument-type */ "./src/extension-support/argument-type.js"));

var _blockType = _interopRequireDefault(__webpack_require__(/*! ./extension-support/block-type */ "./src/extension-support/block-type.js"));

var _block = _interopRequireDefault(__webpack_require__(/*! ./image/block.svg */ "./src/image/block.svg"));

var _menu = _interopRequireDefault(__webpack_require__(/*! ./image/menu.svg */ "./src/image/menu.svg"));

var _onlineFunc = _interopRequireDefault(__webpack_require__(/*! ./onlineFunc */ "./src/onlineFunc.js"));

var _translation = __webpack_require__(/*! ./translation */ "./src/translation/index.js");

var VideoState = {
  OFF: 'off',
  ON: 'on' // ON_FLIPPED: 'on-flipped'

};
var ROLL = {
  A: "f",
  B: "b",
  C: "l",
  D: "r"
};
var MID_DIRECTION = {
  blow: "0",
  front: "1",
  all: "2"
};
var MID_TOGGLE = {
  ON: 'mon',
  OFF: 'moff'
};
var MID_MIDS = {
  fastest: "m-1",
  latest: "m-2",
  1: "m1",
  2: "m2",
  3: "m3",
  4: "m4",
  5: "m5",
  6: "m6",
  7: "m7",
  8: "m8",
  other11: "m11",
  other12: "m12"
};
var builtinMatrix88 = [{
  matrix: "0000000001100110011001100000000000000000001001000001100000000000",
  isBuiltIn: true
}, {
  matrix: "0001100000111100011111101111111100111100001111000011110000111100",
  isBuiltIn: true
}, {
  matrix: "0000000001000010111001111110011101000010000000000001100000100100",
  isBuiltIn: true
}, {
  matrix: "0001100000101100010101101010101111010101011010100011010000011000",
  isBuiltIn: true
}, {
  matrix: "0000000000111100001001000010010000100100011011000110110000000000",
  isBuiltIn: true
}, {
  matrix: "0000000000001000000011100000101000001000001110000011100000000000",
  isBuiltIn: true
}];
var TEXT_DIR_MENU = {
  up: 'u',
  down: 'd',
  left: 'l',
  right: 'r'
};

var ScratchTello = /*#__PURE__*/function () {
  function ScratchTello(runtime, extensionId) {
    (0, _classCallCheck2["default"])(this, ScratchTello);
    this.runtime = runtime; // 实时模式的执行方法

    this.onlineFuncs = new _onlineFunc["default"](runtime, extensionId);
  } // 固定函数名, 返回block的执行方法, 可选


  (0, _createClass2["default"])(ScratchTello, [{
    key: "getPrimitives",
    value: function getPrimitives() {
      return this.onlineFuncs;
    }
  }, {
    key: "setLocale",
    value: function setLocale(locale) {
      (0, _translation.setLocale)(locale);
    } // 固定函数名, 返回block信息, 必须有该方法

  }, {
    key: "getInfo",
    value: function getInfo() {
      return {
        name: (0, _translation.formatMessage)({
          id: 'gui.extension.tello.name',
          "default": 'RMTT(single)'
        }),
        blockIconURI: _block["default"],
        menuIconURI: _menu["default"],
        showStatusButton: true,
        color1: "#EB2F96",
        color2: "#C41D7F",
        color3: "#C41D7F",
        blocks: [{
          opcode: 'telloVideoToggle',
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloVideoToggle',
            "default": 'turn Tello`s video [VIDEO_STATE]',
            description: 'Controls display of the video preview layer'
          }),
          arguments: {
            VIDEO_STATE: {
              type: _argumentType["default"].STRING,
              menu: 'videoState',
              defaultValue: VideoState.ON
            }
          }
        }, {
          opcode: 'enterPaddle',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.startPaddle',
            description: 'Label for the tello blocklyText of startPaddle',
            "default": 'Enter propeller mode'
          })
        }, {
          opcode: 'stopPaddle',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.stopPaddle',
            description: 'Label for the tello blocklyText of stopPaddle',
            "default": 'Exit the propeller mode'
          })
        }, {
          opcode: 'telloTakeOff',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloTakeOff',
            description: 'Label for the tello blocklyText of telloTakeOff',
            "default": 'take off'
          })
        }, {
          opcode: 'telloThrowAway',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloThrowAway',
            description: 'Label for the tello blocklyText of telloThrowAway',
            "default": 'Throw Away'
          })
        }, {
          opcode: 'telloLanding',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloLanding',
            description: 'Label for the tello blocklyText of telloLanding',
            "default": 'land'
          })
        }, {
          opcode: 'telloRise',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloRise',
            description: 'Label for the tello blocklyText of telloRise',
            "default": 'fly up [NUMS]cm'
          }),
          arguments: {
            NUMS: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 50,
              inputParams: {
                rangeMax: 500,
                rangeMin: 20,
                step: 1
              }
            }
          }
        }, {
          opcode: 'telloDown',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloDown',
            description: 'Label for the tello blocklyText of telloDown',
            "default": 'fly down [NUMS]cm'
          }),
          arguments: {
            NUMS: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 50,
              inputParams: {
                rangeMax: 500,
                rangeMin: 20,
                step: 1
              }
            }
          }
        }, {
          opcode: 'telloTurnLeft',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloTurnLeft',
            description: 'Label for the tello blocklyText of telloTurnLeft',
            "default": 'fly left [NUMS]cm'
          }),
          arguments: {
            NUMS: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 50,
              inputParams: {
                rangeMax: 500,
                rangeMin: 20,
                step: 1
              }
            }
          }
        }, {
          opcode: 'telloTurnRight',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloTurnRight',
            description: 'Label for the tello blocklyText of telloTurnRight',
            "default": 'fly right [NUMS]cm'
          }),
          arguments: {
            NUMS: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 50,
              inputParams: {
                rangeMax: 500,
                rangeMin: 20,
                step: 1
              }
            }
          }
        }, {
          opcode: 'telloGoahead',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloGoahead',
            description: 'Label for the tello blocklyText of telloGoahead',
            "default": 'fly forward [NUMS]cm'
          }),
          arguments: {
            NUMS: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 50,
              inputParams: {
                rangeMax: 500,
                rangeMin: 20,
                step: 1
              }
            }
          }
        }, {
          opcode: 'telloBack',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloBack',
            description: 'Label for the tello blocklyText of telloBack',
            "default": 'fly backward [NUMS]cm'
          }),
          arguments: {
            NUMS: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 50,
              inputParams: {
                rangeMax: 500,
                rangeMin: 20,
                step: 1
              }
            }
          }
        }, {
          opcode: 'telloClockwiseRotation',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloClockwiseRotation',
            description: 'Label for the tello blocklyText of telloClockwiseRotation',
            "default": 'rotate [NUMS] degree clockwise'
          }),
          arguments: {
            NUMS: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 90,
              inputParams: {
                rangeMax: 360,
                rangeMin: 0,
                step: 1
              }
            }
          }
        }, {
          opcode: 'telloCounterclockwiseSelection',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloCounterclockwiseSelection',
            description: 'Label for the tello blocklyText of telloCounterclockwiseSelection',
            "default": 'rotate [NUMS] degree counter clockwise'
          }),
          arguments: {
            NUMS: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 90,
              inputParams: {
                rangeMax: 360,
                rangeMin: 0,
                step: 1
              }
            }
          }
        }, {
          opcode: 'telloRoll',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloRoll',
            description: 'Label for the tello blocklyText of telloRoll',
            "default": 'flip [ROLL]'
          }),
          arguments: {
            ROLL: {
              type: _argumentType["default"].STRING,
              menu: 'roll',
              defaultValue: ROLL.A
            }
          }
        }, {
          opcode: 'telloSpeed',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloSpeed',
            description: 'Label for the tello blocklyText of telloSpeed',
            "default": 'set speed to [NUMS]cm/s'
          }),
          arguments: {
            NUMS: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 50,
              inputParams: {
                rangeMax: 100,
                rangeMin: 10,
                step: 1
              }
            }
          }
        }, {
          opcode: 'telloFlyToXY',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloFlyToXY',
            description: 'Label for the tello blocklyText of telloFlyToXY',
            "default": 'Fly (relative to the aircraft) x[X]cm y[Y]cm z[Z]cm speed [SPEED]cm/s'
          }),
          arguments: {
            X: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 50,
              inputParams: {
                rangeMax: 500,
                rangeMin: -500,
                step: 1
              }
            },
            Y: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 50,
              inputParams: {
                rangeMax: 500,
                rangeMin: -500,
                step: 1
              }
            },
            Z: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 0,
              inputParams: {
                rangeMax: 500,
                rangeMin: -500,
                step: 1
              }
            },
            SPEED: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 100,
              inputParams: {
                rangeMax: 100,
                rangeMin: 10,
                step: 1
              }
            }
          }
        }, {
          opcode: 'telloFlyCurve',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloFlyCurve',
            description: 'Label for the tello blocklyText of telloFlyCurve',
            "default": 'fly a curve via x1[X1]cm y1[Y1]cm z1[Z1]cm to x2[X2]cm y2[Y2]cm z2[Z2]cm speed [SPEED]cm/s'
          }),
          arguments: {
            X1: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 20,
              inputParams: {
                rangeMax: 500,
                rangeMin: -500,
                step: 1
              }
            },
            Y1: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 20,
              inputParams: {
                rangeMax: 500,
                rangeMin: -500,
                step: 1
              }
            },
            Z1: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 0,
              inputParams: {
                rangeMax: 500,
                rangeMin: -500,
                step: 1
              }
            },
            X2: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 40,
              inputParams: {
                rangeMax: 500,
                rangeMin: -500,
                step: 1
              }
            },
            Y2: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 60,
              inputParams: {
                rangeMax: 500,
                rangeMin: -500,
                step: 1
              }
            },
            Z2: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 0,
              inputParams: {
                rangeMax: 500,
                rangeMin: -500,
                step: 1
              }
            },
            SPEED: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 10,
              inputParams: {
                rangeMax: 60,
                rangeMin: 10,
                step: 1
              }
            }
          }
        }, {
          opcode: 'telloStopEmerygency',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloStopEmerygency',
            description: 'Label for the tello blocklyText of telloStopEmerygency',
            "default": 'Stop Emerygency'
          })
        }, {
          opcode: 'telloStopAndHover',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloStopAndHover',
            description: 'Label for the tello blocklyText of telloStopAndHover',
            "default": 'stop And Hover'
          })
        }, {
          opcode: 'telloGetHeight',
          blockType: _blockType["default"].REPORTER,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloGetHeight',
            description: 'Label for the tello blocklyText of telloGetHeight',
            "default": 'height(cm)'
          }),
          checkboxInFlyout: true
        }, {
          opcode: 'telloBarometer',
          blockType: _blockType["default"].REPORTER,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloBarometer',
            description: 'Label for the tello blocklyText of barometer',
            "default": 'barometer(cm)'
          }),
          checkboxInFlyout: true
        }, {
          opcode: 'telloTofDistance',
          blockType: _blockType["default"].REPORTER,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloTofDistance',
            description: 'Label for the tello blocklyText of telloTofDistance',
            "default": ' tof distance(cm)'
          }),
          checkboxInFlyout: true
        }, {
          opcode: 'telloTempMin',
          blockType: _blockType["default"].REPORTER,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloTempMin',
            description: 'Label for the tello blocklyText of telloTempMin',
            "default": 'min temperature(°C)'
          }),
          checkboxInFlyout: true
        }, {
          opcode: 'telloTempMax',
          blockType: _blockType["default"].REPORTER,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloTempMax',
            description: 'Label for the tello blocklyText of telloTempMax',
            "default": 'max temperature(°C)'
          }),
          checkboxInFlyout: true
        }, {
          opcode: 'TelloAttitudePitch',
          blockType: _blockType["default"].REPORTER,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.TelloAttitudePitch',
            description: 'Label for the tello blocklyText of TelloAttitudePitch',
            "default": 'attitude Pitch(°)'
          }),
          checkboxInFlyout: true
        }, {
          opcode: 'TelloAttitudeRoll',
          blockType: _blockType["default"].REPORTER,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.TelloAttitudeRoll',
            description: 'Label for the tello blocklyText of TelloAttitudeRoll',
            "default": 'attitude roll(°)'
          }),
          checkboxInFlyout: true
        }, {
          opcode: 'TelloAttitudeYaw',
          blockType: _blockType["default"].REPORTER,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.TelloAttitudeYaw',
            description: 'Label for the tello blocklyText of TelloAttitudeYaw',
            "default": 'attitude yaw(°)'
          }),
          checkboxInFlyout: true
        }, {
          opcode: 'telloAccelerationX',
          blockType: _blockType["default"].REPORTER,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloAccelerationX',
            description: 'Label for the tello blocklyText of telloAccelerationX',
            "default": 'acceleration x(0.001g)'
          }),
          checkboxInFlyout: true
        }, {
          opcode: 'telloAccelerationY',
          blockType: _blockType["default"].REPORTER,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloAccelerationY',
            description: 'Label for the tello blocklyText of telloAccelerationY',
            "default": 'acceleration y(0.001g)'
          }),
          checkboxInFlyout: true
        }, {
          opcode: 'telloAccelerationZ',
          blockType: _blockType["default"].REPORTER,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloAccelerationZ',
            description: 'Label for the tello blocklyText of telloAccelerationZ',
            "default": 'Acceleration z(0.001g)'
          }),
          checkboxInFlyout: true
        }, {
          opcode: 'telloSpeedX',
          blockType: _blockType["default"].REPORTER,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloSpeedX',
            description: 'Label for the tello blocklyText of telloSpeedX',
            "default": 'speed x(cm/s)'
          }),
          checkboxInFlyout: true
        }, {
          opcode: 'telloSpeedY',
          blockType: _blockType["default"].REPORTER,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloSpeedY',
            description: 'Label for the tello blocklyText of telloSpeedY',
            "default": 'speed y(cm/s)'
          }),
          checkboxInFlyout: true
        }, {
          opcode: 'telloSpeedZ',
          blockType: _blockType["default"].REPORTER,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloSpeedZ',
            description: 'Label for the tello blocklyText of telloSpeedZ',
            "default": 'speed z(cm/s)'
          }),
          checkboxInFlyout: true
        }, {
          opcode: 'telloPower',
          blockType: _blockType["default"].REPORTER,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloPower',
            description: 'Label for the tello blocklyText of telloPower',
            "default": 'battery( %)'
          }),
          // dfOutput: { [LanguageCpp]: DataType.UINT32_T },
          checkboxInFlyout: true
        }, {
          opcode: 'telloToggleMon',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloToggleMon',
            description: 'Label for the tello blocklyText of telloToggleMon',
            "default": '[TOGGLE] Mon'
          }),
          arguments: {
            TOGGLE: {
              type: _argumentType["default"].STRING,
              menu: 'mid_toggle',
              defaultValue: MID_TOGGLE.ON
            }
          }
        }, {
          opcode: 'telloSetMDireaction',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloSetMDireaction',
            description: 'Label for the tello blocklyText of telloSetMDireaction',
            "default": 'set detect direaction[POSITION]'
          }),
          arguments: {
            POSITION: {
              type: _argumentType["default"].STRING,
              menu: 'mid_direction',
              defaultValue: MID_DIRECTION.blow
            }
          }
        }, {
          opcode: 'telloFlyToMissionPad',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloFlyToMissionPad',
            description: 'Fly To MissionPad',
            "default": 'fly to MissionPad x[X]cm y[Y]cm z[Z]cm  with [SPEED] cm/s Mid [MID]'
          }),
          arguments: {
            MID: {
              type: _argumentType["default"].STRING,
              menu: 'mid_mids',
              defaultValue: MID_MIDS.fastest
            },
            X: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 50,
              inputParams: {
                rangeMax: 500,
                rangeMin: -500,
                step: 1
              }
            },
            Y: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 50,
              inputParams: {
                rangeMax: 500,
                rangeMin: -500,
                step: 1
              }
            },
            Z: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 80,
              inputParams: {
                rangeMax: 500,
                rangeMin: 0,
                step: 1
              }
            },
            SPEED: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 50,
              inputParams: {
                rangeMax: 100,
                rangeMin: 10,
                step: 1
              }
            }
          }
        }, {
          opcode: 'TelloFlyCurveMissionPad',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.TelloFlyCurveMissionPad',
            description: 'fly a curve in MissionPad',
            "default": 'fly a curve in MissionPad via x1[X1]cm y1[Y1]cm z1[Z1]cm to x2[X2]cm y2[Y2]cm z2[Z2]cm speed [SPEED] cm/s Mid [MID]'
          }),
          arguments: {
            MID: {
              type: _argumentType["default"].STRING,
              menu: 'mid_mids',
              defaultValue: MID_MIDS.fastest
            },
            X1: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 20,
              inputParams: {
                rangeMax: 500,
                rangeMin: -500,
                step: 1
              }
            },
            Y1: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 20,
              inputParams: {
                rangeMax: 500,
                rangeMin: -500,
                step: 1
              }
            },
            Z1: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 80,
              inputParams: {
                rangeMax: 500,
                rangeMin: 0,
                step: 1
              }
            },
            X2: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 40,
              inputParams: {
                rangeMax: 500,
                rangeMin: -500,
                step: 1
              }
            },
            Y2: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 60,
              inputParams: {
                rangeMax: 500,
                rangeMin: -500,
                step: 1
              }
            },
            Z2: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 80,
              inputParams: {
                rangeMax: 500,
                rangeMin: 0,
                step: 1
              }
            },
            SPEED: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 60,
              inputParams: {
                rangeMax: 60,
                rangeMin: 10,
                step: 1
              }
            }
          }
        }, {
          opcode: 'telloJumpInMissionPad',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloJumpInMissionPad',
            description: 'Label for the tello blocklyText of telloJumpInMissionPad',
            "default": 'jump in MissionPad along x[X]cm y[Y]cm z[Z]cm with speed [SPEED]cm/s yaw [YAW] degree from Mid1[MID1]  to Mid2[MID2]'
          }),
          arguments: {
            X: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 100,
              inputParams: {
                rangeMax: 500,
                rangeMin: -500,
                step: 1
              }
            },
            Y: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 0,
              inputParams: {
                rangeMax: 500,
                rangeMin: -500,
                step: 1
              }
            },
            Z: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 80,
              inputParams: {
                rangeMax: 500,
                rangeMin: 50,
                step: 1
              }
            },
            SPEED: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 50,
              inputParams: {
                rangeMax: 100,
                rangeMin: 10,
                step: 1
              }
            },
            YAW: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 0,
              inputParams: {
                rangeMax: 180,
                rangeMin: -180,
                step: 1
              }
            },
            MID1: {
              type: _argumentType["default"].STRING,
              menu: 'mid_mids',
              defaultValue: MID_MIDS.fastest
            },
            MID2: {
              type: _argumentType["default"].STRING,
              menu: 'mid_mids',
              defaultValue: MID_MIDS.fastest
            }
          }
        }, {
          opcode: 'telloRotateWithYaw',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloRotateWithYaw',
            description: 'Label for the tello blocklyText of telloRotateWithYaw',
            "default": 'The aircraft rotates to the [YAW] angle relative to the Mid [MID] (counterclockwise is positive)'
          }),
          arguments: {
            YAW: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 0,
              inputParams: {
                rangeMin: 0,
                rangeMax: 359,
                step: 1
              }
            },
            MID: {
              type: _argumentType["default"].STRING,
              menu: 'mid_mids',
              defaultValue: MID_MIDS.fastest
            }
          }
        }, {
          opcode: 'telloMissionPad',
          blockType: _blockType["default"].REPORTER,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.MissionPad',
            description: 'Label for the tello blocklyText of MissionPad',
            "default": 'MissionPad'
          }),
          checkboxInFlyout: true
        }, {
          opcode: 'telloMissionPadX',
          blockType: _blockType["default"].REPORTER,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.mid',
            description: 'Label for the tello blocklyText of MissionPad X',
            "default": 'M'
          }) + 'x(cm)',
          checkboxInFlyout: true
        }, {
          opcode: 'telloMissionPadY',
          blockType: _blockType["default"].REPORTER,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.mid',
            description: 'Label for the tello blocklyText of MissionPad Y',
            "default": 'M'
          }) + 'y(cm)',
          checkboxInFlyout: true
        }, {
          opcode: 'telloMissionPadZ',
          blockType: _blockType["default"].REPORTER,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.mid',
            description: 'Label for the tello blocklyText of telloMissionPadZ',
            "default": 'M'
          }) + 'z(cm)',
          checkboxInFlyout: true
        }, {
          opcode: 'telloCommandResponse',
          blockType: _blockType["default"].REPORTER,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloCommandResponse',
            description: 'Label for the tello blocklyText of telloCommandResponse',
            "default": 'command response'
          }),
          checkboxInFlyout: true
        }, "---", //add add
        {
          opcode: 'telloQuerySpeed',
          blockType: _blockType["default"].REPORTER,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloQuerySpeed',
            description: 'Label for the tello blocklyText of telloQuerySpeed',
            "default": 'Current speed'
          }) // checkboxInFlyout: true

        }, {
          opcode: 'telloTime',
          blockType: _blockType["default"].REPORTER,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloTime',
            description: 'Label for the tello blocklyText of telloTime',
            "default": 'Motor running time (s)'
          }) // checkboxInFlyout: true

        }, {
          opcode: 'telloWIFISign',
          blockType: _blockType["default"].REPORTER,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloWIFISign',
            description: 'Label for the tello blocklyText of telloWIFISign',
            "default": 'Wi-Fi sign'
          }) // checkboxInFlyout: true

        }, {
          opcode: 'telloSDKVersion',
          blockType: _blockType["default"].REPORTER,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloSDKVersion',
            description: 'Label for the tello blocklyText of telloSDKVersion',
            "default": 'Tello SDK Version'
          }) // checkboxInFlyout: true

        }, {
          opcode: 'telloSN',
          blockType: _blockType["default"].REPORTER,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloSN',
            description: 'Label for the tello blocklyText of telloSN',
            "default": 'Tello SN code'
          }) // checkboxInFlyout: true

        }, {
          opcode: 'telloQueryHardwareVersion',
          blockType: _blockType["default"].REPORTER,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloQueryHardwareVersion',
            description: 'Label for the tello blocklyText of telloQueryHardwareVersion',
            "default": 'Check Hardware version'
          })
        }, {
          opcode: 'telloQueryTelloVersion',
          blockType: _blockType["default"].REPORTER,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloQueryTelloVersion',
            description: 'Label for the tello blocklyText of telloQueryTelloVersion',
            "default": 'tello firmware version'
          })
        }, {
          opcode: 'telloQueryBatActive',
          blockType: _blockType["default"].REPORTER,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloQueryBatActive',
            description: 'Label for the tello blocklyText of telloQueryBatActive',
            "default": 'command response'
          })
        }, "---", {
          opcode: 'telloToggleGroup',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloToggleGroup',
            description: 'Label for the tello blocklyText of telloToggleGroup',
            "default": "Switch to station mode, connect to hotspot [NAME] password [PASSWD]"
          }),
          arguments: {
            NAME: {
              type: _argumentType["default"].STRING,
              defaultValue: "yourSSID",
              inputParams: {
                validate: this._validateWiFiName
              }
            },
            PASSWD: {
              type: _argumentType["default"].STRING,
              defaultValue: "yourPASSWD",
              inputParams: {
                validate: this._validateWiFiPasswd
              }
            }
          }
        }, {
          opcode: 'telloSetWIFI',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloSetWIFI',
            description: 'Label for the tello blocklyText of telloSetWIFI',
            "default": "Change Tello's WIFI to hotspot [NAME] password [PASSWD]"
          }),
          arguments: {
            NAME: {
              type: _argumentType["default"].STRING,
              defaultValue: "yourSSID",
              inputParams: {
                validate: this._validateWiFiName
              }
            },
            PASSWD: {
              type: _argumentType["default"].STRING,
              defaultValue: "yourPASSWD",
              inputParams: {
                validate: this._validateWiFiPasswd
              }
            }
          }
        }, {
          opcode: 'telloSetPitchRollYaw',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloSetPitchRollYaw',
            description: 'Label for the tello blocklyText of telloSetPitchRollYaw',
            "default": 'set tello picth [PITCH] roll [ROLL] STRENGTH [STRENGTH] yaw[YAW]'
          }),
          arguments: {
            PITCH: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 50,
              inputParams: {
                rangeMax: 100,
                rangeMin: -100,
                step: 1
              }
            },
            ROLL: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 50,
              inputParams: {
                rangeMax: 100,
                rangeMin: -100,
                step: 1
              }
            },
            STRENGTH: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 50,
              inputParams: {
                rangeMax: 100,
                rangeMin: -100,
                step: 1
              }
            },
            YAW: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 50,
              inputParams: {
                rangeMax: 100,
                rangeMin: -100,
                step: 1
              }
            }
          }
        }, "---", {
          opcode: 'telloQueryWifiVersion',
          blockType: _blockType["default"].REPORTER,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloQueryWifiVersion',
            description: 'Label for the tello blocklyText of telloQueryWifiVersion',
            "default": 'Query hardware version'
          })
        }, {
          opcode: 'telloReadESP32Version',
          blockType: _blockType["default"].REPORTER,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloReadESP32Version',
            "default": 'read ESP32 Version',
            description: 'Controls display of telloReadESP32Version'
          })
        }, {
          opcode: 'telloSSID',
          blockType: _blockType["default"].REPORTER,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloSSID',
            description: 'Label for the tello blocklyText of telloSSID',
            "default": 'Tello SSID'
          })
        }, "---", {
          opcode: 'telloLightLEDWithColor',
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloLightLEDWithColor',
            "default": 'light LED with color[COLOR]',
            description: 'Controls display of telloLightLEDWithColor'
          }),
          arguments: {
            COLOR: {
              type: _argumentType["default"].COLORPALETTE,
              inputParams: {
                colour: "#00FF00"
              }
            }
          }
        }, {
          opcode: 'telloLightLEDWithColor_rgb',
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloLightLEDWithColor_rgb',
            "default": 'LED color R:[RGBR] G:[RGBG] B:[RGBB]',
            description: 'Controls display of telloLightLEDWithColor_rgb'
          }),
          arguments: {
            COLOR: {
              type: _argumentType["default"].COLORPALETTE,
              inputParams: {
                colour: "#00FF00"
              }
            },
            RGBR: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 255,
              inputParams: {
                rangeMax: 255,
                rangeMin: 0,
                step: 1
              }
            },
            RGBG: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 255,
              inputParams: {
                rangeMax: 255,
                rangeMin: 0,
                step: 1
              }
            },
            RGBB: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 255,
              inputParams: {
                rangeMax: 255,
                rangeMin: 0,
                step: 1
              }
            }
          }
        }, {
          opcode: 'telloBreathLEDWithColor',
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloBreathLEDWithColor',
            "default": 'breath LED with color[COLOR] rate [TIME]',
            description: 'Controls display of telloBreathLEDWithColor'
          }),
          arguments: {
            COLOR: {
              type: _argumentType["default"].COLORPALETTE,
              inputParams: {
                colour: "#00FF00"
              }
            },
            TIME: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 1,
              inputParams: {
                rangeMax: 2.5,
                rangeMin: 0.1,
                step: 0.1
              }
            }
          }
        }, {
          opcode: 'telloBreathLEDWithColor_rgb',
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloBreathLEDWithColor_rgb',
            "default": 'LED breathing light R:[RGBR] G:[RGBG] B:[RGBB] SP:[TIME]',
            description: 'Controls display of telloBreathLEDWithColor_rgb'
          }),
          arguments: {
            COLOR: {
              type: _argumentType["default"].COLORPALETTE,
              inputParams: {
                colour: "#00FF00"
              }
            },
            RGBR: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 255,
              inputParams: {
                rangeMax: 255,
                rangeMin: 0,
                step: 1
              }
            },
            RGBG: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 255,
              inputParams: {
                rangeMax: 255,
                rangeMin: 0,
                step: 1
              }
            },
            RGBB: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 255,
              inputParams: {
                rangeMax: 255,
                rangeMin: 0,
                step: 1
              }
            },
            TIME: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 1,
              inputParams: {
                rangeMax: 2.5,
                rangeMin: 0.1,
                step: 0.1
              }
            }
          }
        }, {
          opcode: 'telloFlickerLEDWithColor',
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloFlickerLEDWithColor',
            "default": 'flicker LED with color[COLOR1] [COLOR2] rate [TIME]',
            description: 'Controls display of telloFlickerLEDWithColor'
          }),
          arguments: {
            COLOR1: {
              type: _argumentType["default"].COLORPALETTE,
              inputParams: {
                colour: "#00FF00"
              }
            },
            COLOR2: {
              type: _argumentType["default"].COLORPALETTE,
              inputParams: {
                colour: "#0000FF"
              }
            },
            TIME: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 1,
              inputParams: {
                rangeMax: 10,
                rangeMin: 0.1,
                step: 0.1
              }
            }
          }
        }, {
          opcode: 'telloFlickerLEDWithColor_rgb',
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloFlickerLEDWithColor_rgb',
            "default": 'LED flashing R1:[RGBR1] G1:[RGBG1] B1:[RGBB1]-R2:[RGBR2] G2:[RGBG2] B2:[RGBB2] SP:[TIME]',
            description: 'Controls display of telloFlickerLEDWithColor_rgb'
          }),
          arguments: {
            COLOR: {
              type: _argumentType["default"].COLORPALETTE,
              inputParams: {
                colour: "#00FF00"
              }
            },
            RGBR1: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 255,
              inputParams: {
                rangeMax: 255,
                rangeMin: 0
              }
            },
            RGBG1: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 0,
              inputParams: {
                rangeMax: 255,
                rangeMin: 0
              }
            },
            RGBB1: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 0,
              inputParams: {
                rangeMax: 255,
                rangeMin: 0
              }
            },
            RGBR2: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 0,
              inputParams: {
                rangeMax: 255,
                rangeMin: 0
              }
            },
            RGBG2: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 255,
              inputParams: {
                rangeMax: 255,
                rangeMin: 0
              }
            },
            RGBB2: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 0,
              inputParams: {
                rangeMax: 255,
                rangeMin: 0
              }
            },
            TIME: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 1,
              inputParams: {
                rangeMax: 10,
                rangeMin: 0.1,
                step: 0.1
              }
            }
          }
        }, "---", {
          opcode: 'telloShowPattern',
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloShowPattern',
            "default": 'show pattern[MARK]',
            description: 'Controls display of telloShowPattern'
          }),
          arguments: {
            MARK: {
              type: _argumentType["default"].MATRIXICONS,
              defaultValue: '0000000000111100001001000010010000100100011011000110110000000000',
              inputParams: {
                colour: '#FF6680',
                row: 8,
                column: 8,
                isRGB: true,
                disabledChannel: ['green'],
                isSplit: false,
                builtinMatrixs: builtinMatrix88,
                isSwitch: true
              }
            }
          }
        }, {
          opcode: 'telloShowRollPattern',
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloShowRollPattern',
            "default": 'display mark direction [DIRECT] speed [SPEED] mark[MARK]',
            description: 'Controls display of telloShowRollPattern'
          }),
          arguments: {
            DIRECT: {
              type: _argumentType["default"].STRING,
              menu: 'text_dir_menu',
              defaultValue: TEXT_DIR_MENU.up
            },
            SPEED: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 1,
              inputParams: {
                rangeMax: 2.5,
                rangeMin: 0.1,
                step: 0.1
              }
            },
            MARK: {
              type: _argumentType["default"].MATRIXICONS,
              defaultValue: '0000000000111100001001000010010000100100011011000110110000000000',
              inputParams: {
                colour: '#FF6680',
                row: 8,
                column: 8,
                isRGB: true,
                disabledChannel: ['green'],
                isSplit: false,
                builtinMatrixs: builtinMatrix88,
                isSwitch: true
              }
            }
          }
        }, {
          opcode: 'telloDisplayText',
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloDisplayText',
            "default": 'display text [TEXT] color[COLOR]',
            description: 'Controls display of telloDisplayText'
          }),
          arguments: {
            TEXT: {
              type: _argumentType["default"].STRING,
              defaultValue: "A",
              inputParams: {
                validate: this._validateASCIIChar
              }
            },
            COLOR: {
              type: _argumentType["default"].COLORPALETTE,
              inputParams: {
                colours: ["#FF0000", "#0000FF", "#FF00FF"],
                columns: 3
              }
            }
          }
        }, {
          opcode: 'telloDisplayRollText',
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloDisplayRollText',
            "default": 'display text direction [DIRECT] speed [SPEED] text[TEXT] color[COLOR]',
            description: 'Controls display of telloDisplayRollText'
          }),
          // disabled: true,
          arguments: {
            DIRECT: {
              type: _argumentType["default"].STRING,
              menu: 'text_dir_menu',
              defaultValue: TEXT_DIR_MENU.up
            },
            SPEED: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 1,
              inputParams: {
                rangeMax: 2.5,
                rangeMin: 0.1,
                step: 0.1
              }
            },
            TEXT: {
              type: _argumentType["default"].STRING,
              defaultValue: "HELLO",
              inputParams: {
                validate: this._validateASCIIString
              }
            },
            COLOR: {
              type: _argumentType["default"].COLORPALETTE,
              inputParams: {
                colours: ["#FF0000", "#0000FF", "#FF00FF"],
                columns: 3
              }
            }
          }
        }, {
          opcode: 'telloShowPatternWhenStart',
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloShowPatternWhenStart',
            "default": 'show pattern[MARK] when start',
            description: 'Controls display of telloShowPatternWhenStart'
          }),
          arguments: {
            MARK: {
              type: _argumentType["default"].MATRIXICONS,
              defaultValue: '0000000000111100001001000010010000100100011011000110110000000000',
              inputParams: {
                colour: '#FF6680',
                row: 8,
                column: 8,
                isRGB: true,
                disabledChannel: ['green'],
                isSplit: false,
                builtinMatrixs: builtinMatrix88,
                isSwitch: true
              }
            }
          }
        }, {
          opcode: 'telloResetPattern',
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloResetPattern',
            "default": 'Restore the default boot pattern',
            description: 'Controls display of telloResetPattern'
          })
        }, {
          opcode: 'telloSetLight',
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloSetLight',
            "default": 'set light [NUM]',
            description: 'Controls display of telloSetLight'
          }),
          arguments: {
            NUM: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 255,
              inputParams: {
                rangeMin: 0,
                rangeMax: 255
              }
            }
          }
        }, "---", {
          opcode: 'telloReadTOF',
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloReadTOF',
            "default": 'read TOF(mm)',
            description: 'Controls display of telloReadTOF'
          }),
          blockType: _blockType["default"].REPORTER
        }, "---", {
          opcode: 'telloSendCMD',
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloSendCMD',
            "default": 'send CMD [CMD]',
            description: 'Controls display of telloSendCMD'
          }),
          arguments: {
            CMD: {
              type: _argumentType["default"].STRING,
              defaultValue: 'command'
            }
          }
        }, {
          opcode: 'telloReceiveMsg',
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloReceiveMsg',
            "default": 'receive message [MSG]',
            description: 'Controls display of telloReceiveMsg'
          }),
          blockType: _blockType["default"].BOOLEAN,
          arguments: {
            MSG: {
              type: _argumentType["default"].STRING,
              defaultValue: 'ok'
            }
          }
        }, {
          opcode: 'telloReceiveCustomNum',
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloReceiveCustomNum',
            "default": 'receive custom num',
            description: 'Controls display of telloReceiveCustomNum'
          }),
          blockType: _blockType["default"].REPORTER
        }, "---", {
          opcode: 'telloSendDirective',
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloSendDirective',
            "default": 'send Directive [CMD]',
            description: 'send Directive'
          }),
          arguments: {
            CMD: {
              type: _argumentType["default"].STRING,
              defaultValue: 'command'
            }
          }
        }],
        menus: {
          videoState: this.video_state_info(),
          roll: this._rollMenu(),
          mid_toggle: this._toggleMenu(),
          mid_direction: this._directionMenu(),
          mid_mids: this._midsMenu(),
          text_dir_menu: this._text_dir_menu()
        }
      };
    }
  }, {
    key: "video_state_info",
    value: function video_state_info() {
      return [{
        text: (0, _translation.formatMessage)({
          id: 'videoSensing.off',
          "default": 'Option for the "turn video [STATE]" block',
          description: 'Option for the "turn video [STATE]" block'
        }),
        value: VideoState.OFF
      }, {
        text: (0, _translation.formatMessage)({
          id: 'videoSensing.on',
          "default": 'Option for the "turn video [STATE]" block',
          description: 'Option for the "turn video [STATE]" block'
        }),
        value: VideoState.ON
      }];
    }
  }, {
    key: "_text_dir_menu",
    value: function _text_dir_menu() {
      return [{
        text: (0, _translation.formatMessage)({
          id: "gui.blocklyText.tello.telloRollText_up",
          "default": "up"
        }),
        value: "u"
      }, {
        text: (0, _translation.formatMessage)({
          id: "gui.blocklyText.tello.telloRollText_down",
          "default": "down"
        }),
        value: "d"
      }, {
        text: (0, _translation.formatMessage)({
          id: "gui.blocklyText.tello.telloRollText_left",
          "default": "left"
        }),
        value: "l"
      }, {
        text: (0, _translation.formatMessage)({
          id: "gui.blocklyText.tello.telloRollText_right",
          "default": "right"
        }),
        value: "r"
      }];
    }
  }, {
    key: "_toggleMenu",
    value: function _toggleMenu() {
      return [{
        text: (0, _translation.formatMessage)({
          id: 'gui.blocklyText.romeo.open',
          "default": 'Option for the "turn video [STATE]" block',
          description: 'Option for the "turn video [STATE]" block'
        }),
        value: MID_TOGGLE.ON
      }, {
        text: (0, _translation.formatMessage)({
          id: 'gui.blocklyText.romeo.close',
          "default": 'Option for the "turn video [STATE]" block',
          description: 'Option for the "turn video [STATE]" block'
        }),
        value: MID_TOGGLE.OFF
      }];
    }
  }, {
    key: "_directionMenu",
    value: function _directionMenu() {
      return [{
        text: (0, _translation.formatMessage)({
          id: "gui.blocklyText.tello.direction_blow",
          "default": "blow"
        }),
        value: MID_DIRECTION.blow
      }, {
        text: (0, _translation.formatMessage)({
          id: "gui.blocklyText.tello.direction_front",
          "default": "front"
        }),
        value: MID_DIRECTION.front
      }, {
        text: (0, _translation.formatMessage)({
          id: "gui.blocklyText.tello.direction_all",
          "default": "all"
        }),
        value: MID_DIRECTION.all
      }];
    }
  }, {
    key: "_midsMenu",
    value: function _midsMenu() {
      // Object.keys(MID_MIDS).map((key) => ({
      //   text: formatMessage({
      //     id: key * 1 ? "gui.blocklyText.tello.mid" : ("gui.blocklyText.tello.mid" + key),
      //     description: 'Label for the blocklyText of the telloRollForward',
      //     default: MID_MIDS[key]
      //   }) + (key * 1 ? key : ""),
      //   value: MID_MIDS[key]
      // }))
      return [{
        text: (0, _translation.formatMessage)({
          id: "gui.blocklyText.tello.midfastest",
          "default": MID_MIDS.fastest
        }),
        value: MID_MIDS.fastest
      }, {
        text: (0, _translation.formatMessage)({
          id: "gui.blocklyText.tello.midlatest",
          "default": MID_MIDS.latest
        }),
        value: MID_MIDS.latest
      }, {
        text: (0, _translation.formatMessage)({
          id: "gui.blocklyText.tello.other11",
          "default": MID_MIDS.other11
        }),
        value: MID_MIDS.other11
      }, {
        text: (0, _translation.formatMessage)({
          id: "gui.blocklyText.tello.other12",
          "default": MID_MIDS.other12
        }),
        value: MID_MIDS.other12
      }, {
        text: (0, _translation.formatMessage)({
          id: "gui.blocklyText.tello.mid",
          "default": "m"
        }) + "1",
        value: MID_MIDS[1]
      }, {
        text: (0, _translation.formatMessage)({
          id: "gui.blocklyText.tello.mid",
          "default": "m"
        }) + "2",
        value: MID_MIDS[2]
      }, {
        text: (0, _translation.formatMessage)({
          id: "gui.blocklyText.tello.mid",
          "default": "m"
        }) + "3",
        value: MID_MIDS[3]
      }, {
        text: (0, _translation.formatMessage)({
          id: "gui.blocklyText.tello.mid",
          "default": "m"
        }) + "4",
        value: MID_MIDS[4]
      }, {
        text: (0, _translation.formatMessage)({
          id: "gui.blocklyText.tello.mid",
          "default": "m"
        }) + "5",
        value: MID_MIDS[5]
      }, {
        text: (0, _translation.formatMessage)({
          id: "gui.blocklyText.tello.mid",
          "default": "m"
        }) + "6",
        value: MID_MIDS[6]
      }, {
        text: (0, _translation.formatMessage)({
          id: "gui.blocklyText.tello.mid",
          "default": "m"
        }) + "7",
        value: MID_MIDS[7]
      }, {
        text: (0, _translation.formatMessage)({
          id: "gui.blocklyText.tello.mid",
          "default": "m"
        }) + "8",
        value: MID_MIDS[8]
      }];
    }
  }, {
    key: "_rollMenu",
    value: function _rollMenu() {
      return [{
        text: (0, _translation.formatMessage)({
          id: 'gui.blocklyText.tello.telloRollForward',
          description: 'Label for the blocklyText of the telloRollForward',
          "default": 'forward'
        }),
        value: ROLL.A
      }, {
        text: (0, _translation.formatMessage)({
          id: 'gui.blocklyText.tello.telloRollBack',
          description: 'Label for the blocklyText of the full telloRollBack',
          "default": 'back'
        }),
        value: ROLL.B
      }, {
        text: (0, _translation.formatMessage)({
          id: 'gui.blocklyText.tello.telloRollLeft',
          description: 'Label for the blocklyText of the black telloRollLeft',
          "default": 'left'
        }),
        value: ROLL.C
      }, {
        text: (0, _translation.formatMessage)({
          id: 'gui.blocklyText.tello.telloRollRight',
          description: 'Label for the blocklyText of the white telloRollRight',
          "default": 'right'
        }),
        value: ROLL.D
      }];
    }
  }, {
    key: "_validateWiFiName",
    value: function _validateWiFiName(text) {
      var regx2 = / /;

      if (text && regx2.test(text) || text == "") {
        return null;
      }

      return text;
    }
  }, {
    key: "_validateWiFiPasswd",
    value: function _validateWiFiPasswd(text) {
      var regx = /^[\x00-\x7e]+$/;
      var regx2 = / /;

      if (!text || !regx.test(text) || regx2.test(text) || text == "") {
        return null;
      }

      return text;
    }
  }, {
    key: "_validateNumPoint",
    value: function _validateNumPoint(text) {
      console.log('=========');
      var regx = /^(\d*|\d*\.\d{1})$/;

      if (text && !regx.test(text)) {
        return null;
      }

      return text;
    }
  }, {
    key: "_validateASCIIChar",
    value: function _validateASCIIChar(text) {
      var regx = /^[\x00-\x7e?,.`~\&^%$#@!*()"{}<>\]\[|\/+=-]$/;
      var regx2 = / /;

      if (text && (!regx.test(text) || regx2.test(text)) || text == "") {
        return null;
      }

      return text;
    }
  }, {
    key: "_validateASCIIString",
    value: function _validateASCIIString(text) {
      var regx = /^[\x00-\x7e?,.`~\&^%$#@!*()"{}<>\]\[|\/+=-]+$/;
      var regx2 = / /;

      if (text && (!regx.test(text) || regx2.test(text)) || text == "") {
        return null;
      }

      return text;
    }
  }]);
  return ScratchTello;
}();

var _default = ScratchTello;
exports["default"] = _default;

//# sourceURL=webpack:///./src/index.js?
},"./src/onlineFunc.js":
/*!***************************!*\
  !*** ./src/onlineFunc.js ***!
  \***************************/
/*! no static exports found */function(module,exports,__webpack_require__){"use strict";

var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ "./node_modules/@babel/runtime/helpers/interopRequireDefault.js");

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;

var _classCallCheck2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/classCallCheck */ "./node_modules/@babel/runtime/helpers/classCallCheck.js"));

var _createClass2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/createClass */ "./node_modules/@babel/runtime/helpers/createClass.js"));

var _translation = __webpack_require__(/*! ./translation */ "./src/translation/index.js");

var OnlineFunc = /*#__PURE__*/function () {
  function OnlineFunc(runtime, extensionId) {
    (0, _classCallCheck2["default"])(this, OnlineFunc);
    this.runtime = runtime;
    this.extensionId = extensionId;
  }

  (0, _createClass2["default"])(OnlineFunc, [{
    key: "telloVideoToggle",
    value: function telloVideoToggle(args) {}
  }, {
    key: "enterPaddle",
    value: function enterPaddle(args) {}
  }, {
    key: "stopPaddle",
    value: function stopPaddle(args) {}
  }, {
    key: "telloTakeOff",
    value: function telloTakeOff(args) {}
  }, {
    key: "telloThrowAway",
    value: function telloThrowAway(args) {}
  }, {
    key: "telloLanding",
    value: function telloLanding(args) {}
  }, {
    key: "telloRise",
    value: function telloRise(args) {}
  }, {
    key: "telloDown",
    value: function telloDown(args) {}
  }, {
    key: "telloTurnLeft",
    value: function telloTurnLeft(args) {}
  }, {
    key: "telloTurnRight",
    value: function telloTurnRight(args) {}
  }, {
    key: "telloGoahead",
    value: function telloGoahead(args) {}
  }, {
    key: "telloBack",
    value: function telloBack(args) {}
  }, {
    key: "telloClockwiseRotation",
    value: function telloClockwiseRotation(args) {}
  }, {
    key: "telloCounterclockwiseSelection",
    value: function telloCounterclockwiseSelection(args) {}
  }, {
    key: "telloRoll",
    value: function telloRoll(args) {}
  }, {
    key: "telloSpeed",
    value: function telloSpeed(args) {}
  }, {
    key: "telloFlyToXY",
    value: function telloFlyToXY(args) {}
  }, {
    key: "telloFlyCurve",
    value: function telloFlyCurve(args) {}
  }, {
    key: "telloStopEmerygency",
    value: function telloStopEmerygency(args) {}
  }, {
    key: "telloStopAndHover",
    value: function telloStopAndHover(args) {}
  }, {
    key: "telloGetHeight",
    value: function telloGetHeight(args) {}
  }, {
    key: "telloBarometer",
    value: function telloBarometer(args) {}
  }, {
    key: "telloTofDistance",
    value: function telloTofDistance(args) {}
  }, {
    key: "telloTempMin",
    value: function telloTempMin(args) {}
  }, {
    key: "telloTempMax",
    value: function telloTempMax(args) {}
  }, {
    key: "TelloAttitudePitch",
    value: function TelloAttitudePitch(args) {}
  }, {
    key: "TelloAttitudeRoll",
    value: function TelloAttitudeRoll(args) {}
  }, {
    key: "TelloAttitudeYaw",
    value: function TelloAttitudeYaw(args) {}
  }, {
    key: "telloAccelerationX",
    value: function telloAccelerationX(args) {}
  }, {
    key: "telloAccelerationY",
    value: function telloAccelerationY(args) {}
  }, {
    key: "telloAccelerationZ",
    value: function telloAccelerationZ(args) {}
  }, {
    key: "telloSpeedX",
    value: function telloSpeedX(args) {}
  }, {
    key: "telloSpeedY",
    value: function telloSpeedY(args) {}
  }, {
    key: "telloSpeedZ",
    value: function telloSpeedZ(args) {}
  }, {
    key: "telloPower",
    value: function telloPower(args) {}
  }, {
    key: "telloToggleMon",
    value: function telloToggleMon(args) {}
  }, {
    key: "telloSetMDireaction",
    value: function telloSetMDireaction(args) {}
  }, {
    key: "telloFlyToMissionPad",
    value: function telloFlyToMissionPad(args) {}
  }, {
    key: "TelloFlyCurveMissionPad",
    value: function TelloFlyCurveMissionPad(args) {}
  }, {
    key: "telloJumpInMissionPad",
    value: function telloJumpInMissionPad(args) {}
  }, {
    key: "telloRotateWithYaw",
    value: function telloRotateWithYaw(args) {}
  }, {
    key: "telloMissionPad",
    value: function telloMissionPad(args) {}
  }, {
    key: "telloMissionPadX",
    value: function telloMissionPadX(args) {}
  }, {
    key: "telloMissionPadY",
    value: function telloMissionPadY(args) {}
  }, {
    key: "telloMissionPadZ",
    value: function telloMissionPadZ(args) {}
  }, {
    key: "telloCommandResponse",
    value: function telloCommandResponse(args) {}
  }, {
    key: "telloQuerySpeed",
    value: function telloQuerySpeed(args) {}
  }, {
    key: "telloTime",
    value: function telloTime(args) {}
  }, {
    key: "telloWIFISign",
    value: function telloWIFISign(args) {}
  }, {
    key: "telloSDKVersion",
    value: function telloSDKVersion(args) {}
  }, {
    key: "telloSN",
    value: function telloSN(args) {}
  }, {
    key: "telloQueryHardwareVersion",
    value: function telloQueryHardwareVersion(args) {}
  }, {
    key: "telloQueryTelloVersion",
    value: function telloQueryTelloVersion(args) {}
  }, {
    key: "telloQueryBatActive",
    value: function telloQueryBatActive(args) {}
  }, {
    key: "telloToggleGroup",
    value: function telloToggleGroup(args) {}
  }, {
    key: "telloSetWIFI",
    value: function telloSetWIFI(args) {}
  }, {
    key: "telloSetPitchRollYaw",
    value: function telloSetPitchRollYaw(args) {}
  }, {
    key: "telloQueryWifiVersion",
    value: function telloQueryWifiVersion(args) {}
  }, {
    key: "telloReadESP32Version",
    value: function telloReadESP32Version(args) {}
  }, {
    key: "telloSSID",
    value: function telloSSID(args) {}
  }, {
    key: "telloLightLEDWithColor",
    value: function telloLightLEDWithColor(args) {}
  }, {
    key: "telloLightLEDWithColor_rgb",
    value: function telloLightLEDWithColor_rgb(args) {}
  }, {
    key: "telloBreathLEDWithColor",
    value: function telloBreathLEDWithColor(args) {}
  }, {
    key: "telloBreathLEDWithColor_rgb",
    value: function telloBreathLEDWithColor_rgb(args) {}
  }, {
    key: "telloFlickerLEDWithColor",
    value: function telloFlickerLEDWithColor(args) {}
  }, {
    key: "telloFlickerLEDWithColor_rgb",
    value: function telloFlickerLEDWithColor_rgb(args) {}
  }, {
    key: "telloShowPattern",
    value: function telloShowPattern(args) {}
  }, {
    key: "telloShowRollPattern",
    value: function telloShowRollPattern(args) {}
  }, {
    key: "telloDisplayText",
    value: function telloDisplayText(args) {}
  }, {
    key: "telloDisplayRollText",
    value: function telloDisplayRollText(args) {}
  }, {
    key: "telloShowPatternWhenStart",
    value: function telloShowPatternWhenStart(args) {}
  }, {
    key: "telloResetPattern",
    value: function telloResetPattern(args) {}
  }, {
    key: "telloSetLight",
    value: function telloSetLight(args) {}
  }, {
    key: "telloReadTOF",
    value: function telloReadTOF(args) {}
  }, {
    key: "telloSendCMD",
    value: function telloSendCMD(args) {}
  }, {
    key: "telloReceiveMsg",
    value: function telloReceiveMsg(args) {}
  }, {
    key: "telloReceiveCustomNum",
    value: function telloReceiveCustomNum(args) {}
  }, {
    key: "telloSendDirective",
    value: function telloSendDirective(args) {}
  }]);
  return OnlineFunc;
}();

var _default = OnlineFunc;
exports["default"] = _default;

//# sourceURL=webpack:///./src/onlineFunc.js?
},"./src/translation/index.js":
/*!**********************************!*\
  !*** ./src/translation/index.js ***!
  \**********************************/
/*! no static exports found */function(module,exports,__webpack_require__){"use strict";

var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ "./node_modules/@babel/runtime/helpers/interopRequireDefault.js");

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.setLocaleData = setLocaleData;
exports.setLocale = setLocale;
exports.formatMessage = formatMessage;

var _typeof2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/typeof */ "./node_modules/@babel/runtime/helpers/typeof.js"));

var _locales = _interopRequireDefault(__webpack_require__(/*! ./locales */ "./src/translation/locales/index.js"));

var defaultLocale = 'en';
var _localeData = _locales["default"];

function setLocaleData(data) {
  _localeData = data;
}

var _locale = 'en';

function setLocale(locale) {
  console.log('setLocale===', locale);
  _locale = locale;
}

function formatMessage(message) {
  if (typeof message === 'string') return (_localeData[_locale] || _localeData[defaultLocale] || {})[message] || '';
  if ((0, _typeof2["default"])(message) !== 'object' && message.id) throw new Error("Error in translation: id cannot be empty.");
  if (_localeData[_locale] && _localeData[_locale][message.id]) return _localeData[_locale][message.id];
  return message["default"] || (_localeData[defaultLocale] || {})[message] || '';
}

//# sourceURL=webpack:///./src/translation/index.js?
},"./src/translation/locales/index.js":
/*!******************************************!*\
  !*** ./src/translation/locales/index.js ***!
  \******************************************/
/*! no static exports found */function(module,exports,__webpack_require__){"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
// GENERATED FILE:
var _default = {
  "ab": {
    "videoSensing.off": "иаҿыхтәуп",
    "videoSensing.on": "иаҿактәуп"
  },
  "ar": {
    "videoSensing.off": "يتوقف",
    "videoSensing.on": "يعمل"
  },
  "am": {
    "videoSensing.off": "የጠፋ",
    "videoSensing.on": "እየሰራ ያለ"
  },
  "az": {
    "videoSensing.off": "söndür",
    "videoSensing.on": "on"
  },
  "id": {
    "videoSensing.off": "mati",
    "videoSensing.on": "hidup"
  },
  "bg": {
    "videoSensing.off": "изключено",
    "videoSensing.on": "включено"
  },
  "ca": {
    "gui.extension.tello.name": "RoboMaster TT(single)"
  },
  "cs": {
    "gui.blocklyText.tello.telloVideoToggle": "zapnout Tello video [VIDEO_STATE]",
    "gui.blocklyText.tello.startPaddle": "Vstoupit do režimu vrtulí",
    "gui.blocklyText.tello.stopPaddle": "Ukončit režim vrtulí",
    "gui.blocklyText.tello.telloTakeOff": "vzlétnout",
    "gui.blocklyText.tello.telloThrowAway": "Odhodit do 5 sekund",
    "gui.blocklyText.tello.telloLanding": "přistát",
    "gui.blocklyText.tello.telloRise": "letět nahoru [NUMS] cm",
    "gui.blocklyText.tello.telloDown": "letět dolů [NUMS] cm",
    "gui.blocklyText.tello.telloTurnLeft": "letět doleva [NUMS] cm",
    "gui.blocklyText.tello.telloTurnRight": "letět doprava [NUMS] cm",
    "gui.blocklyText.tello.telloGoahead": "letět vpřed [NUMS] cm",
    "gui.blocklyText.tello.telloBack": "letět vzad [NUMS] cm",
    "gui.blocklyText.tello.telloClockwiseRotation": "otočit o [NUMS] stupňů po směru hodinových ručiček",
    "gui.blocklyText.tello.telloCounterclockwiseSelection": "otočit o [NUMS] stupňů proti směru hodinových ručiček",
    "gui.blocklyText.tello.telloRoll": "provést přemet [ROLL]",
    "gui.blocklyText.tello.telloSpeed": "nastavit rychlost na [NUMS] cm/s",
    "gui.blocklyText.tello.telloFlyToXY": "Letět (vzhledem k letadlu) x[X] cm y[Y] cm z[Z] cm rychlost [SPEED] cm/s",
    "gui.blocklyText.tello.telloFlyCurve": "Letět po křivce přes x1[X1] cm y1[Y1] cm z1[Z1] cm a x2[X2] cm y2[Y2] cm z2[Z2] cm rychlost [SPEED] cm/s",
    "gui.blocklyText.tello.telloStopEmerygency": "Nouzové zastavení",
    "gui.blocklyText.tello.telloStopAndHover": "Zastavit pohyb a viset",
    "gui.blocklyText.tello.telloGetHeight": "Relativní výška (cm)",
    "gui.blocklyText.tello.telloBarometer": "Výška podle barometru (m)",
    "gui.blocklyText.tello.telloTofDistance": "Výška TOF (cm)",
    "gui.blocklyText.tello.telloTempMin": "Minimální teplota základní desky (°C)",
    "gui.blocklyText.tello.telloTempMax": "Maximální teplota základní desky (°C)",
    "gui.blocklyText.tello.TelloAttitudePitch": "Úhel podél osy klopení (°)",
    "gui.blocklyText.tello.TelloAttitudeRoll": "Úhel podél osy náklonu (°)",
    "gui.blocklyText.tello.TelloAttitudeYaw": "Úhel podél osy stáčení (°)",
    "gui.blocklyText.tello.telloAccelerationX": "Zrychlení osy X (0,001g)",
    "gui.blocklyText.tello.telloAccelerationY": "Zrychlení osy Y (0,001g)",
    "gui.blocklyText.tello.telloAccelerationZ": "Zrychlení osy Z (0,001g)",
    "gui.blocklyText.tello.telloSpeedX": "Rychlost osy X (cm/s)",
    "gui.blocklyText.tello.telloSpeedY": "Rychlost osy Y (cm/s)",
    "gui.blocklyText.tello.telloSpeedZ": "Rychlost osy Z (cm/s)",
    "gui.blocklyText.tello.telloPower": "Úroveň nabití baterie (%)",
    "gui.blocklyText.tello.telloToggleMon": "[TOGGLE] Detekce karet výzvy",
    "gui.blocklyText.tello.telloSetMDireaction": "Nastavit detekční pozici [POSITION]",
    "gui.blocklyText.tello.telloFlyToMissionPad": "letět na MissionPad x[X] cm y[Y] cm z[Z] cm rychlostí [SPEED] cm/s Mid [MID]",
    "gui.blocklyText.tello.TelloFlyCurveMissionPad": "Letět po oblouku pod kartou výzvy x1[X1] cm y1[Y1] cm z1[Z1] cm a x2[X2] cm y2[Y2] cm z2[Z2] cm rychlostí [SPEED] cm/s Mid[MID]",
    "gui.blocklyText.tello.telloJumpInMissionPad": "Skočit podél karty výzvy x[X] cm y[Y] cm z[Z] cm rychlostí [SPEED] cm/s stáčení [YAW] stupňů z Mid1 [MID1] na Mid2 [MID2]",
    "gui.blocklyText.tello.telloRotateWithYaw": "Letadlo se otočí do úhlu [YAW] vzhledem ke kartě výzvy [MID]",
    "gui.blocklyText.tello.MissionPad": "Číslo karty výzvy",
    "gui.blocklyText.tello.mid": "Karta výzvy",
    "gui.blocklyText.tello.telloCommandResponse": "Odpověď na příkaz",
    "gui.blocklyText.tello.telloQuerySpeed": "Aktuální rychlost",
    "gui.blocklyText.tello.telloTime": "Doba chodu motoru (s)",
    "gui.blocklyText.tello.telloWIFISign": "Wi-Fi SNR",
    "gui.blocklyText.tello.telloSDKVersion": "Verze Tello SDK",
    "gui.blocklyText.tello.telloSN": "SN kód Tella",
    "gui.blocklyText.tello.telloQueryHardwareVersion": "Získat verzi hardwaru",
    "gui.blocklyText.tello.telloQueryTelloVersion": "Verze firmwaru Tello",
    "gui.blocklyText.tello.telloQueryBatActive": "Dotaz na úroveň baterie Tella",
    "gui.blocklyText.tello.telloToggleGroup": "Přepnout do režimu stanice, připojit k hotspotu [NAME] heslo [PASSWD]",
    "gui.blocklyText.tello.telloSetWIFI": "Upravit Wi-Fi Tella na hotspot [NAME] heslo [PASSWD]",
    "gui.blocklyText.tello.telloSetPitchRollYaw": "Nastavit hodnoty čtyř kanálů ovladače: rotace [ROLL] klopení [PITCH] plyn [STRENGTH] stáčení [YAW]",
    "gui.blocklyText.tello.telloQueryWifiVersion": "verze Wi-Fi rozšiřujícího modulu",
    "gui.blocklyText.tello.telloReadESP32Version": "verze firmwaru rozšiřujícího modulu",
    "gui.blocklyText.tello.telloSSID": "SSID rozšiřujícího modulu",
    "gui.blocklyText.tello.telloLightLEDWithColor": "barva LED [COLOR]",
    "gui.blocklyText.tello.telloLightLEDWithColor_rgb": "barva LED R:[RGBR] G:[RGBG] B:[RGBB]",
    "gui.blocklyText.tello.telloBreathLEDWithColor": "LED dýchající světlo barva [COLOR] frekvence [TIME](Hz)",
    "gui.blocklyText.tello.telloBreathLEDWithColor_rgb": "LED dýchající světlo R:[RGBR] G:[RGBG] B:[RGBB] frekvence:[TIME](Hz)",
    "gui.blocklyText.tello.telloFlickerLEDWithColor": "LED bliká barva 1 [COLOR1] a barva 2 [COLOR2] frekvence [TIME](Hz)",
    "gui.blocklyText.tello.telloFlickerLEDWithColor_rgb": "LED blikání R1:[RGBR1] G1:[RGBG1] B1:[RGBB1] - R2:[RGBR2] G2:[RGBG2] B2:[RGBB2] frekvence:[TIME](Hz)",
    "gui.blocklyText.tello.telloShowPattern": "Zobrazit vzor [MARK]",
    "gui.blocklyText.tello.telloShowRollPattern": "Rotující zobrazení vzoru směr [DIRECT] frekvence [SPEED] vzor [MARK]",
    "gui.blocklyText.tello.telloDisplayText": "Zobrazit jeden znak [TEXT] barva [COLOR]",
    "gui.blocklyText.tello.telloDisplayRollText": "Posouvaný text směr [DIRECT] frekvence [SPEED] text [TEXT] barva [COLOR]",
    "gui.blocklyText.tello.telloShowPatternWhenStart": "Nastavit vzor při spuštění [MARK]",
    "gui.blocklyText.tello.telloResetPattern": "Obnovit výchozí vzor při spuštění",
    "gui.blocklyText.tello.telloSetLight": "Nastavit jas obrazovky [NUM]",
    "gui.blocklyText.tello.telloReadTOF": "Číst TOF (mm)",
    "gui.blocklyText.tello.telloSendCMD": "Odeslat vlastní příkaz [CMD]",
    "gui.blocklyText.tello.telloReceiveMsg": "Přijatá textová zpráva [MSG]",
    "gui.blocklyText.tello.telloReceiveCustomNum": "Přijatá hodnota vlastní odpovědi",
    "gui.blocklyText.tello.telloSendDirective": "Odeslat nezašifrovanou zprávu [CMD]",
    "videoSensing.off": "vypnuto",
    "videoSensing.on": "zapnuto",
    "gui.blocklyText.tello.telloRollText_up": "Nahoru",
    "gui.blocklyText.tello.telloRollText_down": "Dolů",
    "gui.blocklyText.tello.telloRollText_left": "Doleva",
    "gui.blocklyText.tello.telloRollText_right": "Doprava",
    "gui.blocklyText.romeo.open": "Zapnout",
    "gui.blocklyText.romeo.close": "Vypnout",
    "gui.blocklyText.tello.direction_blow": "Pohled dolů",
    "gui.blocklyText.tello.direction_front": "Pohled zepředu",
    "gui.blocklyText.tello.direction_all": "Vše",
    "gui.blocklyText.tello.midfastest": "m-1",
    "gui.blocklyText.tello.midlatest": "m-2",
    "gui.blocklyText.tello.telloRollForward": "vpřed (f)",
    "gui.blocklyText.tello.telloRollBack": "vzad (b)",
    "gui.blocklyText.tello.telloRollLeft": "doleva (l)",
    "gui.blocklyText.tello.telloRollRight": "doprava (r)",
    "gui.extension.tello.name": "RoboMaster TT (samostatný)"
  },
  "cy": {
    "videoSensing.off": "i ffwrdd",
    "videoSensing.on": "ymlaen"
  },
  "da": {
    "videoSensing.off": "slukket",
    "videoSensing.on": "tændt"
  },
  "de": {
    "gui.blocklyText.tello.telloVideoToggle": "turn Tello`s video [VIDEO_STATE]",
    "gui.blocklyText.tello.startPaddle": "Enter propeller mode",
    "gui.blocklyText.tello.stopPaddle": "Exit the propeller mode",
    "gui.blocklyText.tello.telloTakeOff": "take off",
    "gui.blocklyText.tello.telloThrowAway": "Throw away in 5 seconds",
    "gui.blocklyText.tello.telloLanding": "land",
    "gui.blocklyText.tello.telloRise": "fly up [NUMS]cm",
    "gui.blocklyText.tello.telloDown": "fly down [NUMS]cm",
    "gui.blocklyText.tello.telloTurnLeft": "fly left [NUMS]cm",
    "gui.blocklyText.tello.telloTurnRight": "fly right [NUMS]cm",
    "gui.blocklyText.tello.telloGoahead": "fly forward [NUMS]cm",
    "gui.blocklyText.tello.telloBack": "fly backward [NUMS]cm",
    "gui.blocklyText.tello.telloClockwiseRotation": "rotate [NUMS] degree clockwise",
    "gui.blocklyText.tello.telloCounterclockwiseSelection": "rotate [NUMS] degree counter clockwise",
    "gui.blocklyText.tello.telloRoll": "flip [ROLL]",
    "gui.blocklyText.tello.telloSpeed": "set speed to [NUMS]cm/s",
    "gui.blocklyText.tello.telloFlyToXY": "Fly (relative to the aircraft) x[X]cm y[Y]cm z[Z]cm speed [SPEED]cm/s",
    "gui.blocklyText.tello.telloFlyCurve": "Flying curve warp x1[X1]cm y1[Y1]cm z1[Z1]cm and x2[X2]cm y2[Y2]cm z2[Z2]cm Speed ​​[SPEED] cm/s",
    "gui.blocklyText.tello.telloStopEmerygency": "Emergency Stop",
    "gui.blocklyText.tello.telloStopAndHover": "Stop motion and hover",
    "gui.blocklyText.tello.telloGetHeight": "Relative Height (cm)",
    "gui.blocklyText.tello.telloBarometer": "Barometer Height (m)",
    "gui.blocklyText.tello.telloTofDistance": "TOF Height (cm)",
    "gui.blocklyText.tello.telloTempMin": "Motherboard minimum temperature (°C)",
    "gui.blocklyText.tello.telloTempMax": "Motherboard maximum temperature (°C)",
    "gui.blocklyText.tello.TelloAttitudePitch": "Pitch axis attitude angle (°)",
    "gui.blocklyText.tello.TelloAttitudeRoll": "Roll axis attitude angle (°)",
    "gui.blocklyText.tello.TelloAttitudeYaw": "Pan axis attitude angle (°)",
    "gui.blocklyText.tello.telloAccelerationX": "X-axis acceleration (0.001g)",
    "gui.blocklyText.tello.telloAccelerationY": "Y-axis acceleration (0.001g)",
    "gui.blocklyText.tello.telloAccelerationZ": "Z-axis acceleration (0.001g)",
    "gui.blocklyText.tello.telloSpeedX": "X-axis speed (cm/s)",
    "gui.blocklyText.tello.telloSpeedY": "Y-axis speed (cm/s)",
    "gui.blocklyText.tello.telloSpeedZ": "Z-axis speed (cm/s)",
    "gui.blocklyText.tello.telloPower": "power?",
    "gui.blocklyText.tello.telloToggleMon": "[TOGGLE] Challenge Card Detection",
    "gui.blocklyText.tello.telloSetMDireaction": "Set the detection position [POSITION]",
    "gui.blocklyText.tello.TelloFlyCurveMissionPad": "Flying arc line under challenge card x1[X1]cm y1[Y1]cm z1[Z1]cm and x2[X2]cm y2[Y2]cm z2[Z2]cm speed [SPEED]cm/s Mid[MID]",
    "gui.blocklyText.tello.telloJumpInMissionPad": "Jump along challenge card x[X]cm y[Y]cm z[Z]cm speed [SPEED]cm/s yaw [YAW] degree from Mid1 [MID1] to Mid2 [MID2]",
    "gui.blocklyText.tello.telloRotateWithYaw": "The aircraft rotates to the [YAW] angle relative to the challenge card [MID]",
    "gui.blocklyText.tello.MissionPad": "Challenge Card Number",
    "gui.blocklyText.tello.mid": "Challenge Card",
    "gui.blocklyText.tello.telloCommandResponse": "Reply to Command",
    "gui.blocklyText.tello.telloQuerySpeed": "Current Speed",
    "gui.blocklyText.tello.telloTime": "Motor running time(s)",
    "gui.blocklyText.tello.telloWIFISign": "Wi-Fi SNR",
    "gui.blocklyText.tello.telloSDKVersion": "Tello SDK Version",
    "gui.blocklyText.tello.telloSN": "Tello SN Code",
    "gui.blocklyText.tello.telloQueryHardwareVersion": "Get Hardware Version",
    "gui.blocklyText.tello.telloQueryTelloVersion": "Tello firmware version",
    "gui.blocklyText.tello.telloQueryBatActive": "Tello query battery level",
    "gui.blocklyText.tello.telloToggleGroup": "Switch to station mode, connect to the hotspot [NAME] password [PASSWD]",
    "gui.blocklyText.tello.telloSetWIFI": "Modify Tello's Wi-Fi as a hotspot [NAME] password [PASSWD]",
    "gui.blocklyText.tello.telloSetPitchRollYaw": "Set the amount of the four channel sticks of the remote control: roll [ROLL] pitch [PITCH] throttle [STRENGTH] yaw [YAW]",
    "gui.blocklyText.tello.telloQueryWifiVersion": "the Wi-Fi version of the extension module",
    "gui.blocklyText.tello.telloReadESP32Version": "the firmware version of the expansion module",
    "gui.blocklyText.tello.telloSSID": "the SSID of the expansion module",
    "gui.blocklyText.tello.telloLightLEDWithColor": "LED color[COLOR]",
    "gui.blocklyText.tello.telloLightLEDWithColor_rgb": "LED color R:[RGBR] G:[RGBG] B:[RGBB]",
    "gui.blocklyText.tello.telloBreathLEDWithColor": "LED breathing light color [COLOR] frequency [TIME](Hz)",
    "gui.blocklyText.tello.telloBreathLEDWithColor_rgb": "LED breathing light R:[RGBR] G:[RGBG] B:[RGBB] frequency:[TIME](Hz)",
    "gui.blocklyText.tello.telloFlickerLEDWithColor": "LED flashes color 1[COLOR1] and color 2[COLOR2] frequency [TIME](Hz)",
    "gui.blocklyText.tello.telloFlickerLEDWithColor_rgb": "LED flashing R1:[RGBR1] G1:[RGBG1] B1:[RGBB1] - R2:[RGBR2] G2:[RGBG2] B2:[RGBB2] frequency:[TIME](Hz)",
    "gui.blocklyText.tello.telloShowPattern": "Display pattern [MARK]",
    "gui.blocklyText.tello.telloShowRollPattern": "Rolling display pattern direction [DIRECT] frequency [SPEED] pattern [MARK]",
    "gui.blocklyText.tello.telloDisplayText": "Display a single character [TEXT] color [COLOR]",
    "gui.blocklyText.tello.telloDisplayRollText": "Scroll display text direction [DIRECT] frequency [SPEED] text [TEXT] color [COLOR]",
    "gui.blocklyText.tello.telloShowPatternWhenStart": "Set the boot pattern [MARK]",
    "gui.blocklyText.tello.telloResetPattern": "Restore the default boot pattern",
    "gui.blocklyText.tello.telloSetLight": "Set screen brightness [NUM]",
    "gui.blocklyText.tello.telloReadTOF": "Read TOF(mm)",
    "gui.blocklyText.tello.telloSendCMD": "Send custom command [CMD]",
    "gui.blocklyText.tello.telloReceiveMsg": "Received string message [MSG]",
    "gui.blocklyText.tello.telloReceiveCustomNum": "Customized response value received",
    "gui.blocklyText.tello.telloSendDirective": "Send a clear message [CMD]",
    "videoSensing.off": "aus",
    "videoSensing.on": "an",
    "gui.blocklyText.tello.telloRollText_up": "Up",
    "gui.blocklyText.tello.telloRollText_down": "Down",
    "gui.blocklyText.tello.telloRollText_left": "Left",
    "gui.blocklyText.tello.telloRollText_right": "Right",
    "gui.blocklyText.romeo.open": "Turn on",
    "gui.blocklyText.romeo.close": "Turn off",
    "gui.blocklyText.tello.direction_blow": "Down View",
    "gui.blocklyText.tello.direction_front": "Front View",
    "gui.blocklyText.tello.direction_all": "All",
    "gui.blocklyText.tello.midfastest": "m-1",
    "gui.blocklyText.tello.midlatest": "m-2",
    "gui.blocklyText.tello.telloRollForward": "forward(f)",
    "gui.blocklyText.tello.telloRollBack": "back(b)",
    "gui.blocklyText.tello.telloRollLeft": "left(l)",
    "gui.blocklyText.tello.telloRollRight": "right(r)",
    "gui.extension.tello.name": "RoboMaster TT(single)"
  },
  "et": {
    "videoSensing.off": "välja",
    "videoSensing.on": "sisse"
  },
  "el": {
    "videoSensing.off": "απενεργοποιημένο",
    "videoSensing.on": "ενεργοποιημένο",
    "gui.blocklyText.romeo.open": "Turn on",
    "gui.blocklyText.romeo.close": "Turn off"
  },
  "en": {
    "gui.blocklyText.tello.telloVideoToggle": "turn Tello`s video [VIDEO_STATE]",
    "gui.blocklyText.tello.startPaddle": "Enter propeller mode",
    "gui.blocklyText.tello.stopPaddle": "Exit the propeller mode",
    "gui.blocklyText.tello.telloTakeOff": "take off",
    "gui.blocklyText.tello.telloThrowAway": "Throw away in 5 seconds",
    "gui.blocklyText.tello.telloLanding": "land",
    "gui.blocklyText.tello.telloRise": "fly up [NUMS]cm",
    "gui.blocklyText.tello.telloDown": "fly down [NUMS]cm",
    "gui.blocklyText.tello.telloTurnLeft": "fly left [NUMS]cm",
    "gui.blocklyText.tello.telloTurnRight": "fly right [NUMS]cm",
    "gui.blocklyText.tello.telloGoahead": "fly forward [NUMS]cm",
    "gui.blocklyText.tello.telloBack": "fly backward [NUMS]cm",
    "gui.blocklyText.tello.telloClockwiseRotation": "rotate [NUMS] degree clockwise",
    "gui.blocklyText.tello.telloCounterclockwiseSelection": "rotate [NUMS] degree counter clockwise",
    "gui.blocklyText.tello.telloRoll": "flip [ROLL]",
    "gui.blocklyText.tello.telloSpeed": "set speed to [NUMS]cm/s",
    "gui.blocklyText.tello.telloFlyToXY": "Fly (relative to the aircraft) x[X]cm y[Y]cm z[Z]cm speed [SPEED]cm/s",
    "gui.blocklyText.tello.telloFlyCurve": "Flying curve warp x1[X1]cm y1[Y1]cm z1[Z1]cm and x2[X2]cm y2[Y2]cm z2[Z2]cm Speed ​​[SPEED] cm/s",
    "gui.blocklyText.tello.telloStopEmerygency": "Emergency Stop",
    "gui.blocklyText.tello.telloStopAndHover": "Stop motion and hover",
    "gui.blocklyText.tello.telloGetHeight": "Relative Height (cm)",
    "gui.blocklyText.tello.telloBarometer": "Barometer Height (m)",
    "gui.blocklyText.tello.telloTofDistance": "TOF Height (cm)",
    "gui.blocklyText.tello.telloTempMin": "Motherboard minimum temperature (°C)",
    "gui.blocklyText.tello.telloTempMax": "Motherboard maximum temperature (°C)",
    "gui.blocklyText.tello.TelloAttitudePitch": "Pitch axis attitude angle (°)",
    "gui.blocklyText.tello.TelloAttitudeRoll": "Roll axis attitude angle (°)",
    "gui.blocklyText.tello.TelloAttitudeYaw": "Pan axis attitude angle (°)",
    "gui.blocklyText.tello.telloAccelerationX": "X-axis acceleration (0.001g)",
    "gui.blocklyText.tello.telloAccelerationY": "Y-axis acceleration (0.001g)",
    "gui.blocklyText.tello.telloAccelerationZ": "Z-axis acceleration (0.001g)",
    "gui.blocklyText.tello.telloSpeedX": "X-axis speed (cm/s)",
    "gui.blocklyText.tello.telloSpeedY": "Y-axis speed (cm/s)",
    "gui.blocklyText.tello.telloSpeedZ": "Z-axis speed (cm/s)",
    "gui.blocklyText.tello.telloPower": "Battery level (%)",
    "gui.blocklyText.tello.telloToggleMon": "[TOGGLE] Challenge Card Detection",
    "gui.blocklyText.tello.telloSetMDireaction": "Set the detection position [POSITION]",
    "gui.blocklyText.tello.telloFlyToMissionPad": "fly to MissionPad x[X]cm y[Y]cm z[Z]cm  with [SPEED] cm/s Mid [MID]",
    "gui.blocklyText.tello.TelloFlyCurveMissionPad": "Flying arc line under challenge card x1[X1]cm y1[Y1]cm z1[Z1]cm and x2[X2]cm y2[Y2]cm z2[Z2]cm speed [SPEED]cm/s Mid[MID]",
    "gui.blocklyText.tello.telloJumpInMissionPad": "Jump along challenge card x[X]cm y[Y]cm z[Z]cm speed [SPEED]cm/s yaw [YAW] degree from Mid1 [MID1] to Mid2 [MID2]",
    "gui.blocklyText.tello.telloRotateWithYaw": "The aircraft rotates to the [YAW] angle relative to the challenge card [MID]",
    "gui.blocklyText.tello.MissionPad": "Challenge Card Number",
    "gui.blocklyText.tello.mid": "Challenge Card",
    "gui.blocklyText.tello.telloCommandResponse": "Reply to Command",
    "gui.blocklyText.tello.telloQuerySpeed": "Current Speed",
    "gui.blocklyText.tello.telloTime": "Motor running time(s)",
    "gui.blocklyText.tello.telloWIFISign": "Wi-Fi SNR",
    "gui.blocklyText.tello.telloSDKVersion": "Tello SDK Version",
    "gui.blocklyText.tello.telloSN": "Tello SN Code",
    "gui.blocklyText.tello.telloQueryHardwareVersion": "Get Hardware Version",
    "gui.blocklyText.tello.telloQueryTelloVersion": "Tello firmware version",
    "gui.blocklyText.tello.telloQueryBatActive": "Tello query battery level",
    "gui.blocklyText.tello.telloToggleGroup": "Switch to station mode, connect to the hotspot [NAME] password [PASSWD]",
    "gui.blocklyText.tello.telloSetWIFI": "Modify Tello's Wi-Fi as a hotspot [NAME] password [PASSWD]",
    "gui.blocklyText.tello.telloSetPitchRollYaw": "Set the amount of the four channel sticks of the remote control: roll [ROLL] pitch [PITCH] throttle [STRENGTH] yaw [YAW]",
    "gui.blocklyText.tello.telloQueryWifiVersion": "the Wi-Fi version of the extension module",
    "gui.blocklyText.tello.telloReadESP32Version": "the firmware version of the expansion module",
    "gui.blocklyText.tello.telloSSID": "the SSID of the expansion module",
    "gui.blocklyText.tello.telloLightLEDWithColor": "LED color[COLOR]",
    "gui.blocklyText.tello.telloLightLEDWithColor_rgb": "LED color R:[RGBR] G:[RGBG] B:[RGBB]",
    "gui.blocklyText.tello.telloBreathLEDWithColor": "LED breathing light color [COLOR] frequency [TIME](Hz)",
    "gui.blocklyText.tello.telloBreathLEDWithColor_rgb": "LED breathing light R:[RGBR] G:[RGBG] B:[RGBB] frequency:[TIME](Hz)",
    "gui.blocklyText.tello.telloFlickerLEDWithColor": "LED flashes color 1[COLOR1] and color 2[COLOR2] frequency [TIME](Hz)",
    "gui.blocklyText.tello.telloFlickerLEDWithColor_rgb": "LED flashing R1:[RGBR1] G1:[RGBG1] B1:[RGBB1] - R2:[RGBR2] G2:[RGBG2] B2:[RGBB2] frequency:[TIME](Hz)",
    "gui.blocklyText.tello.telloShowPattern": "Display pattern [MARK]",
    "gui.blocklyText.tello.telloShowRollPattern": "Rolling display pattern direction [DIRECT] frequency [SPEED] pattern [MARK]",
    "gui.blocklyText.tello.telloDisplayText": "Display a single character [TEXT] color [COLOR]",
    "gui.blocklyText.tello.telloDisplayRollText": "Scroll display text direction [DIRECT] frequency [SPEED] text [TEXT] color [COLOR]",
    "gui.blocklyText.tello.telloShowPatternWhenStart": "Set the boot pattern [MARK]",
    "gui.blocklyText.tello.telloResetPattern": "Restore the default boot pattern",
    "gui.blocklyText.tello.telloSetLight": "Set screen brightness [NUM]",
    "gui.blocklyText.tello.telloReadTOF": "Read TOF(mm)",
    "gui.blocklyText.tello.telloSendCMD": "Send custom command [CMD]",
    "gui.blocklyText.tello.telloReceiveMsg": "Received string message [MSG]",
    "gui.blocklyText.tello.telloReceiveCustomNum": "Customized response value received",
    "gui.blocklyText.tello.telloSendDirective": "Send a clear message [CMD]",
    "videoSensing.off": "close",
    "videoSensing.on": "open",
    "gui.blocklyText.tello.telloRollText_up": "Up",
    "gui.blocklyText.tello.telloRollText_down": "Down",
    "gui.blocklyText.tello.telloRollText_left": "Left",
    "gui.blocklyText.tello.telloRollText_right": "Right",
    "gui.blocklyText.romeo.open": "Turn on",
    "gui.blocklyText.romeo.close": "Turn off",
    "gui.blocklyText.tello.direction_blow": "Down View",
    "gui.blocklyText.tello.direction_front": "Front View",
    "gui.blocklyText.tello.direction_all": "All",
    "gui.blocklyText.tello.midfastest": "m-1",
    "gui.blocklyText.tello.midlatest": "m-2",
    "gui.blocklyText.tello.telloRollForward": "forward(f)",
    "gui.blocklyText.tello.telloRollBack": "back(b)",
    "gui.blocklyText.tello.telloRollLeft": "left(l)",
    "gui.blocklyText.tello.telloRollRight": "right(r)",
    "gui.extension.tello.name": "RoboMaster TT(single)"
  },
  "es": {
    "videoSensing.off": "apagar",
    "videoSensing.on": "encender"
  },
  "es-419": {
    "videoSensing.off": "desactivar",
    "videoSensing.on": "activar",
    "gui.blocklyText.romeo.open": "Encender",
    "gui.blocklyText.romeo.close": "Apagar"
  },
  "eu": {
    "videoSensing.off": "itzali",
    "videoSensing.on": "piztu"
  },
  "fa": {
    "videoSensing.off": "خاموش",
    "videoSensing.on": "روشن"
  },
  "fr": {
    "videoSensing.off": "off",
    "videoSensing.on": "on",
    "gui.blocklyText.romeo.open": "Turn on",
    "gui.blocklyText.romeo.close": "Turn off"
  },
  "ga": {
    "videoSensing.off": "as",
    "videoSensing.on": "ann"
  },
  "gd": {
    "videoSensing.off": "dheth",
    "videoSensing.on": "air"
  },
  "gl": {
    "videoSensing.off": "apagado",
    "videoSensing.on": "aceso"
  },
  "ko": {
    "videoSensing.off": "끄기",
    "videoSensing.on": "작동하기",
    "gui.blocklyText.romeo.open": "열기",
    "gui.blocklyText.romeo.close": "닫기"
  },
  "he": {
    "videoSensing.off": "כבה",
    "videoSensing.on": "הפעל"
  },
  "hr": {
    "videoSensing.off": "isključeno",
    "videoSensing.on": "uključeno"
  },
  "zu": {
    "videoSensing.off": "cisha",
    "videoSensing.on": "ivulekile"
  },
  "is": {
    "videoSensing.off": "af",
    "videoSensing.on": "á"
  },
  "it": {
    "videoSensing.off": "close",
    "videoSensing.on": "open",
    "gui.extension.tello.name": "RoboMaster TT(singolo)",
    "gui.blocklyText.tello.telloVideoToggle": "turn Tello`s video [VIDEO_STATE]",
    "gui.blocklyText.tello.startPaddle": "Enter propeller mode",
    "gui.blocklyText.tello.stopPaddle": "Exit the propeller mode",
    "gui.blocklyText.tello.telloTakeOff": "decollo",
    "gui.blocklyText.tello.telloThrowAway": "Throw away in 5 seconds",
    "gui.blocklyText.tello.telloLanding": "atterraggio",
    "gui.blocklyText.tello.telloRise": "vola su [NUMS]cm",
    "gui.blocklyText.tello.telloDown": "vola giù [NUMS]cm",
    "gui.blocklyText.tello.telloTurnLeft": "vola a sinistra [NUMS]cm",
    "gui.blocklyText.tello.telloTurnRight": "vola a destra [NUMS]cm",
    "gui.blocklyText.tello.telloGoahead": "vola avanti [NUMS]cm",
    "gui.blocklyText.tello.telloBack": "vola indietro [NUMS]cm",
    "gui.blocklyText.tello.telloClockwiseRotation": "ruota [NUMS] gradi orario",
    "gui.blocklyText.tello.telloCounterclockwiseSelection": "ruota [NUMS] gradi antiorario",
    "gui.blocklyText.tello.telloRoll": "capriola [ROLL]",
    "gui.blocklyText.tello.telloSpeed": "imposta velocità a [NUMS]cm/s",
    "gui.blocklyText.tello.telloFlyToXY": "Fly (relative to the aircraft) x[X]cm y[Y]cm z[Z]cm speed [SPEED]cm/s",
    "gui.blocklyText.tello.telloFlyCurve": "Flying curve warp x1[X1]cm y1[Y1]cm z1[Z1]cm and x2[X2]cm y2[Y2]cm z2[Z2]cm Speed ​​[SPEED] cm/s",
    "gui.blocklyText.tello.telloStopEmerygency": "Emergency Stop",
    "gui.blocklyText.tello.telloStopAndHover": "Stop motion and hover",
    "gui.blocklyText.tello.telloGetHeight": "Relative Height (cm)",
    "gui.blocklyText.tello.telloBarometer": "Barometer Height (m)",
    "gui.blocklyText.tello.telloTofDistance": "TOF Height (cm)",
    "gui.blocklyText.tello.telloTempMin": "Motherboard minimum temperature (°C)",
    "gui.blocklyText.tello.telloTempMax": "Motherboard maximum temperature (°C)",
    "gui.blocklyText.tello.TelloAttitudePitch": "Pitch axis attitude angle (°)",
    "gui.blocklyText.tello.TelloAttitudeRoll": "Roll axis attitude angle (°)",
    "gui.blocklyText.tello.TelloAttitudeYaw": "Pan axis attitude angle (°)",
    "gui.blocklyText.tello.telloAccelerationX": "X-axis acceleration (0.001g)",
    "gui.blocklyText.tello.telloAccelerationY": "Y-axis acceleration (0.001g)",
    "gui.blocklyText.tello.telloAccelerationZ": "Z-axis acceleration (0.001g)",
    "gui.blocklyText.tello.telloSpeedX": "X-axis speed (cm/s)",
    "gui.blocklyText.tello.telloSpeedY": "Y-axis speed (cm/s)",
    "gui.blocklyText.tello.telloSpeedZ": "Z-axis speed (cm/s)",
    "gui.blocklyText.tello.telloPower": "alimentazione?",
    "gui.blocklyText.tello.telloToggleMon": "[TOGGLE] Challenge Card Detection",
    "gui.blocklyText.tello.telloSetMDireaction": "Set the detection position [POSITION]",
    "gui.blocklyText.tello.telloFlyToMissionPad": "fly to MissionPad x[X]cm y[Y]cm z[Z]cm  with [SPEED] cm/s Mid [MID]",
    "gui.blocklyText.tello.TelloFlyCurveMissionPad": "Flying arc line under challenge card x1[X1]cm y1[Y1]cm z1[Z1]cm and x2[X2]cm y2[Y2]cm z2[Z2]cm speed [SPEED]cm/s Mid[MID]",
    "gui.blocklyText.tello.telloJumpInMissionPad": "Jump along challenge card x[X]cm y[Y]cm z[Z]cm speed [SPEED]cm/s yaw [YAW] degree from Mid1 [MID1] to Mid2 [MID2]",
    "gui.blocklyText.tello.telloRotateWithYaw": "The aircraft rotates to the [YAW] angle relative to the challenge card [MID]",
    "gui.blocklyText.tello.MissionPad": "Challenge Card Number",
    "gui.blocklyText.tello.mid": "Challenge Card",
    "gui.blocklyText.tello.telloCommandResponse": "Reply to Command",
    "gui.blocklyText.tello.telloQuerySpeed": "Current Speed",
    "gui.blocklyText.tello.telloTime": "Motor running time(s)",
    "gui.blocklyText.tello.telloWIFISign": "Wi-Fi SNR",
    "gui.blocklyText.tello.telloSDKVersion": "Tello SDK Version",
    "gui.blocklyText.tello.telloSN": "Tello SN Code",
    "gui.blocklyText.tello.telloQueryHardwareVersion": "Get Hardware Version",
    "gui.blocklyText.tello.telloQueryTelloVersion": "Tello firmware version",
    "gui.blocklyText.tello.telloQueryBatActive": "Tello query battery level",
    "gui.blocklyText.tello.telloToggleGroup": "Switch to station mode, connect to the hotspot [NAME] password [PASSWD]",
    "gui.blocklyText.tello.telloSetWIFI": "Modify Tello's Wi-Fi as a hotspot [NAME] password [PASSWD]",
    "gui.blocklyText.tello.telloSetPitchRollYaw": "Set the amount of the four channel sticks of the remote control: roll [ROLL] pitch [PITCH] throttle [STRENGTH] yaw [YAW]",
    "gui.blocklyText.tello.telloQueryWifiVersion": "the Wi-Fi version of the extension module",
    "gui.blocklyText.tello.telloReadESP32Version": "the firmware version of the expansion module",
    "gui.blocklyText.tello.telloSSID": "the SSID of the expansion module",
    "gui.blocklyText.tello.telloLightLEDWithColor": "LED color[COLOR]",
    "gui.blocklyText.tello.telloLightLEDWithColor_rgb": "LED color R:[RGBR] G:[RGBG] B:[RGBB]",
    "gui.blocklyText.tello.telloBreathLEDWithColor": "LED breathing light color [COLOR] frequency [TIME](Hz)",
    "gui.blocklyText.tello.telloBreathLEDWithColor_rgb": "LED breathing light R:[RGBR] G:[RGBG] B:[RGBB] frequency:[TIME](Hz)",
    "gui.blocklyText.tello.telloFlickerLEDWithColor": "LED flashes color 1[COLOR1] and color 2[COLOR2] frequency [TIME](Hz)",
    "gui.blocklyText.tello.telloFlickerLEDWithColor_rgb": "LED flashing R1:[RGBR1] G1:[RGBG1] B1:[RGBB1] - R2:[RGBR2] G2:[RGBG2] B2:[RGBB2] frequency:[TIME](Hz)",
    "gui.blocklyText.tello.telloShowPattern": "Display pattern [MARK]",
    "gui.blocklyText.tello.telloShowRollPattern": "Rolling display pattern direction [DIRECT] frequency [SPEED] pattern [MARK]",
    "gui.blocklyText.tello.telloDisplayText": "Display a single character [TEXT] color [COLOR]",
    "gui.blocklyText.tello.telloDisplayRollText": "Scroll display text direction [DIRECT] frequency [SPEED] text [TEXT] color [COLOR]",
    "gui.blocklyText.tello.telloShowPatternWhenStart": "Set the boot pattern [MARK]",
    "gui.blocklyText.tello.telloResetPattern": "Restore the default boot pattern",
    "gui.blocklyText.tello.telloSetLight": "Set screen brightness [NUM]",
    "gui.blocklyText.tello.telloReadTOF": "Read TOF(mm)",
    "gui.blocklyText.tello.telloSendCMD": "Send custom command [CMD]",
    "gui.blocklyText.tello.telloReceiveMsg": "Received string message [MSG]",
    "gui.blocklyText.tello.telloReceiveCustomNum": "Customized response value received",
    "gui.blocklyText.tello.telloSendDirective": "Send a clear message [CMD]",
    "gui.blocklyText.tello.telloRollText_up": "Up",
    "gui.blocklyText.tello.telloRollText_down": "Down",
    "gui.blocklyText.tello.telloRollText_left": "Left",
    "gui.blocklyText.tello.telloRollText_right": "Right",
    "gui.blocklyText.romeo.open": "Accendi",
    "gui.blocklyText.romeo.close": "Spegni",
    "gui.blocklyText.tello.direction_blow": "Down View",
    "gui.blocklyText.tello.direction_front": "Front View",
    "gui.blocklyText.tello.direction_all": "All",
    "gui.blocklyText.tello.midfastest": "m-1",
    "gui.blocklyText.tello.midlatest": "m-2",
    "gui.blocklyText.tello.telloRollForward": "avanti(f)",
    "gui.blocklyText.tello.telloRollBack": "indietro(b)",
    "gui.blocklyText.tello.telloRollLeft": "sinistra(l)",
    "gui.blocklyText.tello.telloRollRight": "destra(r)"
  },
  "ckb": {
    "videoSensing.off": "ناکارا",
    "videoSensing.on": "کارا"
  },
  "lv": {
    "videoSensing.off": "izslēgt",
    "videoSensing.on": "ieslēgt"
  },
  "lt": {
    "videoSensing.off": "Išjungti",
    "videoSensing.on": "Įjungti"
  },
  "hu": {
    "gui.blocklyText.tello.telloVideoToggle": "turn Tello`s video [VIDEO_STATE]",
    "gui.blocklyText.tello.startPaddle": "Enter propeller mode",
    "gui.blocklyText.tello.stopPaddle": "Exit the propeller mode",
    "gui.blocklyText.tello.telloTakeOff": "take off",
    "gui.blocklyText.tello.telloThrowAway": "Throw away in 5 seconds",
    "gui.blocklyText.tello.telloLanding": "land",
    "gui.blocklyText.tello.telloRise": "fly up [NUMS]cm",
    "gui.blocklyText.tello.telloDown": "fly down [NUMS]cm",
    "gui.blocklyText.tello.telloTurnLeft": "fly left [NUMS]cm",
    "gui.blocklyText.tello.telloTurnRight": "fly right [NUMS]cm",
    "gui.blocklyText.tello.telloGoahead": "fly forward [NUMS]cm",
    "gui.blocklyText.tello.telloBack": "fly backward [NUMS]cm",
    "gui.blocklyText.tello.telloClockwiseRotation": "rotate [NUMS] degree clockwise",
    "gui.blocklyText.tello.telloCounterclockwiseSelection": "rotate [NUMS] degree counter clockwise",
    "gui.blocklyText.tello.telloRoll": "flip [ROLL]",
    "gui.blocklyText.tello.telloSpeed": "set speed to [NUMS]cm/s",
    "gui.blocklyText.tello.telloFlyToXY": "Fly to x[X]cm y[Y]cm z[Z]cm speed [SPEED]cm/s",
    "gui.blocklyText.tello.telloFlyCurve": "Flying curve warp x1[X1]cm y1[Y1]cm z1[Z1]cm and x2[X2]cm y2[Y2]cm z2[Z2]cm Speed ​​[SPEED] cm/s",
    "gui.blocklyText.tello.telloStopEmerygency": "Emergency Stop",
    "gui.blocklyText.tello.telloStopAndHover": "Stop motion and hover",
    "gui.blocklyText.tello.telloGetHeight": "Relative Height (cm)",
    "gui.blocklyText.tello.telloBarometer": "Barometer Height (m)",
    "gui.blocklyText.tello.telloTofDistance": "TOF Height (cm)",
    "gui.blocklyText.tello.telloTempMin": "Motherboard minimum temperature (°C)",
    "gui.blocklyText.tello.telloTempMax": "Motherboard maximum temperature (°C)",
    "gui.blocklyText.tello.TelloAttitudePitch": "Pitch axis attitude angle (°C)",
    "gui.blocklyText.tello.TelloAttitudeRoll": "Roll axis attitude angle (°C)",
    "gui.blocklyText.tello.TelloAttitudeYaw": "Pan axis attitude angle (°C)",
    "gui.blocklyText.tello.telloAccelerationX": "X-axis acceleration (0.001g)",
    "gui.blocklyText.tello.telloAccelerationY": "Y-axis acceleration (0.001g)",
    "gui.blocklyText.tello.telloAccelerationZ": "Z-axis acceleration (0.001g)",
    "gui.blocklyText.tello.telloSpeedX": "X-axis speed (cm/s)",
    "gui.blocklyText.tello.telloSpeedY": "Y-axis speed (cm/s)",
    "gui.blocklyText.tello.telloSpeedZ": "Z-axis speed (cm/s)",
    "gui.blocklyText.tello.telloPower": "power?",
    "gui.blocklyText.tello.telloToggleMon": "[TOGGLE] Challenge Card Detection",
    "gui.blocklyText.tello.telloSetMDireaction": "Set the detection position [POSITION]",
    "gui.blocklyText.tello.TelloFlyCurveMissionPad": "Flying arc line under challenge card x1[X1]cm y1[Y1]cm z1[Z1]cm and x2[X2]cm y2[Y2]cm z2[Z2]cm speed [SPEED]cm/s Mid[MID]",
    "gui.blocklyText.tello.telloJumpInMissionPad": "Jump along challenge card x[X]cm y[Y]cm z[Z]cm speed [SPEED]cm/s yaw [YAW] degree from Mid1 [MID1] to Mid2 [MID2]",
    "gui.blocklyText.tello.MissionPad": "Challenge Card Number",
    "gui.blocklyText.tello.mid": "Challenge Card",
    "gui.blocklyText.tello.telloCommandResponse": "Reply to Command",
    "gui.blocklyText.tello.telloQuerySpeed": "Current Speed",
    "gui.blocklyText.tello.telloTime": "Motor running time(s)",
    "gui.blocklyText.tello.telloWIFISign": "Wi-Fi SNR",
    "gui.blocklyText.tello.telloSDKVersion": "Tello SDK Version",
    "gui.blocklyText.tello.telloSN": "Tello SN Code",
    "gui.blocklyText.tello.telloQueryHardwareVersion": "Get Hardware Version",
    "gui.blocklyText.tello.telloQueryTelloVersion": "Tello firmware version",
    "gui.blocklyText.tello.telloQueryBatActive": "Tello query battery level",
    "gui.blocklyText.tello.telloToggleGroup": "Switch to station mode, connect to the hotspot [NAME] password [PASSWD]",
    "gui.blocklyText.tello.telloSetWIFI": "Modify Tello's Wi-Fi as a hotspot [NAME] password [PASSWD]",
    "gui.blocklyText.tello.telloSetPitchRollYaw": "Set the amount of the four channel sticks of the remote control: roll [ROLL] pitch [PITCH] throttle [STRENGTH] yaw [YAW]",
    "gui.blocklyText.tello.telloQueryWifiVersion": "the Wi-Fi version of the extension module",
    "gui.blocklyText.tello.telloReadESP32Version": "the firmware version of the expansion module",
    "gui.blocklyText.tello.telloSSID": "the SSID of the expansion module",
    "gui.blocklyText.tello.telloLightLEDWithColor": "LED color[COLOR]",
    "gui.blocklyText.tello.telloLightLEDWithColor_rgb": "LED color R:[RGBR] G:[RGBG] B:[RGBB]",
    "gui.blocklyText.tello.telloBreathLEDWithColor": "LED breathing light color [COLOR] frequency [TIME](Hz)",
    "gui.blocklyText.tello.telloBreathLEDWithColor_rgb": "LED breathing light R:[RGBR] G:[RGBG] B:[RGBB] frequency:[TIME](Hz)",
    "gui.blocklyText.tello.telloFlickerLEDWithColor": "LED flashes color 1[COLOR1] and color 2[COLOR2] frequency [TIME](Hz)",
    "gui.blocklyText.tello.telloFlickerLEDWithColor_rgb": "LED flashing R1:[RGBR1] G1:[RGBG1] B1:[RGBB1] - R2:[RGBR2] G2:[RGBG2] B2:[RGBB2] frequency:[TIME](Hz)",
    "gui.blocklyText.tello.telloShowPattern": "Display pattern [MARK]",
    "gui.blocklyText.tello.telloShowRollPattern": "Rolling display pattern direction [DIRECT] frequency [SPEED] pattern [MARK]",
    "gui.blocklyText.tello.telloDisplayText": "Display a single character [TEXT] color [COLOR]",
    "gui.blocklyText.tello.telloDisplayRollText": "Scroll display text direction [DIRECT] frequency [SPEED] text [TEXT] color [COLOR]",
    "gui.blocklyText.tello.telloShowPatternWhenStart": "Set the boot pattern [MARK]",
    "gui.blocklyText.tello.telloResetPattern": "Restore the default boot pattern",
    "gui.blocklyText.tello.telloSetLight": "Set screen brightness [NUM]",
    "gui.blocklyText.tello.telloReadTOF": "Read TOF(mm)",
    "gui.blocklyText.tello.telloSendCMD": "Send custom command [CMD]",
    "gui.blocklyText.tello.telloReceiveMsg": "Received string message [MSG]",
    "gui.blocklyText.tello.telloReceiveCustomNum": "Customized response value received",
    "videoSensing.off": "ki",
    "videoSensing.on": "be",
    "gui.blocklyText.tello.telloRollText_up": "Up",
    "gui.blocklyText.tello.telloRollText_down": "Down",
    "gui.blocklyText.tello.telloRollText_left": "Left",
    "gui.blocklyText.tello.telloRollText_right": "Right",
    "gui.blocklyText.romeo.open": "Turn on",
    "gui.blocklyText.romeo.close": "Turn off",
    "gui.blocklyText.tello.direction_blow": "Down View",
    "gui.blocklyText.tello.direction_front": "Front View",
    "gui.blocklyText.tello.direction_all": "All",
    "gui.blocklyText.tello.midfastest": "m-1",
    "gui.blocklyText.tello.midlatest": "m-2",
    "gui.blocklyText.tello.telloRollForward": "forward(f)",
    "gui.blocklyText.tello.telloRollBack": "back(b)",
    "gui.blocklyText.tello.telloRollLeft": "left(l)",
    "gui.blocklyText.tello.telloRollRight": "right(r)"
  },
  "mi": {
    "videoSensing.off": "weto",
    "videoSensing.on": "kā"
  },
  "nl": {
    "videoSensing.off": "uit",
    "videoSensing.on": "aan"
  },
  "ja": {
    "gui.blocklyText.tello.telloVideoToggle": "Telloビデオ [VIDEO_STATE]",
    "gui.blocklyText.tello.startPaddle": "パドルモードON",
    "gui.blocklyText.tello.stopPaddle": "パドルモードOFF",
    "gui.blocklyText.tello.telloTakeOff": "離陸",
    "gui.blocklyText.tello.telloThrowAway": "Throw & Go (5秒以内にそっとトス)",
    "gui.blocklyText.tello.telloLanding": "着陸",
    "gui.blocklyText.tello.telloRise": "上昇 [NUMS]cm",
    "gui.blocklyText.tello.telloDown": "下降 [NUMS]cm",
    "gui.blocklyText.tello.telloTurnLeft": "左 [NUMS]cm",
    "gui.blocklyText.tello.telloTurnRight": "右 [NUMS]cm",
    "gui.blocklyText.tello.telloGoahead": "前方 [NUMS]cm",
    "gui.blocklyText.tello.telloBack": "後方 [NUMS]cm",
    "gui.blocklyText.tello.telloClockwiseRotation": "時計回り [NUMS] 度",
    "gui.blocklyText.tello.telloCounterclockwiseSelection": "反時計回り [NUMS] 度",
    "gui.blocklyText.tello.telloRoll": "宙返り [ROLL]",
    "gui.blocklyText.tello.telloSpeed": "速さ [NUMS]cm/s にセット",
    "gui.blocklyText.tello.telloFlyToXY": "飛行(機体相対) x[X]cm y[Y]cm z[Z]cm 速度[SPEED]cm/s",
    "gui.blocklyText.tello.telloFlyCurve": "カーブ x1[X1]cm y1[Y1]cm z1[Z1]cm → x2[X2]cm y2[Y2]cm z2[Z2]cm 速さ ​​[SPEED] cm/s",
    "gui.blocklyText.tello.telloStopEmerygency": "緊急停止",
    "gui.blocklyText.tello.telloStopAndHover": "ストップ&ホバリング",
    "gui.blocklyText.tello.telloGetHeight": "相対高度(m)",
    "gui.blocklyText.tello.telloBarometer": "気圧計高度(m)",
    "gui.blocklyText.tello.telloTofDistance": "TOF高度(cm)",
    "gui.blocklyText.tello.telloTempMin": "最低温度 (°C)",
    "gui.blocklyText.tello.telloTempMax": "最高温度 (°C)",
    "gui.blocklyText.tello.TelloAttitudePitch": "姿勢ピッチ (°)",
    "gui.blocklyText.tello.TelloAttitudeRoll": "姿勢ロール (°)",
    "gui.blocklyText.tello.TelloAttitudeYaw": "姿勢ヨー (°)",
    "gui.blocklyText.tello.telloAccelerationX": "加速度X (0.001g)",
    "gui.blocklyText.tello.telloAccelerationY": "加速度Y (0.001g)",
    "gui.blocklyText.tello.telloAccelerationZ": "加速度Z (0.001g)",
    "gui.blocklyText.tello.telloSpeedX": "速度X (cm/s)",
    "gui.blocklyText.tello.telloSpeedY": "速度Y (cm/s)",
    "gui.blocklyText.tello.telloSpeedZ": "速度Z (cm/s)",
    "gui.blocklyText.tello.telloPower": "バッテリー残量( %)",
    "gui.blocklyText.tello.telloToggleMon": "[TOGGLE] チャレンジカード検出",
    "gui.blocklyText.tello.telloSetMDireaction": "チャレンジカード検出位置 [POSITION]",
    "gui.blocklyText.tello.telloFlyToMissionPad": "飛行 x[X]cm y[Y]cm z[Z]cm  速度 [SPEED] cm/s Mid [MID]",
    "gui.blocklyText.tello.TelloFlyCurveMissionPad": "カーブ x1[X1]cm y1[Y1]cm z1[Z1]cm → x2[X2]cm y2[Y2]cm z2[Z2]cm 速度[SPEED]cm/s Mid[MID]",
    "gui.blocklyText.tello.telloJumpInMissionPad": "ジャンプ x[X]cm y[Y]cm z[Z]cm 速度 [SPEED]cm/s ヨー [YAW] °  Mid1 [MID1] → Mid2 [MID2]",
    "gui.blocklyText.tello.telloRotateWithYaw": "[MID]に対し機体回転 [YAW] °",
    "gui.blocklyText.tello.MissionPad": "チャレンジカードID",
    "gui.blocklyText.tello.mid": "チャレンジカード",
    "gui.blocklyText.tello.telloCommandResponse": "コマンド応答",
    "gui.blocklyText.tello.telloQuerySpeed": "現在の速度",
    "gui.blocklyText.tello.telloTime": "モーター駆動時間(s)",
    "gui.blocklyText.tello.telloWIFISign": "Wi-Fi SNR",
    "gui.blocklyText.tello.telloSDKVersion": "Tello SDKバージョン",
    "gui.blocklyText.tello.telloSN": "Tello SNコード",
    "gui.blocklyText.tello.telloQueryHardwareVersion": "ハードウェアバージョン",
    "gui.blocklyText.tello.telloQueryTelloVersion": "Telloファームウェアバージョン",
    "gui.blocklyText.tello.telloQueryBatActive": "バッテリー残量",
    "gui.blocklyText.tello.telloToggleGroup": "ステーションモードに移行 SSID [NAME] PASS [PASSWD]",
    "gui.blocklyText.tello.telloSetWIFI": "TelloのWi-Fi名変更 SSID [NAME] PASS [PASSWD]",
    "gui.blocklyText.tello.telloSetPitchRollYaw": "送信機のスティック量を設定: ロール [ROLL] ピッチ [PITCH] スロットル [STRENGTH] ヨー [YAW]",
    "gui.blocklyText.tello.telloQueryWifiVersion": "拡張モジュールのWi-Fiバージョン",
    "gui.blocklyText.tello.telloReadESP32Version": "拡張モジュール(ESP32)ファームウェアバージョン",
    "gui.blocklyText.tello.telloSSID": "拡張モジュールSSID",
    "gui.blocklyText.tello.telloLightLEDWithColor": "LED点灯 カラー[COLOR]",
    "gui.blocklyText.tello.telloLightLEDWithColor_rgb": "LED点灯 R:[RGBR] G:[RGBG] B:[RGBB]",
    "gui.blocklyText.tello.telloBreathLEDWithColor": "LEDふんわり点滅 カラー [COLOR] 周波数 [TIME](Hz)",
    "gui.blocklyText.tello.telloBreathLEDWithColor_rgb": "LEDふんわり点滅 カラー R:[RGBR] G:[RGBG] B:[RGBB] 周波数:[TIME](Hz)",
    "gui.blocklyText.tello.telloFlickerLEDWithColor": "LED点滅 カラー1[COLOR1] & カラー2[COLOR2] 周波数:[TIME](Hz)",
    "gui.blocklyText.tello.telloFlickerLEDWithColor_rgb": "LED点滅 R1:[RGBR1] G1:[RGBG1] B1:[RGBB1] - R2:[RGBR2] G2:[RGBG2] B2:[RGBB2] 周波数:[TIME](Hz)",
    "gui.blocklyText.tello.telloShowPattern": "パターン表示 [MARK]",
    "gui.blocklyText.tello.telloShowRollPattern": "パターンスクロール 方向 [DIRECT] 速度 [SPEED] パターン [MARK]",
    "gui.blocklyText.tello.telloDisplayText": "1文字表示 [TEXT] カラー [COLOR]",
    "gui.blocklyText.tello.telloDisplayRollText": "文字スクロール表示 方向 [DIRECT] 速度 [SPEED] 文字列 [TEXT] カラー [COLOR]",
    "gui.blocklyText.tello.telloShowPatternWhenStart": "起動時のパターン [MARK]",
    "gui.blocklyText.tello.telloResetPattern": "標準の起動パターンに戻す",
    "gui.blocklyText.tello.telloSetLight": "明るさ設定 [NUM]",
    "gui.blocklyText.tello.telloReadTOF": "TOF測距(mm)",
    "gui.blocklyText.tello.telloSendCMD": "カスタムコマンド送信 [CMD]",
    "gui.blocklyText.tello.telloReceiveMsg": "受信メッセージ(文字列) [MSG]",
    "gui.blocklyText.tello.telloReceiveCustomNum": "カスタム値の受信",
    "gui.blocklyText.tello.telloSendDirective": "メッセージ送信 [CMD]",
    "videoSensing.off": "切",
    "videoSensing.on": "入",
    "gui.blocklyText.tello.telloRollText_up": "上",
    "gui.blocklyText.tello.telloRollText_down": "下",
    "gui.blocklyText.tello.telloRollText_left": "左",
    "gui.blocklyText.tello.telloRollText_right": "右",
    "gui.blocklyText.romeo.open": "Turn on",
    "gui.blocklyText.romeo.close": "Turn off",
    "gui.blocklyText.tello.direction_blow": "下方ビジョン",
    "gui.blocklyText.tello.direction_front": "前方ビジョン",
    "gui.blocklyText.tello.direction_all": "両方",
    "gui.blocklyText.tello.midfastest": "m-1",
    "gui.blocklyText.tello.midlatest": "m-2",
    "gui.blocklyText.tello.telloRollForward": "前方(f)",
    "gui.blocklyText.tello.telloRollBack": "後方(b)",
    "gui.blocklyText.tello.telloRollLeft": "左(l)",
    "gui.blocklyText.tello.telloRollRight": "右(r)",
    "gui.extension.tello.name": "RoboMaster TT(スタンドアローン)"
  },
  "ja-Hira": {
    "videoSensing.off": "きり",
    "videoSensing.on": "いり"
  },
  "nb": {
    "videoSensing.off": "av",
    "videoSensing.on": "på"
  },
  "nn": {
    "videoSensing.off": "av",
    "videoSensing.on": "på"
  },
  "th": {
    "videoSensing.off": "ปิด",
    "videoSensing.on": "เปิด",
    "gui.blocklyText.romeo.open": "เปิด",
    "gui.blocklyText.romeo.close": "ปิด"
  },
  "pl": {
    "videoSensing.off": "wyłączony",
    "videoSensing.on": "włączony"
  },
  "pt": {
    "videoSensing.off": "desligado",
    "videoSensing.on": "ligado",
    "gui.blocklyText.romeo.open": "Ligar",
    "gui.blocklyText.romeo.close": "Desligar"
  },
  "pt-br": {
    "gui.blocklyText.tello.telloVideoToggle": "Ligar/desligar o vídeo do Tello [VIDEO_STATE]",
    "gui.blocklyText.tello.startPaddle": "Entrar no modo de hélice",
    "gui.blocklyText.tello.stopPaddle": "Sair do modo de hélice",
    "gui.blocklyText.tello.telloTakeOff": "decolar",
    "gui.blocklyText.tello.telloThrowAway": "Jogar fora em 5 segundos",
    "gui.blocklyText.tello.telloLanding": "pousar",
    "gui.blocklyText.tello.telloRise": "voar para cima [NUMS]cm",
    "gui.blocklyText.tello.telloDown": "voar para baixo [NUMS]cm",
    "gui.blocklyText.tello.telloTurnLeft": "voar para a esquerda [NUMS]cm",
    "gui.blocklyText.tello.telloTurnRight": "voar para a direita [NUMS]cm",
    "gui.blocklyText.tello.telloGoahead": "voar para frente [NUMS]cm",
    "gui.blocklyText.tello.telloBack": "voar para trás [NUMS]cm",
    "gui.blocklyText.tello.telloClockwiseRotation": "rotacionar [NUMS] graus no sentido horário",
    "gui.blocklyText.tello.telloCounterclockwiseSelection": "rotacionar [NUMS] graus no sentido anti-horário",
    "gui.blocklyText.tello.telloRoll": "girar [ROLL]",
    "gui.blocklyText.tello.telloSpeed": "definir velocidade para [NUMS]cm/s",
    "gui.blocklyText.tello.telloFlyToXY": "Voar (em relação à aeronave) x[X]cm y[Y]cm z[Z]cm velocidade [SPEED]cm/s",
    "gui.blocklyText.tello.telloFlyCurve": "Curva de voo distorcida x1[X1]cm y1[Y1]cm z1[Z1]cm e x2[X2]cm y2[Y2]cm z2[Z2]cm Velocidade ??[SPEED] cm/s",
    "gui.blocklyText.tello.telloStopEmerygency": "Parada de emergência",
    "gui.blocklyText.tello.telloStopAndHover": "Parar movimento e pairar",
    "gui.blocklyText.tello.telloGetHeight": "Altura relativa (cm)",
    "gui.blocklyText.tello.telloBarometer": "Altura do barômetro (m)",
    "gui.blocklyText.tello.telloTofDistance": "Altura TOF (cm)",
    "gui.blocklyText.tello.telloTempMin": "Temperatura mínima da placa-mãe (°C)",
    "gui.blocklyText.tello.telloTempMax": "Temperatura máxima da placa-mãe (°C)",
    "gui.blocklyText.tello.TelloAttitudePitch": "Ângulo de atitude do eixo de inclinação (°)",
    "gui.blocklyText.tello.TelloAttitudeRoll": "Ângulo de atitude do eixo de rotação (°)",
    "gui.blocklyText.tello.TelloAttitudeYaw": "Ângulo de atitude do eixo de panorâmica (°)",
    "gui.blocklyText.tello.telloAccelerationX": "Aceleração no eixo X (0,001g)",
    "gui.blocklyText.tello.telloAccelerationY": "Aceleração no eixo Y (0,001g)",
    "gui.blocklyText.tello.telloAccelerationZ": "Aceleração no eixo Z (0,001g)",
    "gui.blocklyText.tello.telloSpeedX": "Velocidade no eixo X (cm/s)",
    "gui.blocklyText.tello.telloSpeedY": "Velocidade no eixo Y (cm/s)",
    "gui.blocklyText.tello.telloSpeedZ": "Velocidade no eixo Z (cm/s)",
    "gui.blocklyText.tello.telloPower": "energia?",
    "gui.blocklyText.tello.telloToggleMon": "[TOGGLE] Detecção do Cartão Desafio",
    "gui.blocklyText.tello.telloSetMDireaction": "Configurar a posição de detecção [POSITION]",
    "gui.blocklyText.tello.telloFlyToMissionPad": "voar para o MissionPad x[X]cm y[Y]cm z[Z]cm com velocidade [SPEED] cm/s Mid [MID]",
    "gui.blocklyText.tello.TelloFlyCurveMissionPad": "Curva de voo distorcida sob o cartão de desafio x1[X1]cm y1[Y1]cm z1[Z1]cm e x2[X2]cm y2[Y2]cm z2[Z2]cm velocidade [SPEED]cm/s Mid[MID]",
    "gui.blocklyText.tello.telloJumpInMissionPad": "Pular ao longo do cartão de desafio x[X]cm y[Y]cm z[Z]cm velocidade [SPEED]cm/s guinada [YAW] grau de Mid1 [MID1] para Mid2 [MID2]",
    "gui.blocklyText.tello.telloRotateWithYaw": "A aeronave gira para o ângulo de guinada [YAW] relativo ao cartão desafio [MID]",
    "gui.blocklyText.tello.MissionPad": "Número do Cartão Desafio",
    "gui.blocklyText.tello.mid": "Cartão Desafio",
    "gui.blocklyText.tello.telloCommandResponse": "Responder ao Comando",
    "gui.blocklyText.tello.telloQuerySpeed": "Velocidade Atual",
    "gui.blocklyText.tello.telloTime": "Tempo de funcionamento do motor (s)",
    "gui.blocklyText.tello.telloWIFISign": "Wi-Fi SNR",
    "gui.blocklyText.tello.telloSDKVersion": "Versão do SDK Tello",
    "gui.blocklyText.tello.telloSN": "Código SN do Tello",
    "gui.blocklyText.tello.telloQueryHardwareVersion": "Obter Versão de Hardware",
    "gui.blocklyText.tello.telloQueryTelloVersion": "Versão do firmware do Tello",
    "gui.blocklyText.tello.telloQueryBatActive": "Consultar nível da bateria do Tello",
    "gui.blocklyText.tello.telloToggleGroup": "Alternar para o modo estação, conectar ao hotspot [NAME] senha [PASSWD]",
    "gui.blocklyText.tello.telloSetWIFI": "Modificar o Wi-Fi do Tello como um hotspot [NAME] senha [PASSWD]",
    "gui.blocklyText.tello.telloSetPitchRollYaw": "Defina a quantidade dos quatro bastões do controle remoto: rotação [ROLL] inclinação [PITCH] aceleração [STRENGTH] guinada [YAW]",
    "gui.blocklyText.tello.telloQueryWifiVersion": "A versão do Wi-Fi do módulo de extensão",
    "gui.blocklyText.tello.telloReadESP32Version": "A versão do firmware do módulo de expansão",
    "gui.blocklyText.tello.telloSSID": "O SSID do módulo de expansão",
    "gui.blocklyText.tello.telloLightLEDWithColor": "Cor do LED [COLOR]",
    "gui.blocklyText.tello.telloLightLEDWithColor_rgb": "Cor do LED R:[RGBR] G:[RGBG] B:[RGBB]",
    "gui.blocklyText.tello.telloBreathLEDWithColor": "Cor da luz de respiração do LED [COLOR] frequência [TIME]",
    "gui.blocklyText.tello.telloBreathLEDWithColor_rgb": "Luz de respiração do LED R:[RGBR] G:[RGBG] B:[RGBB] frequência:[TIME]",
    "gui.blocklyText.tello.telloFlickerLEDWithColor": "Cor do LED piscante 1[COLOR1] e cor 2[COLOR2] frequência [TIME]",
    "gui.blocklyText.tello.telloFlickerLEDWithColor_rgb": "LED piscante R1:[RGBR1] G1:[RGBG1] B1:[RGBB1] - R2:[RGBR2] G2:[RGBG2] B2:[RGBB2] frequência:[TIME]",
    "gui.blocklyText.tello.telloShowPattern": "Padrão de exibição [MARK]",
    "gui.blocklyText.tello.telloShowRollPattern": "Rolar direção de exibição do padrão [DIRECT] frequência [SPEED] padrão [MARK]",
    "gui.blocklyText.tello.telloDisplayText": "Exibir um único caractere [TEXT] cor [COLOR]",
    "gui.blocklyText.tello.telloDisplayRollText": "Rolar direção de exibição de texto [DIRECT] frequência [SPEED] texto [TEXT] cor [COLOR]",
    "gui.blocklyText.tello.telloShowPatternWhenStart": "Configurar o padrão de inicialização [MARK]",
    "gui.blocklyText.tello.telloResetPattern": "Restaurar o padrão de inicialização padrão",
    "gui.blocklyText.tello.telloSetLight": "Configurar o brilho da tela [NUM]",
    "gui.blocklyText.tello.telloReadTOF": "Ler TOF(mm)",
    "gui.blocklyText.tello.telloSendCMD": "Enviar comando personalizado [CMD]",
    "gui.blocklyText.tello.telloReceiveMsg": "Mensagem recebida [MSG]",
    "gui.blocklyText.tello.telloReceiveCustomNum": "Valor de resposta personalizado recebido",
    "gui.blocklyText.tello.telloSendDirective": "Enviar uma mensagem clara [CMD]",
    "videoSensing.off": "desligado",
    "videoSensing.on": "ligado",
    "gui.blocklyText.tello.telloRollText_up": "Cima",
    "gui.blocklyText.tello.telloRollText_down": "Baixo",
    "gui.blocklyText.tello.telloRollText_left": "Esquerda",
    "gui.blocklyText.tello.telloRollText_right": "Direita",
    "gui.blocklyText.romeo.open": "Ligar",
    "gui.blocklyText.romeo.close": "Desligar",
    "gui.blocklyText.tello.direction_blow": "Vista Inferior",
    "gui.blocklyText.tello.direction_front": "Vista Frontal",
    "gui.blocklyText.tello.direction_all": "Todos",
    "gui.blocklyText.tello.midfastest": "m-1",
    "gui.blocklyText.tello.midlatest": "m-2",
    "gui.blocklyText.tello.telloRollForward": "para frente (f)",
    "gui.blocklyText.tello.telloRollBack": "para trás (b)",
    "gui.blocklyText.tello.telloRollLeft": "para a esquerda (l)",
    "gui.blocklyText.tello.telloRollRight": "para a direita (r)",
    "gui.extension.tello.name": "RoboMaster TT (individual)"
  },
  "ro": {
    "gui.blocklyText.tello.telloVideoToggle": "Comută video Tello [VIDEO_STATE]",
    "gui.blocklyText.tello.startPaddle": "Intră în modul elice",
    "gui.blocklyText.tello.stopPaddle": "Ieși din modul elice",
    "gui.blocklyText.tello.telloTakeOff": "Decolează",
    "gui.blocklyText.tello.telloThrowAway": "Aruncă în 5 secunde",
    "gui.blocklyText.tello.telloLanding": "Aterizează",
    "gui.blocklyText.tello.telloRise": "Zboară în sus [NUMS]cm",
    "gui.blocklyText.tello.telloDown": "Zboară în jos [NUMS]cm",
    "gui.blocklyText.tello.telloTurnLeft": "Zboară la stânga [NUMS]cm",
    "gui.blocklyText.tello.telloTurnRight": "Zboară la dreapta [NUMS]cm",
    "gui.blocklyText.tello.telloGoahead": "Zboară înainte [NUMS]cm",
    "gui.blocklyText.tello.telloBack": "Zboară înapoi [NUMS]cm",
    "gui.blocklyText.tello.telloClockwiseRotation": "Rotește [NUMS] grade în sens orar",
    "gui.blocklyText.tello.telloCounterclockwiseSelection": "Rotește [NUMS] grade în sens antiorar",
    "gui.blocklyText.tello.telloRoll": "Flip [ROLL]",
    "gui.blocklyText.tello.telloSpeed": "Setează viteza la [NUMS]cm/s",
    "gui.blocklyText.tello.telloFlyToXY": "Zboară (relativ față de aeronavă) x[X]cm y[Y]cm z[Z]cm viteză [SPEED]cm/s",
    "gui.blocklyText.tello.telloFlyCurve": "Zboară curbă warp x1[X1]cm y1[Y1]cm z1[Z1]cm și x2[X2]cm y2[Y2]cm z2[Z2]cm viteză [SPEED] cm/s",
    "gui.blocklyText.tello.telloStopEmerygency": "Oprire de urgență",
    "gui.blocklyText.tello.telloStopAndHover": "Oprește mișcarea și planează",
    "gui.blocklyText.tello.telloGetHeight": "Înălțime relativă (cm)",
    "gui.blocklyText.tello.telloBarometer": "Înălțime barometrică (m)",
    "gui.blocklyText.tello.telloTofDistance": "Înălțime TOF (cm)",
    "gui.blocklyText.tello.telloTempMin": "Temperatura minimă a plăcii de bază (°C)",
    "gui.blocklyText.tello.telloTempMax": "Temperatura maximă a plăcii de bază (°C)",
    "gui.blocklyText.tello.TelloAttitudePitch": "Unghi de atitudine axă pitch (°)",
    "gui.blocklyText.tello.TelloAttitudeRoll": "Unghi de atitudine axă roll (°)",
    "gui.blocklyText.tello.TelloAttitudeYaw": "Unghi de atitudine axă yaw (°)",
    "gui.blocklyText.tello.telloAccelerationX": "Accelerația pe axa X (0.001g)",
    "gui.blocklyText.tello.telloAccelerationY": "Accelerația pe axa Y (0.001g)",
    "gui.blocklyText.tello.telloAccelerationZ": "Accelerația pe axa Z (0.001g)",
    "gui.blocklyText.tello.telloSpeedX": "Viteza pe axa X (cm/s)",
    "gui.blocklyText.tello.telloSpeedY": "Viteza pe axa Y (cm/s)",
    "gui.blocklyText.tello.telloSpeedZ": "Viteza pe axa Z (cm/s)",
    "gui.blocklyText.tello.telloPower": "Nivelul de încărcare a bateriei (%)",
    "gui.blocklyText.tello.telloToggleMon": "[TOGGLE] Detectare card provocare",
    "gui.blocklyText.tello.telloSetMDireaction": "Setează poziția de detectare [POSITION]",
    "gui.blocklyText.tello.telloFlyToMissionPad": "Zboară la MissionPad x[X]cm y[Y]cm z[Z]cm cu viteză [SPEED] cm/s Mid [MID]",
    "gui.blocklyText.tello.TelloFlyCurveMissionPad": "Zboară arc linie sub cardul provocare x1[X1]cm y1[Y1]cm z1[Z1]cm și x2[X2]cm y2[Y2]cm z2[Z2]cm viteză [SPEED]cm/s Mid[MID]",
    "gui.blocklyText.tello.telloJumpInMissionPad": "Sari de-a lungul cardului provocare x[X]cm y[Y]cm z[Z]cm viteză [SPEED]cm/s yaw [YAW] grade de la Mid1 [MID1] la Mid2 [MID2]",
    "gui.blocklyText.tello.telloRotateWithYaw": "Aeronava se rotește la unghiul [YAW] relativ la cardul provocare [MID]",
    "gui.blocklyText.tello.MissionPad": "Număr Card Provocare",
    "gui.blocklyText.tello.mid": "Card Provocare",
    "gui.blocklyText.tello.telloCommandResponse": "Răspunde la comandă",
    "gui.blocklyText.tello.telloQuerySpeed": "Viteză curentă",
    "gui.blocklyText.tello.telloTime": "Timp de funcționare motor (s)",
    "gui.blocklyText.tello.telloWIFISign": "SNR Wi-Fi",
    "gui.blocklyText.tello.telloSDKVersion": "Versiune Tello SDK",
    "gui.blocklyText.tello.telloSN": "Cod SN Tello",
    "gui.blocklyText.tello.telloQueryHardwareVersion": "Obține versiunea hardware",
    "gui.blocklyText.tello.telloQueryTelloVersion": "Versiune firmware Tello",
    "gui.blocklyText.tello.telloQueryBatActive": "Interogare nivel baterie Tello",
    "gui.blocklyText.tello.telloToggleGroup": "Comută în modul stație, conectează-te la hotspot-ul [NAME] parola [PASSWD]",
    "gui.blocklyText.tello.telloSetWIFI": "Modifică Wi-Fi-ul Tello ca hotspot [NAME] parola [PASSWD]",
    "gui.blocklyText.tello.telloSetPitchRollYaw": "Setează cantitatea de stick-uri pe patru canale ale telecomenzii: roll [ROLL] pitch [PITCH] throttle [STRENGTH] yaw [YAW]",
    "gui.blocklyText.tello.telloQueryWifiVersion": "Versiunea Wi-Fi a modulului de extensie",
    "gui.blocklyText.tello.telloReadESP32Version": "Versiunea firmware a modulului de expansiune",
    "gui.blocklyText.tello.telloSSID": "SSID-ul modulului de expansiune",
    "gui.blocklyText.tello.telloLightLEDWithColor": "Culoare LED[COLOR]",
    "gui.blocklyText.tello.telloLightLEDWithColor_rgb": "Culoare LED R:[RGBR] G:[RGBG] B:[RGBB]",
    "gui.blocklyText.tello.telloBreathLEDWithColor": "LED respirație culoare [COLOR] frecvență [TIME](Hz)",
    "gui.blocklyText.tello.telloBreathLEDWithColor_rgb": "LED respirație R:[RGBR] G:[RGBG] B:[RGBB] frecvență:[TIME](Hz)",
    "gui.blocklyText.tello.telloFlickerLEDWithColor": "LED clipește culoare 1[COLOR1] și culoare 2[COLOR2] frecvență [TIME](Hz)",
    "gui.blocklyText.tello.telloFlickerLEDWithColor_rgb": "LED clipire R1:[RGBR1] G1:[RGBG1] B1:[RGBB1] - R2:[RGBR2] G2:[RGBG2] B2:[RGBB2] frecvență:[TIME](Hz)",
    "gui.blocklyText.tello.telloShowPattern": "Afișează model [MARK]",
    "gui.blocklyText.tello.telloShowRollPattern": "Derulare afișare model direcție [DIRECT] frecvență [SPEED] model [MARK]",
    "gui.blocklyText.tello.telloDisplayText": "Afișează un singur caracter [TEXT] culoare [COLOR]",
    "gui.blocklyText.tello.telloDisplayRollText": "Derulează afișare text direcție [DIRECT] frecvență [SPEED] text [TEXT] culoare [COLOR]",
    "gui.blocklyText.tello.telloShowPatternWhenStart": "Setează modelul de pornire [MARK]",
    "gui.blocklyText.tello.telloResetPattern": "Restaurează modelul de pornire implicit",
    "gui.blocklyText.tello.telloSetLight": "Setează luminozitatea ecranului [NUM]",
    "gui.blocklyText.tello.telloReadTOF": "Citește TOF (mm)",
    "gui.blocklyText.tello.telloSendCMD": "Trimite comandă personalizată [CMD]",
    "gui.blocklyText.tello.telloReceiveMsg": "Mesaj șir primit [MSG]",
    "gui.blocklyText.tello.telloReceiveCustomNum": "Valoare răspuns personalizat primită",
    "gui.blocklyText.tello.telloSendDirective": "Trimite un mesaj în clar [CMD]",
    "videoSensing.off": "oprit",
    "videoSensing.on": "pornit",
    "gui.blocklyText.tello.telloRollText_up": "Sus",
    "gui.blocklyText.tello.telloRollText_down": "Jos",
    "gui.blocklyText.tello.telloRollText_left": "Stânga",
    "gui.blocklyText.tello.telloRollText_right": "Dreapta",
    "gui.blocklyText.romeo.open": "Pornește",
    "gui.blocklyText.romeo.close": "Oprește",
    "gui.blocklyText.tello.direction_blow": "Vizualizare jos",
    "gui.blocklyText.tello.direction_front": "Vizualizare față",
    "gui.blocklyText.tello.direction_all": "Toate",
    "gui.blocklyText.tello.midfastest": "m-1",
    "gui.blocklyText.tello.midlatest": "m-2",
    "gui.blocklyText.tello.telloRollForward": "înainte(f)",
    "gui.blocklyText.tello.telloRollBack": "înapoi(b)",
    "gui.blocklyText.tello.telloRollLeft": "stânga(l)",
    "gui.blocklyText.tello.telloRollRight": "dreapta(r)",
    "gui.extension.tello.name": "RoboMaster TT (singur)"
  },
  "ru": {
    "videoSensing.off": "выключить",
    "videoSensing.on": "включить",
    "gui.extension.tello.name": "RoboMaster TT (одиночный)",
    "gui.blocklyText.tello.telloVideoToggle": "включить видео Tello [VIDEO_STATE]",
    "gui.blocklyText.tello.startPaddle": "Вход в режим пропеллера",
    "gui.blocklyText.tello.stopPaddle": "Выход из режима пропеллера",
    "gui.blocklyText.tello.telloTakeOff": "взлет",
    "gui.blocklyText.tello.telloThrowAway": "Выбросить через 5 секунд",
    "gui.blocklyText.tello.telloLanding": "посадка",
    "gui.blocklyText.tello.telloRise": "взлететь на [NUMS]см вверх",
    "gui.blocklyText.tello.telloDown": "опуститься на [NUMS]см вниз",
    "gui.blocklyText.tello.telloTurnLeft": "лететь влево на [NUMS]см",
    "gui.blocklyText.tello.telloTurnRight": "лететь вправо на [NUMS]см",
    "gui.blocklyText.tello.telloGoahead": "лететь вперед на [NUMS]см",
    "gui.blocklyText.tello.telloBack": "лететь назад на [NUMS]см",
    "gui.blocklyText.tello.telloClockwiseRotation": "повернуться [NUMS] градусов по часовой стрелке",
    "gui.blocklyText.tello.telloCounterclockwiseSelection": "повернуться [NUMS] градусов против часовой стрелки",
    "gui.blocklyText.tello.telloRoll": "переворот [ROLL]",
    "gui.blocklyText.tello.telloSpeed": "установить скорость [NUMS]см/с",
    "gui.blocklyText.tello.telloFlyToXY": "Полет (относительно самолета) x[X]см y[Y]см z[Z]см скорость [SPEED]см/с",
    "gui.blocklyText.tello.telloFlyCurve": "Летящая кривая деформация x1[X1]см y1[Y1]см z1[Z1]см и x2[X2]см y2[Y2]см z2[Z2]см Скорость [SPEED] см/с",
    "gui.blocklyText.tello.telloStopEmerygency": "Экстренная остановка",
    "gui.blocklyText.tello.telloStopAndHover": "Остановить движение и зависнуть",
    "gui.blocklyText.tello.telloGetHeight": "Относительная высота (см)",
    "gui.blocklyText.tello.telloBarometer": "Высота барометра (м)",
    "gui.blocklyText.tello.telloTofDistance": "Высота TOF (см)",
    "gui.blocklyText.tello.telloTempMin": "Минимальная температура материнской платы (°C)",
    "gui.blocklyText.tello.telloTempMax": "Максимальная температура материнской платы (°C)",
    "gui.blocklyText.tello.TelloAttitudePitch": "Угол атаки по оси тангажа (°)",
    "gui.blocklyText.tello.TelloAttitudeRoll": "Угол атаки по оси крена (°)",
    "gui.blocklyText.tello.TelloAttitudeYaw": "Угол атаки по оси поворота (°)",
    "gui.blocklyText.tello.telloAccelerationX": "Ускорение по оси X (0.001g)",
    "gui.blocklyText.tello.telloAccelerationY": "Ускорение по оси Y (0.001g)",
    "gui.blocklyText.tello.telloAccelerationZ": "Ускорение по оси Z (0.001g)",
    "gui.blocklyText.tello.telloSpeedX": "Скорость по оси X (см/с)",
    "gui.blocklyText.tello.telloSpeedY": "Скорость по оси Y (см/с)",
    "gui.blocklyText.tello.telloSpeedZ": "Скорость по оси Z (см/с)",
    "gui.blocklyText.tello.telloPower": "заряд?",
    "gui.blocklyText.tello.telloToggleMon": "[TOGGLE] Обнаружение карточки вызова",
    "gui.blocklyText.tello.telloSetMDireaction": "Установить позицию обнаружения [POSITION]",
    "gui.blocklyText.tello.telloFlyToMissionPad": "полет к MissionPad x[X]см y[Y]см z[Z]см со [SPEED] см/с Mid [MID]",
    "gui.blocklyText.tello.TelloFlyCurveMissionPad": "Летящая дуга под карточкой вызова x1[X1]см y1[Y1]см z1[Z1]см и x2[X2]см y2[Y2]см z2[Z2]см скорость [SPEED]см/с Mid[MID]",
    "gui.blocklyText.tello.telloJumpInMissionPad": "Прыжок по карточке вызова x[X]см y[Y]см z[Z]см скорость [SPEED]см/с курс [YAW] градусов от Mid1 [MID1] до Mid2 [MID2]",
    "gui.blocklyText.tello.telloRotateWithYaw": "Самолет вращается под углом [YAW] относительно карточки вызова [MID]",
    "gui.blocklyText.tello.MissionPad": "Номер карточки вызова",
    "gui.blocklyText.tello.mid": "Карточка вызова",
    "gui.blocklyText.tello.telloCommandResponse": "Ответ на команду",
    "gui.blocklyText.tello.telloQuerySpeed": "Текущая скорость",
    "gui.blocklyText.tello.telloTime": "Время работы двигателя (с)",
    "gui.blocklyText.tello.telloWIFISign": "Wi-Fi SNR",
    "gui.blocklyText.tello.telloSDKVersion": "Tello SDK Версия",
    "gui.blocklyText.tello.telloSN": "Tello SN Код",
    "gui.blocklyText.tello.telloQueryHardwareVersion": "Получить аппаратную версию",
    "gui.blocklyText.tello.telloQueryTelloVersion": "Версия прошивки Tello",
    "gui.blocklyText.tello.telloQueryBatActive": "Запрос уровня заряда батареи Tello",
    "gui.blocklyText.tello.telloToggleGroup": "Переключиться на режим станции, подключиться к точке доступа [NAME] пароль [PASSWD]",
    "gui.blocklyText.tello.telloSetWIFI": "Изменить Wi-Fi Tello на точку доступа [NAME] пароль [PASSWD]",
    "gui.blocklyText.tello.telloSetPitchRollYaw": "Установить величину четырех каналов стиков пульта дистанционного управления: крен [ROLL] тангаж [PITCH] дроссель [STRENGTH] курс [YAW]",
    "gui.blocklyText.tello.telloQueryWifiVersion": "Версия Wi-Fi расширительного модуля",
    "gui.blocklyText.tello.telloReadESP32Version": "версия прошивки модуля расширения",
    "gui.blocklyText.tello.telloSSID": "SSID модуля расширения",
    "gui.blocklyText.tello.telloLightLEDWithColor": "LED цвет[COLOR]",
    "gui.blocklyText.tello.telloLightLEDWithColor_rgb": "LED цвет R:[RGBR] G:[RGBG] B:[RGBB]",
    "gui.blocklyText.tello.telloBreathLEDWithColor": "Цвет светодиода дышащий свет [COLOR] частота [TIME](Гц)",
    "gui.blocklyText.tello.telloBreathLEDWithColor_rgb": "Цвет светодиода дышащий свет R:[RGBR] G:[RGBG] B:[RGBB] частота: [TIME](Гц)",
    "gui.blocklyText.tello.telloFlickerLEDWithColor": "LED мигает цвет 1[COLOR1] и цвет 2[COLOR2] частота [TIME](Гц)",
    "gui.blocklyText.tello.telloFlickerLEDWithColor_rgb": "LED мигает R1:[RGBR1] G1:[RGBG1] B1:[RGBB1] - R2:[RGBR2] G2:[RGBG2] B2:[RGBB2] частота: [TIME](Гц)",
    "gui.blocklyText.tello.telloShowPattern": "Отобразить узор [MARK]",
    "gui.blocklyText.tello.telloShowRollPattern": "Отобразить прокрутку узора в направлении [DIRECT] частота [SPEED] узор [MARK]",
    "gui.blocklyText.tello.telloDisplayText": "Отобразить один символ [TEXT] цвет [COLOR]",
    "gui.blocklyText.tello.telloDisplayRollText": "Прокрутка текста в направлении [DIRECT] частота [SPEED] текст [TEXT] цвет [COLOR]",
    "gui.blocklyText.tello.telloShowPatternWhenStart": "Установить узор загрузки [MARK]",
    "gui.blocklyText.tello.telloResetPattern": "Восстановить стандартный режим загрузки",
    "gui.blocklyText.tello.telloSetLight": "Установить яркость экрана [NUM]",
    "gui.blocklyText.tello.telloReadTOF": "Чтение TOF (мм)",
    "gui.blocklyText.tello.telloSendCMD": "Отправить пользовательскую команду [CMD]",
    "gui.blocklyText.tello.telloReceiveMsg": "Полученное строковое сообщение [MSG]",
    "gui.blocklyText.tello.telloReceiveCustomNum": "Получено значение ответа на заказ",
    "gui.blocklyText.tello.telloSendDirective": "Отправить четкое сообщение [CMD]",
    "gui.blocklyText.tello.telloRollText_up": "Вверх",
    "gui.blocklyText.tello.telloRollText_down": "Вниз",
    "gui.blocklyText.tello.telloRollText_left": "Налево",
    "gui.blocklyText.tello.telloRollText_right": "Направо",
    "gui.blocklyText.romeo.open": "Включить",
    "gui.blocklyText.romeo.close": "Выключить",
    "gui.blocklyText.tello.direction_blow": "Вид сверху",
    "gui.blocklyText.tello.direction_front": "Передний вид",
    "gui.blocklyText.tello.direction_all": "Все",
    "gui.blocklyText.tello.midfastest": "m-1",
    "gui.blocklyText.tello.midlatest": "m-2",
    "gui.blocklyText.tello.telloRollForward": "вперед (f)",
    "gui.blocklyText.tello.telloRollBack": "назад (b)",
    "gui.blocklyText.tello.telloRollLeft": "влево (l)",
    "gui.blocklyText.tello.telloRollRight": "вправо (r)"
  },
  "sr": {
    "videoSensing.off": "искључено",
    "videoSensing.on": "укључено"
  },
  "sk": {
    "videoSensing.off": "vypni",
    "videoSensing.on": "zapni"
  },
  "sl": {
    "videoSensing.off": "izključi",
    "videoSensing.on": "vključi"
  },
  "fi": {
    "videoSensing.off": "pois",
    "videoSensing.on": "päälle"
  },
  "sv": {
    "videoSensing.off": "av",
    "videoSensing.on": "på"
  },
  "vi": {
    "videoSensing.off": "tắt",
    "videoSensing.on": "bật"
  },
  "tr": {
    "videoSensing.off": "kapat",
    "videoSensing.on": "aç",
    "gui.blocklyText.romeo.open": "Aç",
    "gui.blocklyText.romeo.close": "Kapat"
  },
  "uk": {
    "gui.blocklyText.tello.telloVideoToggle": "перемкнути відео Tello [VIDEO_STATE]",
    "gui.blocklyText.tello.startPaddle": "Увійти в режим пропелерів",
    "gui.blocklyText.tello.stopPaddle": "Вийти з режиму пропелерів",
    "gui.blocklyText.tello.telloTakeOff": "злетіти",
    "gui.blocklyText.tello.telloThrowAway": "Кидок через 5 секунд",
    "gui.blocklyText.tello.telloLanding": "приземлитися",
    "gui.blocklyText.tello.telloRise": "піднятися на [NUMS] см",
    "gui.blocklyText.tello.telloDown": "опуститися на [NUMS] см",
    "gui.blocklyText.tello.telloTurnLeft": "летіти ліворуч [NUMS] см",
    "gui.blocklyText.tello.telloTurnRight": "летіти праворуч [NUMS] см",
    "gui.blocklyText.tello.telloGoahead": "летіти вперед [NUMS] см",
    "gui.blocklyText.tello.telloBack": "летіти назад [NUMS] см",
    "gui.blocklyText.tello.telloClockwiseRotation": "повернути за годинниковою стрілкою на [NUMS] градусів",
    "gui.blocklyText.tello.telloCounterclockwiseSelection": "повернути проти годинникової стрілки на [NUMS] градусів",
    "gui.blocklyText.tello.telloRoll": "переворот [ROLL]",
    "gui.blocklyText.tello.telloSpeed": "встановити швидкість [NUMS] см/с",
    "gui.blocklyText.tello.telloFlyToXY": "Летіти (відносно літака) x[X] см y[Y] см z[Z] см зі швидкістю [SPEED] см/с",
    "gui.blocklyText.tello.telloFlyCurve": "Летіти по кривій через x1[X1] см y1[Y1] см z1[Z1] см і x2[X2] см y2[Y2] см z2[Z2] см зі швидкістю [SPEED] см/с",
    "gui.blocklyText.tello.telloStopEmerygency": "Аварійна зупинка",
    "gui.blocklyText.tello.telloStopAndHover": "Зупинити рух і зависнути",
    "gui.blocklyText.tello.telloGetHeight": "Відносна висота (см)",
    "gui.blocklyText.tello.telloBarometer": "Висота за барометром (м)",
    "gui.blocklyText.tello.telloTofDistance": "Висота TOF (см)",
    "gui.blocklyText.tello.telloTempMin": "Мінімальна температура материнської плати (°C)",
    "gui.blocklyText.tello.telloTempMax": "Максимальна температура материнської плати (°C)",
    "gui.blocklyText.tello.TelloAttitudePitch": "Кут тангажу (°)",
    "gui.blocklyText.tello.TelloAttitudeRoll": "Кут крену (°)",
    "gui.blocklyText.tello.TelloAttitudeYaw": "Кут рискання (°)",
    "gui.blocklyText.tello.telloAccelerationX": "Прискорення по осі X (0.001g)",
    "gui.blocklyText.tello.telloAccelerationY": "Прискорення по осі Y (0.001g)",
    "gui.blocklyText.tello.telloAccelerationZ": "Прискорення по осі Z (0.001g)",
    "gui.blocklyText.tello.telloSpeedX": "Швидкість по осі X (см/с)",
    "gui.blocklyText.tello.telloSpeedY": "Швидкість по осі Y (см/с)",
    "gui.blocklyText.tello.telloSpeedZ": "Швидкість по осі Z (см/с)",
    "gui.blocklyText.tello.telloPower": "Рівень заряду батареї (%)",
    "gui.blocklyText.tello.telloToggleMon": "[TOGGLE] Виявлення челендж-карток",
    "gui.blocklyText.tello.telloSetMDireaction": "Встановити позицію виявлення [POSITION]",
    "gui.blocklyText.tello.telloFlyToMissionPad": "летіти до MissionPad x[X] см y[Y] см z[Z] см зі швидкістю [SPEED] см/с Mid [MID]",
    "gui.blocklyText.tello.TelloFlyCurveMissionPad": "Летіти по дузі під челендж-карткою x1[X1] см y1[Y1] см z1[Z1] см і x2[X2] см y2[Y2] см z2[Z2] см зі швидкістю [SPEED] см/с Mid[MID]",
    "gui.blocklyText.tello.telloJumpInMissionPad": "Стрибнути вздовж челендж-картки x[X] см y[Y] см z[Z] см зі швидкістю [SPEED] см/с рискання [YAW] градусів від Mid1 [MID1] до Mid2 [MID2]",
    "gui.blocklyText.tello.telloRotateWithYaw": "Літак повертається на кут [YAW] відносно челендж-картки [MID]",
    "gui.blocklyText.tello.MissionPad": "Номер челендж-картки",
    "gui.blocklyText.tello.mid": "Челендж-картка",
    "gui.blocklyText.tello.telloCommandResponse": "Відповідь на команду",
    "gui.blocklyText.tello.telloQuerySpeed": "Поточна швидкість",
    "gui.blocklyText.tello.telloTime": "Час роботи двигуна (с)",
    "gui.blocklyText.tello.telloWIFISign": "Wi-Fi SNR",
    "gui.blocklyText.tello.telloSDKVersion": "Версія Tello SDK",
    "gui.blocklyText.tello.telloSN": "Серійний номер Tello",
    "gui.blocklyText.tello.telloQueryHardwareVersion": "Отримати версію апаратного забезпечення",
    "gui.blocklyText.tello.telloQueryTelloVersion": "Версія прошивки Tello",
    "gui.blocklyText.tello.telloQueryBatActive": "Запитати рівень заряду Tello",
    "gui.blocklyText.tello.telloToggleGroup": "Перемкнутися в режим станції, підключитися до точки доступу [NAME] пароль [PASSWD]",
    "gui.blocklyText.tello.telloSetWIFI": "Змінити Wi-Fi Tello як точку доступу [NAME] пароль [PASSWD]",
    "gui.blocklyText.tello.telloSetPitchRollYaw": "Встановити величини чотирьох каналів пульта: крен [ROLL] тангаж [PITCH] газ [STRENGTH] рискання [YAW]",
    "gui.blocklyText.tello.telloQueryWifiVersion": "Версія Wi-Fi модуля розширення",
    "gui.blocklyText.tello.telloReadESP32Version": "Версія прошивки модуля розширення",
    "gui.blocklyText.tello.telloSSID": "SSID модуля розширення",
    "gui.blocklyText.tello.telloLightLEDWithColor": "Колір LED [COLOR]",
    "gui.blocklyText.tello.telloLightLEDWithColor_rgb": "Колір LED R:[RGBR] G:[RGBG] B:[RGBB]",
    "gui.blocklyText.tello.telloBreathLEDWithColor": "Дихальний світлодіод: колір [COLOR] частота [TIME](Hz)",
    "gui.blocklyText.tello.telloBreathLEDWithColor_rgb": "Дихальний світлодіод R:[RGBR] G:[RGBG] B:[RGBB] частота:[TIME](Hz)",
    "gui.blocklyText.tello.telloFlickerLEDWithColor": "Блимання LED: колір 1 [COLOR1] та колір 2 [COLOR2] частота [TIME](Hz)",
    "gui.blocklyText.tello.telloFlickerLEDWithColor_rgb": "Блимання LED R1:[RGBR1] G1:[RGBG1] B1:[RGBB1] - R2:[RGBR2] G2:[RGBG2] B2:[RGBB2] частота:[TIME](Hz)",
    "gui.blocklyText.tello.telloShowPattern": "Відобразити візерунок [MARK]",
    "gui.blocklyText.tello.telloShowRollPattern": "Прокрутка візерунка: напрямок [DIRECT] частота [SPEED] візерунок [MARK]",
    "gui.blocklyText.tello.telloDisplayText": "Відобразити один символ [TEXT] колір [COLOR]",
    "gui.blocklyText.tello.telloDisplayRollText": "Прокрутка тексту: напрямок [DIRECT] частота [SPEED] текст [TEXT] колір [COLOR]",
    "gui.blocklyText.tello.telloShowPatternWhenStart": "Встановити візерунок завантаження [MARK]",
    "gui.blocklyText.tello.telloResetPattern": "Відновити стандартний візерунок завантаження",
    "gui.blocklyText.tello.telloSetLight": "Встановити яскравість екрана [NUM]",
    "gui.blocklyText.tello.telloReadTOF": "Зчитати TOF (мм)",
    "gui.blocklyText.tello.telloSendCMD": "Надіслати власну команду [CMD]",
    "gui.blocklyText.tello.telloReceiveMsg": "Отримано рядкове повідомлення [MSG]",
    "gui.blocklyText.tello.telloReceiveCustomNum": "Отримано власне значення відповіді",
    "gui.blocklyText.tello.telloSendDirective": "Надіслати відкрите повідомлення [CMD]",
    "videoSensing.off": "Вимк",
    "videoSensing.on": "Увімкн",
    "gui.blocklyText.tello.telloRollText_up": "Вверх",
    "gui.blocklyText.tello.telloRollText_down": "Вниз",
    "gui.blocklyText.tello.telloRollText_left": "Вліво",
    "gui.blocklyText.tello.telloRollText_right": "Вправо",
    "gui.blocklyText.romeo.open": "Увімкнути",
    "gui.blocklyText.romeo.close": "Вимкнути",
    "gui.blocklyText.tello.direction_blow": "Вигляд знизу",
    "gui.blocklyText.tello.direction_front": "Вигляд спереду",
    "gui.blocklyText.tello.direction_all": "Всі",
    "gui.blocklyText.tello.midfastest": "m-1",
    "gui.blocklyText.tello.midlatest": "m-2",
    "gui.blocklyText.tello.telloRollForward": "вперед (f)",
    "gui.blocklyText.tello.telloRollBack": "назад (b)",
    "gui.blocklyText.tello.telloRollLeft": "ліворуч (l)",
    "gui.blocklyText.tello.telloRollRight": "праворуч (r)",
    "gui.extension.tello.name": "RoboMaster TT (одиночний)"
  },
  "zh-cn": {
    "gui.blocklyText.tello.telloVideoToggle": "[VIDEO_STATE] Tello 摄像头",
    "gui.blocklyText.tello.startPaddle": "进入起桨模式",
    "gui.blocklyText.tello.stopPaddle": "退出起桨模式",
    "gui.blocklyText.tello.telloTakeOff": "起飞",
    "gui.blocklyText.tello.telloThrowAway": "5秒内抛飞",
    "gui.blocklyText.tello.telloLanding": "降落",
    "gui.blocklyText.tello.telloRise": "上升 [NUMS]cm",
    "gui.blocklyText.tello.telloDown": "下降 [NUMS]cm",
    "gui.blocklyText.tello.telloTurnLeft": "向左飞 [NUMS]cm",
    "gui.blocklyText.tello.telloTurnRight": "向右飞 [NUMS]cm",
    "gui.blocklyText.tello.telloGoahead": "向前飞 [NUMS]cm",
    "gui.blocklyText.tello.telloBack": "向后飞 [NUMS]cm",
    "gui.blocklyText.tello.telloClockwiseRotation": "顺时针旋转 [NUMS]度",
    "gui.blocklyText.tello.telloCounterclockwiseSelection": "逆时针旋转 [NUMS]度",
    "gui.blocklyText.tello.telloRoll": "翻滚[ROLL] ",
    "gui.blocklyText.tello.telloSpeed": "设置速度为 [NUMS]cm/s",
    "gui.blocklyText.tello.telloFlyToXY": "飞往(相对于飞机的) x[X]cm y[Y]cm z[Z]cm 速度[SPEED]cm/s",
    "gui.blocklyText.tello.telloFlyCurve": "飞弧线经 x1[X1]cm y1[Y1]cm z1[Z1]cm 和 x2[X2]cm y2[Y2]cm z2[Z2]cm 速度[SPEED]cm/s",
    "gui.blocklyText.tello.telloStopEmerygency": "紧急停机",
    "gui.blocklyText.tello.telloStopAndHover": "停止运动并悬停",
    "gui.blocklyText.tello.telloGetHeight": "相对高度(cm)",
    "gui.blocklyText.tello.telloBarometer": "气压计高度(m)",
    "gui.blocklyText.tello.telloTofDistance": "TOF高度(cm)",
    "gui.blocklyText.tello.telloTempMin": "主板最低温度(°C)",
    "gui.blocklyText.tello.telloTempMax": "主板最高温度(°C)",
    "gui.blocklyText.tello.TelloAttitudePitch": "俯仰轴姿态角(°)",
    "gui.blocklyText.tello.TelloAttitudeRoll": "横滚轴姿态角(°)",
    "gui.blocklyText.tello.TelloAttitudeYaw": "平移轴姿态角(°)",
    "gui.blocklyText.tello.telloAccelerationX": "X轴加速度(0.001g)",
    "gui.blocklyText.tello.telloAccelerationY": "Y轴加速度(0.001g)",
    "gui.blocklyText.tello.telloAccelerationZ": "Z轴加速度(0.001g)",
    "gui.blocklyText.tello.telloSpeedX": "X轴速度(cm/s)",
    "gui.blocklyText.tello.telloSpeedY": "Y轴速度(cm/s)",
    "gui.blocklyText.tello.telloSpeedZ": "Z轴速度(cm/s)",
    "gui.blocklyText.tello.telloPower": "电池电量( %)",
    "gui.blocklyText.tello.telloToggleMon": "[TOGGLE]挑战卡探测",
    "gui.blocklyText.tello.telloSetMDireaction": "设置探测位置[POSITION]",
    "gui.blocklyText.tello.telloFlyToMissionPad": "飞往挑战卡的 x[X]cm y[Y]cm z[Z]cm 速度[SPEED]cm/s Mid[MID]",
    "gui.blocklyText.tello.TelloFlyCurveMissionPad": "飞弧线经挑战卡下 x1[X1]cm y1[Y1]cm z1[Z1]cm 和 x2[X2]cm y2[Y2]cm z2[Z2]cm 速度[SPEED]cm/s Mid[MID]",
    "gui.blocklyText.tello.telloJumpInMissionPad": "跳跃沿挑战卡 x[X]cm y[Y]cm z[Z]cm 速度 [SPEED]cm/s 偏航 [YAW] 度 从 Mid1 [MID1] 到 Mid2 [MID2]",
    "gui.blocklyText.tello.telloRotateWithYaw": "飞机相对挑战卡[MID]旋转至[YAW]角度",
    "gui.blocklyText.tello.MissionPad": "挑战卡编号",
    "gui.blocklyText.tello.mid": "挑战卡",
    "gui.blocklyText.tello.telloCommandResponse": "回复指令",
    "gui.blocklyText.tello.telloQuerySpeed": "当前速度",
    "gui.blocklyText.tello.telloTime": "电机运行时间(s)",
    "gui.blocklyText.tello.telloWIFISign": "Wi-Fi信噪比",
    "gui.blocklyText.tello.telloSDKVersion": "Tello SDK版本",
    "gui.blocklyText.tello.telloSN": "Tello SN码",
    "gui.blocklyText.tello.telloQueryHardwareVersion": "获取硬件版本",
    "gui.blocklyText.tello.telloQueryTelloVersion": "Tello固件版本",
    "gui.blocklyText.tello.telloQueryBatActive": "Tello 查询电池电量",
    "gui.blocklyText.tello.telloToggleGroup": "切换为station模式，连入热点[NAME] 密码[PASSWD]",
    "gui.blocklyText.tello.telloSetWIFI": "修改Tello的Wi-Fi为热点[NAME] 密码[PASSWD]",
    "gui.blocklyText.tello.telloSetPitchRollYaw": "设置遥控器四个通道杆量 横滚[ROLL] 俯仰[PITCH] 油门[STRENGTH] 偏航[YAW]",
    "gui.blocklyText.tello.telloQueryWifiVersion": "扩展模块Wi-Fi版本",
    "gui.blocklyText.tello.telloReadESP32Version": "扩展模块固件版本",
    "gui.blocklyText.tello.telloSSID": "扩展模块SSID",
    "gui.blocklyText.tello.telloLightLEDWithColor": "LED颜色[COLOR]",
    "gui.blocklyText.tello.telloLightLEDWithColor_rgb": "LED颜色 红:[RGBR] 绿:[RGBG] 蓝:[RGBB]",
    "gui.blocklyText.tello.telloBreathLEDWithColor": "LED呼吸灯 颜色[COLOR]频率[TIME](Hz)",
    "gui.blocklyText.tello.telloBreathLEDWithColor_rgb": "LED呼吸灯 红:[RGBR] 绿:[RGBG]  蓝:[RGBB] 频率:[TIME](Hz)",
    "gui.blocklyText.tello.telloFlickerLEDWithColor": "LED闪烁 颜色1[COLOR1]和颜色2[COLOR2]频率[TIME](Hz)",
    "gui.blocklyText.tello.telloFlickerLEDWithColor_rgb": "LED闪烁 红1:[RGBR1] 绿1:[RGBG1] 蓝1:[RGBB1] - 红2:[RGBR2] 绿2:[RGBG2] 蓝2:[RGBB2] 频率:[TIME](Hz)",
    "gui.blocklyText.tello.telloShowPattern": "显示图案[MARK]",
    "gui.blocklyText.tello.telloShowRollPattern": "滚动显示图案 方向[DIRECT] 移动频率[SPEED] 图案[MARK]",
    "gui.blocklyText.tello.telloDisplayText": "显示单个字符 [TEXT] 颜色[COLOR]",
    "gui.blocklyText.tello.telloDisplayRollText": "滚动显示文字 方向[DIRECT] 移动频率[SPEED] 文字[TEXT] 颜色[COLOR]",
    "gui.blocklyText.tello.telloShowPatternWhenStart": "设定开机图案[MARK]",
    "gui.blocklyText.tello.telloResetPattern": "恢复默认开机图案",
    "gui.blocklyText.tello.telloSetLight": "设置屏幕亮度[NUM]",
    "gui.blocklyText.tello.telloReadTOF": "读取TOF测距 (mm)",
    "gui.blocklyText.tello.telloSendCMD": "发送自定义命令[CMD]",
    "gui.blocklyText.tello.telloReceiveMsg": "接收到字符串消息[MSG]",
    "gui.blocklyText.tello.telloReceiveCustomNum": "接收到自定义回复数值",
    "gui.blocklyText.tello.telloSendDirective": "发送明码消息[CMD]",
    "videoSensing.off": "关闭",
    "videoSensing.on": "开启",
    "gui.blocklyText.tello.telloRollText_up": "向上",
    "gui.blocklyText.tello.telloRollText_down": "向下",
    "gui.blocklyText.tello.telloRollText_left": "向左",
    "gui.blocklyText.tello.telloRollText_right": "向右",
    "gui.blocklyText.romeo.open": "打开",
    "gui.blocklyText.romeo.close": "关闭",
    "gui.blocklyText.tello.direction_blow": "下视",
    "gui.blocklyText.tello.direction_front": "前视",
    "gui.blocklyText.tello.direction_all": "所有",
    "gui.blocklyText.tello.midfastest": "m-1",
    "gui.blocklyText.tello.midlatest": "m-2",
    "gui.blocklyText.tello.telloRollForward": "向前(f)",
    "gui.blocklyText.tello.telloRollBack": "向后(b)",
    "gui.blocklyText.tello.telloRollLeft": "向左(l)",
    "gui.blocklyText.tello.telloRollRight": "向右(r)",
    "gui.extension.tello.name": "RoboMaster TT(单机)"
  },
  "zh-tw": {
    "gui.blocklyText.tello.telloVideoToggle": "[VIDEO_STATE] Tello 攝像頭",
    "gui.blocklyText.tello.startPaddle": "進入起槳模式",
    "gui.blocklyText.tello.stopPaddle": "退出起槳模式",
    "gui.blocklyText.tello.telloTakeOff": "起飛",
    "gui.blocklyText.tello.telloThrowAway": "5秒內拋飛",
    "gui.blocklyText.tello.telloLanding": "降落",
    "gui.blocklyText.tello.telloRise": "上升 [NUMS]cm",
    "gui.blocklyText.tello.telloDown": "下降 [NUMS]cm",
    "gui.blocklyText.tello.telloTurnLeft": "向左飛 [NUMS]cm",
    "gui.blocklyText.tello.telloTurnRight": "向右飛 [NUMS]cm",
    "gui.blocklyText.tello.telloGoahead": "向前飛 [NUMS]cm",
    "gui.blocklyText.tello.telloBack": "向後飛 [NUMS]cm",
    "gui.blocklyText.tello.telloClockwiseRotation": "順時針旋轉 [NUMS]度",
    "gui.blocklyText.tello.telloCounterclockwiseSelection": "逆時針旋轉 [NUMS]度",
    "gui.blocklyText.tello.telloRoll": "翻滾[ROLL] ",
    "gui.blocklyText.tello.telloSpeed": "設置速度為 [NUMS]cm/s",
    "gui.blocklyText.tello.telloFlyToXY": "飛往(相對於飛機的) x[X]cm y[Y]cm z[Z]cm 速度[SPEED]cm/s",
    "gui.blocklyText.tello.telloFlyCurve": "飛弧線經 x1[X1]cm y1[Y1]cm z1[Z1]cm 和 x2[X2]cm y2[Y2]cm z2[Z2]cm 速度[SPEED]cm/s",
    "gui.blocklyText.tello.telloStopEmerygency": "緊急停機",
    "gui.blocklyText.tello.telloStopAndHover": "停止運動並懸停",
    "gui.blocklyText.tello.telloGetHeight": "相對高度(cm)",
    "gui.blocklyText.tello.telloBarometer": "氣壓計高度(m)",
    "gui.blocklyText.tello.telloTofDistance": "TOF高度(cm)",
    "gui.blocklyText.tello.telloTempMin": "主機板最低溫度(°C)",
    "gui.blocklyText.tello.telloTempMax": "主機板最高溫度(°C)",
    "gui.blocklyText.tello.TelloAttitudePitch": "俯仰軸姿態角(°)",
    "gui.blocklyText.tello.TelloAttitudeRoll": "橫滾軸姿態角(°)",
    "gui.blocklyText.tello.TelloAttitudeYaw": "平移軸姿態角(°)",
    "gui.blocklyText.tello.telloAccelerationX": "X軸加速度(0.001g)",
    "gui.blocklyText.tello.telloAccelerationY": "Y軸加速度(0.001g)",
    "gui.blocklyText.tello.telloAccelerationZ": "Z軸加速度(0.001g)",
    "gui.blocklyText.tello.telloSpeedX": "X軸速度(cm/s)",
    "gui.blocklyText.tello.telloSpeedY": "Y軸速度(cm/s)",
    "gui.blocklyText.tello.telloSpeedZ": "Z軸速度(cm/s)",
    "gui.blocklyText.tello.telloPower": "電池電量( %)",
    "gui.blocklyText.tello.telloToggleMon": "[TOGGLE]挑戰卡探測",
    "gui.blocklyText.tello.telloSetMDireaction": "設置探測位置[POSITION]",
    "gui.blocklyText.tello.telloFlyToMissionPad": "飛往挑戰卡的 x[X]cm y[Y]cm z[Z]cm 速度[SPEED]cm/s Mid[MID]",
    "gui.blocklyText.tello.TelloFlyCurveMissionPad": "飛弧線經挑戰卡下 x1[X1]cm y1[Y1]cm z1[Z1]cm 和 x2[X2]cm y2[Y2]cm z2[Z2]cm 速度[SPEED]cm/s Mid[MID]",
    "gui.blocklyText.tello.telloJumpInMissionPad": "跳躍沿挑戰卡 x[X]cm y[Y]cm z[Z]cm 速度 [SPEED]cm/s 偏航 [YAW] 度 從 Mid1 [MID1] 到 Mid2 [MID2]",
    "gui.blocklyText.tello.telloRotateWithYaw": "飛機相對挑戰卡[MID]旋轉至[YAW]角度",
    "gui.blocklyText.tello.MissionPad": "挑戰卡編號",
    "gui.blocklyText.tello.mid": "挑戰卡",
    "gui.blocklyText.tello.telloCommandResponse": "回復指令",
    "gui.blocklyText.tello.telloQuerySpeed": "當前速度",
    "gui.blocklyText.tello.telloTime": "電機執行時間(s)",
    "gui.blocklyText.tello.telloWIFISign": "Wi-Fi訊噪比",
    "gui.blocklyText.tello.telloSDKVersion": "Tello SDK版本",
    "gui.blocklyText.tello.telloSN": "Tello SN碼",
    "gui.blocklyText.tello.telloQueryHardwareVersion": "獲取硬體版本",
    "gui.blocklyText.tello.telloQueryTelloVersion": "Tello固件版本",
    "gui.blocklyText.tello.telloQueryBatActive": "Tello 查詢電池電量",
    "gui.blocklyText.tello.telloToggleGroup": "切換為station模式，連入熱點[NAME] 密碼[PASSWD]",
    "gui.blocklyText.tello.telloSetWIFI": "修改Tello的Wi-Fi為熱點[NAME] 密碼[PASSWD]",
    "gui.blocklyText.tello.telloSetPitchRollYaw": "設置遙控器四個通道杆量 橫滾[ROLL] 俯仰[PITCH] 油門[STRENGTH] 偏航[YAW]",
    "gui.blocklyText.tello.telloQueryWifiVersion": "擴展模組Wi-Fi版本",
    "gui.blocklyText.tello.telloReadESP32Version": "擴展模組固件版本",
    "gui.blocklyText.tello.telloSSID": "擴展模組SSID",
    "gui.blocklyText.tello.telloLightLEDWithColor": "LED顏色[COLOR]",
    "gui.blocklyText.tello.telloLightLEDWithColor_rgb": "LED顏色 紅:[RGBR] 綠:[RGBG] 藍:[RGBB]",
    "gui.blocklyText.tello.telloBreathLEDWithColor": "LED呼吸燈 顏色[COLOR]頻率[TIME](Hz)",
    "gui.blocklyText.tello.telloBreathLEDWithColor_rgb": "LED呼吸燈 紅:[RGBR] 綠:[RGBG]  藍:[RGBB] 頻率:[TIME](Hz)",
    "gui.blocklyText.tello.telloFlickerLEDWithColor": "LED閃爍 顏色1[COLOR1]和顏色2[COLOR2]頻率[TIME](Hz)",
    "gui.blocklyText.tello.telloFlickerLEDWithColor_rgb": "LED閃爍 紅1:[RGBR1] 綠1:[RGBG1] 藍1:[RGBB1] - 紅2:[RGBR2] 綠2:[RGBG2] 藍2:[RGBB2] 頻率:[TIME](Hz)",
    "gui.blocklyText.tello.telloShowPattern": "顯示圖案[MARK]",
    "gui.blocklyText.tello.telloShowRollPattern": "滾動顯示圖案 方向[DIRECT] 移動頻率[SPEED] 圖案[MARK]",
    "gui.blocklyText.tello.telloDisplayText": "顯示單個字元 [TEXT] 顏色[COLOR]",
    "gui.blocklyText.tello.telloDisplayRollText": "滾動顯示文字 方向[DIRECT] 移動頻率[SPEED] 文字[TEXT] 顏色[COLOR]",
    "gui.blocklyText.tello.telloShowPatternWhenStart": "設定開機圖案[MARK]",
    "gui.blocklyText.tello.telloResetPattern": "恢復預設開機圖案",
    "gui.blocklyText.tello.telloSetLight": "設置螢幕亮度[NUM]",
    "gui.blocklyText.tello.telloReadTOF": "讀取TOF測距 (mm)",
    "gui.blocklyText.tello.telloSendCMD": "發送自訂命令[CMD]",
    "gui.blocklyText.tello.telloReceiveMsg": "接收到字串訊息[MSG]",
    "gui.blocklyText.tello.telloReceiveCustomNum": "接收到自訂回復數值",
    "gui.blocklyText.tello.telloSendDirective": "發送明碼訊息[CMD]",
    "videoSensing.off": "關閉",
    "videoSensing.on": "開啟",
    "gui.blocklyText.tello.telloRollText_up": "向上",
    "gui.blocklyText.tello.telloRollText_down": "向下",
    "gui.blocklyText.tello.telloRollText_left": "向左",
    "gui.blocklyText.tello.telloRollText_right": "向右",
    "gui.blocklyText.romeo.open": "打開",
    "gui.blocklyText.romeo.close": "關閉",
    "gui.blocklyText.tello.direction_blow": "下視",
    "gui.blocklyText.tello.direction_front": "前視",
    "gui.blocklyText.tello.direction_all": "所有",
    "gui.blocklyText.tello.midfastest": "m-1",
    "gui.blocklyText.tello.midlatest": "m-2",
    "gui.blocklyText.tello.telloRollForward": "向前(f)",
    "gui.blocklyText.tello.telloRollBack": "向後(b)",
    "gui.blocklyText.tello.telloRollLeft": "向左(l)",
    "gui.blocklyText.tello.telloRollRight": "向右(r)",
    "gui.extension.tello.name": "RoboMaster TT(單機)"
  }
};
exports["default"] = _default;

//# sourceURL=webpack:///./src/translation/locales/index.js?
}});
const value=module.exports;Ctor=value.default||value;if(typeof Ctor!=='function')throw new Error('WEB_PACKAGE_EXPORT_NOT_CONSTRUCTOR');loaded=true;}
return new Ctor(runtime,instanceId);},dispose(){disposed=true;Ctor=undefined;}};}
