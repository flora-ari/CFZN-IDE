// Fixed source b48d0810baf532852705c3d5e5585a26571a9a06526109b58d94818674e94c49; bootstrap is explicit, never module-import work.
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

var _onlineFunc = _interopRequireDefault(__webpack_require__(/*! ./onlineFunc */ "./src/onlineFunc.js"));

var _translation = __webpack_require__(/*! ./translation */ "./src/translation/index.js");

var _block = _interopRequireDefault(__webpack_require__(/*! ./image/block.svg */ "./src/image/block.svg"));

var _menu = _interopRequireDefault(__webpack_require__(/*! ./image/menu.svg */ "./src/image/menu.svg"));

var builtinMatrix88 = [{
  matrix: '0000000001100110011001100000000000000000001001000001100000000000',
  isBuiltIn: true
}, {
  matrix: '0001100000111100011111101111111100111100001111000011110000111100',
  isBuiltIn: true
}, {
  matrix: '0000000001000010111001111110011101000010000000000001100000100100',
  isBuiltIn: true
}, {
  matrix: '0001100000101100010101101010101111010101011010100011010000011000',
  isBuiltIn: true
}, {
  matrix: '0000000000111100001001000010010000100100011011000110110000000000',
  isBuiltIn: true
}, {
  matrix: '0000000000001000000011100000101000001000001110000011100000000000',
  isBuiltIn: true
}];
var ROLL = {
  A: 'f',
  B: 'b',
  C: 'l',
  D: 'r'
};
var FLY_DIRECTION = {
  Rise: 'up',
  Down: 'down',
  Goahead: 'forward',
  Back: 'back',
  TurnLeft: 'left',
  TurnRight: 'right'
};
var CLOCK_ROTATE = {
  ClockwiseRotation: 'cw',
  CounterclockwiseSelection: 'ccw'
};
var MID_DIRECTION = {
  blow: '0',
  front: '1',
  all: '2'
};
var MID_TOGGLE = {
  ON: 'mon',
  OFF: 'moff'
};
var TELLO_NUM_ALL = {
  A: '0',
  B: '1',
  C: '2',
  D: '3',
  E: '4',
  F: '5',
  G: '6',
  H: '7',
  I: '8',
  J: '9',
  K: '10'
};
var TELLO_NUM = {
  A: '1',
  B: '2',
  C: '3',
  D: '4',
  E: '5',
  F: '6',
  G: '7',
  H: '8',
  I: '9',
  J: '10'
};
var XYZ_MENU = {
  X: 'x',
  Y: 'y',
  Z: 'z'
};
var TEMP_MENU = {
  TEMPH: 'temph',
  TEMPL: 'templ'
};
var MID_MIDS = {
  fastest: 'm-1',
  latest: 'm-2',
  1: 'm1',
  2: 'm2',
  3: 'm3',
  4: 'm4',
  5: 'm5',
  6: 'm6',
  7: 'm7',
  8: 'm8',
  other11: 'm11',
  other12: 'm12'
};
var ANGEL_MENU = {
  pitch: 'pitch',
  roll: 'roll',
  translation: 'yaw'
};
var TEXT_DIR_MENU = {
  up: 'u',
  down: 'd',
  left: 'l',
  right: 'r'
};
var TOF_TOGGLE = {
  enable: 'on',
  disabled: 'off'
};

var ScratchTellogroup = /*#__PURE__*/function () {
  function ScratchTellogroup(runtime, extensionId) {
    (0, _classCallCheck2["default"])(this, ScratchTellogroup);
    this.runtime = runtime; // 实时模式的执行方法

    this.onlineFuncs = new _onlineFunc["default"](runtime, extensionId);
  } // 固定函数名, 返回block的执行方法, 可选


  (0, _createClass2["default"])(ScratchTellogroup, [{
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
          id: 'gui.extensionName.telloGroup',
          "default": 'RMTT(group)'
        }),
        color1: "#EB2F96",
        color2: "#C41D7F",
        color3: "#C41D7F",
        blockIconURI: _block["default"],
        menuIconURI: _menu["default"],
        showStatusButton: true,
        blocks: [{
          opcode: 'setTelloIndexWithSN',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.telloGroup.setTelloIndexWithSN',
            description: 'block msg for setTelloIndexWithSN',
            "default": 'set Tello SN[SN] number as[INDEX]'
          }),
          arguments: {
            SN: {
              type: _argumentType["default"].STRING,
              defaultValue: '0TQZH4LED00555'
            },
            INDEX: {
              type: _argumentType["default"].NUMBER,
              defaultValue: 1
            }
          }
        }, {
          opcode: 'setTelloIndexWithSSID',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.telloGroup.setTelloIndexWithSSID',
            description: 'block msg for setTelloIndexWithSSID',
            "default": 'set Tello SSID[SSID] number as[INDEX]'
          }),
          arguments: {
            SSID: {
              type: _argumentType["default"].STRING,
              defaultValue: 'RMTT-C6489DC'
            },
            INDEX: {
              type: _argumentType["default"].NUMBER,
              defaultValue: 1
            }
          }
        }, {
          opcode: 'scanTelloInNetwork',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.telloGroup.scanTelloInNetwork',
            description: 'Label for the tello blocklyText of scanTelloInNetwork',
            "default": 'scan [NUM] Tello in network timeout [TIME]s'
          }),
          arguments: {
            NUM: {
              type: _argumentType["default"].NUMBER,
              defaultValue: 1
            },
            TIME: {
              type: _argumentType["default"].NUMBER,
              defaultValue: 30
            }
          }
        }, {
          opcode: 'initTelloGroup',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.telloGroup.initTelloGroup',
            description: 'Label for the tello blocklyText of initTelloGroup',
            "default": 'Disconnect'
          })
        }, {
          opcode: 'telloSynchronousCommand',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.telloGroup.telloSynchronousCommand',
            description: 'Label for the tello blocklyText of telloSynchronousCommand',
            "default": 'Synchronous command waiting time [TIME] seconds'
          }),
          arguments: {
            TIME: {
              type: _argumentType["default"].NUMBER,
              defaultValue: 8
            }
          }
        }, '---', {
          opcode: 'togglePaddle',
          blockType: _blockType["default"].COMMAND,
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.togglePaddle',
            description: 'Label for the tello blocklyText of togglePaddle',
            "default": '[TOGGLE] Paddle'
          }),
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_ALL_MENU',
              defaultValue: TELLO_NUM.A
            },
            TOGGLE: {
              type: _argumentType["default"].STRING,
              menu: 'TOF_TOGGLE',
              defaultValue: TOF_TOGGLE.enable
            }
          }
        }, {
          opcode: 'telloTakeOff',
          blockType: _blockType["default"].COMMAND,
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloTakeOff',
            description: 'Label for the tello blocklyText of telloTakeOff',
            "default": 'take off'
          }),
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_ALL_MENU',
              defaultValue: TELLO_NUM.A
            }
          }
        }, {
          opcode: 'telloThrowAway',
          blockType: _blockType["default"].COMMAND,
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloThrowAway',
            description: 'Label for the tello blocklyText of telloThrowAway',
            "default": 'Throw away in 5 seconds'
          }),
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_ALL_MENU',
              defaultValue: TELLO_NUM.A
            }
          }
        }, {
          opcode: 'telloLanding',
          blockType: _blockType["default"].COMMAND,
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloLanding',
            description: 'Label for the tello blocklyText of telloLanding',
            "default": 'landing'
          }),
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_ALL_MENU',
              defaultValue: TELLO_NUM.A
            }
          }
        }, {
          opcode: 'telloSetFly',
          blockType: _blockType["default"].COMMAND,
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.telloGroup.telloSetFly',
            description: 'Label for the tello blocklyText of telloSetFly',
            "default": '[DIRECTION] [NUMS]cm'
          }),
          arguments: {
            DIRECTION: {
              type: _argumentType["default"].STRING,
              menu: 'FLY_DIRECTION',
              defaultValue: FLY_DIRECTION.Rise
            },
            NUMS: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 50,
              inputParams: {
                rangeMax: 500,
                rangeMin: 20
              }
            },
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_ALL_MENU',
              defaultValue: TELLO_NUM.A
            }
          }
        }, {
          opcode: 'telloClockRotation',
          blockType: _blockType["default"].COMMAND,
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.telloGroup.telloClockRotation',
            description: 'Label for the tello blocklyText of telloClockRotation',
            "default": '[CLOCKWISE] rotation [NUMS]'
          }),
          arguments: {
            CLOCKWISE: {
              type: _argumentType["default"].STRING,
              menu: 'CLOCK_ROTATE',
              defaultValue: CLOCK_ROTATE.ClockwiseRotation
            },
            NUMS: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 90,
              inputParams: {
                rangeMax: 360,
                rangeMin: 0
              }
            },
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_ALL_MENU',
              defaultValue: TELLO_NUM.A
            }
          }
        }, {
          opcode: 'telloRoll',
          blockType: _blockType["default"].COMMAND,
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloRoll',
            description: 'Label for the tello blocklyText of telloRoll',
            "default": 'roll [ROLL]'
          }),
          arguments: {
            ROLL: {
              type: _argumentType["default"].STRING,
              menu: 'ROLL',
              defaultValue: ROLL.A
            },
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_ALL_MENU',
              defaultValue: TELLO_NUM.A
            }
          }
        }, {
          opcode: 'telloSpeed',
          blockType: _blockType["default"].COMMAND,
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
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
                rangeMin: 10
              }
            },
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_ALL_MENU',
              defaultValue: TELLO_NUM.A
            }
          }
        }, {
          opcode: 'telloFlyToXY',
          blockType: _blockType["default"].COMMAND,
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloFlyToXY',
            description: 'Label for the tello blocklyText of telloPower',
            "default": 'Fly (relative to the aircraft) x[X]cm y[Y]cm z[Z]cm speed [SPEED]cm/s'
          }),
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_ALL_MENU',
              defaultValue: TELLO_NUM.A
            },
            X: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 50,
              inputParams: {
                rangeMax: 500,
                rangeMin: -500
              }
            },
            Y: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 50,
              inputParams: {
                rangeMax: 500,
                rangeMin: -500
              }
            },
            Z: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 0,
              inputParams: {
                rangeMax: 500,
                rangeMin: -500
              }
            },
            SPEED: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 100,
              inputParams: {
                rangeMax: 100,
                rangeMin: 10
              }
            }
          }
        }, {
          opcode: 'telloFlyCurve',
          blockType: _blockType["default"].COMMAND,
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloFlyCurve',
            description: 'Label for the tello blocklyText of telloFlyCurve',
            "default": 'fly a curve via x1 [X1] y1 [Y1] z1 [Z1] to x2 [X2] y2 [Y2] z2 [Z2] speed [SPEED]'
          }),
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_ALL_MENU',
              defaultValue: TELLO_NUM.A
            },
            X1: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 20,
              inputParams: {
                rangeMax: 500,
                rangeMin: -500
              }
            },
            Y1: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 20,
              inputParams: {
                rangeMax: 500,
                rangeMin: -500
              }
            },
            Z1: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 0,
              inputParams: {
                rangeMax: 500,
                rangeMin: -500
              }
            },
            X2: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 40,
              inputParams: {
                rangeMax: 500,
                rangeMin: -500
              }
            },
            Y2: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 60,
              inputParams: {
                rangeMax: 500,
                rangeMin: -500
              }
            },
            Z2: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 0,
              inputParams: {
                rangeMax: 500,
                rangeMin: -500
              }
            },
            SPEED: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 10,
              inputParams: {
                rangeMax: 60,
                rangeMin: 10
              }
            }
          }
        }, {
          opcode: 'telloStopEmerygency',
          blockType: _blockType["default"].COMMAND,
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloStopEmerygency',
            description: 'Label for the tello blocklyText of telloStopEmerygency',
            "default": 'Stop Emerygency'
          }),
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_ALL_MENU',
              defaultValue: TELLO_NUM.A
            }
          }
        }, {
          opcode: 'telloStopAndHover',
          blockType: _blockType["default"].COMMAND,
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloStopAndHover',
            description: 'Label for the tello blocklyText of telloStopAndHover',
            "default": 'stop And Hover'
          }),
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_ALL_MENU',
              defaultValue: TELLO_NUM.A
            }
          }
        }, {
          opcode: 'telloGetHeight',
          blockType: _blockType["default"].REPORTER,
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloGetHeight',
            description: 'Label for the tello blocklyText of telloGetHeight',
            "default": 'height'
          }),
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_MENU',
              defaultValue: TELLO_NUM.A
            }
          }
        }, {
          opcode: 'telloBarometer',
          blockType: _blockType["default"].REPORTER,
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloBarometer',
            description: 'Label for the tello blocklyText of barometer',
            "default": 'barometer'
          }),
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_MENU',
              defaultValue: TELLO_NUM.A
            }
          }
        }, {
          opcode: 'telloTofDistance',
          blockType: _blockType["default"].REPORTER,
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloTofDistance',
            description: 'Label for the tello blocklyText of telloTofDistance',
            "default": ' tof Distance'
          }),
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_MENU',
              defaultValue: TELLO_NUM.A
            }
          }
        }, {
          opcode: 'telloTempMinAndMax',
          blockType: _blockType["default"].REPORTER,
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.telloGroup.telloTempMinAndMax',
            description: 'Label for the tello blocklyText of telloTempMinAndMax',
            "default": 'Main board [TEMP] temperature (°C)'
          }),
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_MENU',
              defaultValue: TELLO_NUM.A
            },
            TEMP: {
              type: _argumentType["default"].STRING,
              menu: 'TEMP_MENU',
              defaultValue: TEMP_MENU.TEMPH
            }
          }
        }, {
          opcode: 'TelloAttitudePitch',
          blockType: _blockType["default"].REPORTER,
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.telloGroup.TelloAttitudePitch',
            description: 'Label for the tello blocklyText of TelloAttitudePitch',
            "default": 'Attitude [ANGEL]'
          }),
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_MENU',
              defaultValue: TELLO_NUM.A
            },
            ANGEL: {
              type: _argumentType["default"].STRING,
              menu: 'ANGEL_MENU',
              defaultValue: ANGEL_MENU.pitch
            }
          }
        }, {
          opcode: 'telloAccelerationXYZ',
          blockType: _blockType["default"].REPORTER,
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.telloGroup.telloAccelerationXYZ',
            description: 'Label for the tello blocklyText of telloAccelerationXYZ',
            "default": 'Acceleration [XYZ] (0.001g)'
          }),
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_MENU',
              defaultValue: TELLO_NUM.A
            },
            XYZ: {
              type: _argumentType["default"].STRING,
              menu: 'XYZ_MENU',
              defaultValue: XYZ_MENU.X
            }
          }
        }, {
          opcode: 'telloSpeedXYZ',
          blockType: _blockType["default"].REPORTER,
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.telloGroup.telloSpeedXYZ',
            description: 'Label for the tello blocklyText of telloSpeedXYZ',
            "default": 'Speed [XYZ] (cm/s)'
          }),
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_MENU',
              defaultValue: TELLO_NUM.A
            },
            XYZ: {
              type: _argumentType["default"].STRING,
              menu: 'XYZ_MENU',
              defaultValue: XYZ_MENU.X
            }
          }
        }, {
          opcode: 'telloPower',
          blockType: _blockType["default"].REPORTER,
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloPower',
            description: 'Label for the tello blocklyText of telloPower',
            "default": 'power?'
          }),
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_MENU',
              defaultValue: TELLO_NUM.A
            }
          } // dfOutput: { [LanguageCpp]: DataType.UINT32_T }

        }, {
          opcode: 'telloToggleMon',
          blockType: _blockType["default"].COMMAND,
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloToggleMon',
            description: 'Label for the tello blocklyText of telloToggleMon',
            "default": '[TOGGLE] Mon'
          }),
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_ALL_MENU',
              defaultValue: TELLO_NUM.A
            },
            TOGGLE: {
              type: _argumentType["default"].STRING,
              menu: 'MID_TOGGLE',
              defaultValue: MID_TOGGLE.ON
            }
          }
        }, {
          opcode: 'telloSetMDireaction',
          blockType: _blockType["default"].COMMAND,
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloSetMDireaction',
            description: 'Label for the tello blocklyText of telloSetMDireaction',
            "default": 'set detect direaction[POSITION]'
          }),
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_ALL_MENU',
              defaultValue: TELLO_NUM.A
            },
            POSITION: {
              type: _argumentType["default"].STRING,
              menu: 'MID_DIRECTION',
              defaultValue: MID_DIRECTION.blow
            }
          }
        }, {
          opcode: 'telloFlyToMissionPad',
          blockType: _blockType["default"].COMMAND,
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloFlyToMissionPad',
            description: 'Fly To MissionPad',
            "default": 'fly to MissionPad [MID] x [X] y [Y] z [Z]  with [SPEED] cm/s'
          }),
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_ALL_MENU',
              defaultValue: TELLO_NUM.A
            },
            MID: {
              type: _argumentType["default"].STRING,
              menu: 'MID_MIDS',
              defaultValue: MID_MIDS.fastest
            },
            X: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 50,
              inputParams: {
                rangeMax: 500,
                rangeMin: -500
              }
            },
            Y: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 50,
              inputParams: {
                rangeMax: 500,
                rangeMin: -500
              }
            },
            Z: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 80,
              inputParams: {
                rangeMax: 500,
                rangeMin: 0
              }
            },
            SPEED: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 50,
              inputParams: {
                rangeMax: 100,
                rangeMin: 10
              }
            }
          }
        }, {
          opcode: 'TelloFlyCurveMissionPad',
          blockType: _blockType["default"].COMMAND,
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.TelloFlyCurveMissionPad',
            description: 'fly a curve in MissionPad',
            "default": 'fly a curve in [MID] via x1 [X1] y1 [Y1] z1 [Z1] to x2 [X2] y2 [Y2] z2 [Z2] speed [SPEED] cm/s'
          }),
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_ALL_MENU',
              defaultValue: TELLO_NUM.A
            },
            MID: {
              type: _argumentType["default"].STRING,
              menu: 'MID_MIDS',
              defaultValue: MID_MIDS.fastest
            },
            X1: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 20,
              inputParams: {
                rangeMax: 500,
                rangeMin: -500
              }
            },
            Y1: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 20,
              inputParams: {
                rangeMax: 500,
                rangeMin: -500
              }
            },
            Z1: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 80,
              inputParams: {
                rangeMax: 500,
                rangeMin: 0
              }
            },
            X2: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 40,
              inputParams: {
                rangeMax: 500,
                rangeMin: -500
              }
            },
            Y2: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 60,
              inputParams: {
                rangeMax: 500,
                rangeMin: -500
              }
            },
            Z2: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 80,
              inputParams: {
                rangeMax: 500,
                rangeMin: 0
              }
            },
            SPEED: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 60,
              inputParams: {
                rangeMax: 60,
                rangeMin: 10
              }
            }
          }
        }, {
          opcode: 'telloJumpInMissionPad',
          blockType: _blockType["default"].COMMAND,
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloJumpInMissionPad',
            description: 'Label for the tello blocklyText of telloJumpInMissionPad',
            "default": 'jump in MissionPad along x [X] y [Y] z [Z] with speed [SPEED]cm/s yaw [YAW] degree from [MID1]  to [MID2]'
          }),
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_ALL_MENU',
              defaultValue: TELLO_NUM.A
            },
            X: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 100,
              inputParams: {
                rangeMax: 500,
                rangeMin: -500
              }
            },
            Y: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 0,
              inputParams: {
                rangeMax: 500,
                rangeMin: -500
              }
            },
            Z: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 80,
              inputParams: {
                rangeMax: 500,
                rangeMin: 50
              }
            },
            SPEED: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 50,
              inputParams: {
                rangeMax: 100,
                rangeMin: 10
              }
            },
            YAW: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 0,
              inputParams: {
                rangeMax: 180,
                rangeMin: -180
              }
            },
            MID1: {
              type: _argumentType["default"].STRING,
              menu: 'MID_MIDS',
              defaultValue: MID_MIDS.fastest
            },
            MID2: {
              type: _argumentType["default"].STRING,
              menu: 'MID_MIDS',
              defaultValue: MID_MIDS.fastest
            }
          }
        }, {
          opcode: 'telloRotateWithYaw',
          blockType: _blockType["default"].COMMAND,
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloRotateWithYaw',
            description: 'Label for the tello blocklyText of telloRotateWithYaw',
            "default": 'The aircraft rotates to the [YAW] angle relative to the Mid [MID] (counterclockwise is positive)'
          }),
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_MENU',
              defaultValue: TELLO_NUM.A
            },
            YAW: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 0,
              inputParams: {
                rangeMin: 0,
                rangeMax: 359
              }
            },
            MID: {
              type: _argumentType["default"].STRING,
              menu: 'MID_MIDS',
              defaultValue: MID_MIDS.fastest
            }
          }
        }, {
          opcode: 'telloMissionPad',
          blockType: _blockType["default"].REPORTER,
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.MissionPad',
            description: 'Label for the tello blocklyText of MissionPad',
            "default": 'MissionPad'
          }),
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_MENU',
              defaultValue: TELLO_NUM.A
            }
          }
        }, {
          opcode: 'telloMissionPadXYZ',
          blockType: _blockType["default"].REPORTER,
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.mid',
            description: 'Label for the tello blocklyText of MissionPad XYZ',
            "default": 'MissionPad '
          }) + '[XYZ](cm)',
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_MENU',
              defaultValue: TELLO_NUM.A
            },
            XYZ: {
              type: _argumentType["default"].STRING,
              menu: 'XYZ_MENU',
              defaultValue: XYZ_MENU.X
            }
          }
        }, {
          opcode: 'telloCommandResponse',
          blockType: _blockType["default"].REPORTER,
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloCommandResponse',
            description: 'Label for the tello blocklyText of telloCommandResponse',
            "default": 'command response'
          }),
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_MENU',
              defaultValue: TELLO_NUM.A
            }
          }
        }, '---', {
          opcode: 'telloQuerySpeed',
          blockType: _blockType["default"].REPORTER,
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloQuerySpeed',
            description: 'Label for the tello blocklyText of telloQuerySpeed',
            "default": 'Current speed'
          }),
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_MENU',
              defaultValue: TELLO_NUM.A
            }
          }
        }, {
          opcode: 'telloTime',
          blockType: _blockType["default"].REPORTER,
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloTime',
            description: 'Label for the tello blocklyText of telloTime',
            "default": 'time'
          }),
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_MENU',
              defaultValue: TELLO_NUM.A
            }
          }
        }, {
          opcode: 'telloWIFISign',
          blockType: _blockType["default"].REPORTER,
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloWIFISign',
            description: 'Label for the tello blocklyText of telloWIFISign',
            "default": 'WIFI sign'
          }),
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_MENU',
              defaultValue: TELLO_NUM.A
            }
          }
        }, {
          opcode: 'telloSDKVersion',
          blockType: _blockType["default"].REPORTER,
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloSDKVersion',
            description: 'Label for the tello blocklyText of telloSDKVersion',
            "default": 'SDK Version'
          }),
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_MENU',
              defaultValue: TELLO_NUM.A
            }
          }
        }, {
          opcode: 'telloSN',
          blockType: _blockType["default"].REPORTER,
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloSN',
            description: 'Label for the tello blocklyText of telloSN',
            "default": 'Tello SN'
          }),
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_MENU',
              defaultValue: TELLO_NUM.A
            }
          }
        }, {
          opcode: 'telloQueryHardwareVersion',
          blockType: _blockType["default"].REPORTER,
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloQueryHardwareVersion',
            description: 'Label for the tello blocklyText of telloQueryHardwareVersion',
            "default": 'Check Hardware version'
          }),
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_MENU',
              defaultValue: TELLO_NUM.A
            }
          }
        }, {
          opcode: 'telloQueryTelloVersion',
          blockType: _blockType["default"].REPORTER,
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloQueryTelloVersion',
            description: 'Label for the tello blocklyText of telloQueryTelloVersion',
            "default": 'tello firmware version'
          }),
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_MENU',
              defaultValue: TELLO_NUM.A
            }
          }
        }, {
          opcode: 'telloSetPitchRollYaw',
          blockType: _blockType["default"].COMMAND,
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloSetPitchRollYaw',
            description: 'Label for the tello blocklyText of telloSetPitchRollYaw',
            "default": 'set tello picth [PITCH] roll [ROLL] STRENGTH [STRENGTH] yaw[YAW]'
          }),
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_ALL_MENU',
              defaultValue: TELLO_NUM.A
            },
            PITCH: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 50,
              inputParams: {
                rangeMax: 100,
                rangeMin: -100
              }
            },
            ROLL: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 50,
              inputParams: {
                rangeMax: 100,
                rangeMin: -100
              }
            },
            STRENGTH: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 50,
              inputParams: {
                rangeMax: 100,
                rangeMin: -100
              }
            },
            YAW: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 50,
              inputParams: {
                rangeMax: 100,
                rangeMin: -100
              }
            }
          }
        }, '---', {
          opcode: 'telloQueryWifiVersion',
          blockType: _blockType["default"].REPORTER,
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloQueryWifiVersion',
            description: 'Label for the tello blocklyText of telloQueryWifiVersion',
            "default": 'Check wifi version'
          }),
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_MENU',
              defaultValue: TELLO_NUM.A
            }
          }
        }, {
          opcode: 'telloReadESP32Version',
          blockType: _blockType["default"].REPORTER,
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloReadESP32Version',
            "default": 'read ESP32 Version',
            description: 'Controls display of telloReadESP32Version'
          }),
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_MENU',
              defaultValue: TELLO_NUM.A
            }
          }
        }, {
          opcode: 'telloSSID',
          blockType: _blockType["default"].REPORTER,
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloSSID',
            description: 'Label for the tello blocklyText of telloSSID',
            "default": 'Tello SSID'
          }),
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_MENU',
              defaultValue: TELLO_NUM.A
            }
          }
        }, '---', {
          opcode: 'telloLightLEDWithColor',
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloLightLEDWithColor',
            "default": 'light LED with color[COLOR]',
            description: 'Controls display of telloLightLEDWithColor'
          }),
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_ALL_MENU',
              defaultValue: TELLO_NUM.A
            },
            COLOR: {
              type: _argumentType["default"].COLORPALETTE,
              inputParams: {
                colour: '#00FF00'
              }
            }
          }
        }, {
          opcode: 'telloLightLEDWithColor_rgb',
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloLightLEDWithColor_rgb',
            "default": 'LED color R:[RGBR] G:[RGBG] B:[RGBB]',
            description: 'Controls display of telloLightLEDWithColor_rgb'
          }),
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_ALL_MENU',
              defaultValue: TELLO_NUM.A
            },
            COLOR: {
              type: _argumentType["default"].COLORPALETTE,
              inputParams: {
                colour: '#00FF00'
              }
            },
            RGBR: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 255,
              inputParams: {
                rangeMax: 255,
                rangeMin: 0
              }
            },
            RGBG: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 255,
              inputParams: {
                rangeMax: 255,
                rangeMin: 0
              }
            },
            RGBB: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 255,
              inputParams: {
                rangeMax: 255,
                rangeMin: 0
              }
            }
          }
        }, {
          opcode: 'telloBreathLEDWithColor',
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloBreathLEDWithColor',
            "default": 'breath LED with color[COLOR] rate [TIME]',
            description: 'Controls display of telloBreathLEDWithColor'
          }),
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_ALL_MENU',
              defaultValue: TELLO_NUM.A
            },
            COLOR: {
              type: _argumentType["default"].COLORPALETTE,
              inputParams: {
                colour: '#00FF00'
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
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloBreathLEDWithColor_rgb',
            "default": 'LED breathing light R:[RGBR] G:[RGBG] B:[RGBB] SP:[TIME]',
            description: 'Controls display of telloBreathLEDWithColor_rgb'
          }),
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_ALL_MENU',
              defaultValue: TELLO_NUM.A
            },
            COLOR: {
              type: _argumentType["default"].COLORPALETTE,
              inputParams: {
                colour: '#00FF00'
              }
            },
            RGBR: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 255,
              inputParams: {
                rangeMax: 255,
                rangeMin: 0
              }
            },
            RGBG: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 255,
              inputParams: {
                rangeMax: 255,
                rangeMin: 0
              }
            },
            RGBB: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 255,
              inputParams: {
                rangeMax: 255,
                rangeMin: 0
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
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloFlickerLEDWithColor',
            "default": 'flicker LED with color[COLOR1] [COLOR2] rate [TIME]',
            description: 'Controls display of telloFlickerLEDWithColor'
          }),
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_ALL_MENU',
              defaultValue: TELLO_NUM.A
            },
            COLOR1: {
              type: _argumentType["default"].COLORPALETTE,
              inputParams: {
                colour: '#00FF00'
              }
            },
            COLOR2: {
              type: _argumentType["default"].COLORPALETTE,
              inputParams: {
                colour: '#0000FF'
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
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloFlickerLEDWithColor_rgb',
            "default": 'LED flashing R1:[RGBR1] G1:[RGBG1] B1:[RGBB1]-R2:[RGBR2] G2:[RGBG2] B2:[RGBB2] SP:[TIME]',
            description: 'Controls display of telloFlickerLEDWithColor_rgb'
          }),
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_ALL_MENU',
              defaultValue: TELLO_NUM.A
            },
            COLOR: {
              type: _argumentType["default"].COLORPALETTE,
              inputParams: {
                colour: '#00FF00'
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
        }, '---', {
          opcode: 'telloShowPattern',
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloShowPattern',
            "default": 'show pattern[MARK]',
            description: 'Controls display of telloShowPattern'
          }),
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_ALL_MENU',
              defaultValue: TELLO_NUM.A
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
          opcode: 'telloShowRollPattern',
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloShowRollPattern',
            "default": 'display mark direction [DIRECT] speed [SPEED] mark[MARK]',
            description: 'Controls display of telloShowRollPattern'
          }),
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_ALL_MENU',
              defaultValue: TELLO_NUM.A
            },
            DIRECT: {
              type: _argumentType["default"].STRING,
              menu: 'TEXT_DIR_MENU',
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
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloDisplayText',
            "default": 'display text [TEXT] color[COLOR]',
            description: 'Controls display of telloDisplayText'
          }),
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_ALL_MENU',
              defaultValue: TELLO_NUM.A
            },
            TEXT: {
              type: _argumentType["default"].STRING,
              defaultValue: 'A',
              inputParams: {
                validate: this._validateASCIIChar
              }
            },
            COLOR: {
              type: _argumentType["default"].COLORPALETTE,
              inputParams: {
                colours: ['#FF0000', '#0000FF', '#FF00FF'],
                columns: 3
              }
            }
          }
        }, {
          opcode: 'telloDisplayRollText',
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloDisplayRollText',
            "default": 'display text direction [DIRECT] speed [SPEED] text[TEXT] color[COLOR]',
            description: 'Controls display of telloDisplayRollText'
          }),
          // disabled: true,
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_ALL_MENU',
              defaultValue: TELLO_NUM.A
            },
            DIRECT: {
              type: _argumentType["default"].STRING,
              menu: 'TEXT_DIR_MENU',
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
              defaultValue: 'HELLO',
              inputParams: {
                validate: this._validateASCIIString
              }
            },
            COLOR: {
              type: _argumentType["default"].COLORPALETTE,
              inputParams: {
                colours: ['#FF0000', '#0000FF', '#FF00FF'],
                columns: 3
              }
            }
          }
        }, {
          opcode: 'telloShowPatternWhenStart',
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloShowPatternWhenStart',
            "default": 'Set the boot pattern [MARK]',
            description: 'Controls display of telloShowPatternWhenStart'
          }),
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_ALL_MENU',
              defaultValue: TELLO_NUM.A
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
          opcode: 'telloResetPattern',
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloResetPattern',
            "default": 'Restore the default boot pattern',
            description: 'Controls display of telloResetPattern'
          }),
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_ALL_MENU',
              defaultValue: TELLO_NUM.A
            }
          }
        }, {
          opcode: 'telloSetLight',
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloSetLight',
            "default": 'set light [NUM]',
            description: 'Controls display of telloSetLight'
          }),
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_ALL_MENU',
              defaultValue: TELLO_NUM.A
            },
            NUM: {
              type: _argumentType["default"].SLIDER,
              defaultValue: 255,
              inputParams: {
                rangeMin: 0,
                rangeMax: 255
              }
            }
          }
        }, '---', {
          opcode: 'telloReadTOF',
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloReadTOF',
            "default": 'read TOF(mm)',
            description: 'Controls display of telloReadTOF'
          }),
          blockType: _blockType["default"].REPORTER,
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_MENU',
              defaultValue: TELLO_NUM.A
            }
          }
        }, '---', {
          opcode: 'telloSendCMD',
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloSendCMD',
            "default": 'send CMD [CMD]',
            description: 'Controls display of telloSendCMD'
          }),
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_ALL_MENU',
              defaultValue: TELLO_NUM.A
            },
            CMD: {
              type: _argumentType["default"].STRING,
              defaultValue: 'command'
            }
          }
        }, {
          opcode: 'telloReceiveMsg',
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloReceiveMsg',
            "default": 'receive message [MSG]',
            description: 'Controls display of telloReceiveMsg'
          }),
          blockType: _blockType["default"].BOOLEAN,
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_MENU',
              defaultValue: TELLO_NUM.A
            },
            MSG: {
              type: _argumentType["default"].STRING,
              defaultValue: 'ok'
            }
          }
        }, {
          opcode: 'telloReceiveCustomNum',
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloReceiveCustomNum',
            "default": 'receive custom num',
            description: 'Controls display of telloReceiveCustomNum'
          }),
          blockType: _blockType["default"].REPORTER,
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_MENU',
              defaultValue: TELLO_NUM.A
            }
          }
        }, '---', {
          opcode: 'telloSendDirective',
          text: 'Tello [TELLO] ' + (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tello.telloSendDirective',
            "default": 'send Directive [CMD]',
            description: 'send Directive'
          }),
          arguments: {
            TELLO: {
              type: _argumentType["default"].NUMBER,
              menu: 'TELLO_ALL_MENU',
              defaultValue: TELLO_NUM.A
            },
            CMD: {
              type: _argumentType["default"].STRING,
              defaultValue: 'command'
            }
          }
        }],
        menus: {
          TELLO_ALL_MENU: {
            acceptReporters: true,
            items: this._tello_allmenu()
          },
          TELLO_MENU: {
            acceptReporters: true,
            items: this._tellomenu()
          },
          TOF_TOGGLE: this._paddleToggleMenu(),
          FLY_DIRECTION: this._flyDrectionMenu(),
          CLOCK_ROTATE: this._clockMenu(),
          ROLL: this._rollMenu(),
          TEMP_MENU: this._temp_menu(),
          ANGEL_MENU: this._angel_menu(),
          XYZ_MENU: this._xyz_menu(),
          MID_TOGGLE: this._toggleMenu(),
          MID_DIRECTION: this._directionMenu(),
          MID_MIDS: this._midsMenu(),
          TEXT_DIR_MENU: this._text_dir_menu()
        }
      };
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
          "default": 'Turn on',
          description: 'Option for the "turn video [STATE]" block'
        }),
        value: MID_TOGGLE.ON
      }, {
        text: (0, _translation.formatMessage)({
          id: 'gui.blocklyText.romeo.close',
          "default": 'Turn off',
          description: 'Option for the "turn video [STATE]" block'
        }),
        value: MID_TOGGLE.OFF
      }];
    }
  }, {
    key: "_xyz_menu",
    value: function _xyz_menu() {
      return Object.keys(XYZ_MENU).map(function (key) {
        return {
          text: XYZ_MENU[key],
          value: XYZ_MENU[key]
        };
      });
    }
  }, {
    key: "_temp_menu",
    value: function _temp_menu() {
      return [{
        text: (0, _translation.formatMessage)({
          id: "gui.blocklyText.telloGroup.TEMPH",
          "default": "TEMPH"
        }),
        value: TEMP_MENU.TEMPH
      }, {
        text: (0, _translation.formatMessage)({
          id: "gui.blocklyText.telloGroup.TEMPL",
          "default": "TEMPL"
        }),
        value: TEMP_MENU.TEMPL
      }];
    }
  }, {
    key: "_angel_menu",
    value: function _angel_menu() {
      return [{
        text: (0, _translation.formatMessage)({
          id: 'gui.blocklyText.telloGroup.pitch',
          "default": "pitch"
        }),
        value: ANGEL_MENU.pitch
      }, {
        text: (0, _translation.formatMessage)({
          id: 'gui.blocklyText.telloGroup.roll',
          "default": "roll"
        }),
        value: ANGEL_MENU.roll
      }, {
        text: (0, _translation.formatMessage)({
          id: 'gui.blocklyText.telloGroup.translation',
          "default": "translation"
        }),
        value: ANGEL_MENU.translation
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
    key: "_clockMenu",
    value: function _clockMenu() {
      return [{
        text: (0, _translation.formatMessage)({
          id: 'gui.blocklyText.telloGroup.telloClockwiseRotation',
          "default": "ClockwiseRotation"
        }),
        value: CLOCK_ROTATE.ClockwiseRotation
      }, {
        text: (0, _translation.formatMessage)({
          id: 'gui.blocklyText.telloGroup.telloCounterclockwiseSelection',
          "default": "CounterclockwiseSelection"
        }),
        value: CLOCK_ROTATE.CounterclockwiseSelection
      }];
    }
  }, {
    key: "_directionMenu",
    value: function _directionMenu() {
      return [{
        text: (0, _translation.formatMessage)({
          id: 'gui.blocklyText.tello.direction_all',
          "default": "all"
        }),
        value: MID_DIRECTION.all
      }, {
        text: (0, _translation.formatMessage)({
          id: 'gui.blocklyText.tello.direction_blow',
          "default": "blow"
        }),
        value: MID_DIRECTION.blow
      }, {
        text: (0, _translation.formatMessage)({
          id: 'gui.blocklyText.tello.direction_front',
          "default": "front"
        }),
        value: MID_DIRECTION.front
      }];
    }
  }, {
    key: "_midsMenu",
    value: function _midsMenu() {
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
    key: "_flyDrectionMenu",
    value: function _flyDrectionMenu() {
      return [{
        text: (0, _translation.formatMessage)({
          id: "gui.blocklyText.telloGroup.telloRise",
          "default": "Rise"
        }),
        value: FLY_DIRECTION["Rise"]
      }, {
        text: (0, _translation.formatMessage)({
          id: "gui.blocklyText.telloGroup.telloDown",
          "default": "Down"
        }),
        value: FLY_DIRECTION["Down"]
      }, {
        text: (0, _translation.formatMessage)({
          id: "gui.blocklyText.telloGroup.telloGoahead",
          "default": "Goahead"
        }),
        value: FLY_DIRECTION["Goahead"]
      }, {
        text: (0, _translation.formatMessage)({
          id: "gui.blocklyText.telloGroup.telloBack",
          "default": "Back"
        }),
        value: FLY_DIRECTION["Back"]
      }, {
        text: (0, _translation.formatMessage)({
          id: "gui.blocklyText.telloGroup.telloTurnLeft",
          "default": "TurnLeft"
        }),
        value: FLY_DIRECTION["TurnLeft"]
      }, {
        text: (0, _translation.formatMessage)({
          id: "gui.blocklyText.telloGroup.telloTurnRight",
          "default": "TurnRight"
        }),
        value: FLY_DIRECTION["TurnRight"]
      }];
    }
  }, {
    key: "_paddleToggleMenu",
    value: function _paddleToggleMenu() {
      return [{
        text: (0, _translation.formatMessage)({
          id: "gui.blocklyText.tello.telloTogglePaddle_enable",
          "default": "enable"
        }),
        value: TOF_TOGGLE["enable"]
      }, {
        text: (0, _translation.formatMessage)({
          id: "gui.blocklyText.tello.telloTogglePaddle_disabled",
          "default": "disabled"
        }),
        value: TOF_TOGGLE["disabled"]
      }];
    }
  }, {
    key: "_tello_allmenu",
    value: function _tello_allmenu() {
      return [{
        text: (0, _translation.formatMessage)({
          id: 'gui.blocklyText.telloGroup.allTellos',
          "default": '所有的'
        }),
        value: 'alltellos'
      }, {
        text: (0, _translation.formatMessage)({
          id: 'gui.blocklyText.telloGroup.NUM',
          "default": 'number'
        }) + "1",
        value: TELLO_NUM_ALL["B"]
      }, {
        text: (0, _translation.formatMessage)({
          id: 'gui.blocklyText.telloGroup.NUM',
          "default": 'number'
        }) + "2",
        value: TELLO_NUM_ALL["C"]
      }, {
        text: (0, _translation.formatMessage)({
          id: 'gui.blocklyText.telloGroup.NUM',
          "default": 'number'
        }) + "3",
        value: TELLO_NUM_ALL["D"]
      }, {
        text: (0, _translation.formatMessage)({
          id: 'gui.blocklyText.telloGroup.NUM',
          "default": 'number'
        }) + "4",
        value: TELLO_NUM_ALL["E"]
      }, {
        text: (0, _translation.formatMessage)({
          id: 'gui.blocklyText.telloGroup.NUM',
          "default": 'number'
        }) + "5",
        value: TELLO_NUM_ALL["F"]
      }, {
        text: (0, _translation.formatMessage)({
          id: 'gui.blocklyText.telloGroup.NUM',
          "default": 'number'
        }) + "6",
        value: TELLO_NUM_ALL["G"]
      }, {
        text: (0, _translation.formatMessage)({
          id: 'gui.blocklyText.telloGroup.NUM',
          "default": 'number'
        }) + "7",
        value: TELLO_NUM_ALL["H"]
      }, {
        text: (0, _translation.formatMessage)({
          id: 'gui.blocklyText.telloGroup.NUM',
          "default": 'number'
        }) + "8",
        value: TELLO_NUM_ALL["I"]
      }, {
        text: (0, _translation.formatMessage)({
          id: 'gui.blocklyText.telloGroup.NUM',
          "default": 'number'
        }) + "9",
        value: TELLO_NUM_ALL["J"]
      }, {
        text: (0, _translation.formatMessage)({
          id: 'gui.blocklyText.telloGroup.NUM',
          "default": 'number'
        }) + "10",
        value: TELLO_NUM_ALL["K"]
      }];
    }
  }, {
    key: "_tellomenu",
    value: function _tellomenu() {
      return [{
        text: (0, _translation.formatMessage)({
          id: "gui.blocklyText.telloGroup.NUM",
          "default": "number"
        }) + "1",
        value: TELLO_NUM.A
      }, {
        text: (0, _translation.formatMessage)({
          id: "gui.blocklyText.telloGroup.NUM",
          "default": "number"
        }) + "2",
        value: TELLO_NUM.B
      }, {
        text: (0, _translation.formatMessage)({
          id: "gui.blocklyText.telloGroup.NUM",
          "default": "number"
        }) + "3",
        value: TELLO_NUM.C
      }, {
        text: (0, _translation.formatMessage)({
          id: "gui.blocklyText.telloGroup.NUM",
          "default": "number"
        }) + "4",
        value: TELLO_NUM.D
      }, {
        text: (0, _translation.formatMessage)({
          id: "gui.blocklyText.telloGroup.NUM",
          "default": "number"
        }) + "5",
        value: TELLO_NUM.E
      }, {
        text: (0, _translation.formatMessage)({
          id: "gui.blocklyText.telloGroup.NUM",
          "default": "number"
        }) + "6",
        value: TELLO_NUM.F
      }, {
        text: (0, _translation.formatMessage)({
          id: "gui.blocklyText.telloGroup.NUM",
          "default": "number"
        }) + "7",
        value: TELLO_NUM.G
      }, {
        text: (0, _translation.formatMessage)({
          id: "gui.blocklyText.telloGroup.NUM",
          "default": "number"
        }) + "8",
        value: TELLO_NUM.H
      }, {
        text: (0, _translation.formatMessage)({
          id: "gui.blocklyText.telloGroup.NUM",
          "default": "number"
        }) + "9",
        value: TELLO_NUM.I
      }, {
        text: (0, _translation.formatMessage)({
          id: "gui.blocklyText.telloGroup.NUM",
          "default": "number"
        }) + "10",
        value: TELLO_NUM.J
      }];
    }
  }, {
    key: "_validateASCIIString",
    value: function _validateASCIIString(text) {
      var regx = /^[\x00-\x7e?,.`~\&^%$#@!*()"{}<>\]\[|\/+=-]+$/;
      var regx2 = / /;

      if (text && (!regx.test(text) || regx2.test(text)) || text == '') {
        return null;
      }

      return text;
    }
  }, {
    key: "_validateASCIIChar",
    value: function _validateASCIIChar(text) {
      var regx = /^[\x00-\x7e?,.`~\&^%$#@!*()"{}<>\]\[|\/+=-]$/;
      var regx2 = / /;

      if (text && !(regx.test(text) || regx2.test(text)) || text == '') {
        return null;
      }

      return text;
    }
  }, {
    key: "_validateNumPoint",
    value: function _validateNumPoint(text) {
      var regx = /^(\d*|\d*\.\d{1})$/;

      if (text && !regx.test(text)) {
        return null;
      }

      return text;
    }
  }]);
  return ScratchTellogroup;
}();

var _default = ScratchTellogroup;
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
    key: "setTelloIndexWithSN",
    value: function setTelloIndexWithSN(args) {}
  }, {
    key: "setTelloIndexWithSSID",
    value: function setTelloIndexWithSSID(args) {}
  }, {
    key: "scanTelloInNetwork",
    value: function scanTelloInNetwork(args) {}
  }, {
    key: "initTelloGroup",
    value: function initTelloGroup(args) {}
  }, {
    key: "telloSynchronousCommand",
    value: function telloSynchronousCommand(args) {}
  }, {
    key: "togglePaddle",
    value: function togglePaddle(args) {}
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
    key: "telloSetFly",
    value: function telloSetFly(args) {}
  }, {
    key: "telloClockRotation",
    value: function telloClockRotation(args) {}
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
    key: "telloTempMinAndMax",
    value: function telloTempMinAndMax(args) {}
  }, {
    key: "TelloAttitudePitch",
    value: function TelloAttitudePitch(args) {}
  }, {
    key: "telloAccelerationXYZ",
    value: function telloAccelerationXYZ(args) {}
  }, {
    key: "telloSpeedXYZ",
    value: function telloSpeedXYZ(args) {}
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
    key: "telloMissionPadXYZ",
    value: function telloMissionPadXYZ(args) {}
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
  "cs": {
    "gui.extensionName.telloGroup": "RMTT (skupina)",
    "gui.blocklyText.telloGroup.setTelloIndexWithSN": "nastavit Tello SN[SN] číslo na [INDEX]",
    "gui.blocklyText.telloGroup.setTelloIndexWithSSID": "nastavit Tello SSID[SSID] číslo na [INDEX]",
    "gui.blocklyText.telloGroup.scanTelloInNetwork": "skenovat [NUM] Tello v síti, časový limit [TIME] s",
    "gui.blocklyText.telloGroup.initTelloGroup": "Odpojit",
    "gui.blocklyText.telloGroup.telloSynchronousCommand": "Synchronní příkaz, čekací doba [TIME] sekund",
    "gui.blocklyText.tello.togglePaddle": "[TOGGLE] Režim Paddle",
    "gui.blocklyText.tello.telloTakeOff": "vzlétnout",
    "gui.blocklyText.tello.telloThrowAway": "Odhoďte do 5 sekund",
    "gui.blocklyText.tello.telloLanding": "přistát",
    "gui.blocklyText.telloGroup.telloSetFly": "[DIRECTION] [NUMS]cm",
    "gui.blocklyText.telloGroup.telloClockRotation": "[CLOCKWISE] rotace [NUMS] stupňů",
    "gui.blocklyText.tello.telloRoll": "převrácení [ROLL]",
    "gui.blocklyText.tello.telloSpeed": "nastavit rychlost na [NUMS]cm/s",
    "gui.blocklyText.tello.telloFlyToXY": "Leť (relativně k letounu) na x[X]cm y[Y]cm z[Z]cm rychlostí [SPEED]cm/s",
    "gui.blocklyText.tello.telloFlyCurve": "Let po oblouku x1[X1]cm y1[Y1]cm z1[Z1]cm a x2[X2]cm y2[Y2]cm z2[Z2]cm rychlost [SPEED]cm/s",
    "gui.blocklyText.tello.telloStopEmerygency": "Nouzové zastavení",
    "gui.blocklyText.tello.telloStopAndHover": "Zastavit pohyb a viset",
    "gui.blocklyText.tello.telloGetHeight": "Relativní výška (cm)",
    "gui.blocklyText.tello.telloBarometer": "Barometrická výška (m)",
    "gui.blocklyText.tello.telloTofDistance": "TOF výška (cm)",
    "gui.blocklyText.telloGroup.telloTempMinAndMax": "Hlavní deska [TEMP] (°C)",
    "gui.blocklyText.telloGroup.TelloAttitudePitch": "[ANGEL] úhel náklonu (°)",
    "gui.blocklyText.telloGroup.telloAccelerationXYZ": "Zrychlení [XYZ] (0.001g)",
    "gui.blocklyText.telloGroup.telloSpeedXYZ": "Rychlost [XYZ] (cm/s)",
    "gui.blocklyText.tello.telloPower": "Úroveň nabití baterie (%)",
    "gui.blocklyText.tello.telloToggleMon": "[TOGGLE] Detekce karet výzev",
    "gui.blocklyText.tello.telloSetMDireaction": "Nastavit pozici detekce [POSITION]",
    "gui.blocklyText.tello.telloFlyToMissionPad": "letět k MissionPad x[X]cm y[Y]cm z[Z]cm rychlostí [SPEED] cm/s Mid [MID]",
    "gui.blocklyText.tello.TelloFlyCurveMissionPad": "Let po oblouku pod kartou výzvy: x1[X1]cm y1[Y1]cm z1[Z1]cm a x2[X2]cm y2[Y2]cm z2[Z2]cm rychlost [SPEED]cm/s Mid[MID]",
    "gui.blocklyText.tello.telloJumpInMissionPad": "Skočit podél karty výzvy: x[X]cm y[Y]cm z[Z]cm, rychlost [SPEED]cm/s, otočení [YAW]° z Mid1 [MID1] na Mid2 [MID2]",
    "gui.blocklyText.tello.telloRotateWithYaw": "Otočit letoun na úhel [YAW] vzhledem k výzvové kartě [MID]",
    "gui.blocklyText.tello.MissionPad": "Číslo výzvové karty",
    "gui.blocklyText.tello.mid": "Výzvová karta",
    "gui.blocklyText.tello.telloCommandResponse": "Odpověď na příkaz",
    "gui.blocklyText.tello.telloQuerySpeed": "Aktuální rychlost",
    "gui.blocklyText.tello.telloTime": "Doba chodu motoru (s)",
    "gui.blocklyText.tello.telloWIFISign": "Wi-Fi SNR",
    "gui.blocklyText.tello.telloSDKVersion": "Verze Tello SDK",
    "gui.blocklyText.tello.telloSN": "Kód SN Tella",
    "gui.blocklyText.tello.telloQueryHardwareVersion": "Získat verzi hardwaru",
    "gui.blocklyText.tello.telloQueryTelloVersion": "Verze firmwaru Tella",
    "gui.blocklyText.tello.telloSetPitchRollYaw": "Nastavit hodnoty kanálů dálkového ovládání: roll [ROLL], pitch [PITCH], plyn [STRENGTH], yaw [YAW]",
    "gui.blocklyText.tello.telloQueryWifiVersion": "Verze Wi-Fi rozšiřujícího modulu",
    "gui.blocklyText.tello.telloReadESP32Version": "Verze firmwaru rozšiřujícího modulu",
    "gui.blocklyText.tello.telloSSID": "SSID rozšiřujícího modulu",
    "gui.blocklyText.tello.telloLightLEDWithColor": "Barva LED [COLOR]",
    "gui.blocklyText.tello.telloLightLEDWithColor_rgb": "Barva LED R:[RGBR] G:[RGBG] B:[RGBB]",
    "gui.blocklyText.tello.telloBreathLEDWithColor": "LED dýchající světlo: barva [COLOR], frekvence [TIME] Hz",
    "gui.blocklyText.tello.telloBreathLEDWithColor_rgb": "LED dýchající světlo R:[RGBR] G:[RGBG] B:[RGBB] frekvence: [TIME] Hz",
    "gui.blocklyText.tello.telloFlickerLEDWithColor": "LED blikání: barva 1 [COLOR1] a barva 2 [COLOR2], frekvence [TIME] Hz",
    "gui.blocklyText.tello.telloFlickerLEDWithColor_rgb": "Blikání LED R1:[RGBR1] G1:[RGBG1] B1:[RGBB1] - R2:[RGBR2] G2:[RGBG2] B2:[RGBB2] frekvence: [TIME] Hz",
    "gui.blocklyText.tello.telloShowPattern": "Zobrazit vzor [MARK]",
    "gui.blocklyText.tello.telloShowRollPattern": "Rolování vzoru: směr [DIRECT], frekvence [SPEED], vzor [MARK]",
    "gui.blocklyText.tello.telloDisplayText": "Zobrazit jeden znak [TEXT] barvou [COLOR]",
    "gui.blocklyText.tello.telloDisplayRollText": "Rolovat text: směr [DIRECT], frekvence [SPEED], text [TEXT], barva [COLOR]",
    "gui.blocklyText.tello.telloShowPatternWhenStart": "Nastavit vzor při zapnutí [MARK]",
    "gui.blocklyText.tello.telloResetPattern": "Obnovit výchozí spouštěcí vzor",
    "gui.blocklyText.tello.telloSetLight": "Nastavit jas obrazovky [NUM]",
    "gui.blocklyText.tello.telloReadTOF": "Číst TOF (mm)",
    "gui.blocklyText.tello.telloSendCMD": "Odeslat vlastní příkaz [CMD]",
    "gui.blocklyText.tello.telloReceiveMsg": "Přijatá textová zpráva [MSG]",
    "gui.blocklyText.tello.telloReceiveCustomNum": "Přijata vlastní odpovědní hodnota",
    "gui.blocklyText.tello.telloSendDirective": "Odeslat prostou zprávu [CMD]",
    "gui.blocklyText.tello.telloRollText_up": "Nahoru",
    "gui.blocklyText.tello.telloRollText_down": "Dolů",
    "gui.blocklyText.tello.telloRollText_left": "Vlevo",
    "gui.blocklyText.tello.telloRollText_right": "Vpravo",
    "gui.blocklyText.romeo.open": "Zapnout",
    "gui.blocklyText.romeo.close": "Vypnout",
    "gui.blocklyText.telloGroup.TEMPH": "Maximální teplota",
    "gui.blocklyText.telloGroup.TEMPL": "Nejnižší teplota",
    "gui.blocklyText.telloGroup.pitch": "Sklon",
    "gui.blocklyText.telloGroup.roll": "Náklon",
    "gui.blocklyText.telloGroup.translation": "Posun",
    "gui.blocklyText.tello.telloRollForward": "vpřed (f)",
    "gui.blocklyText.tello.telloRollBack": "vzad (b)",
    "gui.blocklyText.tello.telloRollLeft": "vlevo (l)",
    "gui.blocklyText.tello.telloRollRight": "vpravo (r)",
    "gui.blocklyText.tello.direction_all": "Vše",
    "gui.blocklyText.tello.direction_blow": "Pohled dolů",
    "gui.blocklyText.tello.direction_front": "Pohled zepředu",
    "gui.blocklyText.tello.midfastest": "m-1",
    "gui.blocklyText.tello.midlatest": "m-2",
    "gui.blocklyText.telloGroup.telloRise": "Nahoru",
    "gui.blocklyText.telloGroup.telloDown": "Dolů",
    "gui.blocklyText.telloGroup.telloGoahead": "Vpřed",
    "gui.blocklyText.telloGroup.telloBack": "Vzad",
    "gui.blocklyText.telloGroup.telloTurnLeft": "Vlevo",
    "gui.blocklyText.telloGroup.telloTurnRight": "Vpravo",
    "gui.blocklyText.tello.telloTogglePaddle_enable": "Vstoupit",
    "gui.blocklyText.tello.telloTogglePaddle_disabled": "Opustit",
    "gui.blocklyText.telloGroup.allTellos": "všechny",
    "gui.blocklyText.telloGroup.NUM": "Číslo",
    "gui.blocklyText.telloGroup.telloClockwiseRotation": "Po směru hodin",
    "gui.blocklyText.telloGroup.telloCounterclockwiseSelection": "Proti směru hodin"
  },
  "de": {
    "gui.blocklyText.telloGroup.setTelloIndexWithSN": "set Tello SN[SN] number as [INDEX]",
    "gui.blocklyText.telloGroup.setTelloIndexWithSSID": "set Tello SSID[SSID] number as [INDEX]",
    "gui.blocklyText.telloGroup.initTelloGroup": "Disconnect",
    "gui.blocklyText.telloGroup.telloSynchronousCommand": "Synchronous command waiting time [TIME] seconds",
    "gui.blocklyText.tello.togglePaddle": "[TOGGLE] Paddle Mode",
    "gui.blocklyText.tello.telloTakeOff": "take off",
    "gui.blocklyText.tello.telloThrowAway": "Throw away in 5 seconds",
    "gui.blocklyText.tello.telloLanding": "land",
    "gui.blocklyText.telloGroup.telloSetFly": "[DIRECTION] [NUMS]cm",
    "gui.blocklyText.telloGroup.telloClockRotation": "[CLOCKWISE] Rotation [NUMS] degrees",
    "gui.blocklyText.tello.telloRoll": "flip [ROLL]",
    "gui.blocklyText.tello.telloSpeed": "set speed to [NUMS]cm/s",
    "gui.blocklyText.tello.telloFlyToXY": "Fly (relative to the aircraft) x[X]cm y[Y]cm z[Z]cm speed [SPEED]cm/s",
    "gui.blocklyText.tello.telloFlyCurve": "Flying curve warp x1[X1]cm y1[Y1]cm z1[Z1]cm and x2[X2]cm y2[Y2]cm z2[Z2]cm Speed ​​[SPEED] cm/s",
    "gui.blocklyText.tello.telloStopEmerygency": "Emergency Stop",
    "gui.blocklyText.tello.telloStopAndHover": "Stop motion and hover",
    "gui.blocklyText.tello.telloGetHeight": "Relative Height (cm)",
    "gui.blocklyText.tello.telloBarometer": "Barometer Height (m)",
    "gui.blocklyText.tello.telloTofDistance": "TOF Height (cm)",
    "gui.blocklyText.telloGroup.telloTempMinAndMax": "Main board [TEMP](°C)",
    "gui.blocklyText.telloGroup.TelloAttitudePitch": "[ANGEL] attitude angle(°)",
    "gui.blocklyText.telloGroup.telloAccelerationXYZ": "Acceleration [XYZ] (0.001g)",
    "gui.blocklyText.telloGroup.telloSpeedXYZ": "Speed [XYZ] (cm/s)",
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
    "gui.blocklyText.romeo.open": "Turn on",
    "gui.blocklyText.romeo.close": "Turn off",
    "gui.blocklyText.telloGroup.TEMPH": "Maximum temperature",
    "gui.blocklyText.telloGroup.TEMPL": "lowest temperature",
    "gui.blocklyText.telloGroup.pitch": "pitch",
    "gui.blocklyText.telloGroup.roll": "roll",
    "gui.blocklyText.telloGroup.translation": "translation",
    "gui.blocklyText.tello.telloRollForward": "forward(f)",
    "gui.blocklyText.tello.telloRollBack": "back(b)",
    "gui.blocklyText.tello.telloRollLeft": "left(l)",
    "gui.blocklyText.tello.telloRollRight": "right(r)",
    "gui.blocklyText.tello.direction_all": "All",
    "gui.blocklyText.tello.direction_blow": "Down View",
    "gui.blocklyText.tello.direction_front": "Front View",
    "gui.blocklyText.tello.midfastest": "m-1",
    "gui.blocklyText.tello.midlatest": "m-2",
    "gui.blocklyText.telloGroup.telloRise": "Rise",
    "gui.blocklyText.telloGroup.telloDown": "Down",
    "gui.blocklyText.telloGroup.telloGoahead": "Go",
    "gui.blocklyText.telloGroup.telloBack": "Back",
    "gui.blocklyText.telloGroup.telloTurnLeft": "Left",
    "gui.blocklyText.telloGroup.telloTurnRight": "Right",
    "gui.blocklyText.tello.telloTogglePaddle_enable": "Enter",
    "gui.blocklyText.tello.telloTogglePaddle_disabled": "Exit",
    "gui.blocklyText.telloGroup.allTellos": "all",
    "gui.blocklyText.telloGroup.NUM": "number ",
    "gui.blocklyText.telloGroup.telloClockwiseRotation": "Clockwise",
    "gui.blocklyText.telloGroup.telloCounterclockwiseSelection": "Counterclockwise"
  },
  "el": {
    "gui.blocklyText.romeo.open": "Turn on",
    "gui.blocklyText.romeo.close": "Turn off"
  },
  "en": {
    "gui.extensionName.telloGroup": "RMTT (Group)",
    "gui.blocklyText.telloGroup.setTelloIndexWithSN": "set Tello SN[SN] number as [INDEX]",
    "gui.blocklyText.telloGroup.setTelloIndexWithSSID": "set Tello SSID[SSID] number as [INDEX]",
    "gui.blocklyText.telloGroup.scanTelloInNetwork": "scan [NUM] Tello in network timeout [TIME]s",
    "gui.blocklyText.telloGroup.initTelloGroup": "Disconnect",
    "gui.blocklyText.telloGroup.telloSynchronousCommand": "Synchronous command waiting time [TIME] seconds",
    "gui.blocklyText.tello.togglePaddle": "[TOGGLE] Paddle Mode",
    "gui.blocklyText.tello.telloTakeOff": "take off",
    "gui.blocklyText.tello.telloThrowAway": "Throw away in 5 seconds",
    "gui.blocklyText.tello.telloLanding": "land",
    "gui.blocklyText.telloGroup.telloSetFly": "[DIRECTION] [NUMS]cm",
    "gui.blocklyText.telloGroup.telloClockRotation": "[CLOCKWISE] Rotation [NUMS] degrees",
    "gui.blocklyText.tello.telloRoll": "flip [ROLL]",
    "gui.blocklyText.tello.telloSpeed": "set speed to [NUMS]cm/s",
    "gui.blocklyText.tello.telloFlyToXY": "Fly (relative to the aircraft) x[X]cm y[Y]cm z[Z]cm speed [SPEED]cm/s",
    "gui.blocklyText.tello.telloFlyCurve": "Flying curve warp x1[X1]cm y1[Y1]cm z1[Z1]cm and x2[X2]cm y2[Y2]cm z2[Z2]cm Speed ​​[SPEED] cm/s",
    "gui.blocklyText.tello.telloStopEmerygency": "Emergency Stop",
    "gui.blocklyText.tello.telloStopAndHover": "Stop motion and hover",
    "gui.blocklyText.tello.telloGetHeight": "Relative Height (cm)",
    "gui.blocklyText.tello.telloBarometer": "Barometer Height (m)",
    "gui.blocklyText.tello.telloTofDistance": "TOF Height (cm)",
    "gui.blocklyText.telloGroup.telloTempMinAndMax": "Main board [TEMP](°C)",
    "gui.blocklyText.telloGroup.TelloAttitudePitch": "[ANGEL] attitude angle(°)",
    "gui.blocklyText.telloGroup.telloAccelerationXYZ": "Acceleration [XYZ] (0.001g)",
    "gui.blocklyText.telloGroup.telloSpeedXYZ": "Speed [XYZ] (cm/s)",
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
    "gui.blocklyText.romeo.open": "Turn on",
    "gui.blocklyText.romeo.close": "Turn off",
    "gui.blocklyText.telloGroup.TEMPH": "Maximum temperature",
    "gui.blocklyText.telloGroup.TEMPL": "lowest temperature",
    "gui.blocklyText.telloGroup.pitch": "pitch",
    "gui.blocklyText.telloGroup.roll": "roll",
    "gui.blocklyText.telloGroup.translation": "translation",
    "gui.blocklyText.tello.telloRollForward": "forward(f)",
    "gui.blocklyText.tello.telloRollBack": "back(b)",
    "gui.blocklyText.tello.telloRollLeft": "left(l)",
    "gui.blocklyText.tello.telloRollRight": "right(r)",
    "gui.blocklyText.tello.direction_all": "All",
    "gui.blocklyText.tello.direction_blow": "Down View",
    "gui.blocklyText.tello.direction_front": "Front View",
    "gui.blocklyText.tello.midfastest": "m-1",
    "gui.blocklyText.tello.midlatest": "m-2",
    "gui.blocklyText.telloGroup.telloRise": "Rise",
    "gui.blocklyText.telloGroup.telloDown": "Down",
    "gui.blocklyText.telloGroup.telloGoahead": "Go",
    "gui.blocklyText.telloGroup.telloBack": "Back",
    "gui.blocklyText.telloGroup.telloTurnLeft": "Left",
    "gui.blocklyText.telloGroup.telloTurnRight": "Right",
    "gui.blocklyText.tello.telloTogglePaddle_enable": "Enter",
    "gui.blocklyText.tello.telloTogglePaddle_disabled": "Exit",
    "gui.blocklyText.telloGroup.allTellos": "all",
    "gui.blocklyText.telloGroup.NUM": "number",
    "gui.blocklyText.telloGroup.telloClockwiseRotation": "Clockwise",
    "gui.blocklyText.telloGroup.telloCounterclockwiseSelection": "Counterclockwise"
  },
  "es-419": {
    "gui.blocklyText.romeo.open": "Encender",
    "gui.blocklyText.romeo.close": "Apagar"
  },
  "fr": {
    "gui.blocklyText.romeo.open": "Turn on",
    "gui.blocklyText.romeo.close": "Turn off"
  },
  "ko": {
    "gui.blocklyText.romeo.open": "열기",
    "gui.blocklyText.romeo.close": "닫기"
  },
  "it": {
    "gui.blocklyText.telloGroup.setTelloIndexWithSN": "set Tello SN[SN] number as [INDEX]",
    "gui.blocklyText.telloGroup.setTelloIndexWithSSID": "set Tello SSID[SSID] number as [INDEX]",
    "gui.blocklyText.telloGroup.scanTelloInNetwork": "scan [NUM] Tello in network timeout [TIME]s",
    "gui.blocklyText.telloGroup.initTelloGroup": "Disconnect",
    "gui.blocklyText.telloGroup.telloSynchronousCommand": "Synchronous command waiting time [TIME] seconds",
    "gui.blocklyText.tello.togglePaddle": "[TOGGLE] Paddle Mode",
    "gui.blocklyText.tello.telloTakeOff": "decollo",
    "gui.blocklyText.tello.telloThrowAway": "Throw away in 5 seconds",
    "gui.blocklyText.tello.telloLanding": "atterraggio",
    "gui.blocklyText.telloGroup.telloSetFly": "[DIRECTION] [NUMS]cm",
    "gui.blocklyText.telloGroup.telloClockRotation": "[CLOCKWISE] Rotation [NUMS] degrees",
    "gui.blocklyText.tello.telloRoll": "capriola [ROLL]",
    "gui.blocklyText.tello.telloSpeed": "imposta velocità a [NUMS]cm/s",
    "gui.blocklyText.tello.telloFlyToXY": "Fly (relative to the aircraft) x[X]cm y[Y]cm z[Z]cm speed [SPEED]cm/s",
    "gui.blocklyText.tello.telloFlyCurve": "Flying curve warp x1[X1]cm y1[Y1]cm z1[Z1]cm and x2[X2]cm y2[Y2]cm z2[Z2]cm Speed ​​[SPEED] cm/s",
    "gui.blocklyText.tello.telloStopEmerygency": "Emergency Stop",
    "gui.blocklyText.tello.telloStopAndHover": "Stop motion and hover",
    "gui.blocklyText.tello.telloGetHeight": "Relative Height (cm)",
    "gui.blocklyText.tello.telloBarometer": "Barometer Height (m)",
    "gui.blocklyText.tello.telloTofDistance": "TOF Height (cm)",
    "gui.blocklyText.telloGroup.telloTempMinAndMax": "Main board [TEMP](°C)",
    "gui.blocklyText.telloGroup.TelloAttitudePitch": "[ANGEL] attitude angle(°)",
    "gui.blocklyText.telloGroup.telloAccelerationXYZ": "Acceleration [XYZ] (0.001g)",
    "gui.blocklyText.telloGroup.telloSpeedXYZ": "Speed [XYZ] (cm/s)",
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
    "gui.blocklyText.telloGroup.TEMPH": "Maximum temperature",
    "gui.blocklyText.telloGroup.TEMPL": "lowest temperature",
    "gui.blocklyText.telloGroup.pitch": "pitch",
    "gui.blocklyText.telloGroup.roll": "roll",
    "gui.blocklyText.telloGroup.translation": "translation",
    "gui.blocklyText.tello.telloRollForward": "avanti(f)",
    "gui.blocklyText.tello.telloRollBack": "indietro(b)",
    "gui.blocklyText.tello.telloRollLeft": "sinistra(l)",
    "gui.blocklyText.tello.telloRollRight": "destra(r)",
    "gui.blocklyText.telloGroup.telloClockwiseRotation": "Clockwise",
    "gui.blocklyText.telloGroup.telloCounterclockwiseSelection": "Counterclockwise",
    "gui.blocklyText.tello.direction_all": "All",
    "gui.blocklyText.tello.direction_blow": "Down View",
    "gui.blocklyText.tello.direction_front": "Front View",
    "gui.blocklyText.tello.midfastest": "m-1",
    "gui.blocklyText.tello.midlatest": "m-2",
    "gui.blocklyText.telloGroup.telloRise": "Rise",
    "gui.blocklyText.telloGroup.telloDown": "Down",
    "gui.blocklyText.telloGroup.telloGoahead": "Go",
    "gui.blocklyText.telloGroup.telloBack": "Back",
    "gui.blocklyText.telloGroup.telloTurnLeft": "Left",
    "gui.blocklyText.telloGroup.telloTurnRight": "Right",
    "gui.blocklyText.tello.telloTogglePaddle_enable": "Enter",
    "gui.blocklyText.tello.telloTogglePaddle_disabled": "Exit",
    "gui.blocklyText.telloGroup.allTellos": "all",
    "gui.blocklyText.telloGroup.NUM": "number"
  },
  "hu": {
    "gui.blocklyText.telloGroup.setTelloIndexWithSN": "set Tello SN[SN] number as [INDEX]",
    "gui.blocklyText.telloGroup.setTelloIndexWithSSID": "set Tello SSID[SSID] number as [INDEX]",
    "gui.blocklyText.telloGroup.initTelloGroup": "Disconnect",
    "gui.blocklyText.telloGroup.telloSynchronousCommand": "Synchronous command waiting time [TIME] seconds",
    "gui.blocklyText.tello.togglePaddle": "[TOGGLE] Paddle Mode",
    "gui.blocklyText.tello.telloTakeOff": "take off",
    "gui.blocklyText.tello.telloThrowAway": "Throw away in 5 seconds",
    "gui.blocklyText.tello.telloLanding": "land",
    "gui.blocklyText.telloGroup.telloSetFly": "[DIRECTION] [NUMS]cm",
    "gui.blocklyText.telloGroup.telloClockRotation": "[CLOCKWISE] Rotation [NUMS] degrees",
    "gui.blocklyText.tello.telloRoll": "flip [ROLL]",
    "gui.blocklyText.tello.telloSpeed": "set speed to [NUMS]cm/s",
    "gui.blocklyText.tello.telloFlyToXY": "Fly to x[X]cm y[Y]cm z[Z]cm speed [SPEED]cm/s",
    "gui.blocklyText.tello.telloFlyCurve": "Flying curve warp x1[X1]cm y1[Y1]cm z1[Z1]cm and x2[X2]cm y2[Y2]cm z2[Z2]cm Speed ​​[SPEED] cm/s",
    "gui.blocklyText.tello.telloStopEmerygency": "Emergency Stop",
    "gui.blocklyText.tello.telloStopAndHover": "Stop motion and hover",
    "gui.blocklyText.tello.telloGetHeight": "Relative Height (cm)",
    "gui.blocklyText.tello.telloBarometer": "Barometer Height (m)",
    "gui.blocklyText.tello.telloTofDistance": "TOF Height (cm)",
    "gui.blocklyText.telloGroup.telloTempMinAndMax": "Main board [TEMP](°C)",
    "gui.blocklyText.telloGroup.TelloAttitudePitch": "[ANGEL] attitude angle",
    "gui.blocklyText.telloGroup.telloAccelerationXYZ": "Acceleration [XYZ] (0.001g)",
    "gui.blocklyText.telloGroup.telloSpeedXYZ": "Speed [XYZ] (cm/s)",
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
    "gui.blocklyText.tello.telloRollText_up": "Up",
    "gui.blocklyText.tello.telloRollText_down": "Down",
    "gui.blocklyText.tello.telloRollText_left": "Left",
    "gui.blocklyText.tello.telloRollText_right": "Right",
    "gui.blocklyText.romeo.open": "Turn on",
    "gui.blocklyText.romeo.close": "Turn off",
    "gui.blocklyText.telloGroup.TEMPH": "Maximum temperature",
    "gui.blocklyText.telloGroup.TEMPL": "lowest temperature",
    "gui.blocklyText.telloGroup.pitch": "pitch",
    "gui.blocklyText.telloGroup.roll": "roll",
    "gui.blocklyText.telloGroup.translation": "translation",
    "gui.blocklyText.tello.telloRollForward": "forward(f)",
    "gui.blocklyText.tello.telloRollBack": "back(b)",
    "gui.blocklyText.tello.telloRollLeft": "left(l)",
    "gui.blocklyText.tello.telloRollRight": "right(r)",
    "gui.blocklyText.tello.direction_all": "All",
    "gui.blocklyText.tello.direction_blow": "Down View",
    "gui.blocklyText.tello.direction_front": "Front View",
    "gui.blocklyText.tello.midfastest": "m-1",
    "gui.blocklyText.tello.midlatest": "m-2",
    "gui.blocklyText.telloGroup.telloRise": "Rise",
    "gui.blocklyText.telloGroup.telloDown": "Down",
    "gui.blocklyText.telloGroup.telloGoahead": "Go",
    "gui.blocklyText.telloGroup.telloBack": "Back",
    "gui.blocklyText.telloGroup.telloTurnLeft": "Left",
    "gui.blocklyText.telloGroup.telloTurnRight": "Right",
    "gui.blocklyText.tello.telloTogglePaddle_enable": "Enter",
    "gui.blocklyText.tello.telloTogglePaddle_disabled": "Exit",
    "gui.blocklyText.telloGroup.allTellos": "all",
    "gui.blocklyText.telloGroup.NUM": "number ",
    "gui.blocklyText.telloGroup.telloClockwiseRotation": "Clockwise",
    "gui.blocklyText.telloGroup.telloCounterclockwiseSelection": "Counterclockwise"
  },
  "ja": {
    "gui.blocklyText.telloGroup.setTelloIndexWithSN": "Tello SN[SN] を [INDEX] に設定",
    "gui.blocklyText.telloGroup.setTelloIndexWithSSID": "Tello SSID[SSID] を [INDEX] に設定",
    "gui.blocklyText.telloGroup.initTelloGroup": "接続解除",
    "gui.blocklyText.telloGroup.telloSynchronousCommand": "同期コマンド 待機時間 [TIME] 秒",
    "gui.blocklyText.tello.togglePaddle": "[TOGGLE] パドルモード",
    "gui.blocklyText.tello.telloTakeOff": "離陸",
    "gui.blocklyText.tello.telloThrowAway": "Throw & Go (5秒以内にそっとトス)",
    "gui.blocklyText.tello.telloLanding": "着陸",
    "gui.blocklyText.telloGroup.telloSetFly": "[DIRECTION] [NUMS]cm",
    "gui.blocklyText.telloGroup.telloClockRotation": "[CLOCKWISE] に回転 [NUMS] 度",
    "gui.blocklyText.tello.telloRoll": "宙返り [ROLL]",
    "gui.blocklyText.tello.telloSpeed": "速さ [NUMS]cm/s にセット",
    "gui.blocklyText.tello.telloFlyToXY": "飛行(機体相対) x[X]cm y[Y]cm z[Z]cm 速度[SPEED]cm/s",
    "gui.blocklyText.tello.telloFlyCurve": "カーブ x1[X1]cm y1[Y1]cm z1[Z1]cm → x2[X2]cm y2[Y2]cm z2[Z2]cm 速さ ​​[SPEED] cm/s",
    "gui.blocklyText.tello.telloStopEmerygency": "緊急停止",
    "gui.blocklyText.tello.telloStopAndHover": "ストップ&ホバリング",
    "gui.blocklyText.tello.telloGetHeight": "相対高度(m)",
    "gui.blocklyText.tello.telloBarometer": "気圧計高度(m)",
    "gui.blocklyText.tello.telloTofDistance": "TOF高度(cm)",
    "gui.blocklyText.telloGroup.telloTempMinAndMax": "メインボード [TEMP](°C)",
    "gui.blocklyText.telloGroup.TelloAttitudePitch": "[ANGEL] 姿勢角(°)",
    "gui.blocklyText.telloGroup.telloAccelerationXYZ": "加速度 [XYZ] (0.001g)",
    "gui.blocklyText.telloGroup.telloSpeedXYZ": "速さ [XYZ] (cm/s)",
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
    "gui.blocklyText.tello.telloRollText_up": "上",
    "gui.blocklyText.tello.telloRollText_down": "下",
    "gui.blocklyText.tello.telloRollText_left": "左",
    "gui.blocklyText.tello.telloRollText_right": "右",
    "gui.blocklyText.romeo.open": "Turn on",
    "gui.blocklyText.romeo.close": "Turn off",
    "gui.blocklyText.telloGroup.TEMPH": "最高温度",
    "gui.blocklyText.telloGroup.TEMPL": "最低温度",
    "gui.blocklyText.telloGroup.pitch": "ピッチ軸",
    "gui.blocklyText.telloGroup.roll": "ロール軸",
    "gui.blocklyText.telloGroup.translation": "並進軸",
    "gui.blocklyText.tello.telloRollForward": "前方(f)",
    "gui.blocklyText.tello.telloRollBack": "後方(b)",
    "gui.blocklyText.tello.telloRollLeft": "左(l)",
    "gui.blocklyText.tello.telloRollRight": "右(r)",
    "gui.blocklyText.tello.direction_all": "両方",
    "gui.blocklyText.tello.direction_blow": "下方ビジョン",
    "gui.blocklyText.tello.direction_front": "前方ビジョン",
    "gui.blocklyText.tello.midfastest": "m-1",
    "gui.blocklyText.tello.midlatest": "m-2",
    "gui.blocklyText.telloGroup.telloRise": "上昇",
    "gui.blocklyText.telloGroup.telloDown": "下降",
    "gui.blocklyText.telloGroup.telloGoahead": "前",
    "gui.blocklyText.telloGroup.telloBack": "後",
    "gui.blocklyText.telloGroup.telloTurnLeft": "左",
    "gui.blocklyText.telloGroup.telloTurnRight": "右",
    "gui.blocklyText.tello.telloTogglePaddle_enable": "ON",
    "gui.blocklyText.tello.telloTogglePaddle_disabled": "OFF",
    "gui.blocklyText.telloGroup.allTellos": "すべての",
    "gui.blocklyText.telloGroup.NUM": "ナンバー",
    "gui.blocklyText.telloGroup.telloClockwiseRotation": "時計回り",
    "gui.blocklyText.telloGroup.telloCounterclockwiseSelection": "反時計回り"
  },
  "th": {
    "gui.blocklyText.romeo.open": "เปิด",
    "gui.blocklyText.romeo.close": "ปิด"
  },
  "pt": {
    "gui.blocklyText.romeo.open": "Ligar",
    "gui.blocklyText.romeo.close": "Desligar"
  },
  "pt-br": {
    "gui.blocklyText.telloGroup.setTelloIndexWithSN": "Configurar o número de série do Tello SN[SN] como [INDEX]",
    "gui.blocklyText.telloGroup.setTelloIndexWithSSID": "Configurar o SSID[SSID] do Tello como [INDEX]",
    "gui.blocklyText.telloGroup.scanTelloInNetwork": "Digitalizar [NUM] Tello na rede, tempo limite [TIME]s",
    "gui.blocklyText.telloGroup.initTelloGroup": "Desconectar",
    "gui.blocklyText.telloGroup.telloSynchronousCommand": "Tempo de espera por comando síncrono [TIME] segundos",
    "gui.blocklyText.tello.togglePaddle": "[TOGGLE] Modo de Pás",
    "gui.blocklyText.tello.telloTakeOff": "decolar",
    "gui.blocklyText.tello.telloThrowAway": "Jogar fora em 5 segundos",
    "gui.blocklyText.tello.telloLanding": "pousar",
    "gui.blocklyText.telloGroup.telloSetFly": "[DIRECTION] [NUMS]cm",
    "gui.blocklyText.telloGroup.telloClockRotation": "Rotação [CLOCKWISE] [NUMS] graus",
    "gui.blocklyText.tello.telloRoll": "girar [ROLL]",
    "gui.blocklyText.tello.telloSpeed": "definir velocidade para [NUMS]cm/s",
    "gui.blocklyText.tello.telloFlyToXY": "Voar (em relação à aeronave) x[X]cm y[Y]cm z[Z]cm velocidade [SPEED]cm/s",
    "gui.blocklyText.tello.telloFlyCurve": "Curva de voo distorcida x1[X1]cm y1[Y1]cm z1[Z1]cm e x2[X2]cm y2[Y2]cm z2[Z2]cm Velocidade ??[SPEED] cm/s",
    "gui.blocklyText.tello.telloStopEmerygency": "Parada de emergência",
    "gui.blocklyText.tello.telloStopAndHover": "Parar movimento e pairar",
    "gui.blocklyText.tello.telloGetHeight": "Altura relativa (cm)",
    "gui.blocklyText.tello.telloBarometer": "Altura do barômetro (m)",
    "gui.blocklyText.tello.telloTofDistance": "Altura TOF (cm)",
    "gui.blocklyText.telloGroup.telloTempMinAndMax": "Placa principal [TEMP]",
    "gui.blocklyText.telloGroup.TelloAttitudePitch": "[ANGEL] Ângulo de atitude (°)",
    "gui.blocklyText.telloGroup.telloAccelerationXYZ": "Aceleração [XYZ] (0.001g)",
    "gui.blocklyText.telloGroup.telloSpeedXYZ": "Velocidade [XYZ] (cm/s)",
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
    "gui.blocklyText.tello.telloRollText_up": "Cima",
    "gui.blocklyText.tello.telloRollText_down": "Baixo",
    "gui.blocklyText.tello.telloRollText_left": "Esquerda",
    "gui.blocklyText.tello.telloRollText_right": "Direita",
    "gui.blocklyText.romeo.open": "Ligar",
    "gui.blocklyText.romeo.close": "Desligar",
    "gui.blocklyText.telloGroup.TEMPH": "Temperatura máxima",
    "gui.blocklyText.telloGroup.TEMPL": "Temperatura mais baixa",
    "gui.blocklyText.telloGroup.pitch": "Inclinação",
    "gui.blocklyText.telloGroup.roll": "Rotação",
    "gui.blocklyText.telloGroup.translation": "Tradução",
    "gui.blocklyText.tello.telloRollForward": "para frente (f)",
    "gui.blocklyText.tello.telloRollBack": "para trás (b)",
    "gui.blocklyText.tello.telloRollLeft": "para a esquerda (l)",
    "gui.blocklyText.tello.telloRollRight": "para a direita (r)",
    "gui.blocklyText.tello.direction_all": "Todos",
    "gui.blocklyText.tello.direction_blow": "Vista Inferior",
    "gui.blocklyText.tello.direction_front": "Vista Frontal",
    "gui.blocklyText.tello.midfastest": "m-1",
    "gui.blocklyText.tello.midlatest": "m-2",
    "gui.blocklyText.telloGroup.telloRise": "Subir",
    "gui.blocklyText.telloGroup.telloDown": "Descer",
    "gui.blocklyText.telloGroup.telloGoahead": "Ir",
    "gui.blocklyText.telloGroup.telloBack": "Voltar",
    "gui.blocklyText.telloGroup.telloTurnLeft": "Esquerda",
    "gui.blocklyText.telloGroup.telloTurnRight": "Direita",
    "gui.blocklyText.tello.telloTogglePaddle_enable": "Entrar",
    "gui.blocklyText.tello.telloTogglePaddle_disabled": "Sair",
    "gui.blocklyText.telloGroup.allTellos": "todos",
    "gui.blocklyText.telloGroup.NUM": "Número",
    "gui.blocklyText.telloGroup.telloClockwiseRotation": "No sentido horário",
    "gui.blocklyText.telloGroup.telloCounterclockwiseSelection": "Anti-horário"
  },
  "ro": {
    "gui.extensionName.telloGroup": "RMTT (grup)",
    "gui.blocklyText.telloGroup.setTelloIndexWithSN": "setează Tello SN[SN] ca număr [INDEX]",
    "gui.blocklyText.telloGroup.setTelloIndexWithSSID": "setează Tello SSID[SSID] ca număr [INDEX]",
    "gui.blocklyText.telloGroup.scanTelloInNetwork": "scanează [NUM] Tello în rețea, timeout [TIME]s",
    "gui.blocklyText.telloGroup.initTelloGroup": "Deconectare",
    "gui.blocklyText.telloGroup.telloSynchronousCommand": "Comandă sincronă, timp așteptare [TIME] secunde",
    "gui.blocklyText.tello.togglePaddle": "[TOGGLE] Mod Paddle",
    "gui.blocklyText.tello.telloTakeOff": "Decolează",
    "gui.blocklyText.tello.telloThrowAway": "Aruncă în 5 secunde",
    "gui.blocklyText.tello.telloLanding": "Aterizează",
    "gui.blocklyText.telloGroup.telloSetFly": "[DIRECTION] [NUMS] cm",
    "gui.blocklyText.telloGroup.telloClockRotation": "[CLOCKWISE] rotație [NUMS] grade",
    "gui.blocklyText.tello.telloRoll": "flip [ROLL]",
    "gui.blocklyText.tello.telloSpeed": "setează viteza la [NUMS] cm/s",
    "gui.blocklyText.tello.telloFlyToXY": "Zboară (relativ la aeronavă) x[X]cm y[Y]cm z[Z]cm viteză [SPEED]cm/s",
    "gui.blocklyText.tello.telloFlyCurve": "Zbor curbă warp x1[X1]cm y1[Y1]cm z1[Z1]cm și x2[X2]cm y2[Y2]cm z2[Z2]cm viteză [SPEED] cm/s",
    "gui.blocklyText.tello.telloStopEmerygency": "Oprire de urgență",
    "gui.blocklyText.tello.telloStopAndHover": "Oprește mișcarea și plutește",
    "gui.blocklyText.tello.telloGetHeight": "Înălțime relativă (cm)",
    "gui.blocklyText.tello.telloBarometer": "Înălțime barometrică (m)",
    "gui.blocklyText.tello.telloTofDistance": "Înălțime TOF (cm)",
    "gui.blocklyText.telloGroup.telloTempMinAndMax": "Placă principală [TEMP](°C)",
    "gui.blocklyText.telloGroup.TelloAttitudePitch": "[ANGEL] unghi de atitudine (°)",
    "gui.blocklyText.telloGroup.telloAccelerationXYZ": "Accelerație [XYZ] (0.001g)",
    "gui.blocklyText.telloGroup.telloSpeedXYZ": "Viteză [XYZ] (cm/s)",
    "gui.blocklyText.tello.telloPower": "Nivelul de încărcare a bateriei (%)",
    "gui.blocklyText.tello.telloToggleMon": "[TOGGLE] Detectare cartelă provocare",
    "gui.blocklyText.tello.telloSetMDireaction": "Setează poziția de detectare [POSITION]",
    "gui.blocklyText.tello.telloFlyToMissionPad": "zboară la MissionPad x[X]cm y[Y]cm z[Z]cm cu viteză [SPEED] cm/s Mid [MID]",
    "gui.blocklyText.tello.TelloFlyCurveMissionPad": "Zbor pe arc sub cartela de provocare x1[X1]cm y1[Y1]cm z1[Z1]cm și x2[X2]cm y2[Y2]cm z2[Z2]cm viteză [SPEED]cm/s Mid[MID]",
    "gui.blocklyText.tello.telloJumpInMissionPad": "Sari de-a lungul cartelei de provocare x[X]cm y[Y]cm z[Z]cm viteză [SPEED]cm/s yaw [YAW] grade de la Mid1 [MID1] la Mid2 [MID2]",
    "gui.blocklyText.tello.telloRotateWithYaw": "Aeronava se rotește la unghiul [YAW] relativ la cartela de provocare [MID]",
    "gui.blocklyText.tello.MissionPad": "Număr cartelă de provocare",
    "gui.blocklyText.tello.mid": "Cartelă de provocare",
    "gui.blocklyText.tello.telloCommandResponse": "Răspuns la comandă",
    "gui.blocklyText.tello.telloQuerySpeed": "Viteză curentă",
    "gui.blocklyText.tello.telloTime": "Timp funcționare motor (s)",
    "gui.blocklyText.tello.telloWIFISign": "SNR Wi-Fi",
    "gui.blocklyText.tello.telloSDKVersion": "Versiune SDK Tello",
    "gui.blocklyText.tello.telloSN": "Cod SN Tello",
    "gui.blocklyText.tello.telloQueryHardwareVersion": "Obține versiunea hardware",
    "gui.blocklyText.tello.telloQueryTelloVersion": "Versiune firmware Tello",
    "gui.blocklyText.tello.telloSetPitchRollYaw": "Setează pozițiile stick-urilor telecomenzii: roll [ROLL], pitch [PITCH], accelerație [STRENGTH], yaw [YAW]",
    "gui.blocklyText.tello.telloQueryWifiVersion": "versiunea Wi-Fi a modulului de extensie",
    "gui.blocklyText.tello.telloReadESP32Version": "versiunea firmware a modulului de expansiune",
    "gui.blocklyText.tello.telloSSID": "SSID-ul modulului de expansiune",
    "gui.blocklyText.tello.telloLightLEDWithColor": "Culoare LED[COLOR]",
    "gui.blocklyText.tello.telloLightLEDWithColor_rgb": "Culoare LED R:[RGBR] G:[RGBG] B:[RGBB]",
    "gui.blocklyText.tello.telloBreathLEDWithColor": "Lumină LED respirație, culoare [COLOR], frecvență [TIME](Hz)",
    "gui.blocklyText.tello.telloBreathLEDWithColor_rgb": "Lumină LED respirație R:[RGBR] G:[RGBG] B:[RGBB] frecvență:[TIME](Hz)",
    "gui.blocklyText.tello.telloFlickerLEDWithColor": "LED clipește culoare 1[COLOR1] și culoare 2[COLOR2] frecvență [TIME](Hz)",
    "gui.blocklyText.tello.telloFlickerLEDWithColor_rgb": "LED clipește R1:[RGBR1] G1:[RGBG1] B1:[RGBB1] - R2:[RGBR2] G2:[RGBG2] B2:[RGBB2] frecvență:[TIME](Hz)",
    "gui.blocklyText.tello.telloShowPattern": "Afișează model [MARK]",
    "gui.blocklyText.tello.telloShowRollPattern": "Afișare derulantă model, direcție [DIRECT], frecvență [SPEED], model [MARK]",
    "gui.blocklyText.tello.telloDisplayText": "Afișează un singur caracter [TEXT], culoare [COLOR]",
    "gui.blocklyText.tello.telloDisplayRollText": "Afișare text derulant, direcție [DIRECT], frecvență [SPEED], text [TEXT], culoare [COLOR]",
    "gui.blocklyText.tello.telloShowPatternWhenStart": "Setează modelul de pornire [MARK]",
    "gui.blocklyText.tello.telloResetPattern": "Restabilește modelul de pornire implicit",
    "gui.blocklyText.tello.telloSetLight": "Setează luminozitatea ecranului [NUM]",
    "gui.blocklyText.tello.telloReadTOF": "Citește TOF (mm)",
    "gui.blocklyText.tello.telloSendCMD": "Trimite comandă personalizată [CMD]",
    "gui.blocklyText.tello.telloReceiveMsg": "Mesaj string primit [MSG]",
    "gui.blocklyText.tello.telloReceiveCustomNum": "Valoare de răspuns personalizată primită",
    "gui.blocklyText.tello.telloSendDirective": "Trimite mesaj în clar [CMD]",
    "gui.blocklyText.tello.telloRollText_up": "Sus",
    "gui.blocklyText.tello.telloRollText_down": "Jos",
    "gui.blocklyText.tello.telloRollText_left": "Stânga",
    "gui.blocklyText.tello.telloRollText_right": "Dreapta",
    "gui.blocklyText.romeo.open": "Pornește",
    "gui.blocklyText.romeo.close": "Oprește",
    "gui.blocklyText.telloGroup.TEMPH": "Temperatură maximă",
    "gui.blocklyText.telloGroup.TEMPL": "Temperatură minimă",
    "gui.blocklyText.telloGroup.pitch": "pitch",
    "gui.blocklyText.telloGroup.roll": "roll",
    "gui.blocklyText.telloGroup.translation": "translație",
    "gui.blocklyText.tello.telloRollForward": "înainte (f)",
    "gui.blocklyText.tello.telloRollBack": "înapoi (b)",
    "gui.blocklyText.tello.telloRollLeft": "stânga (l)",
    "gui.blocklyText.tello.telloRollRight": "dreapta (r)",
    "gui.blocklyText.tello.direction_all": "Toate",
    "gui.blocklyText.tello.direction_blow": "Vedere inferioară",
    "gui.blocklyText.tello.direction_front": "Vedere frontală",
    "gui.blocklyText.tello.midfastest": "m-1",
    "gui.blocklyText.tello.midlatest": "m-2",
    "gui.blocklyText.telloGroup.telloRise": "Ridică",
    "gui.blocklyText.telloGroup.telloDown": "Coboară",
    "gui.blocklyText.telloGroup.telloGoahead": "Înainte",
    "gui.blocklyText.telloGroup.telloBack": "Înapoi",
    "gui.blocklyText.telloGroup.telloTurnLeft": "Stânga",
    "gui.blocklyText.telloGroup.telloTurnRight": "Dreapta",
    "gui.blocklyText.tello.telloTogglePaddle_enable": "Intră",
    "gui.blocklyText.tello.telloTogglePaddle_disabled": "Ieși",
    "gui.blocklyText.telloGroup.allTellos": "toate",
    "gui.blocklyText.telloGroup.NUM": "număr",
    "gui.blocklyText.telloGroup.telloClockwiseRotation": "Sens orar",
    "gui.blocklyText.telloGroup.telloCounterclockwiseSelection": "Sens antiorar"
  },
  "ru": {
    "gui.blocklyText.telloGroup.setTelloIndexWithSN": "установить номер Tello SN[SN] как [INDEX]",
    "gui.blocklyText.telloGroup.setTelloIndexWithSSID": "установить номер Tello SSID[SSID] как [INDEX]",
    "gui.blocklyText.telloGroup.scanTelloInNetwork": "просканировать [NUM] Tello в сети таймаут [TIME]с",
    "gui.blocklyText.telloGroup.initTelloGroup": "Отключиться",
    "gui.blocklyText.telloGroup.telloSynchronousCommand": "Синхронная команда время ожидания [TIME] секунд",
    "gui.blocklyText.tello.togglePaddle": "[TOGGLE] Режим пропеллера",
    "gui.blocklyText.tello.telloTakeOff": "взлет",
    "gui.blocklyText.tello.telloThrowAway": "Выбросить через 5 секунд",
    "gui.blocklyText.tello.telloLanding": "посадка",
    "gui.blocklyText.telloGroup.telloSetFly": "[DIRECTION] [NUMS]см",
    "gui.blocklyText.telloGroup.telloClockRotation": "[CLOCKWISE] Поворот [NUMS] градусов",
    "gui.blocklyText.tello.telloRoll": "переворот [ROLL]",
    "gui.blocklyText.tello.telloSpeed": "установить скорость [NUMS]см/с",
    "gui.blocklyText.tello.telloFlyToXY": "Полет (относительно самолета) x[X]см y[Y]см z[Z]см скорость [SPEED]см/с",
    "gui.blocklyText.tello.telloFlyCurve": "Летящая кривая деформация x1[X1]см y1[Y1]см z1[Z1]см и x2[X2]см y2[Y2]см z2[Z2]см Скорость [SPEED] см/с",
    "gui.blocklyText.tello.telloStopEmerygency": "Экстренная остановка",
    "gui.blocklyText.tello.telloStopAndHover": "Остановить движение и зависнуть",
    "gui.blocklyText.tello.telloGetHeight": "Относительная высота (см)",
    "gui.blocklyText.tello.telloBarometer": "Высота барометра (м)",
    "gui.blocklyText.tello.telloTofDistance": "Высота TOF (см)",
    "gui.blocklyText.telloGroup.telloTempMinAndMax": "Материнская плата [TEMP](°C)",
    "gui.blocklyText.telloGroup.TelloAttitudePitch": "[ANGEL] угол атаки(°)",
    "gui.blocklyText.telloGroup.telloAccelerationXYZ": "Ускорение [XYZ] (0.001g)",
    "gui.blocklyText.telloGroup.telloSpeedXYZ": "Скорость [XYZ] (см/с)",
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
    "gui.blocklyText.telloGroup.TEMPH": "Максимальная температура",
    "gui.blocklyText.telloGroup.TEMPL": "Минимальная температура",
    "gui.blocklyText.telloGroup.pitch": "тангаж",
    "gui.blocklyText.telloGroup.roll": "крен",
    "gui.blocklyText.telloGroup.translation": "перевод",
    "gui.blocklyText.tello.telloRollForward": "вперед (f)",
    "gui.blocklyText.tello.telloRollBack": "назад (b)",
    "gui.blocklyText.tello.telloRollLeft": "влево (l)",
    "gui.blocklyText.tello.telloRollRight": "вправо (r)",
    "gui.blocklyText.telloGroup.telloClockwiseRotation": "По часовой стрелке",
    "gui.blocklyText.telloGroup.telloCounterclockwiseSelection": "Против часовой стрелки",
    "gui.blocklyText.tello.direction_all": "Все",
    "gui.blocklyText.tello.direction_blow": "Вид сверху",
    "gui.blocklyText.tello.direction_front": "Передний вид",
    "gui.blocklyText.tello.midfastest": "m-1",
    "gui.blocklyText.tello.midlatest": "m-2",
    "gui.blocklyText.telloGroup.telloRise": "Подняться",
    "gui.blocklyText.telloGroup.telloDown": "Спуститься",
    "gui.blocklyText.telloGroup.telloGoahead": "Идти",
    "gui.blocklyText.telloGroup.telloBack": "Назад",
    "gui.blocklyText.telloGroup.telloTurnLeft": "Налево",
    "gui.blocklyText.telloGroup.telloTurnRight": "Направо",
    "gui.blocklyText.tello.telloTogglePaddle_enable": "Входить",
    "gui.blocklyText.tello.telloTogglePaddle_disabled": "Выходить",
    "gui.blocklyText.telloGroup.allTellos": "Все",
    "gui.blocklyText.telloGroup.NUM": "число"
  },
  "tr": {
    "gui.blocklyText.romeo.open": "Aç",
    "gui.blocklyText.romeo.close": "Kapat"
  },
  "uk": {
    "gui.extensionName.telloGroup": "RMTT (групування)",
    "gui.blocklyText.telloGroup.setTelloIndexWithSN": "встановити Tello SN[SN] номер як [INDEX]",
    "gui.blocklyText.telloGroup.setTelloIndexWithSSID": "встановити Tello SSID[SSID] номер як [INDEX]",
    "gui.blocklyText.telloGroup.scanTelloInNetwork": "сканувати [NUM] Tello в мережі з таймаутом [TIME] с",
    "gui.blocklyText.telloGroup.initTelloGroup": "Відключити",
    "gui.blocklyText.telloGroup.telloSynchronousCommand": "Синхронна команда, час очікування [TIME] секунд",
    "gui.blocklyText.tello.togglePaddle": "[TOGGLE] Режим гвинтів",
    "gui.blocklyText.tello.telloTakeOff": "Зліт",
    "gui.blocklyText.tello.telloThrowAway": "Запуск кидком за 5 секунд",
    "gui.blocklyText.tello.telloLanding": "Посадка",
    "gui.blocklyText.telloGroup.telloSetFly": "[DIRECTION] [NUMS] см",
    "gui.blocklyText.telloGroup.telloClockRotation": "[CLOCKWISE] обертання [NUMS] градусів",
    "gui.blocklyText.tello.telloRoll": "перевернути [ROLL]",
    "gui.blocklyText.tello.telloSpeed": "встановити швидкість [NUMS] см/с",
    "gui.blocklyText.tello.telloFlyToXY": "Летіти (відносно дрона) x[X] см y[Y] см z[Z] см зі швидкістю [SPEED] см/с",
    "gui.blocklyText.tello.telloFlyCurve": "Польотна крива через x1[X1] см y1[Y1] см z1[Z1] см і x2[X2] см y2[Y2] см z2[Z2] см, швидкість [SPEED] см/с",
    "gui.blocklyText.tello.telloStopEmerygency": "Аварійна зупинка",
    "gui.blocklyText.tello.telloStopAndHover": "Зупинити рух і зависнути",
    "gui.blocklyText.tello.telloGetHeight": "Відносна висота (см)",
    "gui.blocklyText.tello.telloBarometer": "Висота за барометром (м)",
    "gui.blocklyText.tello.telloTofDistance": "Висота за TOF (см)",
    "gui.blocklyText.telloGroup.telloTempMinAndMax": "Основна плата [TEMP] (°C)",
    "gui.blocklyText.telloGroup.TelloAttitudePitch": "[ANGEL] кут нахилу (°)",
    "gui.blocklyText.telloGroup.telloAccelerationXYZ": "Прискорення [XYZ] (0.001g)",
    "gui.blocklyText.telloGroup.telloSpeedXYZ": "Швидкість [XYZ] (см/с)",
    "gui.blocklyText.tello.telloPower": "Рівень заряду батареї (%)",
    "gui.blocklyText.tello.telloToggleMon": "[TOGGLE] Виявлення карт-викликів",
    "gui.blocklyText.tello.telloSetMDireaction": "Встановити позицію виявлення [POSITION]",
    "gui.blocklyText.tello.telloFlyToMissionPad": "летіти до MissionPad x[X] см y[Y] см z[Z] см зі швидкістю [SPEED] см/с, Mid [MID]",
    "gui.blocklyText.tello.TelloFlyCurveMissionPad": "Політ по дузі під картою-викликом x1[X1] см y1[Y1] см z1[Z1] см і x2[X2] см y2[Y2] см z2[Z2] см, швидкість [SPEED] см/с, Mid[MID]",
    "gui.blocklyText.tello.telloJumpInMissionPad": "Стрибок вздовж картки-виклику x[X] см y[Y] см z[Z] см, швидкість [SPEED] см/с, рискання [YAW] градусів від Mid1 [MID1] до Mid2 [MID2]",
    "gui.blocklyText.tello.telloRotateWithYaw": "Дрон обертається до кута [YAW] відносно картки-виклику [MID]",
    "gui.blocklyText.tello.MissionPad": "Номер картки-виклику",
    "gui.blocklyText.tello.mid": "Картка-виклик",
    "gui.blocklyText.tello.telloCommandResponse": "Відповідь на команду",
    "gui.blocklyText.tello.telloQuerySpeed": "Поточна швидкість",
    "gui.blocklyText.tello.telloTime": "Час роботи двигунів (с)",
    "gui.blocklyText.tello.telloWIFISign": "Співвідношення сигнал/шум Wi-Fi",
    "gui.blocklyText.tello.telloSDKVersion": "Версія Tello SDK",
    "gui.blocklyText.tello.telloSN": "Серійний номер Tello",
    "gui.blocklyText.tello.telloQueryHardwareVersion": "Отримати версію обладнання",
    "gui.blocklyText.tello.telloQueryTelloVersion": "Версія прошивки Tello",
    "gui.blocklyText.tello.telloSetPitchRollYaw": "Встановити величини чотирьох каналів пульта: крен [ROLL], тангаж [PITCH], газ [STRENGTH], рискання [YAW]",
    "gui.blocklyText.tello.telloQueryWifiVersion": "Версія Wi-Fi модуля розширення",
    "gui.blocklyText.tello.telloReadESP32Version": "Версія прошивки модуля розширення",
    "gui.blocklyText.tello.telloSSID": "SSID модуля розширення",
    "gui.blocklyText.tello.telloLightLEDWithColor": "Колір LED [COLOR]",
    "gui.blocklyText.tello.telloLightLEDWithColor_rgb": "Колір LED R:[RGBR] G:[RGBG] B:[RGBB]",
    "gui.blocklyText.tello.telloBreathLEDWithColor": "Дихальний LED світло, колір [COLOR], частота [TIME](Hz)",
    "gui.blocklyText.tello.telloBreathLEDWithColor_rgb": "Дихальний LED R:[RGBR] G:[RGBG] B:[RGBB] частота:[TIME](Hz)",
    "gui.blocklyText.tello.telloFlickerLEDWithColor": "LED блимає кольорами 1[COLOR1] та 2[COLOR2], частота [TIME](Hz)",
    "gui.blocklyText.tello.telloFlickerLEDWithColor_rgb": "LED блимає R1:[RGBR1] G1:[RGBG1] B1:[RGBB1] - R2:[RGBR2] G2:[RGBG2] B2:[RGBB2] частота:[TIME](Hz)",
    "gui.blocklyText.tello.telloShowPattern": "Показати візерунок [MARK]",
    "gui.blocklyText.tello.telloShowRollPattern": "Прокручування візерунка, напрям [DIRECT], частота [SPEED], візерунок [MARK]",
    "gui.blocklyText.tello.telloDisplayText": "Показати один символ [TEXT] колір [COLOR]",
    "gui.blocklyText.tello.telloDisplayRollText": "Прокручування тексту, напрям [DIRECT], частота [SPEED], текст [TEXT], колір [COLOR]",
    "gui.blocklyText.tello.telloShowPatternWhenStart": "Встановити візерунок завантаження [MARK]",
    "gui.blocklyText.tello.telloResetPattern": "Відновити стандартний візерунок завантаження",
    "gui.blocklyText.tello.telloSetLight": "Встановити яскравість екрану [NUM]",
    "gui.blocklyText.tello.telloReadTOF": "Зчитати TOF (мм)",
    "gui.blocklyText.tello.telloSendCMD": "Надіслати власну команду [CMD]",
    "gui.blocklyText.tello.telloReceiveMsg": "Отримано рядкове повідомлення [MSG]",
    "gui.blocklyText.tello.telloReceiveCustomNum": "Отримано значення настроюваної відповіді",
    "gui.blocklyText.tello.telloSendDirective": "Надіслати відкрите повідомлення [CMD]",
    "gui.blocklyText.tello.telloRollText_up": "Вгору",
    "gui.blocklyText.tello.telloRollText_down": "Вниз",
    "gui.blocklyText.tello.telloRollText_left": "Ліворуч",
    "gui.blocklyText.tello.telloRollText_right": "Праворуч",
    "gui.blocklyText.romeo.open": "Увімкнути",
    "gui.blocklyText.romeo.close": "Вимкнути",
    "gui.blocklyText.telloGroup.TEMPH": "Максимальна температура",
    "gui.blocklyText.telloGroup.TEMPL": "Мінімальна температура",
    "gui.blocklyText.telloGroup.pitch": "тангаж",
    "gui.blocklyText.telloGroup.roll": "крен",
    "gui.blocklyText.telloGroup.translation": "переміщення",
    "gui.blocklyText.tello.telloRollForward": "вперед (f)",
    "gui.blocklyText.tello.telloRollBack": "назад (b)",
    "gui.blocklyText.tello.telloRollLeft": "ліворуч (l)",
    "gui.blocklyText.tello.telloRollRight": "праворуч (r)",
    "gui.blocklyText.tello.direction_all": "Всі",
    "gui.blocklyText.tello.direction_blow": "Вид знизу",
    "gui.blocklyText.tello.direction_front": "Вид спереду",
    "gui.blocklyText.tello.midfastest": "m-1",
    "gui.blocklyText.tello.midlatest": "m-2",
    "gui.blocklyText.telloGroup.telloRise": "Підйом",
    "gui.blocklyText.telloGroup.telloDown": "Спуск",
    "gui.blocklyText.telloGroup.telloGoahead": "Вперед",
    "gui.blocklyText.telloGroup.telloBack": "Назад",
    "gui.blocklyText.telloGroup.telloTurnLeft": "Ліворуч",
    "gui.blocklyText.telloGroup.telloTurnRight": "Праворуч",
    "gui.blocklyText.tello.telloTogglePaddle_enable": "Увійти",
    "gui.blocklyText.tello.telloTogglePaddle_disabled": "Вийти",
    "gui.blocklyText.telloGroup.allTellos": "всі",
    "gui.blocklyText.telloGroup.NUM": "номер",
    "gui.blocklyText.telloGroup.telloClockwiseRotation": "За годинниковою стрілкою",
    "gui.blocklyText.telloGroup.telloCounterclockwiseSelection": "Проти годинникової стрілки"
  },
  "zh-cn": {
    "gui.extensionName.telloGroup": "RMTT(组队)",
    "gui.blocklyText.telloGroup.setTelloIndexWithSN": "设置Tello SN码[SN] 编号为 [INDEX]",
    "gui.blocklyText.telloGroup.setTelloIndexWithSSID": "设置Tello SSID [SSID] 编号为 [INDEX]",
    "gui.blocklyText.telloGroup.scanTelloInNetwork": "在网络中扫描 [NUM] 台Tello 超时[TIME]秒",
    "gui.blocklyText.telloGroup.initTelloGroup": "断开连接",
    "gui.blocklyText.telloGroup.telloSynchronousCommand": "同步指令 等待时间[TIME]秒",
    "gui.blocklyText.tello.togglePaddle": "[TOGGLE]起桨模式",
    "gui.blocklyText.tello.telloTakeOff": "起飞",
    "gui.blocklyText.tello.telloThrowAway": "5秒内抛飞",
    "gui.blocklyText.tello.telloLanding": "降落",
    "gui.blocklyText.telloGroup.telloSetFly": "[DIRECTION]  [NUMS]cm",
    "gui.blocklyText.telloGroup.telloClockRotation": "[CLOCKWISE] 旋转 [NUMS]度",
    "gui.blocklyText.tello.telloRoll": "翻滚[ROLL] ",
    "gui.blocklyText.tello.telloSpeed": "设置速度为 [NUMS]cm/s",
    "gui.blocklyText.tello.telloFlyToXY": "飞往(相对于飞机的) x[X]cm y[Y]cm z[Z]cm 速度[SPEED]cm/s",
    "gui.blocklyText.tello.telloFlyCurve": "飞弧线经 x1[X1]cm y1[Y1]cm z1[Z1]cm 和 x2[X2]cm y2[Y2]cm z2[Z2]cm 速度[SPEED]cm/s",
    "gui.blocklyText.tello.telloStopEmerygency": "紧急停机",
    "gui.blocklyText.tello.telloStopAndHover": "停止运动并悬停",
    "gui.blocklyText.tello.telloGetHeight": "相对高度(cm)",
    "gui.blocklyText.tello.telloBarometer": "气压计高度(m)",
    "gui.blocklyText.tello.telloTofDistance": "TOF高度(cm)",
    "gui.blocklyText.telloGroup.telloTempMinAndMax": "主板[TEMP](°C)",
    "gui.blocklyText.telloGroup.TelloAttitudePitch": "[ANGEL]姿态角(°)",
    "gui.blocklyText.telloGroup.telloAccelerationXYZ": "[XYZ]轴加速度(0.001g)",
    "gui.blocklyText.telloGroup.telloSpeedXYZ": "[XYZ]轴速度(cm/s)",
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
    "gui.blocklyText.tello.telloRollText_up": "向上",
    "gui.blocklyText.tello.telloRollText_down": "向下",
    "gui.blocklyText.tello.telloRollText_left": "向左",
    "gui.blocklyText.tello.telloRollText_right": "向右",
    "gui.blocklyText.romeo.open": "打开",
    "gui.blocklyText.romeo.close": "关闭",
    "gui.blocklyText.telloGroup.TEMPH": "最高温度",
    "gui.blocklyText.telloGroup.TEMPL": "最低温度",
    "gui.blocklyText.telloGroup.pitch": "俯仰轴",
    "gui.blocklyText.telloGroup.roll": "横滚轴",
    "gui.blocklyText.telloGroup.translation": "平移轴",
    "gui.blocklyText.tello.telloRollForward": "向前(f)",
    "gui.blocklyText.tello.telloRollBack": "向后(b)",
    "gui.blocklyText.tello.telloRollLeft": "向左(l)",
    "gui.blocklyText.tello.telloRollRight": "向右(r)",
    "gui.blocklyText.tello.direction_all": "所有",
    "gui.blocklyText.tello.direction_blow": "下视",
    "gui.blocklyText.tello.direction_front": "前视",
    "gui.blocklyText.tello.midfastest": "m-1",
    "gui.blocklyText.tello.midlatest": "m-2",
    "gui.blocklyText.telloGroup.telloRise": "上升",
    "gui.blocklyText.telloGroup.telloDown": "下降",
    "gui.blocklyText.telloGroup.telloGoahead": "前进",
    "gui.blocklyText.telloGroup.telloBack": "后退",
    "gui.blocklyText.telloGroup.telloTurnLeft": "向左",
    "gui.blocklyText.telloGroup.telloTurnRight": "向右",
    "gui.blocklyText.tello.telloTogglePaddle_enable": "进入",
    "gui.blocklyText.tello.telloTogglePaddle_disabled": "退出",
    "gui.blocklyText.telloGroup.allTellos": "所有的",
    "gui.blocklyText.telloGroup.NUM": "编号",
    "gui.blocklyText.telloGroup.telloClockwiseRotation": "顺时针",
    "gui.blocklyText.telloGroup.telloCounterclockwiseSelection": "逆时针"
  },
  "zh-tw": {
    "gui.blocklyText.telloGroup.setTelloIndexWithSN": "設置Tello SN碼 [SN] 編號為 [INDEX]",
    "gui.blocklyText.telloGroup.setTelloIndexWithSSID": "設置Tello SSID [SSID] 編號為 [INDEX]",
    "gui.blocklyText.telloGroup.scanTelloInNetwork": "在網路中掃描 [NUM] 台Tello 超時[TIME]秒",
    "gui.blocklyText.telloGroup.initTelloGroup": "斷開連接",
    "gui.blocklyText.telloGroup.telloSynchronousCommand": "同步指令 等待時間[TIME]秒",
    "gui.blocklyText.tello.togglePaddle": "[TOGGLE]起槳模式",
    "gui.blocklyText.tello.telloTakeOff": "起飛",
    "gui.blocklyText.tello.telloThrowAway": "5秒內拋飛",
    "gui.blocklyText.tello.telloLanding": "降落",
    "gui.blocklyText.telloGroup.telloSetFly": "[DIRECTION]  [NUMS]cm",
    "gui.blocklyText.telloGroup.telloClockRotation": "[CLOCKWISE] 旋轉 [NUMS]度",
    "gui.blocklyText.tello.telloRoll": "翻滾[ROLL] ",
    "gui.blocklyText.tello.telloSpeed": "設置速度為 [NUMS]cm/s",
    "gui.blocklyText.tello.telloFlyToXY": "飛往(相對於飛機的) x[X]cm y[Y]cm z[Z]cm 速度[SPEED]cm/s",
    "gui.blocklyText.tello.telloFlyCurve": "飛弧線經 x1[X1]cm y1[Y1]cm z1[Z1]cm 和 x2[X2]cm y2[Y2]cm z2[Z2]cm 速度[SPEED]cm/s",
    "gui.blocklyText.tello.telloStopEmerygency": "緊急停機",
    "gui.blocklyText.tello.telloStopAndHover": "停止運動並懸停",
    "gui.blocklyText.tello.telloGetHeight": "相對高度(cm)",
    "gui.blocklyText.tello.telloBarometer": "氣壓計高度(m)",
    "gui.blocklyText.tello.telloTofDistance": "TOF高度(cm)",
    "gui.blocklyText.telloGroup.telloTempMinAndMax": "主機板[TEMP](°C)",
    "gui.blocklyText.telloGroup.TelloAttitudePitch": "[ANGEL]姿態角(°)",
    "gui.blocklyText.telloGroup.telloAccelerationXYZ": "[XYZ]軸加速度(0.001g)",
    "gui.blocklyText.telloGroup.telloSpeedXYZ": "[XYZ]軸速度(cm/s)",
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
    "gui.blocklyText.tello.telloRollText_up": "向上",
    "gui.blocklyText.tello.telloRollText_down": "向下",
    "gui.blocklyText.tello.telloRollText_left": "向左",
    "gui.blocklyText.tello.telloRollText_right": "向右",
    "gui.blocklyText.romeo.open": "打開",
    "gui.blocklyText.romeo.close": "關閉",
    "gui.blocklyText.telloGroup.TEMPH": "最高溫度",
    "gui.blocklyText.telloGroup.TEMPL": "最低溫度",
    "gui.blocklyText.telloGroup.pitch": "俯仰軸",
    "gui.blocklyText.telloGroup.roll": "橫滾軸",
    "gui.blocklyText.telloGroup.translation": "平移軸",
    "gui.blocklyText.tello.telloRollForward": "向前(f)",
    "gui.blocklyText.tello.telloRollBack": "向後(b)",
    "gui.blocklyText.tello.telloRollLeft": "向左(l)",
    "gui.blocklyText.tello.telloRollRight": "向右(r)",
    "gui.blocklyText.tello.direction_all": "所有",
    "gui.blocklyText.tello.direction_blow": "下視",
    "gui.blocklyText.tello.direction_front": "前視",
    "gui.blocklyText.tello.midfastest": "m-1",
    "gui.blocklyText.tello.midlatest": "m-2",
    "gui.blocklyText.telloGroup.telloRise": "上升",
    "gui.blocklyText.telloGroup.telloDown": "下降",
    "gui.blocklyText.telloGroup.telloGoahead": "前進",
    "gui.blocklyText.telloGroup.telloBack": "後退",
    "gui.blocklyText.telloGroup.telloTurnLeft": "向左",
    "gui.blocklyText.telloGroup.telloTurnRight": "向右",
    "gui.blocklyText.tello.telloTogglePaddle_enable": "進入",
    "gui.blocklyText.tello.telloTogglePaddle_disabled": "退出",
    "gui.blocklyText.telloGroup.allTellos": "所有的",
    "gui.blocklyText.telloGroup.NUM": "編號",
    "gui.blocklyText.telloGroup.telloClockwiseRotation": "順時針",
    "gui.blocklyText.telloGroup.telloCounterclockwiseSelection": "逆時針"
  }
};
exports["default"] = _default;

//# sourceURL=webpack:///./src/translation/locales/index.js?
}});
const value=module.exports;Ctor=value.default||value;if(typeof Ctor!=='function')throw new Error('WEB_PACKAGE_EXPORT_NOT_CONSTRUCTOR');loaded=true;}
return new Ctor(runtime,instanceId);},dispose(){disposed=true;Ctor=undefined;}};}
