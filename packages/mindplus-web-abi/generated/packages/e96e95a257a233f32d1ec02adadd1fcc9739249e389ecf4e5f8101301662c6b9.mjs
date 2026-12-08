// Fixed source e96e95a257a233f32d1ec02adadd1fcc9739249e389ecf4e5f8101301662c6b9; bootstrap is explicit, never module-import work.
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
},"./src/image/menuIcon.svg":
/*!********************************!*\
  !*** ./src/image/menuIcon.svg ***!
  \********************************/
/*! exports provided: default */function(module,__webpack_exports__,__webpack_require__){"use strict";__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+DQo8IS0tIENyZWF0ZWQgd2l0aCBJbmtzY2FwZSAoaHR0cDovL3d3dy5pbmtzY2FwZS5vcmcvKSAtLT4NCg0KPHN2Zw0KICAgeG1sbnM6ZGM9Imh0dHA6Ly9wdXJsLm9yZy9kYy9lbGVtZW50cy8xLjEvIg0KICAgeG1sbnM6Y2M9Imh0dHA6Ly9jcmVhdGl2ZWNvbW1vbnMub3JnL25zIyINCiAgIHhtbG5zOnJkZj0iaHR0cDovL3d3dy53My5vcmcvMTk5OS8wMi8yMi1yZGYtc3ludGF4LW5zIyINCiAgIHhtbG5zOnN2Zz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciDQogICB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciDQogICB4bWxuczpzb2RpcG9kaT0iaHR0cDovL3NvZGlwb2RpLnNvdXJjZWZvcmdlLm5ldC9EVEQvc29kaXBvZGktMC5kdGQiDQogICB4bWxuczppbmtzY2FwZT0iaHR0cDovL3d3dy5pbmtzY2FwZS5vcmcvbmFtZXNwYWNlcy9pbmtzY2FwZSINCiAgIHdpZHRoPSIxNzcuODEyNSINCiAgIGhlaWdodD0iMTA4LjUiDQogICBpZD0ic3ZnNDUwNSINCiAgIHZlcnNpb249IjEuMSINCiAgIGlua3NjYXBlOnZlcnNpb249IjAuNDguMSAiDQogICBzb2RpcG9kaTpkb2NuYW1lPSLmlrDlu7rmlofmoaMgNyI+DQogIDxkZWZzDQogICAgIGlkPSJkZWZzNDUwNyIgLz4NCiAgPHNvZGlwb2RpOm5hbWVkdmlldw0KICAgICBwYWdlY29sb3I9IiMwMDAwMDAiDQogICAgIGJvcmRlcmNvbG9yPSIjMDAwMDAwIg0KICAgICBib3JkZXJvcGFjaXR5PSIxLjAiDQogICAgIGlua3NjYXBlOnBhZ2VvcGFjaXR5PSIxLjAiDQogICAgIGlua3NjYXBlOnBhZ2VzaGFkb3c9IjAiDQogICAgIGlua3NjYXBlOnpvb209IjAuMzQiDQogICAgIGlua3NjYXBlOmN4PSItMTQzLjQ0Njc0Ig0KICAgICBpbmtzY2FwZTpjeT0iLTEzNC41NzM0OCINCiAgICAgaW5rc2NhcGU6ZG9jdW1lbnQtdW5pdHM9InB4Ig0KICAgICBpbmtzY2FwZTpjdXJyZW50LWxheWVyPSJsYXllcjEiDQogICAgIGlkPSJuYW1lZHZpZXc0NTA5Ig0KICAgICBzaG93Z3JpZD0iZmFsc2UiDQogICAgIGZpdC1tYXJnaW4tdG9wPSIwIg0KICAgICBmaXQtbWFyZ2luLWxlZnQ9IjAiDQogICAgIGZpdC1tYXJnaW4tcmlnaHQ9IjAiDQogICAgIGZpdC1tYXJnaW4tYm90dG9tPSIwIg0KICAgICBpbmtzY2FwZTp3aW5kb3ctd2lkdGg9IjE5MjAiDQogICAgIGlua3NjYXBlOndpbmRvdy1oZWlnaHQ9IjEwMTciDQogICAgIGlua3NjYXBlOndpbmRvdy14PSItOCINCiAgICAgaW5rc2NhcGU6d2luZG93LXk9Ii04Ig0KICAgICBpbmtzY2FwZTp3aW5kb3ctbWF4aW1pemVkPSIxIiAvPg0KICA8bWV0YWRhdGENCiAgICAgaWQ9Im1ldGFkYXRhNDUxMSI+DQogICAgPHJkZjpSREY+DQogICAgICA8Y2M6V29yaw0KICAgICAgICAgcmRmOmFib3V0PSIiPg0KICAgICAgICA8ZGM6Zm9ybWF0PmltYWdlL3N2Zyt4bWw8L2RjOmZvcm1hdD4NCiAgICAgICAgPGRjOnR5cGUNCiAgICAgICAgICAgcmRmOnJlc291cmNlPSJodHRwOi8vcHVybC5vcmcvZGMvZGNtaXR5cGUvU3RpbGxJbWFnZSIgLz4NCiAgICAgICAgPGRjOnRpdGxlPjwvZGM6dGl0bGU+DQogICAgICA8L2NjOldvcms+DQogICAgPC9yZGY6UkRGPg0KICA8L21ldGFkYXRhPg0KICA8Zw0KICAgICBpbmtzY2FwZTpsYWJlbD0iTGF5ZXIgMSINCiAgICAgaW5rc2NhcGU6Z3JvdXBtb2RlPSJsYXllciINCiAgICAgaWQ9ImxheWVyMSINCiAgICAgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTQ5My40NDY3NCwtMjg5LjI4ODcpIj4NCiAgICA8Zw0KICAgICAgIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEyNjUuNDI1MSwtMjQ0MC4zNzg3KSINCiAgICAgICBpZD0iZzQ2NzkiPg0KICAgICAgPHBhdGgNCiAgICAgICAgIGlua3NjYXBlOmNvbm5lY3Rvci1jdXJ2YXR1cmU9IjAiDQogICAgICAgICBpZD0icGF0aDIxLTQtNyINCiAgICAgICAgIGQ9Im0gLTY2Ni4wNzIxMSwyNzM0LjY2NzQgYyAtMTguNSwwIC0zNC40MDYyNSwxMS41IC00MS40MDYyNSwyOCAtMC4zLDAuOCAtMS4yOTM3NSwxLjA4NzUgLTIuMDkzNzUsMC42ODc1IC0zLjQsLTIuMyAtNy4zODc1LC0zLjU5MzcgLTExLjY4NzUsLTMuNTkzNyAtMTEuMywwIC0yMC40MTg3NSw5IC0yMS4yMTg3NSwyMC41IDAsMC42OTk5IC0wLjU4MTI1LDEuMTgxMiAtMS4yODEyNSwxLjI4MTIgLTEyLjksMC45IC0yMy4yMTg3NSwxMi4yMTI1IC0yMy4yMTg3NSwyNS44MTI1IDAsMTQuMiAxMS4yMTI1LDI1LjgxMjUgMjQuODEyNSwyNS44MTI1IGwgMTE4LjE4NzUsMCBjIDEzLjcsMCAyNC44MTI1LC0xMS42MTI1IDI0LjgxMjUsLTI1LjgxMjUgMCwtMTIuOCAtOC45LC0yMy40OTM3IC0yMC41LC0yNS41OTM3IC0wLjcsLTAuMSAtMS4wOTM3NSwtMC43MDYzIC0xLjA5Mzc1LC0xLjQwNjMgLTAuNywtMjUuNCAtMjAuNzEyNSwtNDUuNjg3NSAtNDUuMzEyNSwtNDUuNjg3NSB6Ig0KICAgICAgICAgc3R5bGU9ImZpbGw6bm9uZTtzdHJva2U6IzhCOTJFODtzdHJva2Utd2lkdGg6MTA7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2Utb3BhY2l0eToxO3N0cm9rZS1kYXNoYXJyYXk6bm9uZSIgLz4NCiAgICAgIDxnDQogICAgICAgICBzdHlsZT0iZmlsbDojOEI5MkU4O2ZpbGwtb3BhY2l0eToxO3N0cm9rZTo4QjkyRTgiDQogICAgICAgICBpZD0iZzY4My03Ig0KICAgICAgICAgdHJhbnNmb3JtPSJtYXRyaXgoMC4zMjc3MDE5MiwwLDAsMC4zMjc3MDE5Miw3MTQuNDIwMTgsMTU2OS42MjEzKSI+DQogICAgICAgIDxwYXRoDQogICAgICAgICAgIHN0eWxlPSJmaWxsOiM4QjkyRTg7ZmlsbC1vcGFjaXR5OjE7c3Ryb2tlOjhCOTJFOCINCiAgICAgICAgICAgaWQ9InBhdGg2ODUtMiINCiAgICAgICAgICAgZD0ibSAtNDE2Mi4zLDM2OTUuMyAtMzEuMiwtMzEuMiBjIC0wLjksLTAuOSAtMi4xLC0xLjQgLTMuNCwtMS40IGggLTExOCBjIC02LjMsMCAtMTEuNSw1LjIgLTExLjUsMTEuNSB2IDE0Mi41IGMgMCw2LjMgNS4yLDExLjUgMTEuNSwxMS41IGggMTQyLjUgYyA2LjMsMCAxMS41LC01LjIgMTEuNSwtMTEuNSB2IC0xMTggYyAwLC0xLjMgLTAuNSwtMi41IC0xLjQsLTMuNCBsIDAsMCB6IG0gLTYxLjksLTIzIGggMTAuNCB2IDM1LjUgaCAtMTAuNCB2IC0zNS41IHogbSAtNDkuNSwwIGggMzkuOCB2IDM1LjUgaCAtMzkuOCB2IC0zNS41IHogbSA3Ni4zLDE0Ni4zIGggLTg5LjQgdiAtNTAuNCBjIDAsLTkuMiA3LjUsLTE2LjggMTYuOCwtMTYuOCBoIDU1LjkgYyA5LjIsMCAxNi44LDcuNSAxNi44LDE2LjggbCAtMC4xLDUwLjQgMCwwIHogbSAyNi45LC0xLjkgYyAwLDEuMSAtMC45LDEuOSAtMS45LDEuOSBoIC0xNS40IHYgLTUwLjQgYyAwLC0xNC42IC0xMS44LC0yNi4zIC0yNi40LC0yNi4zIGggLTU1LjkgYyAtMTQuNiwwIC0yNi4zLDExLjggLTI2LjMsMjYuMyB2IDUwLjQgaCAtMTguNSBjIC0xLDAgLTEuOSwtMC45IC0xLjksLTEuOSB2IC0xNDIuNSBjIDAsLTEgMC45LC0xLjkgMS45LC0xLjkgaCAzMS43IHYgMzUuOSBjIDAsNS4xIDQuMSw5LjIgOS4yLDkuMiBoIDYwLjcgYyA1LjEsMCA5LjIsLTQuMSA5LjIsLTkuMiB2IC0zNS45IGggMi43IGMgMS43LDAgMy40LDAuNyA0LjYsMS45IGwgMjUuNCwyNS40IGMgMC43LDAuNyAxLjEsMS42IDEuMSwyLjYgbCAtMC4yLDExNC41IDAsMCB6IG0gMCwwIg0KICAgICAgICAgICBjbGFzcz0ic3QwIg0KICAgICAgICAgICBpbmtzY2FwZTpjb25uZWN0b3ItY3VydmF0dXJlPSIwIiAvPg0KICAgICAgPC9nPg0KICAgIDwvZz4NCiAgPC9nPg0KPC9zdmc+DQo=");

//# sourceURL=webpack:///./src/image/menuIcon.svg?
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

var _menuIcon = _interopRequireDefault(__webpack_require__(/*! ./image/menuIcon.svg */ "./src/image/menuIcon.svg"));

var blockIconURI = 'data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhLS0gQ3JlYXRlZCB3aXRoIElua3NjYXBlIChodHRwOi8vd3d3Lmlua3NjYXBlLm9yZy8pIC0tPgoKPHN2ZwogICB4bWxuczpkYz0iaHR0cDovL3B1cmwub3JnL2RjL2VsZW1lbnRzLzEuMS8iCiAgIHhtbG5zOmNjPSJodHRwOi8vY3JlYXRpdmVjb21tb25zLm9yZy9ucyMiCiAgIHhtbG5zOnJkZj0iaHR0cDovL3d3dy53My5vcmcvMTk5OS8wMi8yMi1yZGYtc3ludGF4LW5zIyIKICAgeG1sbnM6c3ZnPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIKICAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogICB4bWxuczpzb2RpcG9kaT0iaHR0cDovL3NvZGlwb2RpLnNvdXJjZWZvcmdlLm5ldC9EVEQvc29kaXBvZGktMC5kdGQiCiAgIHhtbG5zOmlua3NjYXBlPSJodHRwOi8vd3d3Lmlua3NjYXBlLm9yZy9uYW1lc3BhY2VzL2lua3NjYXBlIgogICB3aWR0aD0iMTc3LjgxMjUiCiAgIGhlaWdodD0iMTA4LjUiCiAgIGlkPSJzdmc0NTA1IgogICB2ZXJzaW9uPSIxLjEiCiAgIGlua3NjYXBlOnZlcnNpb249IjAuNDguMSAiCiAgIHNvZGlwb2RpOmRvY25hbWU9IuaWsOW7uuaWh+ahoyA3Ij4KICA8ZGVmcwogICAgIGlkPSJkZWZzNDUwNyIgLz4KICA8c29kaXBvZGk6bmFtZWR2aWV3CiAgICAgcGFnZWNvbG9yPSIjMDAwMDAwIgogICAgIGJvcmRlcmNvbG9yPSIjMDAwMDAwIgogICAgIGJvcmRlcm9wYWNpdHk9IjEuMCIKICAgICBpbmtzY2FwZTpwYWdlb3BhY2l0eT0iMS4wIgogICAgIGlua3NjYXBlOnBhZ2VzaGFkb3c9IjAiCiAgICAgaW5rc2NhcGU6em9vbT0iMC4zNCIKICAgICBpbmtzY2FwZTpjeD0iLTE0My40NDY3NCIKICAgICBpbmtzY2FwZTpjeT0iLTEzNC41NzM0OCIKICAgICBpbmtzY2FwZTpkb2N1bWVudC11bml0cz0icHgiCiAgICAgaW5rc2NhcGU6Y3VycmVudC1sYXllcj0ibGF5ZXIxIgogICAgIGlkPSJuYW1lZHZpZXc0NTA5IgogICAgIHNob3dncmlkPSJmYWxzZSIKICAgICBmaXQtbWFyZ2luLXRvcD0iMCIKICAgICBmaXQtbWFyZ2luLWxlZnQ9IjAiCiAgICAgZml0LW1hcmdpbi1yaWdodD0iMCIKICAgICBmaXQtbWFyZ2luLWJvdHRvbT0iMCIKICAgICBpbmtzY2FwZTp3aW5kb3ctd2lkdGg9IjE5MjAiCiAgICAgaW5rc2NhcGU6d2luZG93LWhlaWdodD0iMTAxNyIKICAgICBpbmtzY2FwZTp3aW5kb3cteD0iLTgiCiAgICAgaW5rc2NhcGU6d2luZG93LXk9Ii04IgogICAgIGlua3NjYXBlOndpbmRvdy1tYXhpbWl6ZWQ9IjEiIC8+CiAgPG1ldGFkYXRhCiAgICAgaWQ9Im1ldGFkYXRhNDUxMSI+CiAgICA8cmRmOlJERj4KICAgICAgPGNjOldvcmsKICAgICAgICAgcmRmOmFib3V0PSIiPgogICAgICAgIDxkYzpmb3JtYXQ+aW1hZ2Uvc3ZnK3htbDwvZGM6Zm9ybWF0PgogICAgICAgIDxkYzp0eXBlCiAgICAgICAgICAgcmRmOnJlc291cmNlPSJodHRwOi8vcHVybC5vcmcvZGMvZGNtaXR5cGUvU3RpbGxJbWFnZSIgLz4KICAgICAgICA8ZGM6dGl0bGU+PC9kYzp0aXRsZT4KICAgICAgPC9jYzpXb3JrPgogICAgPC9yZGY6UkRGPgogIDwvbWV0YWRhdGE+CiAgPGcKICAgICBpbmtzY2FwZTpsYWJlbD0iTGF5ZXIgMSIKICAgICBpbmtzY2FwZTpncm91cG1vZGU9ImxheWVyIgogICAgIGlkPSJsYXllcjEiCiAgICAgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTQ5My40NDY3NCwtMjg5LjI4ODcpIj4KICAgIDxnCiAgICAgICB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxMjY1LjQyNTEsLTI0NDAuMzc4NykiCiAgICAgICBpZD0iZzQ2NzkiPgogICAgICA8cGF0aAogICAgICAgICBpbmtzY2FwZTpjb25uZWN0b3ItY3VydmF0dXJlPSIwIgogICAgICAgICBpZD0icGF0aDIxLTQtNyIKICAgICAgICAgZD0ibSAtNjY2LjA3MjExLDI3MzQuNjY3NCBjIC0xOC41LDAgLTM0LjQwNjI1LDExLjUgLTQxLjQwNjI1LDI4IC0wLjMsMC44IC0xLjI5Mzc1LDEuMDg3NSAtMi4wOTM3NSwwLjY4NzUgLTMuNCwtMi4zIC03LjM4NzUsLTMuNTkzNyAtMTEuNjg3NSwtMy41OTM3IC0xMS4zLDAgLTIwLjQxODc1LDkgLTIxLjIxODc1LDIwLjUgMCwwLjY5OTkgLTAuNTgxMjUsMS4xODEyIC0xLjI4MTI1LDEuMjgxMiAtMTIuOSwwLjkgLTIzLjIxODc1LDEyLjIxMjUgLTIzLjIxODc1LDI1LjgxMjUgMCwxNC4yIDExLjIxMjUsMjUuODEyNSAyNC44MTI1LDI1LjgxMjUgbCAxMTguMTg3NSwwIGMgMTMuNywwIDI0LjgxMjUsLTExLjYxMjUgMjQuODEyNSwtMjUuODEyNSAwLC0xMi44IC04LjksLTIzLjQ5MzcgLTIwLjUsLTI1LjU5MzcgLTAuNywtMC4xIC0xLjA5Mzc1LC0wLjcwNjMgLTEuMDkzNzUsLTEuNDA2MyAtMC43LC0yNS40IC0yMC43MTI1LC00NS42ODc1IC00NS4zMTI1LC00NS42ODc1IHoiCiAgICAgICAgIHN0eWxlPSJmaWxsOm5vbmU7c3Ryb2tlOiNmZmZmZmY7c3Ryb2tlLXdpZHRoOjEwO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLW9wYWNpdHk6MTtzdHJva2UtZGFzaGFycmF5Om5vbmUiIC8+CiAgICAgIDxnCiAgICAgICAgIHN0eWxlPSJmaWxsOiNmZmZmZmY7ZmlsbC1vcGFjaXR5OjE7c3Ryb2tlOm5vbmUiCiAgICAgICAgIGlkPSJnNjgzLTciCiAgICAgICAgIHRyYW5zZm9ybT0ibWF0cml4KDAuMzI3NzAxOTIsMCwwLDAuMzI3NzAxOTIsNzE0LjQyMDE4LDE1NjkuNjIxMykiPgogICAgICAgIDxwYXRoCiAgICAgICAgICAgc3R5bGU9ImZpbGw6I2ZmZmZmZjtmaWxsLW9wYWNpdHk6MTtzdHJva2U6bm9uZSIKICAgICAgICAgICBpZD0icGF0aDY4NS0yIgogICAgICAgICAgIGQ9Im0gLTQxNjIuMywzNjk1LjMgLTMxLjIsLTMxLjIgYyAtMC45LC0wLjkgLTIuMSwtMS40IC0zLjQsLTEuNCBoIC0xMTggYyAtNi4zLDAgLTExLjUsNS4yIC0xMS41LDExLjUgdiAxNDIuNSBjIDAsNi4zIDUuMiwxMS41IDExLjUsMTEuNSBoIDE0Mi41IGMgNi4zLDAgMTEuNSwtNS4yIDExLjUsLTExLjUgdiAtMTE4IGMgMCwtMS4zIC0wLjUsLTIuNSAtMS40LC0zLjQgbCAwLDAgeiBtIC02MS45LC0yMyBoIDEwLjQgdiAzNS41IGggLTEwLjQgdiAtMzUuNSB6IG0gLTQ5LjUsMCBoIDM5LjggdiAzNS41IGggLTM5LjggdiAtMzUuNSB6IG0gNzYuMywxNDYuMyBoIC04OS40IHYgLTUwLjQgYyAwLC05LjIgNy41LC0xNi44IDE2LjgsLTE2LjggaCA1NS45IGMgOS4yLDAgMTYuOCw3LjUgMTYuOCwxNi44IGwgLTAuMSw1MC40IDAsMCB6IG0gMjYuOSwtMS45IGMgMCwxLjEgLTAuOSwxLjkgLTEuOSwxLjkgaCAtMTUuNCB2IC01MC40IGMgMCwtMTQuNiAtMTEuOCwtMjYuMyAtMjYuNCwtMjYuMyBoIC01NS45IGMgLTE0LjYsMCAtMjYuMywxMS44IC0yNi4zLDI2LjMgdiA1MC40IGggLTE4LjUgYyAtMSwwIC0xLjksLTAuOSAtMS45LC0xLjkgdiAtMTQyLjUgYyAwLC0xIDAuOSwtMS45IDEuOSwtMS45IGggMzEuNyB2IDM1LjkgYyAwLDUuMSA0LjEsOS4yIDkuMiw5LjIgaCA2MC43IGMgNS4xLDAgOS4yLC00LjEgOS4yLC05LjIgdiAtMzUuOSBoIDIuNyBjIDEuNywwIDMuNCwwLjcgNC42LDEuOSBsIDI1LjQsMjUuNCBjIDAuNywwLjcgMS4xLDEuNiAxLjEsMi42IGwgLTAuMiwxMTQuNSAwLDAgeiBtIDAsMCIKICAgICAgICAgICBjbGFzcz0ic3QwIgogICAgICAgICAgIGlua3NjYXBlOmNvbm5lY3Rvci1jdXJ2YXR1cmU9IjAiIC8+CiAgICAgIDwvZz4KICAgIDwvZz4KICA8L2c+Cjwvc3ZnPgo=';
var tagTypeMenu = {
  A: "tag",
  B: "value",
  C: "both"
};

var Scratch3TinyWebDbBlocks = /*#__PURE__*/function () {
  function Scratch3TinyWebDbBlocks(runtime, extensionId) {
    (0, _classCallCheck2["default"])(this, Scratch3TinyWebDbBlocks);
    this.runtime = runtime; // 实时模式的执行方法

    this.onlineFuncs = new _onlineFunc["default"](runtime, extensionId);
  } // 固定函数名, 返回block的执行方法, 可选


  (0, _createClass2["default"])(Scratch3TinyWebDbBlocks, [{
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
          "default": "Tinywebdb",
          description: "Name for the 'Tinywebdb' extension",
          id: "gui.extension.tinywebdb.name"
        }),
        blockIconURI: blockIconURI,
        menuIconURI: _menuIcon["default"],
        color1: "#8B92E8",
        color2: "#6E78E6",
        color3: "#3E46A7",
        blocks: [{
          opcode: 'tinywebdbSetServerParameter',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tinywebdb.tinywebdbSetServerParameter',
            description: 'block msg for tinywebdbSetServerParameter',
            "default": 'set server parameter [TINYWEBDBINIT]'
          }),
          arguments: {
            TINYWEBDBINIT: {
              type: _argumentType["default"].FORMSETTING,
              inputParams: {
                color: '#8b92e8',
                formItems: [{
                  // label: 'API地址',
                  label: (0, _translation.formatMessage)({
                    id: 'gui.blocklyText.tinywebdb.APIAddr',
                    "default": 'API Addr'
                  }),
                  name: 'api',
                  type: 'inputText',
                  defaultValue: ''
                }, {
                  // label: '用户名(user)',
                  label: (0, _translation.formatMessage)({
                    id: 'gui.blocklyText.tinywebdb.user',
                    "default": 'user'
                  }),
                  name: 'username',
                  type: 'inputText',
                  defaultValue: ''
                }, {
                  // label: '秘钥(secret)',
                  label: (0, _translation.formatMessage)({
                    id: 'gui.blocklyText.tinywebdb.secret',
                    "default": 'secret'
                  }),
                  name: 'pwd',
                  type: 'inputPassword',
                  defaultValue: ''
                }]
              }
            }
          }
        }, {
          opcode: 'tinywebdbTestConnect',
          blockType: _blockType["default"].REPORTER,
          disableMonitor: true,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tinywebdb.tinywebdbTestConnect',
            description: 'block msg for tinywebdbTestConnect',
            "default": 'test connect'
          })
        }, {
          opcode: 'tinywebdbUpdateTag',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tinywebdb.tinywebdbUpdateTag',
            description: 'block msg for tinywebdbUpdateTag',
            "default": 'update tag [TAG] value [VALUE]'
          }),
          arguments: {
            TAG: {
              type: _argumentType["default"].STRING,
              defaultValue: ''
            },
            VALUE: {
              type: _argumentType["default"].STRING,
              defaultValue: ''
            }
          }
        }, {
          opcode: 'tinywebdbReadTag',
          blockType: _blockType["default"].REPORTER,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tinywebdb.tinywebdbReadTag',
            description: 'block msg for tinywebdbReadTag',
            "default": 'read tag [TAG]'
          }),
          arguments: {
            TAG: {
              type: _argumentType["default"].STRING,
              defaultValue: ''
            }
          }
        }, {
          opcode: 'tinywebdbDeleteTag',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tinywebdb.tinywebdbDeleteTag',
            description: 'block msg for tinywebdbDeleteTag',
            "default": 'delete tag [TAG]'
          }),
          arguments: {
            TAG: {
              type: _argumentType["default"].STRING,
              defaultValue: ''
            }
          }
        }, {
          opcode: 'tinywebdbCount',
          blockType: _blockType["default"].REPORTER,
          disableMonitor: true,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tinywebdb.tinywebdbCount',
            description: 'block msg for tinywebdbCount',
            "default": 'count tag'
          })
        }, {
          opcode: 'tinywebdbSearchTag',
          blockType: _blockType["default"].REPORTER,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.tinywebdb.tinywebdbSearchTag',
            description: 'block msg for tinywebdbSearchTag',
            "default": 'search tag from start number [NUMS] variable number [NUMV] tag [TAG] type [TAGTYPE]'
          }),
          arguments: {
            NUMS: {
              type: _argumentType["default"].NUMBER,
              defaultValue: 1
            },
            NUMV: {
              type: _argumentType["default"].NUMBER,
              defaultValue: 1
            },
            TAG: {
              type: _argumentType["default"].STRING,
              defaultValue: ''
            },
            TAGTYPE: {
              type: _argumentType["default"].STRING,
              menu: 'tagTypeMenu',
              onlyField: true,
              defaultValue: tagTypeMenu.C
            }
          }
        }],
        menus: {
          tagTypeMenu: this._initTagType()
        }
      };
    }
  }, {
    key: "_initTagType",
    value: function _initTagType() {
      return [{
        text: (0, _translation.formatMessage)({
          id: "gui.blocklyText.tinywebdb.tag",
          description: 'text for poseChange menu of tag',
          "default": 'tag'
        }),
        value: tagTypeMenu.A
      }, {
        text: (0, _translation.formatMessage)({
          id: "gui.blocklyText.tinywebdb.value",
          description: 'text for ControlLight menu of value',
          "default": 'value'
        }),
        value: tagTypeMenu.B
      }, {
        text: (0, _translation.formatMessage)({
          id: "gui.blocklyText.tinywebdb.both",
          description: 'text for ControlLight menu of both',
          "default": 'both'
        }),
        value: tagTypeMenu.C
      }];
    }
  }]);
  return Scratch3TinyWebDbBlocks;
}();

var _default = Scratch3TinyWebDbBlocks;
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

var OnlineFunc = /*#__PURE__*/function () {
  function OnlineFunc(runtime, extensionId) {
    (0, _classCallCheck2["default"])(this, OnlineFunc);
    this.runtime = runtime;
    this.extensionId = extensionId;
    this.tinywebdb = new Tinywebdb();
    this.requestSever = "https://statistic.dfrobot.top/online/tinywebdb";
  }

  (0, _createClass2["default"])(OnlineFunc, [{
    key: "tinywebdbSetServerParameter",
    value: function tinywebdbSetServerParameter(args, util) {
      var userJson = args.TINYWEBDBINIT;
      var json = JSON.parse(userJson);

      if (this.runtime.platform === 'win') {
        this.tinywebdb.SetServerParameter(json.api, json.username, json.pwd);
      } else if (this.runtime.platform === 'web') {
        this.tinywebdb.SetServerParameter(json.api, json.username, json.pwd, this.requestSever);
      }
    }
  }, {
    key: "tinywebdbUpdateTag",
    value: function tinywebdbUpdateTag(args, util) {
      this.tinywebdb.UpdateTag(args.TAG, args.VALUE);
    }
  }, {
    key: "tinywebdbReadTag",
    value: function tinywebdbReadTag(args, util) {
      return this.tinywebdb.ReadTag(args.TAG);
    }
  }, {
    key: "tinywebdbDeleteTag",
    value: function tinywebdbDeleteTag(args, util) {
      this.tinywebdb.DeleteTag(args.TAG);
    }
  }, {
    key: "tinywebdbCount",
    value: function tinywebdbCount() {
      return this.tinywebdb.Count();
    }
  }, {
    key: "tinywebdbTestConnect",
    value: function tinywebdbTestConnect() {
      return this.tinywebdb.TestConnect();
    }
  }, {
    key: "tinywebdbSearchTag",
    value: function tinywebdbSearchTag(args, util) {
      return this.tinywebdb.SearchTag(args.NUMS, args.NUMV, args.TAG, args.TAGTYPE);
    }
  }]);
  return OnlineFunc;
}();

var Tinywebdb = /*#__PURE__*/function () {
  function Tinywebdb() {
    (0, _classCallCheck2["default"])(this, Tinywebdb);
    this.user = '';
    this.api = '';
    this.secret = '';
    this.url = '';
  }

  (0, _createClass2["default"])(Tinywebdb, [{
    key: "init",
    value: function init() {}
  }, {
    key: "SetServerParameter",
    value: function SetServerParameter(api, user, secret, requestSever) {
      console.log("SetServerParameter", api, user, secret, requestSever);
      this.init();
      this.api = api;
      this.user = user;
      this.secret = secret; // 在线版通过服务器做转发,避免跨域等问题

      if (requestSever) {
        var tinydburl = this.api + '&user=' + this.user + '&secret=' + this.secret;
        this.url = requestSever + "?db=" + tinydburl;
      } else {
        this.url = this.api + '?user=' + this.user + '&secret=' + this.secret;
      }
    }
  }, {
    key: "TestConnect",
    value: function TestConnect() {
      var func = this.url + '&action=count';
      return new Promise(function (resolve, reject) {
        fetch(func, {
          method: 'GET'
        }).then(function (response) {
          return response.text();
        }).then(function (json) {
          console.log("json======", json);

          if (json === '') {
            resolve("api error");
          }

          try {
            json = JSON.parse(json);
          } catch (error) {
            resolve(json);
          }

          resolve("1");
        })["catch"](function () {
          resolve("api error");
        });
      });
    }
  }, {
    key: "UpdateTag",
    value: function UpdateTag(tag, value) {
      var func = this.url + '&action=update&tag=' + tag + '&value=' + value;
      fetch(func, {
        method: 'GET'
      });
    }
  }, {
    key: "DeleteTag",
    value: function DeleteTag(tag) {
      var func = this.url + '&action=delete&tag=' + tag;
      fetch(func, {
        method: 'GET'
      });
    }
  }, {
    key: "Count",
    value: function Count() {
      var func = this.url + '&action=count';
      return new Promise(function (resolve, reject) {
        fetch(func, {
          method: 'GET'
        }).then(function (response) {
          return response.text();
        }).then(function (body) {
          var json = '';

          if (body === "") {
            resolve("api error");
          }

          try {
            json = JSON.parse(body);
          } catch (_unused) {
            resolve(body);
          }

          resolve(json.count);
        })["catch"](function () {
          resolve("api error");
        });
      });
    }
  }, {
    key: "ReadTag",
    value: function ReadTag(tag) {
      var func = this.url + '&action=get&tag=' + tag;
      return new Promise(function (resolve, reject) {
        fetch(func, {
          method: 'GET'
        }).then(function (response) {
          return response.text();
        }).then(function (body) {
          var json = '';

          if (body === "") {
            resolve("api error");
          }

          try {
            json = JSON.parse(body);
          } catch (_unused2) {
            resolve(body);
          }

          resolve(json[tag]);
        })["catch"](function () {
          resolve("api error");
        });
      });
    }
  }, {
    key: "SearchTag",
    value: function SearchTag(start, count, tag, type) {
      var func = this.url + '&action=search&no=' + start + '&count=' + count + '&tag=' + tag + '&type=' + type;
      return new Promise(function (resolve, reject) {
        fetch(func, {
          method: 'GET'
        }).then(function (response) {
          return response.text();
        }).then(function (body) {
          if (body === "") {
            resolve("api error");
          }

          resolve(body ? body.toString() : "");
        })["catch"](function () {
          resolve("api error");
        });
      });
    }
  }]);
  return Tinywebdb;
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
  "ca": {
    "gui.extension.tinywebdb.name": "TinyWebDB"
  },
  "cs": {
    "extensionTest.extensionName": "Bloky",
    "extensionTest.whenReceive": "Když obdržím [TEXT]",
    "extensionTest.sendMessage": "odeslat [TEXT]",
    "extensionTest.defaultText": "ahoj",
    "gui.extension.tinywebdb.name": "TinyWebDB",
    "gui.blocklyText.tinywebdb.tinywebdbSetServerParameter": "nastavit parametr serveru [TINYWEBDBINIT]",
    "gui.blocklyText.tinywebdb.tinywebdbTestConnect": "test síťového připojení",
    "gui.blocklyText.tinywebdb.tinywebdbUpdateTag": "aktualizovat tag [TAG] hodnota [VALUE]",
    "gui.blocklyText.tinywebdb.tinywebdbReadTag": "číst tag [TAG]",
    "gui.blocklyText.tinywebdb.tinywebdbDeleteTag": "smazat tag [TAG]",
    "gui.blocklyText.tinywebdb.tinywebdbCount": "Počet",
    "gui.blocklyText.tinywebdb.tinywebdbSearchTag": "hledat tag od počátečního čísla [NUMS] počet proměnných [NUMV] tag [TAG] typ [TAGTYPE]",
    "gui.blocklyText.tinywebdb.tag": "tag",
    "gui.blocklyText.tinywebdb.value": "hodnota",
    "gui.blocklyText.tinywebdb.both": "oboje",
    "gui.blocklyText.tinywebdb.APIAddr": "Adresa API",
    "gui.blocklyText.tinywebdb.user": "uživatel",
    "gui.blocklyText.tinywebdb.secret": "tajný klíč"
  },
  "de": {
    "gui.extension.tinywebdb.name": "TinyWebDB",
    "gui.blocklyText.tinywebdb.tinywebdbSetServerParameter": "Server-Parameter setzen [TINYWEBDBINIT]",
    "gui.blocklyText.tinywebdb.tinywebdbTestConnect": "Netzwerkverbindungstest",
    "gui.blocklyText.tinywebdb.tinywebdbUpdateTag": "update tag [TAG] value [VALUE]",
    "gui.blocklyText.tinywebdb.tinywebdbReadTag": "Tag lesen [TAG]",
    "gui.blocklyText.tinywebdb.tinywebdbDeleteTag": "Tag löschen [TAG]",
    "gui.blocklyText.tinywebdb.tinywebdbCount": "Tag zählen",
    "gui.blocklyText.tinywebdb.tinywebdbSearchTag": "Tag suchen ab Startnummer [NUMS] Variable zählen [NUMV] Tag [TAG] Typ [TAGTYPE]",
    "gui.blocklyText.tinywebdb.tag": "Tag",
    "gui.blocklyText.tinywebdb.value": "Wert",
    "gui.blocklyText.tinywebdb.both": "beide"
  },
  "el": {
    "gui.blocklyText.tinywebdb.tinywebdbSetServerParameter": "set server parameter [TINYWEBDBINIT]",
    "gui.blocklyText.tinywebdb.tinywebdbTestConnect": "network connection test",
    "gui.blocklyText.tinywebdb.tinywebdbUpdateTag": "update tag [TAG] value [VALUE]",
    "gui.blocklyText.tinywebdb.tinywebdbReadTag": "read tag [TAG]",
    "gui.blocklyText.tinywebdb.tinywebdbDeleteTag": "delete tag [TAG]",
    "gui.blocklyText.tinywebdb.tinywebdbCount": "count tag",
    "gui.blocklyText.tinywebdb.tinywebdbSearchTag": "search tag from start number [NUMS] variable count [NUMV] tag [TAG] type [TAGTYPE]",
    "gui.blocklyText.tinywebdb.tag": "tag",
    "gui.blocklyText.tinywebdb.value": "value",
    "gui.blocklyText.tinywebdb.both": "both"
  },
  "en": {
    "extensionTest.extensionName": "Blocks",
    "extensionTest.whenReceive": "When I receive [TEXT]",
    "extensionTest.sendMessage": "send [TEXT]",
    "extensionTest.defaultText": "hello",
    "gui.extension.tinywebdb.name": "TinyWebDB",
    "gui.blocklyText.tinywebdb.tinywebdbSetServerParameter": "set server parameter [TINYWEBDBINIT]",
    "gui.blocklyText.tinywebdb.tinywebdbTestConnect": "network connection test",
    "gui.blocklyText.tinywebdb.tinywebdbUpdateTag": "update tag [TAG] value [VALUE]",
    "gui.blocklyText.tinywebdb.tinywebdbReadTag": "read tag [TAG]",
    "gui.blocklyText.tinywebdb.tinywebdbDeleteTag": "delete tag [TAG]",
    "gui.blocklyText.tinywebdb.tinywebdbCount": "Count",
    "gui.blocklyText.tinywebdb.tinywebdbSearchTag": "search tag from start number [NUMS] variable count [NUMV] tag [TAG] type [TAGTYPE]",
    "gui.blocklyText.tinywebdb.tag": "tag",
    "gui.blocklyText.tinywebdb.value": "value",
    "gui.blocklyText.tinywebdb.both": "both",
    "gui.blocklyText.tinywebdb.APIAddr": "API Addr",
    "gui.blocklyText.tinywebdb.user": "user",
    "gui.blocklyText.tinywebdb.secret": "secret"
  },
  "es-419": {
    "gui.extension.tinywebdb.name": "tinywebdb",
    "gui.blocklyText.tinywebdb.tinywebdbSetServerParameter": "Establecer parámetros del servidor [TINYWEBDBINIT]",
    "gui.blocklyText.tinywebdb.tinywebdbTestConnect": "Probar la conexión de internet",
    "gui.blocklyText.tinywebdb.tinywebdbUpdateTag": "Actualizar el valor [VALUE] de la etiqueta [TAG]",
    "gui.blocklyText.tinywebdb.tinywebdbReadTag": "Leer la etiqueta [TAG]",
    "gui.blocklyText.tinywebdb.tinywebdbDeleteTag": "Suprimir la etiqueta [TAG]",
    "gui.blocklyText.tinywebdb.tinywebdbCount": "Contar",
    "gui.blocklyText.tinywebdb.tinywebdbSearchTag": "search tag from start number [NUMS] variable count [NUMV] tag [TAG] type [TAGTYPE]",
    "gui.blocklyText.tinywebdb.tag": "Etiqueta",
    "gui.blocklyText.tinywebdb.value": "Valor",
    "gui.blocklyText.tinywebdb.both": "Ambos"
  },
  "fr": {
    "gui.extension.tinywebdb.name": "tinywebdb",
    "gui.blocklyText.tinywebdb.tinywebdbSetServerParameter": "set server parameter [TINYWEBDBINIT]",
    "gui.blocklyText.tinywebdb.tinywebdbTestConnect": "test connect",
    "gui.blocklyText.tinywebdb.tinywebdbUpdateTag": "update tag [TAG] value [VALUE]",
    "gui.blocklyText.tinywebdb.tinywebdbReadTag": "read tag [TAG]",
    "gui.blocklyText.tinywebdb.tinywebdbDeleteTag": "delete tag [TAG]",
    "gui.blocklyText.tinywebdb.tinywebdbCount": "count tag",
    "gui.blocklyText.tinywebdb.tinywebdbSearchTag": "search tag from start number [NUMS] variable number [NUMV] tag [TAG] type [TAGTYPE]",
    "gui.blocklyText.tinywebdb.tag": "tag",
    "gui.blocklyText.tinywebdb.value": "value",
    "gui.blocklyText.tinywebdb.both": "both"
  },
  "ko": {
    "gui.extension.tinywebdb.name": "TinyWebDB",
    "gui.blocklyText.tinywebdb.tinywebdbSetServerParameter": "서버 변수 [TINYWEBDBINIT] 설정",
    "gui.blocklyText.tinywebdb.tinywebdbTestConnect": "네트워크 연결 테스트",
    "gui.blocklyText.tinywebdb.tinywebdbUpdateTag": "태그(tag) [TAG] 값(value) [VALUE] 재설정(update)",
    "gui.blocklyText.tinywebdb.tinywebdbReadTag": "태그(tag) [TAG] 읽기",
    "gui.blocklyText.tinywebdb.tinywebdbDeleteTag": "태그(tag) [TAG] 삭제(delete)",
    "gui.blocklyText.tinywebdb.tinywebdbCount": "계수(count)",
    "gui.blocklyText.tinywebdb.tinywebdbSearchTag": "시작번호(no) [NUMS] 변수 갯수(count) [NUMV] 태그(tag) [TAG] 타입(type) [TAGTYPE] 검색",
    "gui.blocklyText.tinywebdb.tag": "태그",
    "gui.blocklyText.tinywebdb.value": "값",
    "gui.blocklyText.tinywebdb.both": "둘 다"
  },
  "hu": {
    "gui.blocklyText.tinywebdb.tinywebdbSetServerParameter": "set server parameter [TINYWEBDBINIT]",
    "gui.blocklyText.tinywebdb.tinywebdbTestConnect": "network connection test",
    "gui.blocklyText.tinywebdb.tinywebdbUpdateTag": "update tag [TAG] value [VALUE]",
    "gui.blocklyText.tinywebdb.tinywebdbReadTag": "read tag [TAG]",
    "gui.blocklyText.tinywebdb.tinywebdbDeleteTag": "delete tag [TAG]",
    "gui.blocklyText.tinywebdb.tinywebdbCount": "count tag",
    "gui.blocklyText.tinywebdb.tinywebdbSearchTag": "search tag from start number [NUMS] variable count [NUMV] tag [TAG] type [TAGTYPE]",
    "gui.blocklyText.tinywebdb.tag": "tag",
    "gui.blocklyText.tinywebdb.value": "value",
    "gui.blocklyText.tinywebdb.both": "both"
  },
  "ja": {
    "gui.extension.tinywebdb.name": "TinyWebDB",
    "gui.blocklyText.tinywebdb.tinywebdbSetServerParameter": "set server parameter [TINYWEBDBINIT]",
    "gui.blocklyText.tinywebdb.tinywebdbTestConnect": "network connection test",
    "gui.blocklyText.tinywebdb.tinywebdbUpdateTag": "update tag [TAG] value [VALUE]",
    "gui.blocklyText.tinywebdb.tinywebdbReadTag": "read tag [TAG]",
    "gui.blocklyText.tinywebdb.tinywebdbDeleteTag": "delete tag [TAG]",
    "gui.blocklyText.tinywebdb.tinywebdbCount": "count tag",
    "gui.blocklyText.tinywebdb.tinywebdbSearchTag": "search tag from start number [NUMS] variable count [NUMV] tag [TAG] type [TAGTYPE]",
    "gui.blocklyText.tinywebdb.tag": "tag",
    "gui.blocklyText.tinywebdb.value": "value",
    "gui.blocklyText.tinywebdb.both": "both"
  },
  "th": {
    "gui.extension.tinywebdb.name": "TinyWebDB",
    "gui.blocklyText.tinywebdb.tinywebdbSetServerParameter": "ตั้งค่าตัวแปรของเซิฟเวอร์[TINYWEBDBINIT]",
    "gui.blocklyText.tinywebdb.tinywebdbTestConnect": "ทดสอบการเชื่อมต่อเครือข่าย",
    "gui.blocklyText.tinywebdb.tinywebdbUpdateTag": "อัพเดท(update)แท็ก(tag) [TAG] มูลค่า(value) [VALUE]",
    "gui.blocklyText.tinywebdb.tinywebdbReadTag": "อ่าน(get)แท็ก(tag) [TAG]",
    "gui.blocklyText.tinywebdb.tinywebdbDeleteTag": "ลบ(delete)แท็ก(tag) [TAG]",
    "gui.blocklyText.tinywebdb.tinywebdbCount": "นับ(count)",
    "gui.blocklyText.tinywebdb.tinywebdbSearchTag": "ค้าหา(search) หมายเลขเริ่มต้น(no) [NUMS] นับตัวแปร(count) [NUMV]แทรก(tag) [TAG] ประเภท(type) [TAGTYPE]",
    "gui.blocklyText.tinywebdb.tag": "tag",
    "gui.blocklyText.tinywebdb.value": "value",
    "gui.blocklyText.tinywebdb.both": "both"
  },
  "pt": {
    "gui.extension.tinywebdb.name": "TinyWebDB",
    "gui.blocklyText.tinywebdb.tinywebdbSetServerParameter": "Defina os parâmetros do servidor [TINYWEBDBINIT]",
    "gui.blocklyText.tinywebdb.tinywebdbTestConnect": "Teste de ligação de rede ",
    "gui.blocklyText.tinywebdb.tinywebdbUpdateTag": "Atualizar (tag) [TAG] Valor (valor) [VALUE]",
    "gui.blocklyText.tinywebdb.tinywebdbReadTag": "ler tag [TAG]",
    "gui.blocklyText.tinywebdb.tinywebdbDeleteTag": "apagar tag [TAG]",
    "gui.blocklyText.tinywebdb.tinywebdbCount": "contar tag",
    "gui.blocklyText.tinywebdb.tinywebdbSearchTag": "pesquisar tag a partir do número inicial [NUMS] contabilização de variável [NUMV] tag [TAG] tipo [TAGTYPE]",
    "gui.blocklyText.tinywebdb.tag": "tag",
    "gui.blocklyText.tinywebdb.value": "valor",
    "gui.blocklyText.tinywebdb.both": "ambos"
  },
  "pt-br": {
    "gui.extension.tinywebdb.name": "TinyWebDB",
    "gui.blocklyText.tinywebdb.tinywebdbSetServerParameter": "definir parâmetro do servidor [TINYWEBDBINIT]",
    "gui.blocklyText.tinywebdb.tinywebdbTestConnect": "teste de conexão de rede",
    "gui.blocklyText.tinywebdb.tinywebdbUpdateTag": "atualizar tag [TAG] valor [VALUE]",
    "gui.blocklyText.tinywebdb.tinywebdbReadTag": "ler tag [TAG]",
    "gui.blocklyText.tinywebdb.tinywebdbDeleteTag": "excluir tag [TAG]",
    "gui.blocklyText.tinywebdb.tinywebdbCount": "contar tag",
    "gui.blocklyText.tinywebdb.tinywebdbSearchTag": "pesquisar tag a partir do número inicial [NUMS] contar variável [NUMV] tag [TAG] tipo [TAGTYPE]",
    "gui.blocklyText.tinywebdb.tag": "tag",
    "gui.blocklyText.tinywebdb.value": "valor",
    "gui.blocklyText.tinywebdb.both": "ambos"
  },
  "ro": {
    "extensionTest.extensionName": "Blocuri",
    "extensionTest.whenReceive": "Când primesc [TEXT]",
    "extensionTest.sendMessage": "trimite [TEXT]",
    "extensionTest.defaultText": "salut",
    "gui.extension.tinywebdb.name": "TinyWebDB",
    "gui.blocklyText.tinywebdb.tinywebdbSetServerParameter": "setează parametrul serverului [TINYWEBDBINIT]",
    "gui.blocklyText.tinywebdb.tinywebdbTestConnect": "test conexiune rețea",
    "gui.blocklyText.tinywebdb.tinywebdbUpdateTag": "actualizează eticheta [TAG] valoarea [VALUE]",
    "gui.blocklyText.tinywebdb.tinywebdbReadTag": "citește eticheta [TAG]",
    "gui.blocklyText.tinywebdb.tinywebdbDeleteTag": "șterge eticheta [TAG]",
    "gui.blocklyText.tinywebdb.tinywebdbCount": "Număr",
    "gui.blocklyText.tinywebdb.tinywebdbSearchTag": "caută etichetă de la numărul de start [NUMS] număr variabile [NUMV] etichetă [TAG] tip [TAGTYPE]",
    "gui.blocklyText.tinywebdb.tag": "etichetă",
    "gui.blocklyText.tinywebdb.value": "valoare",
    "gui.blocklyText.tinywebdb.both": "ambele",
    "gui.blocklyText.tinywebdb.APIAddr": "Adresă API",
    "gui.blocklyText.tinywebdb.user": "utilizator",
    "gui.blocklyText.tinywebdb.secret": "secret"
  },
  "tr": {
    "gui.extension.tinywebdb.name": "TinyWebDB"
  },
  "uk": {
    "extensionTest.extensionName": "Блоки",
    "extensionTest.whenReceive": "Коли я отримую [TEXT]",
    "extensionTest.sendMessage": "надіслати [TEXT]",
    "extensionTest.defaultText": "привіт",
    "gui.extension.tinywebdb.name": "TinyWebDB",
    "gui.blocklyText.tinywebdb.tinywebdbSetServerParameter": "встановити параметр сервера [TINYWEBDBINIT]",
    "gui.blocklyText.tinywebdb.tinywebdbTestConnect": "перевірка мережевого з'єднання",
    "gui.blocklyText.tinywebdb.tinywebdbUpdateTag": "оновити тег [TAG] значення [VALUE]",
    "gui.blocklyText.tinywebdb.tinywebdbReadTag": "прочитати тег [TAG]",
    "gui.blocklyText.tinywebdb.tinywebdbDeleteTag": "видалити тег [TAG]",
    "gui.blocklyText.tinywebdb.tinywebdbCount": "Кількість",
    "gui.blocklyText.tinywebdb.tinywebdbSearchTag": "шукати тег з початкового номера [NUMS] кількість змінних [NUMV] тег [TAG] тип [TAGTYPE]",
    "gui.blocklyText.tinywebdb.tag": "тег",
    "gui.blocklyText.tinywebdb.value": "значення",
    "gui.blocklyText.tinywebdb.both": "обидва",
    "gui.blocklyText.tinywebdb.APIAddr": "API-адреса",
    "gui.blocklyText.tinywebdb.user": "користувач",
    "gui.blocklyText.tinywebdb.secret": "секрет"
  },
  "zh-cn": {
    "extensionTest.extensionName": "积木类型",
    "extensionTest.whenReceive": "当接收到 [TEXT]",
    "extensionTest.sendMessage": "发送 [TEXT]",
    "extensionTest.defaultText": "你好",
    "gui.extension.tinywebdb.name": "TinyWebDB",
    "gui.blocklyText.tinywebdb.tinywebdbSetServerParameter": "设置服务器参数 [TINYWEBDBINIT]",
    "gui.blocklyText.tinywebdb.tinywebdbTestConnect": "测试网络连接",
    "gui.blocklyText.tinywebdb.tinywebdbUpdateTag": "更新(update)标签(tag) [TAG] 值(value) [VALUE]",
    "gui.blocklyText.tinywebdb.tinywebdbReadTag": "读取(get)标签(tag) [TAG]",
    "gui.blocklyText.tinywebdb.tinywebdbDeleteTag": "删除(delete)标签(tag) [TAG]",
    "gui.blocklyText.tinywebdb.tinywebdbCount": "计数(count)",
    "gui.blocklyText.tinywebdb.tinywebdbSearchTag": "查询(search) 起始编号(no) [NUMS] 变量个数(count) [NUMV] 标签(tag) [TAG] 类型(type) [TAGTYPE]",
    "gui.blocklyText.tinywebdb.tag": "tag",
    "gui.blocklyText.tinywebdb.value": "value",
    "gui.blocklyText.tinywebdb.both": "both",
    "gui.blocklyText.tinywebdb.APIAddr": "API地址",
    "gui.blocklyText.tinywebdb.user": "用户名(user)",
    "gui.blocklyText.tinywebdb.secret": "秘钥(secret)"
  },
  "zh-tw": {
    "gui.extension.tinywebdb.name": "TinyWebDB",
    "gui.blocklyText.tinywebdb.tinywebdbSetServerParameter": "設置服務器參數 [TINYWEBDBINIT]",
    "gui.blocklyText.tinywebdb.tinywebdbTestConnect": "測試網絡連接",
    "gui.blocklyText.tinywebdb.tinywebdbUpdateTag": "更新(update)標籤(tag) [TAG] 值(value) [VALUE]",
    "gui.blocklyText.tinywebdb.tinywebdbReadTag": "讀取(get)標籤(tag) [TAG]",
    "gui.blocklyText.tinywebdb.tinywebdbDeleteTag": "刪除(delete)標籤(tag) [TAG]",
    "gui.blocklyText.tinywebdb.tinywebdbCount": "計數(count)",
    "gui.blocklyText.tinywebdb.tinywebdbSearchTag": "查詢(search) 起始編號(no) [NUMS] 變量個數(count) [NUMV] 標籤(tag) [TAG] 類型(type) [TAGTYPE]",
    "gui.blocklyText.tinywebdb.tag": "標籤",
    "gui.blocklyText.tinywebdb.value": "值",
    "gui.blocklyText.tinywebdb.both": "都"
  }
};
exports["default"] = _default;

//# sourceURL=webpack:///./src/translation/locales/index.js?
}});
const value=module.exports;Ctor=value.default||value;if(typeof Ctor!=='function')throw new Error('WEB_PACKAGE_EXPORT_NOT_CONSTRUCTOR');loaded=true;}
return new Ctor(runtime,instanceId);},dispose(){disposed=true;Ctor=undefined;}};}
