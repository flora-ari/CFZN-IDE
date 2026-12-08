// Fixed source d40fcb1c2e1de5aceee30b49033aac4e4385631589a62df5e4758590d3db530a; bootstrap is explicit, never module-import work.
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
/* harmony default export */ __webpack_exports__["default"] = ("data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+DQo8IS0tIENyZWF0ZWQgd2l0aCBJbmtzY2FwZSAoaHR0cDovL3d3dy5pbmtzY2FwZS5vcmcvKSAtLT4NCg0KPHN2Zw0KICAgeG1sbnM6ZGM9Imh0dHA6Ly9wdXJsLm9yZy9kYy9lbGVtZW50cy8xLjEvIg0KICAgeG1sbnM6Y2M9Imh0dHA6Ly9jcmVhdGl2ZWNvbW1vbnMub3JnL25zIyINCiAgIHhtbG5zOnJkZj0iaHR0cDovL3d3dy53My5vcmcvMTk5OS8wMi8yMi1yZGYtc3ludGF4LW5zIyINCiAgIHhtbG5zOnN2Zz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciDQogICB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciDQogICB4bWxuczpzb2RpcG9kaT0iaHR0cDovL3NvZGlwb2RpLnNvdXJjZWZvcmdlLm5ldC9EVEQvc29kaXBvZGktMC5kdGQiDQogICB4bWxuczppbmtzY2FwZT0iaHR0cDovL3d3dy5pbmtzY2FwZS5vcmcvbmFtZXNwYWNlcy9pbmtzY2FwZSINCiAgIHdpZHRoPSIxNjguNzgxMjUiDQogICBoZWlnaHQ9IjEwMS45NDg1NSINCiAgIGlkPSJzdmc0NDcxIg0KICAgdmVyc2lvbj0iMS4xIg0KICAgaW5rc2NhcGU6dmVyc2lvbj0iMC40OC4xICINCiAgIHNvZGlwb2RpOmRvY25hbWU9IuaWsOW7uuaWh+ahoyA1Ij4NCiAgPGRlZnMNCiAgICAgaWQ9ImRlZnM0NDczIiAvPg0KICA8c29kaXBvZGk6bmFtZWR2aWV3DQogICAgIHBhZ2Vjb2xvcj0iIzAwMDAwMCINCiAgICAgYm9yZGVyY29sb3I9IiMwMDAwMDAiDQogICAgIGJvcmRlcm9wYWNpdHk9IjEuMCINCiAgICAgaW5rc2NhcGU6cGFnZW9wYWNpdHk9IjEuMCINCiAgICAgaW5rc2NhcGU6cGFnZXNoYWRvdz0iMCINCiAgICAgaW5rc2NhcGU6em9vbT0iMC4zNCINCiAgICAgaW5rc2NhcGU6Y3g9Ii0xNTguNDMyOTUiDQogICAgIGlua3NjYXBlOmN5PSIxMDAuMzg1OTciDQogICAgIGlua3NjYXBlOmRvY3VtZW50LXVuaXRzPSJweCINCiAgICAgaW5rc2NhcGU6Y3VycmVudC1sYXllcj0ibGF5ZXIxIg0KICAgICBpZD0ibmFtZWR2aWV3NDQ3NSINCiAgICAgc2hvd2dyaWQ9ImZhbHNlIg0KICAgICBmaXQtbWFyZ2luLXRvcD0iMCINCiAgICAgZml0LW1hcmdpbi1sZWZ0PSIwIg0KICAgICBmaXQtbWFyZ2luLXJpZ2h0PSIwIg0KICAgICBmaXQtbWFyZ2luLWJvdHRvbT0iMCINCiAgICAgaW5rc2NhcGU6d2luZG93LXdpZHRoPSIxOTIwIg0KICAgICBpbmtzY2FwZTp3aW5kb3ctaGVpZ2h0PSIxMDE3Ig0KICAgICBpbmtzY2FwZTp3aW5kb3cteD0iLTgiDQogICAgIGlua3NjYXBlOndpbmRvdy15PSItOCINCiAgICAgaW5rc2NhcGU6d2luZG93LW1heGltaXplZD0iMSIgLz4NCiAgPG1ldGFkYXRhDQogICAgIGlkPSJtZXRhZGF0YTQ0NzciPg0KICAgIDxyZGY6UkRGPg0KICAgICAgPGNjOldvcmsNCiAgICAgICAgIHJkZjphYm91dD0iIj4NCiAgICAgICAgPGRjOmZvcm1hdD5pbWFnZS9zdmcreG1sPC9kYzpmb3JtYXQ+DQogICAgICAgIDxkYzp0eXBlDQogICAgICAgICAgIHJkZjpyZXNvdXJjZT0iaHR0cDovL3B1cmwub3JnL2RjL2RjbWl0eXBlL1N0aWxsSW1hZ2UiIC8+DQogICAgICAgIDxkYzp0aXRsZT48L2RjOnRpdGxlPg0KICAgICAgPC9jYzpXb3JrPg0KICAgIDwvcmRmOlJERj4NCiAgPC9tZXRhZGF0YT4NCiAgPGcNCiAgICAgaW5rc2NhcGU6bGFiZWw9IkxheWVyIDEiDQogICAgIGlua3NjYXBlOmdyb3VwbW9kZT0ibGF5ZXIiDQogICAgIGlkPSJsYXllcjEiDQogICAgIHRyYW5zZm9ybT0idHJhbnNsYXRlKC01MDguNDMyOTUsLTUzMC43OTk2KSI+DQogICAgPGcNCiAgICAgICBpZD0iZzQ0ODgiDQogICAgICAgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTU1Ny41MjY3LC0yMjAxLjcyMDYpIj4NCiAgICAgIDxwYXRoDQogICAgICAgICBpZD0icGF0aDM2ODQiDQogICAgICAgICBkPSJtIC0xMDA3LjM0MzgsMjczMi41MjAyIGMgLTIxLjUyMjgsMCAtMzguOTY4NywxNy40NDU4IC0zOC45Njg3LDM4Ljk2ODcgMCwxMi43NDgxIDYuMTMwMywyNC4wNDYyIDE1LjU5MzcsMzEuMTU2MyBsIDU3LjMxMjU1LC01MC4zMTI2IGMgLTYuNjg3OSwtMTEuODM3OSAtMTkuMzcxMiwtMTkuODEyNCAtMzMuOTM3NTUsLTE5LjgxMjQgeiINCiAgICAgICAgIHN0eWxlPSJmaWxsOiNmZmZiZjg7ZmlsbC1vcGFjaXR5OjE7c3Ryb2tlOm5vbmUiDQogICAgICAgICBpbmtzY2FwZTpjb25uZWN0b3ItY3VydmF0dXJlPSIwIiAvPg0KICAgICAgPHBhdGgNCiAgICAgICAgIGlkPSJwYXRoMjEtNC0xIg0KICAgICAgICAgZD0ibSAtOTQ3LjcxODc1LDI3MzUuNDY4OCBjIC0xOC41LDAgLTM0LjM3NSwxMS41IC00MS4zNzUsMjggLTAuMywwLjc5OTkgLTEuMzI1LDEuMDg3NiAtMi4xMjUsMC42ODc0IC0zLjQsLTIuMjk5OSAtNy4zODc1MSwtMy41OTM3IC0xMS42ODc0NSwtMy41OTM3IC0xMS4zLDAgLTIwLjM4NzQsOSAtMjEuMTg3NiwyMC41IDAsMC43IC0wLjYxMjUsMS4yMTI1IC0xLjMxMjQsMS4zMTI1IC0xMi45MDAyLDAuOSAtMjMuMTg3NiwxMi4xODE0IC0yMy4xODc2LDI1Ljc4MTIgMCwxNC4yMDAxIDExLjE4MTMsMjUuODEyNiAyNC43ODEzLDI1LjgxMjYgbCAxMTguMjE4NzUsMCBjIDEzLjcwMDA1LDAgMjQuNzgxMjUsLTExLjYxMjQgMjQuNzgxMjUsLTI1LjgxMjYgMCwtMTIuNzk5OSAtOC45LC0yMy40OTM3IC0yMC41LC0yNS41OTM3IC0wLjcsLTAuMSAtMS4wOTM3NSwtMC43MDYxIC0xLjA5Mzc1LC0xLjQwNjMgLTAuNywtMjUuNCAtMjAuNzEyNSwtNDUuNjg3NCAtNDUuMzEyNSwtNDUuNjg3NCB6Ig0KICAgICAgICAgc3R5bGU9ImZpbGw6I2ZmZmZmZjtzdHJva2U6IzAwMDAwMDtzdHJva2Utb3BhY2l0eToxIg0KICAgICAgICAgaW5rc2NhcGU6Y29ubmVjdG9yLWN1cnZhdHVyZT0iMCIgLz4NCiAgICA8L2c+DQogIDwvZz4NCjwvc3ZnPg0K");

//# sourceURL=webpack:///./src/image/block.svg?
},"./src/image/menu.svg":
/*!****************************!*\
  !*** ./src/image/menu.svg ***!
  \****************************/
/*! exports provided: default */function(module,__webpack_exports__,__webpack_require__){"use strict";__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+DQo8IS0tIENyZWF0ZWQgd2l0aCBJbmtzY2FwZSAoaHR0cDovL3d3dy5pbmtzY2FwZS5vcmcvKSAtLT4NCg0KPHN2Zw0KICAgeG1sbnM6ZGM9Imh0dHA6Ly9wdXJsLm9yZy9kYy9lbGVtZW50cy8xLjEvIg0KICAgeG1sbnM6Y2M9Imh0dHA6Ly9jcmVhdGl2ZWNvbW1vbnMub3JnL25zIyINCiAgIHhtbG5zOnJkZj0iaHR0cDovL3d3dy53My5vcmcvMTk5OS8wMi8yMi1yZGYtc3ludGF4LW5zIyINCiAgIHhtbG5zOnN2Zz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciDQogICB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciDQogICB4bWxuczpzb2RpcG9kaT0iaHR0cDovL3NvZGlwb2RpLnNvdXJjZWZvcmdlLm5ldC9EVEQvc29kaXBvZGktMC5kdGQiDQogICB4bWxuczppbmtzY2FwZT0iaHR0cDovL3d3dy5pbmtzY2FwZS5vcmcvbmFtZXNwYWNlcy9pbmtzY2FwZSINCiAgIHdpZHRoPSIxNjguNzgxMjUiDQogICBoZWlnaHQ9IjEwMS45NDg1NSINCiAgIGlkPSJzdmc0NDcxIg0KICAgdmVyc2lvbj0iMS4xIg0KICAgaW5rc2NhcGU6dmVyc2lvbj0iMC40OC4xICINCiAgIHNvZGlwb2RpOmRvY25hbWU9IuaWsOW7uuaWh+ahoyA1Ij4NCiAgPGRlZnMNCiAgICAgaWQ9ImRlZnM0NDczIiAvPg0KICA8c29kaXBvZGk6bmFtZWR2aWV3DQogICAgIHBhZ2Vjb2xvcj0iI0VCMkY5NiINCiAgICAgYm9yZGVyY29sb3I9IiNFQjJGOTYiDQogICAgIGJvcmRlcm9wYWNpdHk9IjEuMCINCiAgICAgaW5rc2NhcGU6cGFnZW9wYWNpdHk9IjEuMCINCiAgICAgaW5rc2NhcGU6cGFnZXNoYWRvdz0iMCINCiAgICAgaW5rc2NhcGU6em9vbT0iMC4zNCINCiAgICAgaW5rc2NhcGU6Y3g9Ii0xNTguNDMyOTUiDQogICAgIGlua3NjYXBlOmN5PSIxMDAuMzg1OTciDQogICAgIGlua3NjYXBlOmRvY3VtZW50LXVuaXRzPSJweCINCiAgICAgaW5rc2NhcGU6Y3VycmVudC1sYXllcj0ibGF5ZXIxIg0KICAgICBpZD0ibmFtZWR2aWV3NDQ3NSINCiAgICAgc2hvd2dyaWQ9ImZhbHNlIg0KICAgICBmaXQtbWFyZ2luLXRvcD0iMCINCiAgICAgZml0LW1hcmdpbi1sZWZ0PSIwIg0KICAgICBmaXQtbWFyZ2luLXJpZ2h0PSIwIg0KICAgICBmaXQtbWFyZ2luLWJvdHRvbT0iMCINCiAgICAgaW5rc2NhcGU6d2luZG93LXdpZHRoPSIxOTIwIg0KICAgICBpbmtzY2FwZTp3aW5kb3ctaGVpZ2h0PSIxMDE3Ig0KICAgICBpbmtzY2FwZTp3aW5kb3cteD0iLTgiDQogICAgIGlua3NjYXBlOndpbmRvdy15PSItOCINCiAgICAgaW5rc2NhcGU6d2luZG93LW1heGltaXplZD0iMSIgLz4NCiAgPG1ldGFkYXRhDQogICAgIGlkPSJtZXRhZGF0YTQ0NzciPg0KICAgIDxyZGY6UkRGPg0KICAgICAgPGNjOldvcmsNCiAgICAgICAgIHJkZjphYm91dD0iIj4NCiAgICAgICAgPGRjOmZvcm1hdD5pbWFnZS9zdmcreG1sPC9kYzpmb3JtYXQ+DQogICAgICAgIDxkYzp0eXBlDQogICAgICAgICAgIHJkZjpyZXNvdXJjZT0iaHR0cDovL3B1cmwub3JnL2RjL2RjbWl0eXBlL1N0aWxsSW1hZ2UiIC8+DQogICAgICAgIDxkYzp0aXRsZT48L2RjOnRpdGxlPg0KICAgICAgPC9jYzpXb3JrPg0KICAgIDwvcmRmOlJERj4NCiAgPC9tZXRhZGF0YT4NCiAgPGcNCiAgICAgaW5rc2NhcGU6bGFiZWw9IkxheWVyIDEiDQogICAgIGlua3NjYXBlOmdyb3VwbW9kZT0ibGF5ZXIiDQogICAgIGlkPSJsYXllcjEiDQogICAgIHRyYW5zZm9ybT0idHJhbnNsYXRlKC01MDguNDMyOTUsLTUzMC43OTk2KSI+DQogICAgPGcNCiAgICAgICBpZD0iZzQ0ODgiDQogICAgICAgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTU1Ny41MjY3LC0yMjAxLjcyMDYpIj4NCiAgICAgIDxwYXRoDQogICAgICAgICBpZD0icGF0aDM2ODQiDQogICAgICAgICBkPSJtIC0xMDA3LjM0MzgsMjczMi41MjAyIGMgLTIxLjUyMjgsMCAtMzguOTY4NywxNy40NDU4IC0zOC45Njg3LDM4Ljk2ODcgMCwxMi43NDgxIDYuMTMwMywyNC4wNDYyIDE1LjU5MzcsMzEuMTU2MyBsIDU3LjMxMjU1LC01MC4zMTI2IGMgLTYuNjg3OSwtMTEuODM3OSAtMTkuMzcxMiwtMTkuODEyNCAtMzMuOTM3NTUsLTE5LjgxMjQgeiINCiAgICAgICAgIHN0eWxlPSJmaWxsOiM4QjkyRTg7ZmlsbC1vcGFjaXR5OjE7c3Ryb2tlOm5vbmUiDQogICAgICAgICBpbmtzY2FwZTpjb25uZWN0b3ItY3VydmF0dXJlPSIwIiAvPg0KICAgICAgPHBhdGgNCiAgICAgICAgIGlkPSJwYXRoMjEtNC0xIg0KICAgICAgICAgZD0ibSAtOTQ3LjcxODc1LDI3MzUuNDY4OCBjIC0xOC41LDAgLTM0LjM3NSwxMS41IC00MS4zNzUsMjggLTAuMywwLjc5OTkgLTEuMzI1LDEuMDg3NiAtMi4xMjUsMC42ODc0IC0zLjQsLTIuMjk5OSAtNy4zODc1MSwtMy41OTM3IC0xMS42ODc0NSwtMy41OTM3IC0xMS4zLDAgLTIwLjM4NzQsOSAtMjEuMTg3NiwyMC41IDAsMC43IC0wLjYxMjUsMS4yMTI1IC0xLjMxMjQsMS4zMTI1IC0xMi45MDAyLDAuOSAtMjMuMTg3NiwxMi4xODE0IC0yMy4xODc2LDI1Ljc4MTIgMCwxNC4yMDAxIDExLjE4MTMsMjUuODEyNiAyNC43ODEzLDI1LjgxMjYgbCAxMTguMjE4NzUsMCBjIDEzLjcwMDA1LDAgMjQuNzgxMjUsLTExLjYxMjQgMjQuNzgxMjUsLTI1LjgxMjYgMCwtMTIuNzk5OSAtOC45LC0yMy40OTM3IC0yMC41LC0yNS41OTM3IC0wLjcsLTAuMSAtMS4wOTM3NSwtMC43MDYxIC0xLjA5Mzc1LC0xLjQwNjMgLTAuNywtMjUuNCAtMjAuNzEyNSwtNDUuNjg3NCAtNDUuMzEyNSwtNDUuNjg3NCB6Ig0KICAgICAgICAgc3R5bGU9ImZpbGw6I2ZmZmZmZjtzdHJva2U6IzhCOTJFODtzdHJva2Utb3BhY2l0eToxIg0KICAgICAgICAgaW5rc2NhcGU6Y29ubmVjdG9yLWN1cnZhdHVyZT0iMCIgLz4NCiAgICA8L2c+DQogIDwvZz4NCjwvc3ZnPg0K");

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

var buildFieldMenu = function buildFieldMenu(obj, defaultValue, locale, isKey) {
  var options = [];
  var count = 0;
  var flag = 0;
  var localeLen = 0;

  if (locale) {
    localeLen = locale.length;
  }

  for (var name in obj) {
    if (name === defaultValue) {
      flag = count;
    }

    if (localeLen > 0) {
      if (count <= localeLen - 1) {
        var _temp = [];
        _temp[0] = isKey ? name : obj[name];
        _temp[1] = isKey ? name : obj[name];
        options.push(_temp);
      }
    } else {
      var _temp2 = [];
      _temp2[0] = isKey ? name : obj[name];
      _temp2[1] = isKey ? name : obj[name];
      options.push(_temp2);
    }

    count++;
  }

  if (locale) {
    options.map(function (item, index) {
      item[0] = locale[index]["text"];
    });
  }

  if (flag !== 0) {
    var temp = options[flag];
    options.splice(flag, 1);
    options.unshift(temp);
  }

  return options;
};

var weatherMenu = {
  A: "weather",
  B: "temperaturHigh",
  C: "temperaturLow"
};
var countryMenu = {
  A: "china"
};
var cityMenu = {
  A: "beijing",
  B: "shanghai"
};
var PROVINCE = {
  A: 'anhui',
  B: 'aomen',
  C: 'beijing',
  D: 'chongqing',
  E: 'fujian',
  F: 'gansu',
  G: 'guangdong',
  H: 'guangxi',
  I: 'guizhou',
  J: 'hainan',
  K: 'hebei',
  L: 'henan',
  M: 'heilongjiang',
  N: 'hubei',
  O: 'hunan',
  P: 'jiangxi',
  Q: 'jiangsu',
  R: 'jilin',
  S: 'liaoning',
  T: 'neimenggu',
  U: "ningxia",
  V: 'qinghai',
  W: 'sichuan',
  X: 'shandong',
  Y: 'shanxi',
  Z: 'shan3xi',
  Aa: 'shanghai',
  Bb: 'tianjin',
  Cc: 'taiwan',
  Dd: 'xinjiang',
  Ee: 'xizang',
  Ff: 'xianggang',
  Gg: 'yunnan',
  Hh: 'zhejiang'
};

var ScratchWeatherExtension = /*#__PURE__*/function () {
  function ScratchWeatherExtension(runtime, extensionId) {
    (0, _classCallCheck2["default"])(this, ScratchWeatherExtension);
    this.runtime = runtime; // 实时模式的执行方法

    this.onlineFuncs = new _onlineFunc["default"](runtime, extensionId);
  }

  (0, _createClass2["default"])(ScratchWeatherExtension, [{
    key: "setLocale",
    value: function setLocale(locale) {
      (0, _translation.setLocale)(locale);
    } // 固定函数名, 返回block的执行方法, 可选

  }, {
    key: "getPrimitives",
    value: function getPrimitives() {
      return this.onlineFuncs;
    } // 固定函数名, 返回block信息, 必须有该方法

  }, {
    key: "getInfo",
    value: function getInfo() {
      return {
        id: 'weather',
        name: (0, _translation.formatMessage)({
          "default": "Weather",
          id: "gui.extensionName.weather"
        }),
        menuIconURI: _menu["default"],
        blockIconURI: _block["default"],
        blockIconHeight: 30,
        color1: "#8B92E8",
        color2: "#6E78E6",
        color3: "#3E46A7",
        blocks: [{
          opcode: 'weatherInit',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: "gui.blocklyText.weather.weatherInit",
            description: 'Label for the blocklyText of the weatherInit',
            "default": 'weather server Initialize [SETTING]'
          }),
          arguments: {
            SETTING: {
              type: _argumentType["default"].FORMSETTING,
              inputParams: {
                color: '#8b92e8',
                formItems: [{
                  label: (0, _translation.formatMessage)({
                    id: "gui.blocklyText.weather.serverAddr",
                    description: 'Label for the blocklyText of the serverAddr',
                    "default": 'server address'
                  }),
                  type: 'select',
                  name: 'serverAddr',
                  defaultValue: 'mindplus server',
                  valueSplit: '_',
                  options: [{
                    label: (0, _translation.formatMessage)({
                      id: "gui.blocklyText.weather.serverAddrTianqiAPI",
                      description: 'Label for the blocklyText of the serverAddrTianqiAPI',
                      "default": 'tianqi API(www.tianqiapi.com)'
                    }),
                    value: 'tianqi api'
                  }, {
                    label: 'mindplus server',
                    value: 'mindplus server'
                  }],
                  child: {
                    tianqi_api: [{
                      label: (0, _translation.formatMessage)({
                        id: "gui.blocklyText.weather.appid",
                        description: 'Label for the blocklyText of the appid',
                        "default": 'APPID'
                      }),
                      type: 'inputText',
                      defaultValue: '',
                      name: 'weather_appid'
                    }, {
                      label: (0, _translation.formatMessage)({
                        id: "gui.blocklyText.weather.appsecret",
                        description: 'Label for the blocklyText of the appsecret',
                        "default": 'APPSecret'
                      }),
                      type: 'inputText',
                      defaultValue: '',
                      name: 'weather_appsecret'
                    }],
                    mindplus_server: [{
                      label: (0, _translation.formatMessage)({
                        id: "gui.blocklyText.weather.appid",
                        description: 'Label for the blocklyText of the appid',
                        "default": 'Appid'
                      }),
                      type: 'inputText',
                      defaultValue: 'Mind+',
                      name: 'weather_appid_mind',
                      disabled: true
                    }, {
                      label: (0, _translation.formatMessage)({
                        id: "gui.blocklyText.weather.appsecret",
                        description: 'Label for the blocklyText of the appsecret',
                        "default": 'Appsecret'
                      }),
                      type: 'inputText',
                      defaultValue: 'MindPlus',
                      name: 'weather_appsecret_mind',
                      disabled: true
                    }]
                  }
                }]
              }
            }
          }
        }, {
          opcode: 'weatherGetWithCity',
          blockType: _blockType["default"].REPORTER,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.weather.weatherGetWithCity',
            description: 'block msg for weatherGetWithCity',
            "default": 'country [COUNTRY] city [CITY] real [WEATHER]'
          }),
          arguments: {
            WEATHER: {
              type: _argumentType["default"].STRING,
              menu: 'weatherMenu',
              defaultValue: weatherMenu.A
            },
            COUNTRY: {
              type: _argumentType["default"].STRING,
              fieldType: 'field_dropdown_control',
              optionsT: buildFieldMenu(PROVINCE, "A", this._initProvince()),
              controlledInput: ['CITY']
            },
            CITY: {
              type: _argumentType["default"].STRING,
              fieldType: 'field_dropdown_control',
              optionsT: this._getCityOptionsT(),
              controlInput: 'COUNTRY',
              defaultKey: PROVINCE.A
            }
          }
        }, {
          opcode: 'GetWeatherWithCityName',
          blockType: _blockType["default"].REPORTER,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.weather.GetWeatherWithCityName',
            description: 'block msg for GetWeatherWithCityName',
            "default": 'get [WEATHER] in [CITY] city'
          }),
          arguments: {
            CITY: {
              type: _argumentType["default"].STRING,
              defaultValue: '成都'
            },
            WEATHER: {
              type: _argumentType["default"].STRING,
              menu: 'weatherMenu',
              defaultValue: weatherMenu.A
            }
          }
        }],
        menus: {
          weatherMenu: this._initWeather(),
          provinceMenu: this._initProvince()
        }
      };
    }
  }, {
    key: "_initWeather",
    value: function _initWeather() {
      return [{
        text: (0, _translation.formatMessage)({
          id: "gui.blocklyText.weather.weather",
          description: 'text for ControlLight menu of weather',
          "default": 'weather'
        }),
        value: weatherMenu.A
      }, {
        text: (0, _translation.formatMessage)({
          id: "gui.blocklyText.weather.temperaturHigh",
          description: 'text for ControlLight menu of temperaturHigh',
          "default": 'temperaturHigh'
        }),
        value: weatherMenu.B
      }, {
        text: (0, _translation.formatMessage)({
          id: "gui.blocklyText.weather.temperaturLow",
          description: 'text for ControlLight menu of temperaturLow',
          "default": 'temperaturLow'
        }),
        value: weatherMenu.C
      }];
    }
  }, {
    key: "_initProvince",
    value: function _initProvince() {
      var menu = [];

      for (var key in PROVINCE) {
        menu.push({
          text: (0, _translation.formatMessage)({
            id: "gui.blocklyText.weather.".concat(PROVINCE[key]),
            description: 'text for province menu',
            "default": PROVINCE[key]
          }),
          value: PROVINCE[key]
        });
      }

      return menu;
    }
  }, {
    key: "_getCityOptionsT",
    value: function _getCityOptionsT() {
      return {
        sichuan: [['巴中', '101270901'], ['宜宾', '101271101'], ['成都', '101270101'], ['绵阳', '101270401'], ['德阳', '101272001'], ['攀枝花', '101270201'], ['广元', '101272101'], ['自贡', '101270301'], ['乐山', '101271401'], ['南充', '101270501'], ['内江', '101271201'], ['遂宁', '101270701'], ['广安', '101270801'], ['泸州', '101271001'], ['达州', '101270601'], ['眉山', '101271501'], ['雅安', '101271701'], ['资阳', '101271301']],
        hebei: [['石家庄', '101090101'], ['唐山', '101090501'], ['邯郸', '101091001'], ['秦皇岛', '101091101'], ['保定', '101090201'], ['张家口', '101090301'], ['承德', '101090402'], ['廊坊', '101090601'], ['沧州', '101090701'], ['衡水', '101090801'], ['邢台', '101090901']],
        shandong: [['济南', '101120101'], ['青岛', '101120201'], ['淄博', '101120301'], ['枣庄', '101121401'], ['东营', '101121201'], ['烟台', '101120501'], ['潍坊', '101120601'], ['济宁', '101120701'], ['泰安', '101120801'], ['威海', '101121301'], ['日照', '101121501'], ['莱芜', '101121601'], ['临沂', '101120901'], ['德州', '101120401'], ['聊城', '101121701'], ['菏泽', '101121001'], ['滨州', '101121101']],
        jiangsu: [['南京', '101190101'], ['镇江', '101190301'], ['常州', '101191101'], ['无锡', '101190201'], ['苏州', '101190401'], ['徐州', '101190801'], ['连云港', '101191001'], ['淮安', '101190901'], ['盐城', '101190701'], ['扬州', '101190601'], ['泰州', '101191201'], ['南通', '101190501'], ['宿迁', '101191301']],
        anhui: [['合肥', '101220101'], ['蚌埠', '101220201'], ['芜湖', '101220301'], ['淮南', '101220401'], ['亳州', '101220901'], ['阜阳', '101220801'], ['淮北', '101221201'], ['宿州', '101220701'], ['滁州', '101221101'], ['安庆', '101220601'], ['巢湖', '101220105'], ['马鞍山', '101220501'], ['宣城', '101221401'], ['黄山市', '101221008'], ['池州', '101221701'], ['铜陵', '101221301']],
        zhejiang: [['杭州', '101210101'], ['嘉兴', '101210301'], ['湖州', '101210201'], ['宁波', '101210401'], ['金华', '101210901'], ['温州', '101210701'], ['丽水', '101210801'], ['绍兴', '101210501'], ['衢州', '101211001'], ['舟山', '101211101'], ['台州', '101210601']],
        fujian: [['福州', '101230101'], ['厦门', '101230201'], ['泉州', '101230501'], ['三明', '101230801'], ['南平', '101230901'], ['漳州', '101230601'], ['莆田', '101230401'], ['宁德', '101230301'], ['龙岩', '101230701']],
        guangdong: [['深圳', '101280601'], ['广州', '101280101'], ['汕头', '101280501'], ['惠州', '101280301'], ['珠海', '101280701'], ['揭阳', '101281901'], ['佛山', '101280800'], ['河源', '101281201'], ['阳江', '101281801'], ['茂名', '101282001'], ['湛江', '101281001'], ['梅州', '101280401'], ['肇庆', '101280901'], ['韶关', '101280201'], ['潮州', '101281501'], ['东莞', '101281601'], ['中山', '101281701'], ['清远', '101281301'], ['江门', '101281101'], ['汕尾', '101282101'], ['云浮', '101281401']],
        hainan: [['海口', '101310101'], ['三亚', '101310201'], ['儋州', '101310205']],
        yunnan: [['昆明', '101290101'], ['曲靖', '101290401'], ['玉溪', '101290701'], ['保山', '101290501'], ['昭通', '101291001'], ['丽江', '101291401'], ['普洱', '101290905'], ['临沧', '101291101']],
        guizhou: [['贵阳', '101260101'], ['六盘水', '101260801'], ['遵义', '101260201'], ['安顺', '101260301'], ['铜仁', '101260601'], ['毕节', '101260701']],
        hunan: [['长沙', '101250101'], ['株洲', '101250301'], ['湘潭', '101250201'], ['衡阳', '101250401'], ['岳阳', '101251001'], ['郴州', '101250501'], ['永州', '101251401'], ['邵阳', '101250901'], ['怀化', '101251201'], ['常德', '101250601'], ['益阳', '101250700'], ['张家界', '101251101'], ['娄底', '101250801']],
        hubei: [['武汉', '101200101'], ['襄阳', '101200202'], ['宜昌', '101200901'], ['黄石', '101200601'], ['鄂州', '101200301'], ['随州', '101201301'], ['荆州', '101200801'], ['荆门', '101201401'], ['恩施', '101201001'], ['十堰', '101201101'], ['孝感', '101200401'], ['黄冈', '101200501'], ['咸宁', '101200701']],
        henan: [['郑州', '101180101'], ['洛阳', '101180901'], ['开封', '101180801'], ['漯河', '101181501'], ['安阳', '101180201'], ['新乡', '101180301'], ['周口', '101181401'], ['三门峡', '101181701'], ['焦作', '101181101'], ['平顶山', '101180501'], ['信阳', '101180601'], ['南阳', '101180701'], ['鹤壁', '101181201'], ['濮阳', '101181301'], ['许昌', '101180401'], ['商丘', '101181001'], ['驻马店', '101181601']],
        shanxi: [['太原', '101100101'], ['大同', '101100201'], ['忻州', '101101001'], ['阳泉', '101100301'], ['长治', '101100501'], ['晋城', '101100601'], ['朔州', '101100901'], ['晋中', '101100401'], ['运城', '101100801'], ['临汾', '101100701'], ['吕梁', '101101100']],
        shan3xi: [['西安', '101110101'], ['咸阳', '101110200'], ['铜川', '101111001'], ['延安', '101110300'], ['宝鸡', '101110901'], ['渭南', '101110501'], ['汉中', '101110801'], ['安康', '101110701'], ['商洛', '101110601'], ['榆林', '101110401']],
        gansu: [['兰州', '101160101'], ['天水', '101160901'], ['平凉', '101160301'], ['酒泉', '101160801'], ['嘉峪关', '101161401'], ['金昌', '101160601'], ['白银', '101161301'], ['武威', '101160501'], ['张掖', '101160701'], ['庆阳', '101160401'], ['定西', '101160201'], ['甘南', '101161201']],
        qinghai: [['西宁', '101150101'], ['海东', '101150201']],
        jiangxi: [['南昌', '101240101'], ['九江', '101240201'], ['赣州', '101240701'], ['吉安', '101240601'], ['鹰潭', '101241101'], ['上饶', '101240301'], ['萍乡', '101240901'], ['景德镇', '101240801'], ['新余', '101241001'], ['宜春', '101240501'], ['抚州', '101240401']],
        taiwan: [['台北', '101340101'], ['台中', '101340401'], ['高雄', '101340201'], ['台南', '101340203'], ['新竹', '101340103'], ['嘉义', '101340202'], ['宜兰', '101340104'], ['桃园', '101340102'], ['苗栗', '101340402'], ['南投', '101340404']],
        liaoning: [['沈阳', '101070101'], ['大连', '101070201'], ['鞍山', '101070301'], ['抚顺', '101070401'], ['本溪', '101070501'], ['丹东', '101070601'], ['锦州', '101070701'], ['营口', '101070801'], ['阜新', '101070901'], ['辽阳', '101071001'], ['盘锦', '101071301'], ['铁岭', '101071101'], ['朝阳', '101071201'], ['葫芦岛', '101071401']],
        jilin: [['长春', '101060101'], ['吉林', '101060201'], ['四平', '101060401'], ['辽源', '101060701'], ['通化', '101060501'], ['白山', '101060901'], ['松原', '101060801'], ['白城', '101060601']],
        heilongjiang: [['哈尔滨', '101050101'], ['大庆', '101050901'], ['齐齐哈尔', '101050201'], ['佳木斯', '101050401'], ['鸡西', '101051101'], ['鹤岗', '101051201'], ['双鸭山', '101051301'], ['牡丹江', '101050301'], ['伊春', '101050801'], ['七台河', '101051002'], ['黑河', '101050601'], ['绥化', '101050501']],
        xinjiang: [['乌鲁木齐', '101130101'], ['哈密', '101131201'], ['吐鲁番', '101130501'], ['克拉玛依', '101130201']],
        xizang: [['拉萨', '101140101'], ['日喀则', '101140201'], ['昌都', '101140501'], ['林芝', '101140401'], ['山南', '101140301']],
        ningxia: [['银川', '101170101'], ['石嘴山', '101170201'], ['吴忠', '101170301'], ['固原', '101170401'], ['中卫', '101170501']],
        neimenggu: [['呼和浩特', '101080101'], ['包头', '101080201'], ['乌海', '101080301'], ['赤峰', '101080601'], ['通辽', '101080501'], ['鄂尔多斯', '101080701'], ['呼伦贝尔', '101081013']],
        guangxi: [['南宁', '101300101'], ['柳州', '101300301'], ['桂林', '101300501'], ['梧州', '101300601'], ['北海', '101301301'], ['崇左', '101300201'], ['来宾', '101300401'], ['贺州', '101300701'], ['玉林', '101300901'], ['百色', '101301001'], ['河池', '101301201'], ['钦州', '101301101'], ['防城港', '101301401'], ['贵港', '101300801']],
        beijing: [['北京', '101010100']],
        shanghai: [['上海', '101020100']],
        tianjin: [['天津', '101030100']],
        aomen: [['澳门', '101330101']],
        chongqing: [['重庆', '101040100']],
        xianggang: [['香港', '101320101']]
      };
    }
  }]);
  return ScratchWeatherExtension;
}();

var _default = ScratchWeatherExtension;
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

function paramsUrl(data) {
  var str = "";

  for (var i in data) {
    str += i + "=" + data[i] + "&";
  }

  return str.replace(/&$/, '');
}

var OnlineFunc = /*#__PURE__*/function () {
  function OnlineFunc(runtime, extensionId) {
    (0, _classCallCheck2["default"])(this, OnlineFunc);
    this.runtime = runtime;
    this.extensionId = extensionId;
    this.serverAddrConst = "https://statistic.dfrobot.top/online/api/weather?";
    this.serverAddr = "https://statistic.dfrobot.top/online/api/weather?";
  }

  (0, _createClass2["default"])(OnlineFunc, [{
    key: "weatherInit",
    value: function weatherInit(args) {
      var _this = this;

      try {
        var mySETTING = JSON.parse(args.SETTING).serverAddr;
      } catch (e) {
        console.log("weather e====", e);
        return;
      }

      var appid = "";
      var appsecret = "";
      console.log("JSON.parse(args.SETTING)===", JSON.parse(args.SETTING));
      this.serverAddr = JSON.parse(args.SETTING).serverAddr == "tianqi api" ? "https://v1.yiketianqi.com/free/day?" : this.serverAddrConst;

      if (mySETTING === "tianqi api") {
        appid = JSON.parse(args.SETTING).serverAddr_child.tianqi_api.weather_appid || "";
        appsecret = JSON.parse(args.SETTING).serverAddr_child.tianqi_api.weather_appsecret || "";
      } else {
        this.appid = '';
        this.appsecret = '';
        this.user = "df";
        return 'success';
      }

      var data_config = {
        "appid": appid,
        "appsecret": appsecret,
        "cityid": '101240401',
        "version": "v6",
        "vue": "1"
      }; // 验证账号的可用性

      var url = "https://v1.yiketianqi.com/free/day?".concat(paramsUrl(data_config));
      return new Promise(function (resolve, reject) {
        fetch(url).then(function (res) {
          return res.text();
        }).then(function (data) {
          var json = JSON.parse(data);
          console.log("json====", json);

          if (!json.errcode) {
            _this.appid = appid;
            _this.appsecret = appsecret;
            _this.user = "";
            resolve("success");
          } else {
            _this.appid = '';
            _this.appsecret = '';
            _this.user = "df";
            resolve("fail");
          }
        })["catch"](function (err) {
          console.log(err);
          resolve("fail");
        });
      });
    }
  }, {
    key: "weatherGetWithCity",
    value: function weatherGetWithCity(args, util) {
      console.log('this====', this);
      var type = args.WEATHER; // temp or humity

      var city = args.CITY;
      if (!city) return 0;
      var data_config = {
        "appid": this.appid,
        "appsecret": this.appsecret,
        "user": this.user,
        "cityid": city,
        "version": "v6",
        "vue": "1"
      };
      var url = {
        url: this.serverAddr + paramsUrl(data_config),
        timeout: 5000
      };
      return new Promise(function (resolve, reject) {
        fetch(url.url).then(function (res) {
          return res.text();
        }).then(function (data) {
          var json = JSON.parse(data);

          if (json.errcode == 100) {
            json.errmsg && json.errmsg.match("调用次数过高") ? resolve('请稍候再试') : resolve(false);
          } else if (json.errcode == 404) {
            json.errmsg ? resolve(json.errmsg) : resolve("暂无该城市的天气信息");
          } else if (json.errcode) {
            json.errmsg ? resolve(json.errmsg) : resolve(false);
          }

          if (type === 'city') {
            resolve(json.cityname);
          } else if (type === 'weather') {
            resolve(json.wea);
          } else if (type === 'temperaturHigh') {
            //tianqi api 和mind server调用的接口返回值不一致，需要做兼容处理
            if (json.tem_day) resolve(json.tem_day);
            resolve(json.tem1 * 1 > json.tem2 * 1 ? json.tem1 : json.tem2);
          } else {
            //tianqi api 和mind server调用的接口返回值不一致，需要做兼容处理
            if (json.tem_night) resolve(json.tem_night);
            resolve(json.tem1 * 1 < json.tem2 * 1 ? json.tem1 : json.tem2);
          }
        })["catch"](function (error) {
          reject(error);
        });
      });
    }
  }, {
    key: "GetWeatherWithCityName",
    value: function GetWeatherWithCityName(args, util) {
      var type = args.WEATHER; // temp or humity

      var cityname = args.CITY;
      if (!cityname) return 0;
      var data_config = {
        "appid": this.appid,
        "appsecret": this.appsecret,
        "user": this.user,
        "city": cityname,
        "version": "v6",
        "vue": "1"
      };
      var url = {
        url: this.serverAddr + paramsUrl(data_config),
        timeout: 5000
      };
      return new Promise(function (resolve, reject) {
        fetch(url.url).then(function (res) {
          return res.text();
        }).then(function (data) {
          var json = JSON.parse(data);

          if (json.errcode == 100) {
            json.errmsg && json.errmsg.match("调用次数过高") ? resolve('请稍候再试') : resolve(false);
          } else if (json.errcode == 404) {
            json.errmsg ? resolve(json.errmsg) : resolve("暂无该城市的天气信息");
          } else if (json.errcode) {
            json.errmsg ? resolve(json.errmsg) : resolve(false);
          }

          if (json.city != cityname) {
            resolve("暂无" + cityname + "的天气信息");
            return;
          }

          if (type === 'city') {
            resolve(json.cityname);
          } else if (type === 'weather' || type.match('天气')) {
            resolve(json.wea);
          } else if (type === 'temperaturHigh' || type.match('高温')) {
            //tianqi api 和mind server调用的接口返回值不一致，需要做兼容处理
            if (json.tem_day) resolve(json.tem_day);
            resolve(json.tem1 * 1 > json.tem2 * 1 ? json.tem1 : json.tem2);
          } else {
            //tianqi api 和mind server调用的接口返回值不一致，需要做兼容处理
            if (json.tem_night) resolve(json.tem_night);
            resolve(json.tem1 * 1 < json.tem2 * 1 ? json.tem1 : json.tem2);
          }
        })["catch"](function (error) {
          reject(error);
        });
      });
    }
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
    "gui.extensionName.weather": "Získat počasí",
    "gui.blocklyText.weather.weatherInit": "inicializace serveru počasí [SETTING]",
    "gui.blocklyText.weather.serverAddr": "adresa serveru",
    "gui.blocklyText.weather.serverAddrTianqiAPI": "tianqi API (www.tianqiapi.com)",
    "gui.blocklyText.weather.appid": "appid",
    "gui.blocklyText.weather.appsecret": "appsecret",
    "gui.blocklyText.weather.weatherGetWithCity": "[WEATHER] ve městě [CITY] v provincii [COUNTRY]",
    "gui.blocklyText.weather.GetWeatherWithCityName": "získat [WEATHER] ve městě [CITY]",
    "gui.blocklyText.weather.weather": "počasí",
    "gui.blocklyText.weather.temperaturHigh": "maximální teplota (°C)",
    "gui.blocklyText.weather.temperaturLow": "minimální teplota (°C)",
    "gui.blocklyText.weather.xinjiang": "Sin-ťiang",
    "gui.blocklyText.weather.xizang": "Tibet",
    "gui.blocklyText.weather.xianggang": "Hongkong",
    "gui.blocklyText.weather.zhejiang": "Če-ťiang",
    "gui.blocklyText.weather.qinghai": "Čching-chaj",
    "gui.blocklyText.weather.sichuan": "S’-čchuan",
    "gui.blocklyText.weather.shandong": "Šan-tung",
    "gui.blocklyText.weather.shanxi": "Šan-si",
    "gui.blocklyText.weather.shan3xi": "Šen-si",
    "gui.blocklyText.weather.shanghai": "Šanghaj",
    "gui.blocklyText.weather.tianjin": "Tchien-ťin",
    "gui.blocklyText.weather.taiwan": "Tchaj-wan",
    "gui.blocklyText.weather.hubei": "Chu-pej",
    "gui.blocklyText.weather.hunan": "Chu-nan",
    "gui.blocklyText.weather.jiangxi": "Ťiang-si",
    "gui.blocklyText.weather.jiangsu": "Ťiang-su",
    "gui.blocklyText.weather.jilin": "Ťi-lin",
    "gui.blocklyText.weather.liaoning": "Liao-ning",
    "gui.blocklyText.weather.neimenggu": "Vnitřní Mongolsko",
    "gui.blocklyText.weather.ningxia": "Ning-sia",
    "gui.blocklyText.weather.anhui": "An-chuej",
    "gui.blocklyText.weather.aomen": "Macao",
    "gui.blocklyText.weather.beijing": "Peking",
    "gui.blocklyText.weather.chongqing": "Čchung-čching",
    "gui.blocklyText.weather.fujian": "Fu-ťien",
    "gui.blocklyText.weather.gansu": "Kan-su",
    "gui.blocklyText.weather.guangdong": "Kuang-tung",
    "gui.blocklyText.weather.guangxi": "Kuang-si",
    "gui.blocklyText.weather.guizhou": "Kuej-čou",
    "gui.blocklyText.weather.hainan": "Chaj-nan",
    "gui.blocklyText.weather.hebei": "Che-pej",
    "gui.blocklyText.weather.henan": "Che-nan",
    "gui.blocklyText.weather.heilongjiang": "Chej-lung-ťiang",
    "gui.blocklyText.weather.yunnan": "Jün-nan"
  },
  "de": {
    "gui.blocklyText.weather.weatherInit": "weather server Initialize [SETTING]",
    "gui.blocklyText.weather.serverAddr": "server address",
    "gui.blocklyText.weather.serverAddrTianqiAPI": "tianqi API(www.tianqiapi.com)",
    "gui.blocklyText.weather.appid": "appid",
    "gui.blocklyText.weather.appsecret": "appsecret",
    "gui.blocklyText.weather.weatherGetWithCity": "[WEATHER] in [CITY] city [COUNTRY] province",
    "gui.blocklyText.weather.GetWeatherWithCityName": "get [WEATHER] in [CITY] city",
    "gui.blocklyText.weather.weather": "weather",
    "gui.blocklyText.weather.temperaturHigh": "maximum temperature(℃)",
    "gui.blocklyText.weather.temperaturLow": "minimum temperature(℃)",
    "gui.blocklyText.weather.xinjiang": "Xinjiang",
    "gui.blocklyText.weather.xizang": "Tibet",
    "gui.blocklyText.weather.xianggang": "HongKong",
    "gui.blocklyText.weather.zhejiang": "Zhejiang",
    "gui.blocklyText.weather.qinghai": "Qinghai",
    "gui.blocklyText.weather.sichuan": "Sichuan",
    "gui.blocklyText.weather.shandong": "Shandong",
    "gui.blocklyText.weather.shanxi": "Shanxi",
    "gui.blocklyText.weather.shan3xi": "Shan3xi",
    "gui.blocklyText.weather.shanghai": "Shanghai",
    "gui.blocklyText.weather.tianjin": "Tianjin",
    "gui.blocklyText.weather.taiwan": "Taiwan",
    "gui.blocklyText.weather.hubei": "Hubei",
    "gui.blocklyText.weather.hunan": "Hunan",
    "gui.blocklyText.weather.jiangxi": "Jiangxi",
    "gui.blocklyText.weather.jiangsu": "Jiangsu",
    "gui.blocklyText.weather.jilin": "Jilin",
    "gui.blocklyText.weather.liaoning": "Liaoning",
    "gui.blocklyText.weather.neimenggu": "Nei Mongol",
    "gui.blocklyText.weather.ningxia": "Ningxia",
    "gui.blocklyText.weather.anhui": "Anhui",
    "gui.blocklyText.weather.aomen": "Aomen",
    "gui.blocklyText.weather.beijing": "Beijing",
    "gui.blocklyText.weather.chongqing": "Chongqing",
    "gui.blocklyText.weather.fujian": "Fujian",
    "gui.blocklyText.weather.gansu": "Gansu",
    "gui.blocklyText.weather.guangdong": "Guangdong",
    "gui.blocklyText.weather.guangxi": "Guangxi",
    "gui.blocklyText.weather.guizhou": "Guizhou",
    "gui.blocklyText.weather.hainan": "Hainan",
    "gui.blocklyText.weather.hebei": "Hebei",
    "gui.blocklyText.weather.henan": "Henan",
    "gui.blocklyText.weather.yunnan": "Yunnan",
    "gui.blocklyText.weather.heilongjiang": "Heilongjiang"
  },
  "el": {
    "gui.blocklyText.weather.weatherInit": "weather server Initialize [SETTING]",
    "gui.blocklyText.weather.serverAddr": "server address",
    "gui.blocklyText.weather.appid": "appid",
    "gui.blocklyText.weather.appsecret": "appsecret",
    "gui.blocklyText.weather.weatherGetWithCity": "[WEATHER] in [CITY] city [COUNTRY] province",
    "gui.blocklyText.weather.weather": "weather",
    "gui.blocklyText.weather.temperaturHigh": "maximum temperature(℃)",
    "gui.blocklyText.weather.temperaturLow": "minimum temperature(℃)",
    "gui.blocklyText.weather.xinjiang": "Xinjiang",
    "gui.blocklyText.weather.xizang": "Tibet",
    "gui.blocklyText.weather.xianggang": "HongKong",
    "gui.blocklyText.weather.zhejiang": "Zhejiang",
    "gui.blocklyText.weather.qinghai": "Qinghai",
    "gui.blocklyText.weather.sichuan": "Sichuan",
    "gui.blocklyText.weather.shandong": "Shandong",
    "gui.blocklyText.weather.shanxi": "Shanxi",
    "gui.blocklyText.weather.shan3xi": "Shan3xi",
    "gui.blocklyText.weather.shanghai": "Shanghai",
    "gui.blocklyText.weather.tianjin": "Tianjin",
    "gui.blocklyText.weather.taiwan": "Taiwan",
    "gui.blocklyText.weather.hubei": "Hubei",
    "gui.blocklyText.weather.hunan": "Hunan",
    "gui.blocklyText.weather.jiangxi": "Jiangxi",
    "gui.blocklyText.weather.jiangsu": "Jiangsu",
    "gui.blocklyText.weather.jilin": "Jilin",
    "gui.blocklyText.weather.liaoning": "Liaoning",
    "gui.blocklyText.weather.neimenggu": "Nei Mongol",
    "gui.blocklyText.weather.ningxia": "Ningxia",
    "gui.blocklyText.weather.anhui": "Anhui",
    "gui.blocklyText.weather.aomen": "Aomen",
    "gui.blocklyText.weather.beijing": "Beijing",
    "gui.blocklyText.weather.chongqing": "Chongqing",
    "gui.blocklyText.weather.fujian": "Fujian",
    "gui.blocklyText.weather.gansu": "Gansu",
    "gui.blocklyText.weather.guangdong": "Guangdong",
    "gui.blocklyText.weather.guangxi": "Guangxi",
    "gui.blocklyText.weather.guizhou": "Guizhou",
    "gui.blocklyText.weather.hainan": "Hainan",
    "gui.blocklyText.weather.hebei": "Hebei",
    "gui.blocklyText.weather.henan": "Henan",
    "gui.blocklyText.weather.yunnan": "Yunnan",
    "gui.blocklyText.weather.heilongjiang": "Heilongjiang"
  },
  "en": {
    "gui.extensionName.weather": "Get Weather",
    "gui.blocklyText.weather.weatherInit": "weather server Initialize [SETTING]",
    "gui.blocklyText.weather.serverAddr": "server address",
    "gui.blocklyText.weather.serverAddrTianqiAPI": "tianqi API(www.tianqiapi.com)",
    "gui.blocklyText.weather.appid": "appid",
    "gui.blocklyText.weather.appsecret": "appsecret",
    "gui.blocklyText.weather.weatherGetWithCity": "[WEATHER] in [CITY] city [COUNTRY] province",
    "gui.blocklyText.weather.GetWeatherWithCityName": "get [WEATHER] in [CITY] city",
    "gui.blocklyText.weather.weather": "weather",
    "gui.blocklyText.weather.temperaturHigh": "maximum temperature(℃)",
    "gui.blocklyText.weather.temperaturLow": "minimum temperature(℃)",
    "gui.blocklyText.weather.xinjiang": "Xinjiang",
    "gui.blocklyText.weather.xizang": "Tibet",
    "gui.blocklyText.weather.xianggang": "HongKong",
    "gui.blocklyText.weather.zhejiang": "Zhejiang",
    "gui.blocklyText.weather.qinghai": "Qinghai",
    "gui.blocklyText.weather.sichuan": "Sichuan",
    "gui.blocklyText.weather.shandong": "Shandong",
    "gui.blocklyText.weather.shanxi": "Shanxi",
    "gui.blocklyText.weather.shan3xi": "Shan3xi",
    "gui.blocklyText.weather.shanghai": "Shanghai",
    "gui.blocklyText.weather.tianjin": "Tianjin",
    "gui.blocklyText.weather.taiwan": "Taiwan",
    "gui.blocklyText.weather.hubei": "Hubei",
    "gui.blocklyText.weather.hunan": "Hunan",
    "gui.blocklyText.weather.jiangxi": "Jiangxi",
    "gui.blocklyText.weather.jiangsu": "Jiangsu",
    "gui.blocklyText.weather.jilin": "Jilin",
    "gui.blocklyText.weather.liaoning": "Liaoning",
    "gui.blocklyText.weather.neimenggu": "Nei Mongol",
    "gui.blocklyText.weather.ningxia": "Ningxia",
    "gui.blocklyText.weather.anhui": "Anhui",
    "gui.blocklyText.weather.aomen": "Aomen",
    "gui.blocklyText.weather.beijing": "Beijing",
    "gui.blocklyText.weather.chongqing": "Chongqing",
    "gui.blocklyText.weather.fujian": "Fujian",
    "gui.blocklyText.weather.gansu": "Gansu",
    "gui.blocklyText.weather.guangdong": "Guangdong",
    "gui.blocklyText.weather.guangxi": "Guangxi",
    "gui.blocklyText.weather.guizhou": "Guizhou",
    "gui.blocklyText.weather.hainan": "Hainan",
    "gui.blocklyText.weather.hebei": "Hebei",
    "gui.blocklyText.weather.henan": "Henan",
    "gui.blocklyText.weather.yunnan": "Yunnan",
    "gui.blocklyText.weather.heilongjiang": "Heilongjiang"
  },
  "es-419": {
    "gui.blocklyText.weather.weatherGetWithCity": "El tiempo [WEATHER] de País [COUNTRY] Ciudad [CITY]",
    "gui.blocklyText.weather.weather": "Tiempo",
    "gui.blocklyText.weather.temperaturHigh": "Temperatura máxima",
    "gui.blocklyText.weather.temperaturLow": "Temperatura mínima",
    "gui.blocklyText.weather.xinjiang": "Xinjiang",
    "gui.blocklyText.weather.xizang": "Tibet",
    "gui.blocklyText.weather.xianggang": "HongKong",
    "gui.blocklyText.weather.zhejiang": "Zhejiang",
    "gui.blocklyText.weather.qinghai": "Qinghai",
    "gui.blocklyText.weather.sichuan": "Sichuan",
    "gui.blocklyText.weather.shandong": "Shandong",
    "gui.blocklyText.weather.shanxi": "Shanxi",
    "gui.blocklyText.weather.shan3xi": "Shan3xi",
    "gui.blocklyText.weather.shanghai": "Shanghai",
    "gui.blocklyText.weather.tianjin": "Tianjin",
    "gui.blocklyText.weather.taiwan": "Taiwan",
    "gui.blocklyText.weather.hubei": "Hubei",
    "gui.blocklyText.weather.hunan": "Hunan",
    "gui.blocklyText.weather.jiangxi": "Jiangxi",
    "gui.blocklyText.weather.jiangsu": "Jiangsu",
    "gui.blocklyText.weather.jilin": "Jilin",
    "gui.blocklyText.weather.liaoning": "Liaoning",
    "gui.blocklyText.weather.neimenggu": "Nei Mongol",
    "gui.blocklyText.weather.ningxia": "Ningxia",
    "gui.blocklyText.weather.anhui": "Anhui",
    "gui.blocklyText.weather.aomen": "Aomen",
    "gui.blocklyText.weather.beijing": "Beijing",
    "gui.blocklyText.weather.chongqing": "Chongqing",
    "gui.blocklyText.weather.fujian": "Fujian",
    "gui.blocklyText.weather.gansu": "Gansu",
    "gui.blocklyText.weather.guangdong": "Guangdong",
    "gui.blocklyText.weather.guangxi": "Guangxi",
    "gui.blocklyText.weather.guizhou": "Guizhou",
    "gui.blocklyText.weather.hainan": "Hainan",
    "gui.blocklyText.weather.hebei": "Hebei",
    "gui.blocklyText.weather.henan": "Henan",
    "gui.blocklyText.weather.yunnan": "Yunnan",
    "gui.blocklyText.weather.heilongjiang": "Heilongjiang"
  },
  "fr": {
    "gui.blocklyText.weather.weatherGetWithCity": "[WEATHER] in [CITY] city [COUNTRY] province",
    "gui.blocklyText.weather.weather": "weather",
    "gui.blocklyText.weather.temperaturHigh": "maximum temperature(℃)",
    "gui.blocklyText.weather.temperaturLow": "minimum temperature(℃)",
    "gui.blocklyText.weather.xinjiang": "Xinjiang",
    "gui.blocklyText.weather.xizang": "Tibet",
    "gui.blocklyText.weather.xianggang": "HongKong",
    "gui.blocklyText.weather.zhejiang": "Zhejiang",
    "gui.blocklyText.weather.qinghai": "Qinghai",
    "gui.blocklyText.weather.sichuan": "Sichuan",
    "gui.blocklyText.weather.shandong": "Shandong",
    "gui.blocklyText.weather.shanxi": "Shanxi",
    "gui.blocklyText.weather.shan3xi": "Shan3xi",
    "gui.blocklyText.weather.shanghai": "Shanghai",
    "gui.blocklyText.weather.tianjin": "Tianjin",
    "gui.blocklyText.weather.taiwan": "Taiwan",
    "gui.blocklyText.weather.hubei": "Hubei",
    "gui.blocklyText.weather.hunan": "Hunan",
    "gui.blocklyText.weather.jiangxi": "Jiangxi",
    "gui.blocklyText.weather.jiangsu": "Jiangsu",
    "gui.blocklyText.weather.jilin": "Jilin",
    "gui.blocklyText.weather.liaoning": "Liaoning",
    "gui.blocklyText.weather.neimenggu": "Nei Mongol",
    "gui.blocklyText.weather.ningxia": "Ningxia",
    "gui.blocklyText.weather.anhui": "Anhui",
    "gui.blocklyText.weather.aomen": "Aomen",
    "gui.blocklyText.weather.beijing": "Beijing",
    "gui.blocklyText.weather.chongqing": "Chongqing",
    "gui.blocklyText.weather.fujian": "Fujian",
    "gui.blocklyText.weather.gansu": "Gansu",
    "gui.blocklyText.weather.guangdong": "Guangdong",
    "gui.blocklyText.weather.guangxi": "Guangxi",
    "gui.blocklyText.weather.guizhou": "Guizhou",
    "gui.blocklyText.weather.hainan": "Hainan",
    "gui.blocklyText.weather.hebei": "Hebei",
    "gui.blocklyText.weather.henan": "Henan",
    "gui.blocklyText.weather.yunnan": "Yunnan",
    "gui.blocklyText.weather.heilongjiang": "Heilongjiang"
  },
  "ko": {
    "gui.blocklyText.weather.weatherGetWithCity": "도[COUNTRY] 시 [CITY]의 날씨[WEATHER]",
    "gui.blocklyText.weather.weather": "날씨",
    "gui.blocklyText.weather.temperaturHigh": "최고온도(℃)",
    "gui.blocklyText.weather.temperaturLow": "최저온도(℃)",
    "gui.blocklyText.weather.xinjiang": "Xinjiang",
    "gui.blocklyText.weather.xizang": "Tibet",
    "gui.blocklyText.weather.xianggang": "HongKong",
    "gui.blocklyText.weather.zhejiang": "Zhejiang",
    "gui.blocklyText.weather.qinghai": "Qinghai",
    "gui.blocklyText.weather.sichuan": "Sichuan",
    "gui.blocklyText.weather.shandong": "Shandong",
    "gui.blocklyText.weather.shanxi": "Shanxi",
    "gui.blocklyText.weather.shan3xi": "Shan3xi",
    "gui.blocklyText.weather.shanghai": "Shanghai",
    "gui.blocklyText.weather.tianjin": "Tianjin",
    "gui.blocklyText.weather.taiwan": "Taiwan",
    "gui.blocklyText.weather.hubei": "Hubei",
    "gui.blocklyText.weather.hunan": "Hunan",
    "gui.blocklyText.weather.jiangxi": "Jiangxi",
    "gui.blocklyText.weather.jiangsu": "Jiangsu",
    "gui.blocklyText.weather.jilin": "Jilin",
    "gui.blocklyText.weather.liaoning": "Liaoning",
    "gui.blocklyText.weather.neimenggu": "Nei Mongol",
    "gui.blocklyText.weather.ningxia": "Ningxia",
    "gui.blocklyText.weather.anhui": "Anhui",
    "gui.blocklyText.weather.aomen": "Aomen",
    "gui.blocklyText.weather.beijing": "Beijing",
    "gui.blocklyText.weather.chongqing": "Chongqing",
    "gui.blocklyText.weather.fujian": "Fujian",
    "gui.blocklyText.weather.gansu": "Gansu",
    "gui.blocklyText.weather.guangdong": "Guangdong",
    "gui.blocklyText.weather.guangxi": "Guangxi",
    "gui.blocklyText.weather.guizhou": "Guizhou",
    "gui.blocklyText.weather.hainan": "Hainan",
    "gui.blocklyText.weather.hebei": "Hebei",
    "gui.blocklyText.weather.henan": "Henan",
    "gui.blocklyText.weather.yunnan": "Yunnan",
    "gui.blocklyText.weather.heilongjiang": "Heilongjiang"
  },
  "hu": {
    "gui.blocklyText.weather.weatherInit": "weather server Initialize [SETTING]",
    "gui.blocklyText.weather.serverAddr": "server address",
    "gui.blocklyText.weather.serverAddrTianqiAPI": "tianqi API(www.tianqiapi.com)",
    "gui.blocklyText.weather.appid": "appid",
    "gui.blocklyText.weather.appsecret": "appsecret",
    "gui.blocklyText.weather.weatherGetWithCity": "[WEATHER] in [CITY] city [COUNTRY] province",
    "gui.blocklyText.weather.GetWeatherWithCityName": "get [WEATHER] in [CITY] city",
    "gui.blocklyText.weather.weather": "weather",
    "gui.blocklyText.weather.temperaturHigh": "maximum temperature(℃)",
    "gui.blocklyText.weather.temperaturLow": "minimum temperature(℃)",
    "gui.blocklyText.weather.xinjiang": "Xinjiang",
    "gui.blocklyText.weather.xizang": "Tibet",
    "gui.blocklyText.weather.xianggang": "HongKong",
    "gui.blocklyText.weather.zhejiang": "Zhejiang",
    "gui.blocklyText.weather.qinghai": "Qinghai",
    "gui.blocklyText.weather.sichuan": "Sichuan",
    "gui.blocklyText.weather.shandong": "Shandong",
    "gui.blocklyText.weather.shanxi": "Shanxi",
    "gui.blocklyText.weather.shan3xi": "Shan3xi",
    "gui.blocklyText.weather.shanghai": "Shanghai",
    "gui.blocklyText.weather.tianjin": "Tianjin",
    "gui.blocklyText.weather.taiwan": "Taiwan",
    "gui.blocklyText.weather.hubei": "Hubei",
    "gui.blocklyText.weather.hunan": "Hunan",
    "gui.blocklyText.weather.jiangxi": "Jiangxi",
    "gui.blocklyText.weather.jiangsu": "Jiangsu",
    "gui.blocklyText.weather.jilin": "Jilin",
    "gui.blocklyText.weather.liaoning": "Liaoning",
    "gui.blocklyText.weather.neimenggu": "Nei Mongol",
    "gui.blocklyText.weather.ningxia": "Ningxia",
    "gui.blocklyText.weather.anhui": "Anhui",
    "gui.blocklyText.weather.aomen": "Aomen",
    "gui.blocklyText.weather.beijing": "Beijing",
    "gui.blocklyText.weather.chongqing": "Chongqing",
    "gui.blocklyText.weather.fujian": "Fujian",
    "gui.blocklyText.weather.gansu": "Gansu",
    "gui.blocklyText.weather.guangdong": "Guangdong",
    "gui.blocklyText.weather.guangxi": "Guangxi",
    "gui.blocklyText.weather.guizhou": "Guizhou",
    "gui.blocklyText.weather.hainan": "Hainan",
    "gui.blocklyText.weather.hebei": "Hebei",
    "gui.blocklyText.weather.henan": "Henan",
    "gui.blocklyText.weather.yunnan": "Yunnan",
    "gui.blocklyText.weather.heilongjiang": "Heilongjiang"
  },
  "ja": {
    "gui.blocklyText.weather.weatherInit": "weather server Initialize [SETTING]",
    "gui.blocklyText.weather.serverAddr": "server address",
    "gui.blocklyText.weather.serverAddrTianqiAPI": "tianqi API(www.tianqiapi.com)",
    "gui.blocklyText.weather.appid": "appid",
    "gui.blocklyText.weather.appsecret": "appsecret",
    "gui.blocklyText.weather.weatherGetWithCity": "[WEATHER] in [CITY] city [COUNTRY] province",
    "gui.blocklyText.weather.GetWeatherWithCityName": "get [WEATHER] in [CITY] city",
    "gui.blocklyText.weather.weather": "weather",
    "gui.blocklyText.weather.temperaturHigh": "maximum temperature(℃)",
    "gui.blocklyText.weather.temperaturLow": "minimum temperature(℃)",
    "gui.blocklyText.weather.xinjiang": "Xinjiang",
    "gui.blocklyText.weather.xizang": "Tibet",
    "gui.blocklyText.weather.xianggang": "HongKong",
    "gui.blocklyText.weather.zhejiang": "Zhejiang",
    "gui.blocklyText.weather.qinghai": "Qinghai",
    "gui.blocklyText.weather.sichuan": "Sichuan",
    "gui.blocklyText.weather.shandong": "Shandong",
    "gui.blocklyText.weather.shanxi": "Shanxi",
    "gui.blocklyText.weather.shan3xi": "Shan3xi",
    "gui.blocklyText.weather.shanghai": "Shanghai",
    "gui.blocklyText.weather.tianjin": "Tianjin",
    "gui.blocklyText.weather.taiwan": "Taiwan",
    "gui.blocklyText.weather.hubei": "Hubei",
    "gui.blocklyText.weather.hunan": "Hunan",
    "gui.blocklyText.weather.jiangxi": "Jiangxi",
    "gui.blocklyText.weather.jiangsu": "Jiangsu",
    "gui.blocklyText.weather.jilin": "Jilin",
    "gui.blocklyText.weather.liaoning": "Liaoning",
    "gui.blocklyText.weather.neimenggu": "Nei Mongol",
    "gui.blocklyText.weather.ningxia": "Ningxia",
    "gui.blocklyText.weather.anhui": "Anhui",
    "gui.blocklyText.weather.aomen": "Aomen",
    "gui.blocklyText.weather.beijing": "Beijing",
    "gui.blocklyText.weather.chongqing": "Chongqing",
    "gui.blocklyText.weather.fujian": "Fujian",
    "gui.blocklyText.weather.gansu": "Gansu",
    "gui.blocklyText.weather.guangdong": "Guangdong",
    "gui.blocklyText.weather.guangxi": "Guangxi",
    "gui.blocklyText.weather.guizhou": "Guizhou",
    "gui.blocklyText.weather.hainan": "Hainan",
    "gui.blocklyText.weather.hebei": "Hebei",
    "gui.blocklyText.weather.henan": "Henan",
    "gui.blocklyText.weather.yunnan": "Yunnan",
    "gui.blocklyText.weather.heilongjiang": "Heilongjiang"
  },
  "th": {
    "gui.blocklyText.weather.weatherGetWithCity": "จังหวัด [COUNTRY] เมือง [CITY] ของ [WEATHER]",
    "gui.blocklyText.weather.weather": "อากาศ",
    "gui.blocklyText.weather.temperaturHigh": "อุณหภูมิสูงสุด(℃)",
    "gui.blocklyText.weather.temperaturLow": "อุณหภูมิต่ำสุด(℃)",
    "gui.blocklyText.weather.xinjiang": "Xinjiang",
    "gui.blocklyText.weather.xizang": "Tibet",
    "gui.blocklyText.weather.xianggang": "HongKong",
    "gui.blocklyText.weather.zhejiang": "Zhejiang",
    "gui.blocklyText.weather.qinghai": "Qinghai",
    "gui.blocklyText.weather.sichuan": "Sichuan",
    "gui.blocklyText.weather.shandong": "Shandong",
    "gui.blocklyText.weather.shanxi": "Shanxi",
    "gui.blocklyText.weather.shan3xi": "Shan3xi",
    "gui.blocklyText.weather.shanghai": "Shanghai",
    "gui.blocklyText.weather.tianjin": "Tianjin",
    "gui.blocklyText.weather.taiwan": "Taiwan",
    "gui.blocklyText.weather.hubei": "Hubei",
    "gui.blocklyText.weather.hunan": "Hunan",
    "gui.blocklyText.weather.jiangxi": "Jiangxi",
    "gui.blocklyText.weather.jiangsu": "Jiangsu",
    "gui.blocklyText.weather.jilin": "Jilin",
    "gui.blocklyText.weather.liaoning": "Liaoning",
    "gui.blocklyText.weather.neimenggu": "Nei Mongol",
    "gui.blocklyText.weather.ningxia": "Ningxia",
    "gui.blocklyText.weather.anhui": "Anhui",
    "gui.blocklyText.weather.aomen": "Aomen",
    "gui.blocklyText.weather.beijing": "Beijing",
    "gui.blocklyText.weather.chongqing": "Chongqing",
    "gui.blocklyText.weather.fujian": "Fujian",
    "gui.blocklyText.weather.gansu": "Gansu",
    "gui.blocklyText.weather.guangdong": "Guangdong",
    "gui.blocklyText.weather.guangxi": "Guangxi",
    "gui.blocklyText.weather.guizhou": "Guizhou",
    "gui.blocklyText.weather.hainan": "Hainan",
    "gui.blocklyText.weather.hebei": "Hebei",
    "gui.blocklyText.weather.henan": "Henan",
    "gui.blocklyText.weather.yunnan": "Yunnan",
    "gui.blocklyText.weather.heilongjiang": "Heilongjiang"
  },
  "pt": {
    "gui.blocklyText.weather.weatherInit": "Inicialização do servidor meteorológico [SETTING]",
    "gui.blocklyText.weather.serverAddr": "server address",
    "gui.blocklyText.weather.appid": "appid",
    "gui.blocklyText.weather.appsecret": "appsecret",
    "gui.blocklyText.weather.weatherGetWithCity": "[WEATHER] na província [COUNTRY] cidade [CITY]",
    "gui.blocklyText.weather.weather": "clima",
    "gui.blocklyText.weather.temperaturHigh": "temperatura máxima(℃)",
    "gui.blocklyText.weather.temperaturLow": "temperatura mínima(℃)",
    "gui.blocklyText.weather.xinjiang": "Xinjiang",
    "gui.blocklyText.weather.xizang": "Tibet",
    "gui.blocklyText.weather.xianggang": "Hangkong",
    "gui.blocklyText.weather.zhejiang": "Zhejiang",
    "gui.blocklyText.weather.qinghai": "Qinghai",
    "gui.blocklyText.weather.sichuan": "Sichuan",
    "gui.blocklyText.weather.shandong": "Shandong",
    "gui.blocklyText.weather.shanxi": "Shanxi",
    "gui.blocklyText.weather.shan3xi": "Shan3xi",
    "gui.blocklyText.weather.shanghai": "Shanghai",
    "gui.blocklyText.weather.tianjin": "Tianjin",
    "gui.blocklyText.weather.taiwan": "Taiwan",
    "gui.blocklyText.weather.hubei": "Hubei",
    "gui.blocklyText.weather.hunan": "Hunan",
    "gui.blocklyText.weather.jiangxi": "Jiangxi",
    "gui.blocklyText.weather.jiangsu": "Jiangsu",
    "gui.blocklyText.weather.jilin": "Jilin",
    "gui.blocklyText.weather.liaoning": "Liaoning",
    "gui.blocklyText.weather.neimenggu": "Nei Mongol",
    "gui.blocklyText.weather.ningxia": "Ningxia",
    "gui.blocklyText.weather.anhui": "Anhui",
    "gui.blocklyText.weather.aomen": "Aomen",
    "gui.blocklyText.weather.beijing": "Beijing",
    "gui.blocklyText.weather.chongqing": "Chongqing",
    "gui.blocklyText.weather.fujian": "Fujian",
    "gui.blocklyText.weather.gansu": "Gansu",
    "gui.blocklyText.weather.guangdong": "Guangdong",
    "gui.blocklyText.weather.guangxi": "Guangxi",
    "gui.blocklyText.weather.guizhou": "Guizhou",
    "gui.blocklyText.weather.hainan": "Hainan",
    "gui.blocklyText.weather.hebei": "Hebei",
    "gui.blocklyText.weather.henan": "Henan",
    "gui.blocklyText.weather.yunnan": "Yunnan",
    "gui.blocklyText.weather.heilongjiang": "Heilongjiang"
  },
  "pt-br": {
    "gui.blocklyText.weather.weatherInit": "inicializar servidor de tempo [SETTING]",
    "gui.blocklyText.weather.serverAddr": "endereço do servidor",
    "gui.blocklyText.weather.serverAddrTianqiAPI": "API do tianqi(www.tianqiapi.com)",
    "gui.blocklyText.weather.appid": "ID do aplicativo",
    "gui.blocklyText.weather.appsecret": "Segredo do aplicativo",
    "gui.blocklyText.weather.weatherGetWithCity": "[WEATHER] na cidade [CITY] província [COUNTRY]",
    "gui.blocklyText.weather.GetWeatherWithCityName": "obter [WEATHER] na cidade [CITY]",
    "gui.blocklyText.weather.weather": "tempo",
    "gui.blocklyText.weather.temperaturHigh": "temperatura máxima(?)",
    "gui.blocklyText.weather.temperaturLow": "temperatura mínima(?)",
    "gui.blocklyText.weather.xinjiang": "Xinjiang",
    "gui.blocklyText.weather.xizang": "Tibet",
    "gui.blocklyText.weather.xianggang": "Hong Kong",
    "gui.blocklyText.weather.zhejiang": "Zhejiang",
    "gui.blocklyText.weather.qinghai": "Qinghai",
    "gui.blocklyText.weather.sichuan": "Sichuan",
    "gui.blocklyText.weather.shandong": "Shandong",
    "gui.blocklyText.weather.shanxi": "Shanxi",
    "gui.blocklyText.weather.shan3xi": "Shan3xi",
    "gui.blocklyText.weather.shanghai": "Shanghai",
    "gui.blocklyText.weather.tianjin": "Tianjin",
    "gui.blocklyText.weather.taiwan": "Taiwan",
    "gui.blocklyText.weather.hubei": "Hubei",
    "gui.blocklyText.weather.hunan": "Hunan",
    "gui.blocklyText.weather.jiangxi": "Jiangxi",
    "gui.blocklyText.weather.jiangsu": "Jiangsu",
    "gui.blocklyText.weather.jilin": "Jilin",
    "gui.blocklyText.weather.liaoning": "Liaoning",
    "gui.blocklyText.weather.neimenggu": "Nei Mongol",
    "gui.blocklyText.weather.ningxia": "Ningxia",
    "gui.blocklyText.weather.anhui": "Anhui",
    "gui.blocklyText.weather.aomen": "Aomen",
    "gui.blocklyText.weather.beijing": "Beijing",
    "gui.blocklyText.weather.chongqing": "Chongqing",
    "gui.blocklyText.weather.fujian": "Fujian",
    "gui.blocklyText.weather.gansu": "Gansu",
    "gui.blocklyText.weather.guangdong": "Guangdong",
    "gui.blocklyText.weather.guangxi": "Guangxi",
    "gui.blocklyText.weather.guizhou": "Guizhou",
    "gui.blocklyText.weather.hainan": "Hainan",
    "gui.blocklyText.weather.hebei": "Hebei",
    "gui.blocklyText.weather.henan": "Henan",
    "gui.blocklyText.weather.yunnan": "Yunnan",
    "gui.blocklyText.weather.heilongjiang": "Heilongjiang"
  },
  "ro": {
    "gui.extensionName.weather": "Obține vremea",
    "gui.blocklyText.weather.weatherInit": "Inițializare server meteo [SETTING]",
    "gui.blocklyText.weather.serverAddr": "adresă server",
    "gui.blocklyText.weather.serverAddrTianqiAPI": "API tianqi (www.tianqiapi.com)",
    "gui.blocklyText.weather.appid": "appid",
    "gui.blocklyText.weather.appsecret": "appsecret",
    "gui.blocklyText.weather.weatherGetWithCity": "[WEATHER] în orașul [CITY], provincia [COUNTRY]",
    "gui.blocklyText.weather.GetWeatherWithCityName": "obține [WEATHER] în orașul [CITY]",
    "gui.blocklyText.weather.weather": "vreme",
    "gui.blocklyText.weather.temperaturHigh": "temperatură maximă (℃)",
    "gui.blocklyText.weather.temperaturLow": "temperatură minimă (℃)",
    "gui.blocklyText.weather.xinjiang": "Xinjiang",
    "gui.blocklyText.weather.xizang": "Tibet",
    "gui.blocklyText.weather.xianggang": "Hong Kong",
    "gui.blocklyText.weather.zhejiang": "Zhejiang",
    "gui.blocklyText.weather.qinghai": "Qinghai",
    "gui.blocklyText.weather.sichuan": "Sichuan",
    "gui.blocklyText.weather.shandong": "Shandong",
    "gui.blocklyText.weather.shanxi": "Shanxi",
    "gui.blocklyText.weather.shan3xi": "Shaanxi",
    "gui.blocklyText.weather.shanghai": "Shanghai",
    "gui.blocklyText.weather.tianjin": "Tianjin",
    "gui.blocklyText.weather.taiwan": "Taiwan",
    "gui.blocklyText.weather.hubei": "Hubei",
    "gui.blocklyText.weather.hunan": "Hunan",
    "gui.blocklyText.weather.jiangxi": "Jiangxi",
    "gui.blocklyText.weather.jiangsu": "Jiangsu",
    "gui.blocklyText.weather.jilin": "Jilin",
    "gui.blocklyText.weather.liaoning": "Liaoning",
    "gui.blocklyText.weather.neimenggu": "Mongolia Interioară",
    "gui.blocklyText.weather.ningxia": "Ningxia",
    "gui.blocklyText.weather.anhui": "Anhui",
    "gui.blocklyText.weather.aomen": "Macao",
    "gui.blocklyText.weather.beijing": "Beijing",
    "gui.blocklyText.weather.chongqing": "Chongqing",
    "gui.blocklyText.weather.fujian": "Fujian",
    "gui.blocklyText.weather.gansu": "Gansu",
    "gui.blocklyText.weather.guangdong": "Guangdong",
    "gui.blocklyText.weather.guangxi": "Guangxi",
    "gui.blocklyText.weather.guizhou": "Guizhou",
    "gui.blocklyText.weather.hainan": "Hainan",
    "gui.blocklyText.weather.hebei": "Hebei",
    "gui.blocklyText.weather.henan": "Henan",
    "gui.blocklyText.weather.heilongjiang": "Heilongjiang",
    "gui.blocklyText.weather.yunnan": "Yunnan"
  },
  "uk": {
    "gui.extensionName.weather": "Погода",
    "gui.blocklyText.weather.weatherInit": "Ініціалізація сервера погоди [SETTING]",
    "gui.blocklyText.weather.serverAddr": "адреса сервера",
    "gui.blocklyText.weather.serverAddrTianqiAPI": "Tianqi API (www.tianqiapi.com)",
    "gui.blocklyText.weather.appid": "appid",
    "gui.blocklyText.weather.appsecret": "appsecret",
    "gui.blocklyText.weather.weatherGetWithCity": "[WEATHER] у місті [CITY], провінція [COUNTRY]",
    "gui.blocklyText.weather.GetWeatherWithCityName": "отримати [WEATHER] у місті [CITY]",
    "gui.blocklyText.weather.weather": "погода",
    "gui.blocklyText.weather.temperaturHigh": "максимальна температура (℃)",
    "gui.blocklyText.weather.temperaturLow": "мінімальна температура (℃)",
    "gui.blocklyText.weather.xinjiang": "Сіньцзян",
    "gui.blocklyText.weather.xizang": "Тибет",
    "gui.blocklyText.weather.xianggang": "Гонконг",
    "gui.blocklyText.weather.zhejiang": "Чжецзян",
    "gui.blocklyText.weather.qinghai": "Цинхай",
    "gui.blocklyText.weather.sichuan": "Сичуань",
    "gui.blocklyText.weather.shandong": "Шаньдун",
    "gui.blocklyText.weather.shanxi": "Шаньсі",
    "gui.blocklyText.weather.shan3xi": "Шеньсі",
    "gui.blocklyText.weather.shanghai": "Шанхай",
    "gui.blocklyText.weather.tianjin": "Тяньцзінь",
    "gui.blocklyText.weather.taiwan": "Тайвань",
    "gui.blocklyText.weather.hubei": "Хубей",
    "gui.blocklyText.weather.hunan": "Хунань",
    "gui.blocklyText.weather.jiangxi": "Цзянсі",
    "gui.blocklyText.weather.jiangsu": "Цзянсу",
    "gui.blocklyText.weather.jilin": "Цзілінь",
    "gui.blocklyText.weather.liaoning": "Ляонін",
    "gui.blocklyText.weather.neimenggu": "Внутрішня Монголія",
    "gui.blocklyText.weather.ningxia": "Нінся",
    "gui.blocklyText.weather.anhui": "Аньхой",
    "gui.blocklyText.weather.aomen": "Аоминь",
    "gui.blocklyText.weather.beijing": "Пекін",
    "gui.blocklyText.weather.chongqing": "Чунцін",
    "gui.blocklyText.weather.fujian": "Фуцзянь",
    "gui.blocklyText.weather.gansu": "Ганьсу",
    "gui.blocklyText.weather.guangdong": "Гуандун",
    "gui.blocklyText.weather.guangxi": "Гуансі",
    "gui.blocklyText.weather.guizhou": "Гуйчжоу",
    "gui.blocklyText.weather.hainan": "Хайнань",
    "gui.blocklyText.weather.hebei": "Хебей",
    "gui.blocklyText.weather.henan": "Хенань",
    "gui.blocklyText.weather.heilongjiang": "Хейлунцзян",
    "gui.blocklyText.weather.yunnan": "Юньнань"
  },
  "zh-cn": {
    "gui.extensionName.weather": "获取天气",
    "gui.blocklyText.weather.weatherInit": "天气服务器初始化 [SETTING]",
    "gui.blocklyText.weather.serverAddr": "服务器地址",
    "gui.blocklyText.weather.serverAddrTianqiAPI": "天气API网(www.tianqiapi.com)",
    "gui.blocklyText.weather.appid": "账户ID(appid)",
    "gui.blocklyText.weather.appsecret": "账户密钥(appsecret)",
    "gui.blocklyText.weather.weatherGetWithCity": "省份 [COUNTRY] 城市 [CITY] 的 [WEATHER]",
    "gui.blocklyText.weather.GetWeatherWithCityName": "获取[CITY]的[WEATHER]",
    "gui.blocklyText.weather.weather": "天气",
    "gui.blocklyText.weather.temperaturHigh": "最高温度(℃)",
    "gui.blocklyText.weather.temperaturLow": "最低温度(℃)",
    "gui.blocklyText.weather.xinjiang": "新疆",
    "gui.blocklyText.weather.xizang": "西藏",
    "gui.blocklyText.weather.xianggang": "香港",
    "gui.blocklyText.weather.zhejiang": "浙江",
    "gui.blocklyText.weather.qinghai": "青海",
    "gui.blocklyText.weather.sichuan": "四川",
    "gui.blocklyText.weather.shandong": "山东",
    "gui.blocklyText.weather.shanxi": "山西",
    "gui.blocklyText.weather.shan3xi": "陕西",
    "gui.blocklyText.weather.shanghai": "上海",
    "gui.blocklyText.weather.tianjin": "天津",
    "gui.blocklyText.weather.taiwan": "台湾",
    "gui.blocklyText.weather.hubei": "湖北",
    "gui.blocklyText.weather.hunan": "湖南",
    "gui.blocklyText.weather.jiangxi": "江西",
    "gui.blocklyText.weather.jiangsu": "江苏",
    "gui.blocklyText.weather.jilin": "吉林",
    "gui.blocklyText.weather.liaoning": "辽宁",
    "gui.blocklyText.weather.neimenggu": "内蒙古",
    "gui.blocklyText.weather.ningxia": "宁夏",
    "gui.blocklyText.weather.anhui": "安徽",
    "gui.blocklyText.weather.aomen": "澳门",
    "gui.blocklyText.weather.beijing": "北京",
    "gui.blocklyText.weather.chongqing": "重庆",
    "gui.blocklyText.weather.fujian": "福建",
    "gui.blocklyText.weather.gansu": "甘肃",
    "gui.blocklyText.weather.guangdong": "广东",
    "gui.blocklyText.weather.guangxi": "广西",
    "gui.blocklyText.weather.guizhou": "贵州",
    "gui.blocklyText.weather.hainan": "海南",
    "gui.blocklyText.weather.hebei": "河北",
    "gui.blocklyText.weather.henan": "河南",
    "gui.blocklyText.weather.heilongjiang": "黑龙江",
    "gui.blocklyText.weather.yunnan": "云南"
  },
  "zh-tw": {
    "gui.blocklyText.weather.weatherInit": "天气服务器初始化 [SETTING]",
    "gui.blocklyText.weather.serverAddr": "服务器地址",
    "gui.blocklyText.weather.serverAddrTianqiAPI": "天气API网(www.tianqiapi.com)",
    "gui.blocklyText.weather.appid": "账户ID(appid)",
    "gui.blocklyText.weather.appsecret": "账户密钥(appsecret)",
    "gui.blocklyText.weather.weatherGetWithCity": "省份 [COUNTRY] 城市 [CITY] 的 [WEATHER]",
    "gui.blocklyText.weather.GetWeatherWithCityName": "获取[CITY]的[WEATHER]",
    "gui.blocklyText.weather.weather": "天氣",
    "gui.blocklyText.weather.temperaturHigh": "最高溫度(℃)",
    "gui.blocklyText.weather.temperaturLow": "最低溫度(℃)",
    "gui.blocklyText.weather.xinjiang": "新疆",
    "gui.blocklyText.weather.xizang": "西藏",
    "gui.blocklyText.weather.xianggang": "香港",
    "gui.blocklyText.weather.zhejiang": "浙江",
    "gui.blocklyText.weather.qinghai": "青海",
    "gui.blocklyText.weather.sichuan": "四川",
    "gui.blocklyText.weather.shandong": "山東",
    "gui.blocklyText.weather.shanxi": "山西",
    "gui.blocklyText.weather.shan3xi": "陝西",
    "gui.blocklyText.weather.shanghai": "上海",
    "gui.blocklyText.weather.tianjin": "天津",
    "gui.blocklyText.weather.taiwan": "台灣",
    "gui.blocklyText.weather.hubei": "湖北",
    "gui.blocklyText.weather.hunan": "湖南",
    "gui.blocklyText.weather.jiangxi": "江西",
    "gui.blocklyText.weather.jiangsu": "江蘇",
    "gui.blocklyText.weather.jilin": "吉林",
    "gui.blocklyText.weather.liaoning": "遼寧",
    "gui.blocklyText.weather.neimenggu": "內蒙古",
    "gui.blocklyText.weather.ningxia": "寧夏",
    "gui.blocklyText.weather.anhui": "安徽",
    "gui.blocklyText.weather.aomen": "澳門",
    "gui.blocklyText.weather.beijing": "北京",
    "gui.blocklyText.weather.chongqing": "重慶",
    "gui.blocklyText.weather.fujian": "福建",
    "gui.blocklyText.weather.gansu": "甘肅",
    "gui.blocklyText.weather.guangdong": "廣東",
    "gui.blocklyText.weather.guangxi": "廣西",
    "gui.blocklyText.weather.guizhou": "貴州",
    "gui.blocklyText.weather.hainan": "海南",
    "gui.blocklyText.weather.hebei": "河北",
    "gui.blocklyText.weather.henan": "河南",
    "gui.blocklyText.weather.heilongjiang": "黑龍江",
    "gui.blocklyText.weather.yunnan": "雲南"
  }
};
exports["default"] = _default;

//# sourceURL=webpack:///./src/translation/locales/index.js?
}});
const value=module.exports;Ctor=value.default||value;if(typeof Ctor!=='function')throw new Error('WEB_PACKAGE_EXPORT_NOT_CONSTRUCTOR');loaded=true;}
return new Ctor(runtime,instanceId);},dispose(){disposed=true;Ctor=undefined;}};}
