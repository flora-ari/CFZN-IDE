// Fixed source 16992a0917279a562ace9459a222e18f2383c6418a3d2971d4d1c41cc1428d32; bootstrap is explicit, never module-import work.
export function createFreshRealm(){
let loaded=false,disposed=false,Ctor;
return {construct(runtime,instanceId){
if(disposed)throw new Error('WEB_PACKAGE_REALM_DISPOSED');
if(!loaded){const module={exports:{}};const exports=module.exports;
module.exports=(modules=>{var installedModules={};function __webpack_require__(moduleId){var module;return(installedModules[moduleId]||(module=installedModules[moduleId]={i:moduleId,l:!1,exports:{}},modules[moduleId].call(module.exports,module,module.exports,__webpack_require__),module.l=!0,module)).exports}return __webpack_require__.m=modules,__webpack_require__.c=installedModules,__webpack_require__.d=function(exports,name,getter){__webpack_require__.o(exports,name)||Object.defineProperty(exports,name,{enumerable:!0,get:getter})},__webpack_require__.r=function(exports){"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(exports,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(exports,"__esModule",{value:!0})},__webpack_require__.t=function(value,mode){if(1&mode&&(value=__webpack_require__(value)),8&mode)return value;if(4&mode&&"object"==typeof value&&value&&value.__esModule)return value;var ns=Object.create(null);if(__webpack_require__.r(ns),Object.defineProperty(ns,"default",{enumerable:!0,value:value}),2&mode&&"string"!=typeof value)for(var key in value)__webpack_require__.d(ns,key,function(key){return value[key]}.bind(null,key));return ns},__webpack_require__.n=function(module){var getter=module&&module.__esModule?function getDefault(){return module.default}:function getModuleExports(){return module};return __webpack_require__.d(getter,"a",getter),getter},__webpack_require__.o=function(object,property){return Object.prototype.hasOwnProperty.call(object,property)},__webpack_require__.p="",__webpack_require__(__webpack_require__.s="./src/index.js")})({"./node_modules/@babel/runtime/helpers/OverloadYield.js":
/*!**************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/OverloadYield.js ***!
  \**************************************************************/
/*! no static exports found */function(module,exports){function _OverloadYield(e, d) {
  this.v = e, this.k = d;
}
module.exports = _OverloadYield, module.exports.__esModule = true, module.exports["default"] = module.exports;

//# sourceURL=webpack:///./node_modules/@babel/runtime/helpers/OverloadYield.js?
},"./node_modules/@babel/runtime/helpers/arrayLikeToArray.js":
/*!*****************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/arrayLikeToArray.js ***!
  \*****************************************************************/
/*! no static exports found */function(module,exports){function _arrayLikeToArray(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}
module.exports = _arrayLikeToArray, module.exports.__esModule = true, module.exports["default"] = module.exports;

//# sourceURL=webpack:///./node_modules/@babel/runtime/helpers/arrayLikeToArray.js?
},"./node_modules/@babel/runtime/helpers/arrayWithHoles.js":
/*!***************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/arrayWithHoles.js ***!
  \***************************************************************/
/*! no static exports found */function(module,exports){function _arrayWithHoles(r) {
  if (Array.isArray(r)) return r;
}
module.exports = _arrayWithHoles, module.exports.__esModule = true, module.exports["default"] = module.exports;

//# sourceURL=webpack:///./node_modules/@babel/runtime/helpers/arrayWithHoles.js?
},"./node_modules/@babel/runtime/helpers/asyncToGenerator.js":
/*!*****************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/asyncToGenerator.js ***!
  \*****************************************************************/
/*! no static exports found */function(module,exports){function asyncGeneratorStep(n, t, e, r, o, a, c) {
  try {
    var i = n[a](c),
      u = i.value;
  } catch (n) {
    return void e(n);
  }
  i.done ? t(u) : Promise.resolve(u).then(r, o);
}
function _asyncToGenerator(n) {
  return function () {
    var t = this,
      e = arguments;
    return new Promise(function (r, o) {
      var a = n.apply(t, e);
      function _next(n) {
        asyncGeneratorStep(a, r, o, _next, _throw, "next", n);
      }
      function _throw(n) {
        asyncGeneratorStep(a, r, o, _next, _throw, "throw", n);
      }
      _next(void 0);
    });
  };
}
module.exports = _asyncToGenerator, module.exports.__esModule = true, module.exports["default"] = module.exports;

//# sourceURL=webpack:///./node_modules/@babel/runtime/helpers/asyncToGenerator.js?
},"./node_modules/@babel/runtime/helpers/classCallCheck.js":
/*!***************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/classCallCheck.js ***!
  \***************************************************************/
/*! no static exports found */function(module,exports){function _classCallCheck(a, n) {
  if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function");
}
module.exports = _classCallCheck, module.exports.__esModule = true, module.exports["default"] = module.exports;

//# sourceURL=webpack:///./node_modules/@babel/runtime/helpers/classCallCheck.js?
},"./node_modules/@babel/runtime/helpers/createClass.js":
/*!************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/createClass.js ***!
  \************************************************************/
/*! no static exports found */function(module,exports,__webpack_require__){var toPropertyKey = __webpack_require__(/*! ./toPropertyKey.js */ "./node_modules/@babel/runtime/helpers/toPropertyKey.js");
function _defineProperties(e, r) {
  for (var t = 0; t < r.length; t++) {
    var o = r[t];
    o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, toPropertyKey(o.key), o);
  }
}
function _createClass(e, r, t) {
  return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", {
    writable: !1
  }), e;
}
module.exports = _createClass, module.exports.__esModule = true, module.exports["default"] = module.exports;

//# sourceURL=webpack:///./node_modules/@babel/runtime/helpers/createClass.js?
},"./node_modules/@babel/runtime/helpers/interopRequireDefault.js":
/*!**********************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/interopRequireDefault.js ***!
  \**********************************************************************/
/*! no static exports found */function(module,exports){function _interopRequireDefault(e) {
  return e && e.__esModule ? e : {
    "default": e
  };
}
module.exports = _interopRequireDefault, module.exports.__esModule = true, module.exports["default"] = module.exports;

//# sourceURL=webpack:///./node_modules/@babel/runtime/helpers/interopRequireDefault.js?
},"./node_modules/@babel/runtime/helpers/iterableToArrayLimit.js":
/*!*********************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/iterableToArrayLimit.js ***!
  \*********************************************************************/
/*! no static exports found */function(module,exports){function _iterableToArrayLimit(r, l) {
  var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (null != t) {
    var e,
      n,
      i,
      u,
      a = [],
      f = !0,
      o = !1;
    try {
      if (i = (t = t.call(r)).next, 0 === l) {
        if (Object(t) !== t) return;
        f = !1;
      } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0);
    } catch (r) {
      o = !0, n = r;
    } finally {
      try {
        if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return;
      } finally {
        if (o) throw n;
      }
    }
    return a;
  }
}
module.exports = _iterableToArrayLimit, module.exports.__esModule = true, module.exports["default"] = module.exports;

//# sourceURL=webpack:///./node_modules/@babel/runtime/helpers/iterableToArrayLimit.js?
},"./node_modules/@babel/runtime/helpers/nonIterableRest.js":
/*!****************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/nonIterableRest.js ***!
  \****************************************************************/
/*! no static exports found */function(module,exports){function _nonIterableRest() {
  throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
module.exports = _nonIterableRest, module.exports.__esModule = true, module.exports["default"] = module.exports;

//# sourceURL=webpack:///./node_modules/@babel/runtime/helpers/nonIterableRest.js?
},"./node_modules/@babel/runtime/helpers/regenerator.js":
/*!************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/regenerator.js ***!
  \************************************************************/
/*! no static exports found */function(module,exports,__webpack_require__){var regeneratorDefine = __webpack_require__(/*! ./regeneratorDefine.js */ "./node_modules/@babel/runtime/helpers/regeneratorDefine.js");
function _regenerator() {
  /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */
  var e,
    t,
    r = "function" == typeof Symbol ? Symbol : {},
    n = r.iterator || "@@iterator",
    o = r.toStringTag || "@@toStringTag";
  function i(r, n, o, i) {
    var c = n && n.prototype instanceof Generator ? n : Generator,
      u = Object.create(c.prototype);
    return regeneratorDefine(u, "_invoke", function (r, n, o) {
      var i,
        c,
        u,
        f = 0,
        p = o || [],
        y = !1,
        G = {
          p: 0,
          n: 0,
          v: e,
          a: d,
          f: d.bind(e, 4),
          d: function d(t, r) {
            return i = t, c = 0, u = e, G.n = r, a;
          }
        };
      function d(r, n) {
        for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) {
          var o,
            i = p[t],
            d = G.p,
            l = i[2];
          r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0));
        }
        if (o || r > 1) return a;
        throw y = !0, n;
      }
      return function (o, p, l) {
        if (f > 1) throw TypeError("Generator is already running");
        for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) {
          i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u);
          try {
            if (f = 2, i) {
              if (c || (o = "next"), t = i[o]) {
                if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object");
                if (!t.done) return t;
                u = t.value, c < 2 && (c = 0);
              } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1);
              i = e;
            } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break;
          } catch (t) {
            i = e, c = 1, u = t;
          } finally {
            f = 1;
          }
        }
        return {
          value: t,
          done: y
        };
      };
    }(r, o, i), !0), u;
  }
  var a = {};
  function Generator() {}
  function GeneratorFunction() {}
  function GeneratorFunctionPrototype() {}
  t = Object.getPrototypeOf;
  var c = [][n] ? t(t([][n]())) : (regeneratorDefine(t = {}, n, function () {
      return this;
    }), t),
    u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c);
  function f(e) {
    return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, regeneratorDefine(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e;
  }
  return GeneratorFunction.prototype = GeneratorFunctionPrototype, regeneratorDefine(u, "constructor", GeneratorFunctionPrototype), regeneratorDefine(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", regeneratorDefine(GeneratorFunctionPrototype, o, "GeneratorFunction"), regeneratorDefine(u), regeneratorDefine(u, o, "Generator"), regeneratorDefine(u, n, function () {
    return this;
  }), regeneratorDefine(u, "toString", function () {
    return "[object Generator]";
  }), (module.exports = _regenerator = function _regenerator() {
    return {
      w: i,
      m: f
    };
  }, module.exports.__esModule = true, module.exports["default"] = module.exports)();
}
module.exports = _regenerator, module.exports.__esModule = true, module.exports["default"] = module.exports;

//# sourceURL=webpack:///./node_modules/@babel/runtime/helpers/regenerator.js?
},"./node_modules/@babel/runtime/helpers/regeneratorAsync.js":
/*!*****************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/regeneratorAsync.js ***!
  \*****************************************************************/
/*! no static exports found */function(module,exports,__webpack_require__){var regeneratorAsyncGen = __webpack_require__(/*! ./regeneratorAsyncGen.js */ "./node_modules/@babel/runtime/helpers/regeneratorAsyncGen.js");
function _regeneratorAsync(n, e, r, t, o) {
  var a = regeneratorAsyncGen(n, e, r, t, o);
  return a.next().then(function (n) {
    return n.done ? n.value : a.next();
  });
}
module.exports = _regeneratorAsync, module.exports.__esModule = true, module.exports["default"] = module.exports;

//# sourceURL=webpack:///./node_modules/@babel/runtime/helpers/regeneratorAsync.js?
},"./node_modules/@babel/runtime/helpers/regeneratorAsyncGen.js":
/*!********************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/regeneratorAsyncGen.js ***!
  \********************************************************************/
/*! no static exports found */function(module,exports,__webpack_require__){var regenerator = __webpack_require__(/*! ./regenerator.js */ "./node_modules/@babel/runtime/helpers/regenerator.js");
var regeneratorAsyncIterator = __webpack_require__(/*! ./regeneratorAsyncIterator.js */ "./node_modules/@babel/runtime/helpers/regeneratorAsyncIterator.js");
function _regeneratorAsyncGen(r, e, t, o, n) {
  return new regeneratorAsyncIterator(regenerator().w(r, e, t, o), n || Promise);
}
module.exports = _regeneratorAsyncGen, module.exports.__esModule = true, module.exports["default"] = module.exports;

//# sourceURL=webpack:///./node_modules/@babel/runtime/helpers/regeneratorAsyncGen.js?
},"./node_modules/@babel/runtime/helpers/regeneratorAsyncIterator.js":
/*!*************************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/regeneratorAsyncIterator.js ***!
  \*************************************************************************/
/*! no static exports found */function(module,exports,__webpack_require__){var OverloadYield = __webpack_require__(/*! ./OverloadYield.js */ "./node_modules/@babel/runtime/helpers/OverloadYield.js");
var regeneratorDefine = __webpack_require__(/*! ./regeneratorDefine.js */ "./node_modules/@babel/runtime/helpers/regeneratorDefine.js");
function AsyncIterator(t, e) {
  function n(r, o, i, f) {
    try {
      var c = t[r](o),
        u = c.value;
      return u instanceof OverloadYield ? e.resolve(u.v).then(function (t) {
        n("next", t, i, f);
      }, function (t) {
        n("throw", t, i, f);
      }) : e.resolve(u).then(function (t) {
        c.value = t, i(c);
      }, function (t) {
        return n("throw", t, i, f);
      });
    } catch (t) {
      f(t);
    }
  }
  var r;
  this.next || (regeneratorDefine(AsyncIterator.prototype), regeneratorDefine(AsyncIterator.prototype, "function" == typeof Symbol && Symbol.asyncIterator || "@asyncIterator", function () {
    return this;
  })), regeneratorDefine(this, "_invoke", function (t, o, i) {
    function f() {
      return new e(function (e, r) {
        n(t, i, e, r);
      });
    }
    return r = r ? r.then(f, f) : f();
  }, !0);
}
module.exports = AsyncIterator, module.exports.__esModule = true, module.exports["default"] = module.exports;

//# sourceURL=webpack:///./node_modules/@babel/runtime/helpers/regeneratorAsyncIterator.js?
},"./node_modules/@babel/runtime/helpers/regeneratorDefine.js":
/*!******************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/regeneratorDefine.js ***!
  \******************************************************************/
/*! no static exports found */function(module,exports){function _regeneratorDefine(e, r, n, t) {
  var i = Object.defineProperty;
  try {
    i({}, "", {});
  } catch (e) {
    i = 0;
  }
  module.exports = _regeneratorDefine = function regeneratorDefine(e, r, n, t) {
    function o(r, n) {
      _regeneratorDefine(e, r, function (e) {
        return this._invoke(r, n, e);
      });
    }
    r ? i ? i(e, r, {
      value: n,
      enumerable: !t,
      configurable: !t,
      writable: !t
    }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2));
  }, module.exports.__esModule = true, module.exports["default"] = module.exports, _regeneratorDefine(e, r, n, t);
}
module.exports = _regeneratorDefine, module.exports.__esModule = true, module.exports["default"] = module.exports;

//# sourceURL=webpack:///./node_modules/@babel/runtime/helpers/regeneratorDefine.js?
},"./node_modules/@babel/runtime/helpers/regeneratorKeys.js":
/*!****************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/regeneratorKeys.js ***!
  \****************************************************************/
/*! no static exports found */function(module,exports){function _regeneratorKeys(e) {
  var n = Object(e),
    r = [];
  for (var t in n) r.unshift(t);
  return function e() {
    for (; r.length;) if ((t = r.pop()) in n) return e.value = t, e.done = !1, e;
    return e.done = !0, e;
  };
}
module.exports = _regeneratorKeys, module.exports.__esModule = true, module.exports["default"] = module.exports;

//# sourceURL=webpack:///./node_modules/@babel/runtime/helpers/regeneratorKeys.js?
},"./node_modules/@babel/runtime/helpers/regeneratorRuntime.js":
/*!*******************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/regeneratorRuntime.js ***!
  \*******************************************************************/
/*! no static exports found */function(module,exports,__webpack_require__){var OverloadYield = __webpack_require__(/*! ./OverloadYield.js */ "./node_modules/@babel/runtime/helpers/OverloadYield.js");
var regenerator = __webpack_require__(/*! ./regenerator.js */ "./node_modules/@babel/runtime/helpers/regenerator.js");
var regeneratorAsync = __webpack_require__(/*! ./regeneratorAsync.js */ "./node_modules/@babel/runtime/helpers/regeneratorAsync.js");
var regeneratorAsyncGen = __webpack_require__(/*! ./regeneratorAsyncGen.js */ "./node_modules/@babel/runtime/helpers/regeneratorAsyncGen.js");
var regeneratorAsyncIterator = __webpack_require__(/*! ./regeneratorAsyncIterator.js */ "./node_modules/@babel/runtime/helpers/regeneratorAsyncIterator.js");
var regeneratorKeys = __webpack_require__(/*! ./regeneratorKeys.js */ "./node_modules/@babel/runtime/helpers/regeneratorKeys.js");
var regeneratorValues = __webpack_require__(/*! ./regeneratorValues.js */ "./node_modules/@babel/runtime/helpers/regeneratorValues.js");
function _regeneratorRuntime() {
  "use strict";

  var r = regenerator(),
    e = r.m(_regeneratorRuntime),
    t = (Object.getPrototypeOf ? Object.getPrototypeOf(e) : e.__proto__).constructor;
  function n(r) {
    var e = "function" == typeof r && r.constructor;
    return !!e && (e === t || "GeneratorFunction" === (e.displayName || e.name));
  }
  var o = {
    "throw": 1,
    "return": 2,
    "break": 3,
    "continue": 3
  };
  function a(r) {
    var e, t;
    return function (n) {
      e || (e = {
        stop: function stop() {
          return t(n.a, 2);
        },
        "catch": function _catch() {
          return n.v;
        },
        abrupt: function abrupt(r, e) {
          return t(n.a, o[r], e);
        },
        delegateYield: function delegateYield(r, o, a) {
          return e.resultName = o, t(n.d, regeneratorValues(r), a);
        },
        finish: function finish(r) {
          return t(n.f, r);
        }
      }, t = function t(r, _t, o) {
        n.p = e.prev, n.n = e.next;
        try {
          return r(_t, o);
        } finally {
          e.next = n.n;
        }
      }), e.resultName && (e[e.resultName] = n.v, e.resultName = void 0), e.sent = n.v, e.next = n.n;
      try {
        return r.call(this, e);
      } finally {
        n.p = e.prev, n.n = e.next;
      }
    };
  }
  return (module.exports = _regeneratorRuntime = function _regeneratorRuntime() {
    return {
      wrap: function wrap(e, t, n, o) {
        return r.w(a(e), t, n, o && o.reverse());
      },
      isGeneratorFunction: n,
      mark: r.m,
      awrap: function awrap(r, e) {
        return new OverloadYield(r, e);
      },
      AsyncIterator: regeneratorAsyncIterator,
      async: function async(r, e, t, o, u) {
        return (n(e) ? regeneratorAsyncGen : regeneratorAsync)(a(r), e, t, o, u);
      },
      keys: regeneratorKeys,
      values: regeneratorValues
    };
  }, module.exports.__esModule = true, module.exports["default"] = module.exports)();
}
module.exports = _regeneratorRuntime, module.exports.__esModule = true, module.exports["default"] = module.exports;

//# sourceURL=webpack:///./node_modules/@babel/runtime/helpers/regeneratorRuntime.js?
},"./node_modules/@babel/runtime/helpers/regeneratorValues.js":
/*!******************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/regeneratorValues.js ***!
  \******************************************************************/
/*! no static exports found */function(module,exports,__webpack_require__){var _typeof = __webpack_require__(/*! ./typeof.js */ "./node_modules/@babel/runtime/helpers/typeof.js")["default"];
function _regeneratorValues(e) {
  if (null != e) {
    var t = e["function" == typeof Symbol && Symbol.iterator || "@@iterator"],
      r = 0;
    if (t) return t.call(e);
    if ("function" == typeof e.next) return e;
    if (!isNaN(e.length)) return {
      next: function next() {
        return e && r >= e.length && (e = void 0), {
          value: e && e[r++],
          done: !e
        };
      }
    };
  }
  throw new TypeError(_typeof(e) + " is not iterable");
}
module.exports = _regeneratorValues, module.exports.__esModule = true, module.exports["default"] = module.exports;

//# sourceURL=webpack:///./node_modules/@babel/runtime/helpers/regeneratorValues.js?
},"./node_modules/@babel/runtime/helpers/slicedToArray.js":
/*!**************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/slicedToArray.js ***!
  \**************************************************************/
/*! no static exports found */function(module,exports,__webpack_require__){var arrayWithHoles = __webpack_require__(/*! ./arrayWithHoles.js */ "./node_modules/@babel/runtime/helpers/arrayWithHoles.js");
var iterableToArrayLimit = __webpack_require__(/*! ./iterableToArrayLimit.js */ "./node_modules/@babel/runtime/helpers/iterableToArrayLimit.js");
var unsupportedIterableToArray = __webpack_require__(/*! ./unsupportedIterableToArray.js */ "./node_modules/@babel/runtime/helpers/unsupportedIterableToArray.js");
var nonIterableRest = __webpack_require__(/*! ./nonIterableRest.js */ "./node_modules/@babel/runtime/helpers/nonIterableRest.js");
function _slicedToArray(r, e) {
  return arrayWithHoles(r) || iterableToArrayLimit(r, e) || unsupportedIterableToArray(r, e) || nonIterableRest();
}
module.exports = _slicedToArray, module.exports.__esModule = true, module.exports["default"] = module.exports;

//# sourceURL=webpack:///./node_modules/@babel/runtime/helpers/slicedToArray.js?
},"./node_modules/@babel/runtime/helpers/toPrimitive.js":
/*!************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/toPrimitive.js ***!
  \************************************************************/
/*! no static exports found */function(module,exports,__webpack_require__){var _typeof = __webpack_require__(/*! ./typeof.js */ "./node_modules/@babel/runtime/helpers/typeof.js")["default"];
function toPrimitive(t, r) {
  if ("object" != _typeof(t) || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (void 0 !== e) {
    var i = e.call(t, r || "default");
    if ("object" != _typeof(i)) return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return ("string" === r ? String : Number)(t);
}
module.exports = toPrimitive, module.exports.__esModule = true, module.exports["default"] = module.exports;

//# sourceURL=webpack:///./node_modules/@babel/runtime/helpers/toPrimitive.js?
},"./node_modules/@babel/runtime/helpers/toPropertyKey.js":
/*!**************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/toPropertyKey.js ***!
  \**************************************************************/
/*! no static exports found */function(module,exports,__webpack_require__){var _typeof = __webpack_require__(/*! ./typeof.js */ "./node_modules/@babel/runtime/helpers/typeof.js")["default"];
var toPrimitive = __webpack_require__(/*! ./toPrimitive.js */ "./node_modules/@babel/runtime/helpers/toPrimitive.js");
function toPropertyKey(t) {
  var i = toPrimitive(t, "string");
  return "symbol" == _typeof(i) ? i : i + "";
}
module.exports = toPropertyKey, module.exports.__esModule = true, module.exports["default"] = module.exports;

//# sourceURL=webpack:///./node_modules/@babel/runtime/helpers/toPropertyKey.js?
},"./node_modules/@babel/runtime/helpers/typeof.js":
/*!*******************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/typeof.js ***!
  \*******************************************************/
/*! no static exports found */function(module,exports){function _typeof(o) {
  "@babel/helpers - typeof";

  return module.exports = _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) {
    return typeof o;
  } : function (o) {
    return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
  }, module.exports.__esModule = true, module.exports["default"] = module.exports, _typeof(o);
}
module.exports = _typeof, module.exports.__esModule = true, module.exports["default"] = module.exports;

//# sourceURL=webpack:///./node_modules/@babel/runtime/helpers/typeof.js?
},"./node_modules/@babel/runtime/helpers/unsupportedIterableToArray.js":
/*!***************************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/unsupportedIterableToArray.js ***!
  \***************************************************************************/
/*! no static exports found */function(module,exports,__webpack_require__){var arrayLikeToArray = __webpack_require__(/*! ./arrayLikeToArray.js */ "./node_modules/@babel/runtime/helpers/arrayLikeToArray.js");
function _unsupportedIterableToArray(r, a) {
  if (r) {
    if ("string" == typeof r) return arrayLikeToArray(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? arrayLikeToArray(r, a) : void 0;
  }
}
module.exports = _unsupportedIterableToArray, module.exports.__esModule = true, module.exports["default"] = module.exports;

//# sourceURL=webpack:///./node_modules/@babel/runtime/helpers/unsupportedIterableToArray.js?
},"./node_modules/@babel/runtime/regenerator/index.js":
/*!**********************************************************!*\
  !*** ./node_modules/@babel/runtime/regenerator/index.js ***!
  \**********************************************************/
/*! no static exports found */function(module,exports,__webpack_require__){// TODO(Babel 8): Remove this file.

var runtime = __webpack_require__(/*! ../helpers/regeneratorRuntime */ "./node_modules/@babel/runtime/helpers/regeneratorRuntime.js")();
module.exports = runtime;

// Copied from https://github.com/facebook/regenerator/blob/main/packages/runtime/runtime.js#L736=
try {
  regeneratorRuntime = runtime;
} catch (accidentalStrictMode) {
  if (typeof globalThis === "object") {
    globalThis.regeneratorRuntime = runtime;
  } else {
    (function anonymous(r){globalThis.regeneratorRuntime=r;})(runtime);
  }
}


//# sourceURL=webpack:///./node_modules/@babel/runtime/regenerator/index.js?
},"./node_modules/base64-js/index.js":
/*!*****************************************!*\
  !*** ./node_modules/base64-js/index.js ***!
  \*****************************************/
/*! no static exports found */function(module,exports,__webpack_require__){

exports.byteLength = byteLength
exports.toByteArray = toByteArray
exports.fromByteArray = fromByteArray

var lookup = []
var revLookup = []
var Arr = typeof Uint8Array !== 'undefined' ? Uint8Array : Array

var code = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'
for (var i = 0, len = code.length; i < len; ++i) {
  lookup[i] = code[i]
  revLookup[code.charCodeAt(i)] = i
}

// Support decoding URL-safe base64 strings, as Node.js does.
// See: https://en.wikipedia.org/wiki/Base64#URL_applications
revLookup['-'.charCodeAt(0)] = 62
revLookup['_'.charCodeAt(0)] = 63

function getLens (b64) {
  var len = b64.length

  if (len % 4 > 0) {
    throw new Error('Invalid string. Length must be a multiple of 4')
  }

  // Trim off extra bytes after placeholder bytes are found
  // See: https://github.com/beatgammit/base64-js/issues/42
  var validLen = b64.indexOf('=')
  if (validLen === -1) validLen = len

  var placeHoldersLen = validLen === len
    ? 0
    : 4 - (validLen % 4)

  return [validLen, placeHoldersLen]
}

// base64 is 4/3 + up to two characters of the original data
function byteLength (b64) {
  var lens = getLens(b64)
  var validLen = lens[0]
  var placeHoldersLen = lens[1]
  return ((validLen + placeHoldersLen) * 3 / 4) - placeHoldersLen
}

function _byteLength (b64, validLen, placeHoldersLen) {
  return ((validLen + placeHoldersLen) * 3 / 4) - placeHoldersLen
}

function toByteArray (b64) {
  var tmp
  var lens = getLens(b64)
  var validLen = lens[0]
  var placeHoldersLen = lens[1]

  var arr = new Arr(_byteLength(b64, validLen, placeHoldersLen))

  var curByte = 0

  // if there are placeholders, only get up to the last complete 4 chars
  var len = placeHoldersLen > 0
    ? validLen - 4
    : validLen

  var i
  for (i = 0; i < len; i += 4) {
    tmp =
      (revLookup[b64.charCodeAt(i)] << 18) |
      (revLookup[b64.charCodeAt(i + 1)] << 12) |
      (revLookup[b64.charCodeAt(i + 2)] << 6) |
      revLookup[b64.charCodeAt(i + 3)]
    arr[curByte++] = (tmp >> 16) & 0xFF
    arr[curByte++] = (tmp >> 8) & 0xFF
    arr[curByte++] = tmp & 0xFF
  }

  if (placeHoldersLen === 2) {
    tmp =
      (revLookup[b64.charCodeAt(i)] << 2) |
      (revLookup[b64.charCodeAt(i + 1)] >> 4)
    arr[curByte++] = tmp & 0xFF
  }

  if (placeHoldersLen === 1) {
    tmp =
      (revLookup[b64.charCodeAt(i)] << 10) |
      (revLookup[b64.charCodeAt(i + 1)] << 4) |
      (revLookup[b64.charCodeAt(i + 2)] >> 2)
    arr[curByte++] = (tmp >> 8) & 0xFF
    arr[curByte++] = tmp & 0xFF
  }

  return arr
}

function tripletToBase64 (num) {
  return lookup[num >> 18 & 0x3F] +
    lookup[num >> 12 & 0x3F] +
    lookup[num >> 6 & 0x3F] +
    lookup[num & 0x3F]
}

function encodeChunk (uint8, start, end) {
  var tmp
  var output = []
  for (var i = start; i < end; i += 3) {
    tmp =
      ((uint8[i] << 16) & 0xFF0000) +
      ((uint8[i + 1] << 8) & 0xFF00) +
      (uint8[i + 2] & 0xFF)
    output.push(tripletToBase64(tmp))
  }
  return output.join('')
}

function fromByteArray (uint8) {
  var tmp
  var len = uint8.length
  var extraBytes = len % 3 // if we have 1 byte left, pad 2 bytes
  var parts = []
  var maxChunkLength = 16383 // must be multiple of 3

  // go through the array every three bytes, we'll deal with trailing stuff later
  for (var i = 0, len2 = len - extraBytes; i < len2; i += maxChunkLength) {
    parts.push(encodeChunk(uint8, i, (i + maxChunkLength) > len2 ? len2 : (i + maxChunkLength)))
  }

  // pad the end with zeros, but make sure to not forget the extra bytes
  if (extraBytes === 1) {
    tmp = uint8[len - 1]
    parts.push(
      lookup[tmp >> 2] +
      lookup[(tmp << 4) & 0x3F] +
      '=='
    )
  } else if (extraBytes === 2) {
    tmp = (uint8[len - 2] << 8) + uint8[len - 1]
    parts.push(
      lookup[tmp >> 10] +
      lookup[(tmp >> 4) & 0x3F] +
      lookup[(tmp << 2) & 0x3F] +
      '='
    )
  }

  return parts.join('')
}


//# sourceURL=webpack:///./node_modules/base64-js/index.js?
},"./node_modules/buffer/index.js":
/*!**************************************!*\
  !*** ./node_modules/buffer/index.js ***!
  \**************************************/
/*! no static exports found */function(module,exports,__webpack_require__){/*!
 * The buffer module from node.js, for the browser.
 *
 * @author   Feross Aboukhadijeh <http://feross.org>
 * @license  MIT
 */
/* eslint-disable no-proto */



var base64 = __webpack_require__(/*! base64-js */ "./node_modules/base64-js/index.js")
var ieee754 = __webpack_require__(/*! ieee754 */ "./node_modules/ieee754/index.js")
var isArray = __webpack_require__(/*! isarray */ "./node_modules/buffer/node_modules/isarray/index.js")

exports.Buffer = Buffer
exports.SlowBuffer = SlowBuffer
exports.INSPECT_MAX_BYTES = 50

/**
 * If `Buffer.TYPED_ARRAY_SUPPORT`:
 *   === true    Use Uint8Array implementation (fastest)
 *   === false   Use Object implementation (most compatible, even IE6)
 *
 * Browsers that support typed arrays are IE 10+, Firefox 4+, Chrome 7+, Safari 5.1+,
 * Opera 11.6+, iOS 4.2+.
 *
 * Due to various browser bugs, sometimes the Object implementation will be used even
 * when the browser supports typed arrays.
 *
 * Note:
 *
 *   - Firefox 4-29 lacks support for adding new properties to `Uint8Array` instances,
 *     See: https://bugzilla.mozilla.org/show_bug.cgi?id=695438.
 *
 *   - Chrome 9-10 is missing the `TypedArray.prototype.subarray` function.
 *
 *   - IE10 has a broken `TypedArray.prototype.subarray` function which returns arrays of
 *     incorrect length in some situations.

 * We detect these buggy browsers and set `Buffer.TYPED_ARRAY_SUPPORT` to `false` so they
 * get the Object implementation, which is slower but behaves correctly.
 */
Buffer.TYPED_ARRAY_SUPPORT = global.TYPED_ARRAY_SUPPORT !== undefined
  ? global.TYPED_ARRAY_SUPPORT
  : typedArraySupport()

/*
 * Export kMaxLength after typed array support is determined.
 */
exports.kMaxLength = kMaxLength()

function typedArraySupport () {
  try {
    var arr = new Uint8Array(1)
    arr.__proto__ = {__proto__: Uint8Array.prototype, foo: function () { return 42 }}
    return arr.foo() === 42 && // typed array instances can be augmented
        typeof arr.subarray === 'function' && // chrome 9-10 lack `subarray`
        arr.subarray(1, 1).byteLength === 0 // ie10 has broken `subarray`
  } catch (e) {
    return false
  }
}

function kMaxLength () {
  return Buffer.TYPED_ARRAY_SUPPORT
    ? 0x7fffffff
    : 0x3fffffff
}

function createBuffer (that, length) {
  if (kMaxLength() < length) {
    throw new RangeError('Invalid typed array length')
  }
  if (Buffer.TYPED_ARRAY_SUPPORT) {
    // Return an augmented `Uint8Array` instance, for best performance
    that = new Uint8Array(length)
    that.__proto__ = Buffer.prototype
  } else {
    // Fallback: Return an object instance of the Buffer class
    if (that === null) {
      that = new Buffer(length)
    }
    that.length = length
  }

  return that
}

/**
 * The Buffer constructor returns instances of `Uint8Array` that have their
 * prototype changed to `Buffer.prototype`. Furthermore, `Buffer` is a subclass of
 * `Uint8Array`, so the returned instances will have all the node `Buffer` methods
 * and the `Uint8Array` methods. Square bracket notation works as expected -- it
 * returns a single octet.
 *
 * The `Uint8Array` prototype remains unmodified.
 */

function Buffer (arg, encodingOrOffset, length) {
  if (!Buffer.TYPED_ARRAY_SUPPORT && !(this instanceof Buffer)) {
    return new Buffer(arg, encodingOrOffset, length)
  }

  // Common case.
  if (typeof arg === 'number') {
    if (typeof encodingOrOffset === 'string') {
      throw new Error(
        'If encoding is specified then the first argument must be a string'
      )
    }
    return allocUnsafe(this, arg)
  }
  return from(this, arg, encodingOrOffset, length)
}

Buffer.poolSize = 8192 // not used by this implementation

// TODO: Legacy, not needed anymore. Remove in next major version.
Buffer._augment = function (arr) {
  arr.__proto__ = Buffer.prototype
  return arr
}

function from (that, value, encodingOrOffset, length) {
  if (typeof value === 'number') {
    throw new TypeError('"value" argument must not be a number')
  }

  if (typeof ArrayBuffer !== 'undefined' && value instanceof ArrayBuffer) {
    return fromArrayBuffer(that, value, encodingOrOffset, length)
  }

  if (typeof value === 'string') {
    return fromString(that, value, encodingOrOffset)
  }

  return fromObject(that, value)
}

/**
 * Functionally equivalent to Buffer(arg, encoding) but throws a TypeError
 * if value is a number.
 * Buffer.from(str[, encoding])
 * Buffer.from(array)
 * Buffer.from(buffer)
 * Buffer.from(arrayBuffer[, byteOffset[, length]])
 **/
Buffer.from = function (value, encodingOrOffset, length) {
  return from(null, value, encodingOrOffset, length)
}

if (Buffer.TYPED_ARRAY_SUPPORT) {
  Buffer.prototype.__proto__ = Uint8Array.prototype
  Buffer.__proto__ = Uint8Array
  if (typeof Symbol !== 'undefined' && Symbol.species &&
      Buffer[Symbol.species] === Buffer) {
    // Fix subarray() in ES2016. See: https://github.com/feross/buffer/pull/97
    Object.defineProperty(Buffer, Symbol.species, {
      value: null,
      configurable: true
    })
  }
}

function assertSize (size) {
  if (typeof size !== 'number') {
    throw new TypeError('"size" argument must be a number')
  } else if (size < 0) {
    throw new RangeError('"size" argument must not be negative')
  }
}

function alloc (that, size, fill, encoding) {
  assertSize(size)
  if (size <= 0) {
    return createBuffer(that, size)
  }
  if (fill !== undefined) {
    // Only pay attention to encoding if it's a string. This
    // prevents accidentally sending in a number that would
    // be interpretted as a start offset.
    return typeof encoding === 'string'
      ? createBuffer(that, size).fill(fill, encoding)
      : createBuffer(that, size).fill(fill)
  }
  return createBuffer(that, size)
}

/**
 * Creates a new filled Buffer instance.
 * alloc(size[, fill[, encoding]])
 **/
Buffer.alloc = function (size, fill, encoding) {
  return alloc(null, size, fill, encoding)
}

function allocUnsafe (that, size) {
  assertSize(size)
  that = createBuffer(that, size < 0 ? 0 : checked(size) | 0)
  if (!Buffer.TYPED_ARRAY_SUPPORT) {
    for (var i = 0; i < size; ++i) {
      that[i] = 0
    }
  }
  return that
}

/**
 * Equivalent to Buffer(num), by default creates a non-zero-filled Buffer instance.
 * */
Buffer.allocUnsafe = function (size) {
  return allocUnsafe(null, size)
}
/**
 * Equivalent to SlowBuffer(num), by default creates a non-zero-filled Buffer instance.
 */
Buffer.allocUnsafeSlow = function (size) {
  return allocUnsafe(null, size)
}

function fromString (that, string, encoding) {
  if (typeof encoding !== 'string' || encoding === '') {
    encoding = 'utf8'
  }

  if (!Buffer.isEncoding(encoding)) {
    throw new TypeError('"encoding" must be a valid string encoding')
  }

  var length = byteLength(string, encoding) | 0
  that = createBuffer(that, length)

  var actual = that.write(string, encoding)

  if (actual !== length) {
    // Writing a hex string, for example, that contains invalid characters will
    // cause everything after the first invalid character to be ignored. (e.g.
    // 'abxxcd' will be treated as 'ab')
    that = that.slice(0, actual)
  }

  return that
}

function fromArrayLike (that, array) {
  var length = array.length < 0 ? 0 : checked(array.length) | 0
  that = createBuffer(that, length)
  for (var i = 0; i < length; i += 1) {
    that[i] = array[i] & 255
  }
  return that
}

function fromArrayBuffer (that, array, byteOffset, length) {
  array.byteLength // this throws if `array` is not a valid ArrayBuffer

  if (byteOffset < 0 || array.byteLength < byteOffset) {
    throw new RangeError('\'offset\' is out of bounds')
  }

  if (array.byteLength < byteOffset + (length || 0)) {
    throw new RangeError('\'length\' is out of bounds')
  }

  if (byteOffset === undefined && length === undefined) {
    array = new Uint8Array(array)
  } else if (length === undefined) {
    array = new Uint8Array(array, byteOffset)
  } else {
    array = new Uint8Array(array, byteOffset, length)
  }

  if (Buffer.TYPED_ARRAY_SUPPORT) {
    // Return an augmented `Uint8Array` instance, for best performance
    that = array
    that.__proto__ = Buffer.prototype
  } else {
    // Fallback: Return an object instance of the Buffer class
    that = fromArrayLike(that, array)
  }
  return that
}

function fromObject (that, obj) {
  if (Buffer.isBuffer(obj)) {
    var len = checked(obj.length) | 0
    that = createBuffer(that, len)

    if (that.length === 0) {
      return that
    }

    obj.copy(that, 0, 0, len)
    return that
  }

  if (obj) {
    if ((typeof ArrayBuffer !== 'undefined' &&
        obj.buffer instanceof ArrayBuffer) || 'length' in obj) {
      if (typeof obj.length !== 'number' || isnan(obj.length)) {
        return createBuffer(that, 0)
      }
      return fromArrayLike(that, obj)
    }

    if (obj.type === 'Buffer' && isArray(obj.data)) {
      return fromArrayLike(that, obj.data)
    }
  }

  throw new TypeError('First argument must be a string, Buffer, ArrayBuffer, Array, or array-like object.')
}

function checked (length) {
  // Note: cannot use `length < kMaxLength()` here because that fails when
  // length is NaN (which is otherwise coerced to zero.)
  if (length >= kMaxLength()) {
    throw new RangeError('Attempt to allocate Buffer larger than maximum ' +
                         'size: 0x' + kMaxLength().toString(16) + ' bytes')
  }
  return length | 0
}

function SlowBuffer (length) {
  if (+length != length) { // eslint-disable-line eqeqeq
    length = 0
  }
  return Buffer.alloc(+length)
}

Buffer.isBuffer = function isBuffer (b) {
  return !!(b != null && b._isBuffer)
}

Buffer.compare = function compare (a, b) {
  if (!Buffer.isBuffer(a) || !Buffer.isBuffer(b)) {
    throw new TypeError('Arguments must be Buffers')
  }

  if (a === b) return 0

  var x = a.length
  var y = b.length

  for (var i = 0, len = Math.min(x, y); i < len; ++i) {
    if (a[i] !== b[i]) {
      x = a[i]
      y = b[i]
      break
    }
  }

  if (x < y) return -1
  if (y < x) return 1
  return 0
}

Buffer.isEncoding = function isEncoding (encoding) {
  switch (String(encoding).toLowerCase()) {
    case 'hex':
    case 'utf8':
    case 'utf-8':
    case 'ascii':
    case 'latin1':
    case 'binary':
    case 'base64':
    case 'ucs2':
    case 'ucs-2':
    case 'utf16le':
    case 'utf-16le':
      return true
    default:
      return false
  }
}

Buffer.concat = function concat (list, length) {
  if (!isArray(list)) {
    throw new TypeError('"list" argument must be an Array of Buffers')
  }

  if (list.length === 0) {
    return Buffer.alloc(0)
  }

  var i
  if (length === undefined) {
    length = 0
    for (i = 0; i < list.length; ++i) {
      length += list[i].length
    }
  }

  var buffer = Buffer.allocUnsafe(length)
  var pos = 0
  for (i = 0; i < list.length; ++i) {
    var buf = list[i]
    if (!Buffer.isBuffer(buf)) {
      throw new TypeError('"list" argument must be an Array of Buffers')
    }
    buf.copy(buffer, pos)
    pos += buf.length
  }
  return buffer
}

function byteLength (string, encoding) {
  if (Buffer.isBuffer(string)) {
    return string.length
  }
  if (typeof ArrayBuffer !== 'undefined' && typeof ArrayBuffer.isView === 'function' &&
      (ArrayBuffer.isView(string) || string instanceof ArrayBuffer)) {
    return string.byteLength
  }
  if (typeof string !== 'string') {
    string = '' + string
  }

  var len = string.length
  if (len === 0) return 0

  // Use a for loop to avoid recursion
  var loweredCase = false
  for (;;) {
    switch (encoding) {
      case 'ascii':
      case 'latin1':
      case 'binary':
        return len
      case 'utf8':
      case 'utf-8':
      case undefined:
        return utf8ToBytes(string).length
      case 'ucs2':
      case 'ucs-2':
      case 'utf16le':
      case 'utf-16le':
        return len * 2
      case 'hex':
        return len >>> 1
      case 'base64':
        return base64ToBytes(string).length
      default:
        if (loweredCase) return utf8ToBytes(string).length // assume utf8
        encoding = ('' + encoding).toLowerCase()
        loweredCase = true
    }
  }
}
Buffer.byteLength = byteLength

function slowToString (encoding, start, end) {
  var loweredCase = false

  // No need to verify that "this.length <= MAX_UINT32" since it's a read-only
  // property of a typed array.

  // This behaves neither like String nor Uint8Array in that we set start/end
  // to their upper/lower bounds if the value passed is out of range.
  // undefined is handled specially as per ECMA-262 6th Edition,
  // Section 13.3.3.7 Runtime Semantics: KeyedBindingInitialization.
  if (start === undefined || start < 0) {
    start = 0
  }
  // Return early if start > this.length. Done here to prevent potential uint32
  // coercion fail below.
  if (start > this.length) {
    return ''
  }

  if (end === undefined || end > this.length) {
    end = this.length
  }

  if (end <= 0) {
    return ''
  }

  // Force coersion to uint32. This will also coerce falsey/NaN values to 0.
  end >>>= 0
  start >>>= 0

  if (end <= start) {
    return ''
  }

  if (!encoding) encoding = 'utf8'

  while (true) {
    switch (encoding) {
      case 'hex':
        return hexSlice(this, start, end)

      case 'utf8':
      case 'utf-8':
        return utf8Slice(this, start, end)

      case 'ascii':
        return asciiSlice(this, start, end)

      case 'latin1':
      case 'binary':
        return latin1Slice(this, start, end)

      case 'base64':
        return base64Slice(this, start, end)

      case 'ucs2':
      case 'ucs-2':
      case 'utf16le':
      case 'utf-16le':
        return utf16leSlice(this, start, end)

      default:
        if (loweredCase) throw new TypeError('Unknown encoding: ' + encoding)
        encoding = (encoding + '').toLowerCase()
        loweredCase = true
    }
  }
}

// The property is used by `Buffer.isBuffer` and `is-buffer` (in Safari 5-7) to detect
// Buffer instances.
Buffer.prototype._isBuffer = true

function swap (b, n, m) {
  var i = b[n]
  b[n] = b[m]
  b[m] = i
}

Buffer.prototype.swap16 = function swap16 () {
  var len = this.length
  if (len % 2 !== 0) {
    throw new RangeError('Buffer size must be a multiple of 16-bits')
  }
  for (var i = 0; i < len; i += 2) {
    swap(this, i, i + 1)
  }
  return this
}

Buffer.prototype.swap32 = function swap32 () {
  var len = this.length
  if (len % 4 !== 0) {
    throw new RangeError('Buffer size must be a multiple of 32-bits')
  }
  for (var i = 0; i < len; i += 4) {
    swap(this, i, i + 3)
    swap(this, i + 1, i + 2)
  }
  return this
}

Buffer.prototype.swap64 = function swap64 () {
  var len = this.length
  if (len % 8 !== 0) {
    throw new RangeError('Buffer size must be a multiple of 64-bits')
  }
  for (var i = 0; i < len; i += 8) {
    swap(this, i, i + 7)
    swap(this, i + 1, i + 6)
    swap(this, i + 2, i + 5)
    swap(this, i + 3, i + 4)
  }
  return this
}

Buffer.prototype.toString = function toString () {
  var length = this.length | 0
  if (length === 0) return ''
  if (arguments.length === 0) return utf8Slice(this, 0, length)
  return slowToString.apply(this, arguments)
}

Buffer.prototype.equals = function equals (b) {
  if (!Buffer.isBuffer(b)) throw new TypeError('Argument must be a Buffer')
  if (this === b) return true
  return Buffer.compare(this, b) === 0
}

Buffer.prototype.inspect = function inspect () {
  var str = ''
  var max = exports.INSPECT_MAX_BYTES
  if (this.length > 0) {
    str = this.toString('hex', 0, max).match(/.{2}/g).join(' ')
    if (this.length > max) str += ' ... '
  }
  return '<Buffer ' + str + '>'
}

Buffer.prototype.compare = function compare (target, start, end, thisStart, thisEnd) {
  if (!Buffer.isBuffer(target)) {
    throw new TypeError('Argument must be a Buffer')
  }

  if (start === undefined) {
    start = 0
  }
  if (end === undefined) {
    end = target ? target.length : 0
  }
  if (thisStart === undefined) {
    thisStart = 0
  }
  if (thisEnd === undefined) {
    thisEnd = this.length
  }

  if (start < 0 || end > target.length || thisStart < 0 || thisEnd > this.length) {
    throw new RangeError('out of range index')
  }

  if (thisStart >= thisEnd && start >= end) {
    return 0
  }
  if (thisStart >= thisEnd) {
    return -1
  }
  if (start >= end) {
    return 1
  }

  start >>>= 0
  end >>>= 0
  thisStart >>>= 0
  thisEnd >>>= 0

  if (this === target) return 0

  var x = thisEnd - thisStart
  var y = end - start
  var len = Math.min(x, y)

  var thisCopy = this.slice(thisStart, thisEnd)
  var targetCopy = target.slice(start, end)

  for (var i = 0; i < len; ++i) {
    if (thisCopy[i] !== targetCopy[i]) {
      x = thisCopy[i]
      y = targetCopy[i]
      break
    }
  }

  if (x < y) return -1
  if (y < x) return 1
  return 0
}

// Finds either the first index of `val` in `buffer` at offset >= `byteOffset`,
// OR the last index of `val` in `buffer` at offset <= `byteOffset`.
//
// Arguments:
// - buffer - a Buffer to search
// - val - a string, Buffer, or number
// - byteOffset - an index into `buffer`; will be clamped to an int32
// - encoding - an optional encoding, relevant is val is a string
// - dir - true for indexOf, false for lastIndexOf
function bidirectionalIndexOf (buffer, val, byteOffset, encoding, dir) {
  // Empty buffer means no match
  if (buffer.length === 0) return -1

  // Normalize byteOffset
  if (typeof byteOffset === 'string') {
    encoding = byteOffset
    byteOffset = 0
  } else if (byteOffset > 0x7fffffff) {
    byteOffset = 0x7fffffff
  } else if (byteOffset < -0x80000000) {
    byteOffset = -0x80000000
  }
  byteOffset = +byteOffset  // Coerce to Number.
  if (isNaN(byteOffset)) {
    // byteOffset: it it's undefined, null, NaN, "foo", etc, search whole buffer
    byteOffset = dir ? 0 : (buffer.length - 1)
  }

  // Normalize byteOffset: negative offsets start from the end of the buffer
  if (byteOffset < 0) byteOffset = buffer.length + byteOffset
  if (byteOffset >= buffer.length) {
    if (dir) return -1
    else byteOffset = buffer.length - 1
  } else if (byteOffset < 0) {
    if (dir) byteOffset = 0
    else return -1
  }

  // Normalize val
  if (typeof val === 'string') {
    val = Buffer.from(val, encoding)
  }

  // Finally, search either indexOf (if dir is true) or lastIndexOf
  if (Buffer.isBuffer(val)) {
    // Special case: looking for empty string/buffer always fails
    if (val.length === 0) {
      return -1
    }
    return arrayIndexOf(buffer, val, byteOffset, encoding, dir)
  } else if (typeof val === 'number') {
    val = val & 0xFF // Search for a byte value [0-255]
    if (Buffer.TYPED_ARRAY_SUPPORT &&
        typeof Uint8Array.prototype.indexOf === 'function') {
      if (dir) {
        return Uint8Array.prototype.indexOf.call(buffer, val, byteOffset)
      } else {
        return Uint8Array.prototype.lastIndexOf.call(buffer, val, byteOffset)
      }
    }
    return arrayIndexOf(buffer, [ val ], byteOffset, encoding, dir)
  }

  throw new TypeError('val must be string, number or Buffer')
}

function arrayIndexOf (arr, val, byteOffset, encoding, dir) {
  var indexSize = 1
  var arrLength = arr.length
  var valLength = val.length

  if (encoding !== undefined) {
    encoding = String(encoding).toLowerCase()
    if (encoding === 'ucs2' || encoding === 'ucs-2' ||
        encoding === 'utf16le' || encoding === 'utf-16le') {
      if (arr.length < 2 || val.length < 2) {
        return -1
      }
      indexSize = 2
      arrLength /= 2
      valLength /= 2
      byteOffset /= 2
    }
  }

  function read (buf, i) {
    if (indexSize === 1) {
      return buf[i]
    } else {
      return buf.readUInt16BE(i * indexSize)
    }
  }

  var i
  if (dir) {
    var foundIndex = -1
    for (i = byteOffset; i < arrLength; i++) {
      if (read(arr, i) === read(val, foundIndex === -1 ? 0 : i - foundIndex)) {
        if (foundIndex === -1) foundIndex = i
        if (i - foundIndex + 1 === valLength) return foundIndex * indexSize
      } else {
        if (foundIndex !== -1) i -= i - foundIndex
        foundIndex = -1
      }
    }
  } else {
    if (byteOffset + valLength > arrLength) byteOffset = arrLength - valLength
    for (i = byteOffset; i >= 0; i--) {
      var found = true
      for (var j = 0; j < valLength; j++) {
        if (read(arr, i + j) !== read(val, j)) {
          found = false
          break
        }
      }
      if (found) return i
    }
  }

  return -1
}

Buffer.prototype.includes = function includes (val, byteOffset, encoding) {
  return this.indexOf(val, byteOffset, encoding) !== -1
}

Buffer.prototype.indexOf = function indexOf (val, byteOffset, encoding) {
  return bidirectionalIndexOf(this, val, byteOffset, encoding, true)
}

Buffer.prototype.lastIndexOf = function lastIndexOf (val, byteOffset, encoding) {
  return bidirectionalIndexOf(this, val, byteOffset, encoding, false)
}

function hexWrite (buf, string, offset, length) {
  offset = Number(offset) || 0
  var remaining = buf.length - offset
  if (!length) {
    length = remaining
  } else {
    length = Number(length)
    if (length > remaining) {
      length = remaining
    }
  }

  // must be an even number of digits
  var strLen = string.length
  if (strLen % 2 !== 0) throw new TypeError('Invalid hex string')

  if (length > strLen / 2) {
    length = strLen / 2
  }
  for (var i = 0; i < length; ++i) {
    var parsed = parseInt(string.substr(i * 2, 2), 16)
    if (isNaN(parsed)) return i
    buf[offset + i] = parsed
  }
  return i
}

function utf8Write (buf, string, offset, length) {
  return blitBuffer(utf8ToBytes(string, buf.length - offset), buf, offset, length)
}

function asciiWrite (buf, string, offset, length) {
  return blitBuffer(asciiToBytes(string), buf, offset, length)
}

function latin1Write (buf, string, offset, length) {
  return asciiWrite(buf, string, offset, length)
}

function base64Write (buf, string, offset, length) {
  return blitBuffer(base64ToBytes(string), buf, offset, length)
}

function ucs2Write (buf, string, offset, length) {
  return blitBuffer(utf16leToBytes(string, buf.length - offset), buf, offset, length)
}

Buffer.prototype.write = function write (string, offset, length, encoding) {
  // Buffer#write(string)
  if (offset === undefined) {
    encoding = 'utf8'
    length = this.length
    offset = 0
  // Buffer#write(string, encoding)
  } else if (length === undefined && typeof offset === 'string') {
    encoding = offset
    length = this.length
    offset = 0
  // Buffer#write(string, offset[, length][, encoding])
  } else if (isFinite(offset)) {
    offset = offset | 0
    if (isFinite(length)) {
      length = length | 0
      if (encoding === undefined) encoding = 'utf8'
    } else {
      encoding = length
      length = undefined
    }
  // legacy write(string, encoding, offset, length) - remove in v0.13
  } else {
    throw new Error(
      'Buffer.write(string, encoding, offset[, length]) is no longer supported'
    )
  }

  var remaining = this.length - offset
  if (length === undefined || length > remaining) length = remaining

  if ((string.length > 0 && (length < 0 || offset < 0)) || offset > this.length) {
    throw new RangeError('Attempt to write outside buffer bounds')
  }

  if (!encoding) encoding = 'utf8'

  var loweredCase = false
  for (;;) {
    switch (encoding) {
      case 'hex':
        return hexWrite(this, string, offset, length)

      case 'utf8':
      case 'utf-8':
        return utf8Write(this, string, offset, length)

      case 'ascii':
        return asciiWrite(this, string, offset, length)

      case 'latin1':
      case 'binary':
        return latin1Write(this, string, offset, length)

      case 'base64':
        // Warning: maxLength not taken into account in base64Write
        return base64Write(this, string, offset, length)

      case 'ucs2':
      case 'ucs-2':
      case 'utf16le':
      case 'utf-16le':
        return ucs2Write(this, string, offset, length)

      default:
        if (loweredCase) throw new TypeError('Unknown encoding: ' + encoding)
        encoding = ('' + encoding).toLowerCase()
        loweredCase = true
    }
  }
}

Buffer.prototype.toJSON = function toJSON () {
  return {
    type: 'Buffer',
    data: Array.prototype.slice.call(this._arr || this, 0)
  }
}

function base64Slice (buf, start, end) {
  if (start === 0 && end === buf.length) {
    return base64.fromByteArray(buf)
  } else {
    return base64.fromByteArray(buf.slice(start, end))
  }
}

function utf8Slice (buf, start, end) {
  end = Math.min(buf.length, end)
  var res = []

  var i = start
  while (i < end) {
    var firstByte = buf[i]
    var codePoint = null
    var bytesPerSequence = (firstByte > 0xEF) ? 4
      : (firstByte > 0xDF) ? 3
      : (firstByte > 0xBF) ? 2
      : 1

    if (i + bytesPerSequence <= end) {
      var secondByte, thirdByte, fourthByte, tempCodePoint

      switch (bytesPerSequence) {
        case 1:
          if (firstByte < 0x80) {
            codePoint = firstByte
          }
          break
        case 2:
          secondByte = buf[i + 1]
          if ((secondByte & 0xC0) === 0x80) {
            tempCodePoint = (firstByte & 0x1F) << 0x6 | (secondByte & 0x3F)
            if (tempCodePoint > 0x7F) {
              codePoint = tempCodePoint
            }
          }
          break
        case 3:
          secondByte = buf[i + 1]
          thirdByte = buf[i + 2]
          if ((secondByte & 0xC0) === 0x80 && (thirdByte & 0xC0) === 0x80) {
            tempCodePoint = (firstByte & 0xF) << 0xC | (secondByte & 0x3F) << 0x6 | (thirdByte & 0x3F)
            if (tempCodePoint > 0x7FF && (tempCodePoint < 0xD800 || tempCodePoint > 0xDFFF)) {
              codePoint = tempCodePoint
            }
          }
          break
        case 4:
          secondByte = buf[i + 1]
          thirdByte = buf[i + 2]
          fourthByte = buf[i + 3]
          if ((secondByte & 0xC0) === 0x80 && (thirdByte & 0xC0) === 0x80 && (fourthByte & 0xC0) === 0x80) {
            tempCodePoint = (firstByte & 0xF) << 0x12 | (secondByte & 0x3F) << 0xC | (thirdByte & 0x3F) << 0x6 | (fourthByte & 0x3F)
            if (tempCodePoint > 0xFFFF && tempCodePoint < 0x110000) {
              codePoint = tempCodePoint
            }
          }
      }
    }

    if (codePoint === null) {
      // we did not generate a valid codePoint so insert a
      // replacement char (U+FFFD) and advance only 1 byte
      codePoint = 0xFFFD
      bytesPerSequence = 1
    } else if (codePoint > 0xFFFF) {
      // encode to utf16 (surrogate pair dance)
      codePoint -= 0x10000
      res.push(codePoint >>> 10 & 0x3FF | 0xD800)
      codePoint = 0xDC00 | codePoint & 0x3FF
    }

    res.push(codePoint)
    i += bytesPerSequence
  }

  return decodeCodePointsArray(res)
}

// Based on http://stackoverflow.com/a/22747272/680742, the browser with
// the lowest limit is Chrome, with 0x10000 args.
// We go 1 magnitude less, for safety
var MAX_ARGUMENTS_LENGTH = 0x1000

function decodeCodePointsArray (codePoints) {
  var len = codePoints.length
  if (len <= MAX_ARGUMENTS_LENGTH) {
    return String.fromCharCode.apply(String, codePoints) // avoid extra slice()
  }

  // Decode in chunks to avoid "call stack size exceeded".
  var res = ''
  var i = 0
  while (i < len) {
    res += String.fromCharCode.apply(
      String,
      codePoints.slice(i, i += MAX_ARGUMENTS_LENGTH)
    )
  }
  return res
}

function asciiSlice (buf, start, end) {
  var ret = ''
  end = Math.min(buf.length, end)

  for (var i = start; i < end; ++i) {
    ret += String.fromCharCode(buf[i] & 0x7F)
  }
  return ret
}

function latin1Slice (buf, start, end) {
  var ret = ''
  end = Math.min(buf.length, end)

  for (var i = start; i < end; ++i) {
    ret += String.fromCharCode(buf[i])
  }
  return ret
}

function hexSlice (buf, start, end) {
  var len = buf.length

  if (!start || start < 0) start = 0
  if (!end || end < 0 || end > len) end = len

  var out = ''
  for (var i = start; i < end; ++i) {
    out += toHex(buf[i])
  }
  return out
}

function utf16leSlice (buf, start, end) {
  var bytes = buf.slice(start, end)
  var res = ''
  for (var i = 0; i < bytes.length; i += 2) {
    res += String.fromCharCode(bytes[i] + bytes[i + 1] * 256)
  }
  return res
}

Buffer.prototype.slice = function slice (start, end) {
  var len = this.length
  start = ~~start
  end = end === undefined ? len : ~~end

  if (start < 0) {
    start += len
    if (start < 0) start = 0
  } else if (start > len) {
    start = len
  }

  if (end < 0) {
    end += len
    if (end < 0) end = 0
  } else if (end > len) {
    end = len
  }

  if (end < start) end = start

  var newBuf
  if (Buffer.TYPED_ARRAY_SUPPORT) {
    newBuf = this.subarray(start, end)
    newBuf.__proto__ = Buffer.prototype
  } else {
    var sliceLen = end - start
    newBuf = new Buffer(sliceLen, undefined)
    for (var i = 0; i < sliceLen; ++i) {
      newBuf[i] = this[i + start]
    }
  }

  return newBuf
}

/*
 * Need to make sure that buffer isn't trying to write out of bounds.
 */
function checkOffset (offset, ext, length) {
  if ((offset % 1) !== 0 || offset < 0) throw new RangeError('offset is not uint')
  if (offset + ext > length) throw new RangeError('Trying to access beyond buffer length')
}

Buffer.prototype.readUIntLE = function readUIntLE (offset, byteLength, noAssert) {
  offset = offset | 0
  byteLength = byteLength | 0
  if (!noAssert) checkOffset(offset, byteLength, this.length)

  var val = this[offset]
  var mul = 1
  var i = 0
  while (++i < byteLength && (mul *= 0x100)) {
    val += this[offset + i] * mul
  }

  return val
}

Buffer.prototype.readUIntBE = function readUIntBE (offset, byteLength, noAssert) {
  offset = offset | 0
  byteLength = byteLength | 0
  if (!noAssert) {
    checkOffset(offset, byteLength, this.length)
  }

  var val = this[offset + --byteLength]
  var mul = 1
  while (byteLength > 0 && (mul *= 0x100)) {
    val += this[offset + --byteLength] * mul
  }

  return val
}

Buffer.prototype.readUInt8 = function readUInt8 (offset, noAssert) {
  if (!noAssert) checkOffset(offset, 1, this.length)
  return this[offset]
}

Buffer.prototype.readUInt16LE = function readUInt16LE (offset, noAssert) {
  if (!noAssert) checkOffset(offset, 2, this.length)
  return this[offset] | (this[offset + 1] << 8)
}

Buffer.prototype.readUInt16BE = function readUInt16BE (offset, noAssert) {
  if (!noAssert) checkOffset(offset, 2, this.length)
  return (this[offset] << 8) | this[offset + 1]
}

Buffer.prototype.readUInt32LE = function readUInt32LE (offset, noAssert) {
  if (!noAssert) checkOffset(offset, 4, this.length)

  return ((this[offset]) |
      (this[offset + 1] << 8) |
      (this[offset + 2] << 16)) +
      (this[offset + 3] * 0x1000000)
}

Buffer.prototype.readUInt32BE = function readUInt32BE (offset, noAssert) {
  if (!noAssert) checkOffset(offset, 4, this.length)

  return (this[offset] * 0x1000000) +
    ((this[offset + 1] << 16) |
    (this[offset + 2] << 8) |
    this[offset + 3])
}

Buffer.prototype.readIntLE = function readIntLE (offset, byteLength, noAssert) {
  offset = offset | 0
  byteLength = byteLength | 0
  if (!noAssert) checkOffset(offset, byteLength, this.length)

  var val = this[offset]
  var mul = 1
  var i = 0
  while (++i < byteLength && (mul *= 0x100)) {
    val += this[offset + i] * mul
  }
  mul *= 0x80

  if (val >= mul) val -= Math.pow(2, 8 * byteLength)

  return val
}

Buffer.prototype.readIntBE = function readIntBE (offset, byteLength, noAssert) {
  offset = offset | 0
  byteLength = byteLength | 0
  if (!noAssert) checkOffset(offset, byteLength, this.length)

  var i = byteLength
  var mul = 1
  var val = this[offset + --i]
  while (i > 0 && (mul *= 0x100)) {
    val += this[offset + --i] * mul
  }
  mul *= 0x80

  if (val >= mul) val -= Math.pow(2, 8 * byteLength)

  return val
}

Buffer.prototype.readInt8 = function readInt8 (offset, noAssert) {
  if (!noAssert) checkOffset(offset, 1, this.length)
  if (!(this[offset] & 0x80)) return (this[offset])
  return ((0xff - this[offset] + 1) * -1)
}

Buffer.prototype.readInt16LE = function readInt16LE (offset, noAssert) {
  if (!noAssert) checkOffset(offset, 2, this.length)
  var val = this[offset] | (this[offset + 1] << 8)
  return (val & 0x8000) ? val | 0xFFFF0000 : val
}

Buffer.prototype.readInt16BE = function readInt16BE (offset, noAssert) {
  if (!noAssert) checkOffset(offset, 2, this.length)
  var val = this[offset + 1] | (this[offset] << 8)
  return (val & 0x8000) ? val | 0xFFFF0000 : val
}

Buffer.prototype.readInt32LE = function readInt32LE (offset, noAssert) {
  if (!noAssert) checkOffset(offset, 4, this.length)

  return (this[offset]) |
    (this[offset + 1] << 8) |
    (this[offset + 2] << 16) |
    (this[offset + 3] << 24)
}

Buffer.prototype.readInt32BE = function readInt32BE (offset, noAssert) {
  if (!noAssert) checkOffset(offset, 4, this.length)

  return (this[offset] << 24) |
    (this[offset + 1] << 16) |
    (this[offset + 2] << 8) |
    (this[offset + 3])
}

Buffer.prototype.readFloatLE = function readFloatLE (offset, noAssert) {
  if (!noAssert) checkOffset(offset, 4, this.length)
  return ieee754.read(this, offset, true, 23, 4)
}

Buffer.prototype.readFloatBE = function readFloatBE (offset, noAssert) {
  if (!noAssert) checkOffset(offset, 4, this.length)
  return ieee754.read(this, offset, false, 23, 4)
}

Buffer.prototype.readDoubleLE = function readDoubleLE (offset, noAssert) {
  if (!noAssert) checkOffset(offset, 8, this.length)
  return ieee754.read(this, offset, true, 52, 8)
}

Buffer.prototype.readDoubleBE = function readDoubleBE (offset, noAssert) {
  if (!noAssert) checkOffset(offset, 8, this.length)
  return ieee754.read(this, offset, false, 52, 8)
}

function checkInt (buf, value, offset, ext, max, min) {
  if (!Buffer.isBuffer(buf)) throw new TypeError('"buffer" argument must be a Buffer instance')
  if (value > max || value < min) throw new RangeError('"value" argument is out of bounds')
  if (offset + ext > buf.length) throw new RangeError('Index out of range')
}

Buffer.prototype.writeUIntLE = function writeUIntLE (value, offset, byteLength, noAssert) {
  value = +value
  offset = offset | 0
  byteLength = byteLength | 0
  if (!noAssert) {
    var maxBytes = Math.pow(2, 8 * byteLength) - 1
    checkInt(this, value, offset, byteLength, maxBytes, 0)
  }

  var mul = 1
  var i = 0
  this[offset] = value & 0xFF
  while (++i < byteLength && (mul *= 0x100)) {
    this[offset + i] = (value / mul) & 0xFF
  }

  return offset + byteLength
}

Buffer.prototype.writeUIntBE = function writeUIntBE (value, offset, byteLength, noAssert) {
  value = +value
  offset = offset | 0
  byteLength = byteLength | 0
  if (!noAssert) {
    var maxBytes = Math.pow(2, 8 * byteLength) - 1
    checkInt(this, value, offset, byteLength, maxBytes, 0)
  }

  var i = byteLength - 1
  var mul = 1
  this[offset + i] = value & 0xFF
  while (--i >= 0 && (mul *= 0x100)) {
    this[offset + i] = (value / mul) & 0xFF
  }

  return offset + byteLength
}

Buffer.prototype.writeUInt8 = function writeUInt8 (value, offset, noAssert) {
  value = +value
  offset = offset | 0
  if (!noAssert) checkInt(this, value, offset, 1, 0xff, 0)
  if (!Buffer.TYPED_ARRAY_SUPPORT) value = Math.floor(value)
  this[offset] = (value & 0xff)
  return offset + 1
}

function objectWriteUInt16 (buf, value, offset, littleEndian) {
  if (value < 0) value = 0xffff + value + 1
  for (var i = 0, j = Math.min(buf.length - offset, 2); i < j; ++i) {
    buf[offset + i] = (value & (0xff << (8 * (littleEndian ? i : 1 - i)))) >>>
      (littleEndian ? i : 1 - i) * 8
  }
}

Buffer.prototype.writeUInt16LE = function writeUInt16LE (value, offset, noAssert) {
  value = +value
  offset = offset | 0
  if (!noAssert) checkInt(this, value, offset, 2, 0xffff, 0)
  if (Buffer.TYPED_ARRAY_SUPPORT) {
    this[offset] = (value & 0xff)
    this[offset + 1] = (value >>> 8)
  } else {
    objectWriteUInt16(this, value, offset, true)
  }
  return offset + 2
}

Buffer.prototype.writeUInt16BE = function writeUInt16BE (value, offset, noAssert) {
  value = +value
  offset = offset | 0
  if (!noAssert) checkInt(this, value, offset, 2, 0xffff, 0)
  if (Buffer.TYPED_ARRAY_SUPPORT) {
    this[offset] = (value >>> 8)
    this[offset + 1] = (value & 0xff)
  } else {
    objectWriteUInt16(this, value, offset, false)
  }
  return offset + 2
}

function objectWriteUInt32 (buf, value, offset, littleEndian) {
  if (value < 0) value = 0xffffffff + value + 1
  for (var i = 0, j = Math.min(buf.length - offset, 4); i < j; ++i) {
    buf[offset + i] = (value >>> (littleEndian ? i : 3 - i) * 8) & 0xff
  }
}

Buffer.prototype.writeUInt32LE = function writeUInt32LE (value, offset, noAssert) {
  value = +value
  offset = offset | 0
  if (!noAssert) checkInt(this, value, offset, 4, 0xffffffff, 0)
  if (Buffer.TYPED_ARRAY_SUPPORT) {
    this[offset + 3] = (value >>> 24)
    this[offset + 2] = (value >>> 16)
    this[offset + 1] = (value >>> 8)
    this[offset] = (value & 0xff)
  } else {
    objectWriteUInt32(this, value, offset, true)
  }
  return offset + 4
}

Buffer.prototype.writeUInt32BE = function writeUInt32BE (value, offset, noAssert) {
  value = +value
  offset = offset | 0
  if (!noAssert) checkInt(this, value, offset, 4, 0xffffffff, 0)
  if (Buffer.TYPED_ARRAY_SUPPORT) {
    this[offset] = (value >>> 24)
    this[offset + 1] = (value >>> 16)
    this[offset + 2] = (value >>> 8)
    this[offset + 3] = (value & 0xff)
  } else {
    objectWriteUInt32(this, value, offset, false)
  }
  return offset + 4
}

Buffer.prototype.writeIntLE = function writeIntLE (value, offset, byteLength, noAssert) {
  value = +value
  offset = offset | 0
  if (!noAssert) {
    var limit = Math.pow(2, 8 * byteLength - 1)

    checkInt(this, value, offset, byteLength, limit - 1, -limit)
  }

  var i = 0
  var mul = 1
  var sub = 0
  this[offset] = value & 0xFF
  while (++i < byteLength && (mul *= 0x100)) {
    if (value < 0 && sub === 0 && this[offset + i - 1] !== 0) {
      sub = 1
    }
    this[offset + i] = ((value / mul) >> 0) - sub & 0xFF
  }

  return offset + byteLength
}

Buffer.prototype.writeIntBE = function writeIntBE (value, offset, byteLength, noAssert) {
  value = +value
  offset = offset | 0
  if (!noAssert) {
    var limit = Math.pow(2, 8 * byteLength - 1)

    checkInt(this, value, offset, byteLength, limit - 1, -limit)
  }

  var i = byteLength - 1
  var mul = 1
  var sub = 0
  this[offset + i] = value & 0xFF
  while (--i >= 0 && (mul *= 0x100)) {
    if (value < 0 && sub === 0 && this[offset + i + 1] !== 0) {
      sub = 1
    }
    this[offset + i] = ((value / mul) >> 0) - sub & 0xFF
  }

  return offset + byteLength
}

Buffer.prototype.writeInt8 = function writeInt8 (value, offset, noAssert) {
  value = +value
  offset = offset | 0
  if (!noAssert) checkInt(this, value, offset, 1, 0x7f, -0x80)
  if (!Buffer.TYPED_ARRAY_SUPPORT) value = Math.floor(value)
  if (value < 0) value = 0xff + value + 1
  this[offset] = (value & 0xff)
  return offset + 1
}

Buffer.prototype.writeInt16LE = function writeInt16LE (value, offset, noAssert) {
  value = +value
  offset = offset | 0
  if (!noAssert) checkInt(this, value, offset, 2, 0x7fff, -0x8000)
  if (Buffer.TYPED_ARRAY_SUPPORT) {
    this[offset] = (value & 0xff)
    this[offset + 1] = (value >>> 8)
  } else {
    objectWriteUInt16(this, value, offset, true)
  }
  return offset + 2
}

Buffer.prototype.writeInt16BE = function writeInt16BE (value, offset, noAssert) {
  value = +value
  offset = offset | 0
  if (!noAssert) checkInt(this, value, offset, 2, 0x7fff, -0x8000)
  if (Buffer.TYPED_ARRAY_SUPPORT) {
    this[offset] = (value >>> 8)
    this[offset + 1] = (value & 0xff)
  } else {
    objectWriteUInt16(this, value, offset, false)
  }
  return offset + 2
}

Buffer.prototype.writeInt32LE = function writeInt32LE (value, offset, noAssert) {
  value = +value
  offset = offset | 0
  if (!noAssert) checkInt(this, value, offset, 4, 0x7fffffff, -0x80000000)
  if (Buffer.TYPED_ARRAY_SUPPORT) {
    this[offset] = (value & 0xff)
    this[offset + 1] = (value >>> 8)
    this[offset + 2] = (value >>> 16)
    this[offset + 3] = (value >>> 24)
  } else {
    objectWriteUInt32(this, value, offset, true)
  }
  return offset + 4
}

Buffer.prototype.writeInt32BE = function writeInt32BE (value, offset, noAssert) {
  value = +value
  offset = offset | 0
  if (!noAssert) checkInt(this, value, offset, 4, 0x7fffffff, -0x80000000)
  if (value < 0) value = 0xffffffff + value + 1
  if (Buffer.TYPED_ARRAY_SUPPORT) {
    this[offset] = (value >>> 24)
    this[offset + 1] = (value >>> 16)
    this[offset + 2] = (value >>> 8)
    this[offset + 3] = (value & 0xff)
  } else {
    objectWriteUInt32(this, value, offset, false)
  }
  return offset + 4
}

function checkIEEE754 (buf, value, offset, ext, max, min) {
  if (offset + ext > buf.length) throw new RangeError('Index out of range')
  if (offset < 0) throw new RangeError('Index out of range')
}

function writeFloat (buf, value, offset, littleEndian, noAssert) {
  if (!noAssert) {
    checkIEEE754(buf, value, offset, 4, 3.4028234663852886e+38, -3.4028234663852886e+38)
  }
  ieee754.write(buf, value, offset, littleEndian, 23, 4)
  return offset + 4
}

Buffer.prototype.writeFloatLE = function writeFloatLE (value, offset, noAssert) {
  return writeFloat(this, value, offset, true, noAssert)
}

Buffer.prototype.writeFloatBE = function writeFloatBE (value, offset, noAssert) {
  return writeFloat(this, value, offset, false, noAssert)
}

function writeDouble (buf, value, offset, littleEndian, noAssert) {
  if (!noAssert) {
    checkIEEE754(buf, value, offset, 8, 1.7976931348623157E+308, -1.7976931348623157E+308)
  }
  ieee754.write(buf, value, offset, littleEndian, 52, 8)
  return offset + 8
}

Buffer.prototype.writeDoubleLE = function writeDoubleLE (value, offset, noAssert) {
  return writeDouble(this, value, offset, true, noAssert)
}

Buffer.prototype.writeDoubleBE = function writeDoubleBE (value, offset, noAssert) {
  return writeDouble(this, value, offset, false, noAssert)
}

// copy(targetBuffer, targetStart=0, sourceStart=0, sourceEnd=buffer.length)
Buffer.prototype.copy = function copy (target, targetStart, start, end) {
  if (!start) start = 0
  if (!end && end !== 0) end = this.length
  if (targetStart >= target.length) targetStart = target.length
  if (!targetStart) targetStart = 0
  if (end > 0 && end < start) end = start

  // Copy 0 bytes; we're done
  if (end === start) return 0
  if (target.length === 0 || this.length === 0) return 0

  // Fatal error conditions
  if (targetStart < 0) {
    throw new RangeError('targetStart out of bounds')
  }
  if (start < 0 || start >= this.length) throw new RangeError('sourceStart out of bounds')
  if (end < 0) throw new RangeError('sourceEnd out of bounds')

  // Are we oob?
  if (end > this.length) end = this.length
  if (target.length - targetStart < end - start) {
    end = target.length - targetStart + start
  }

  var len = end - start
  var i

  if (this === target && start < targetStart && targetStart < end) {
    // descending copy from end
    for (i = len - 1; i >= 0; --i) {
      target[i + targetStart] = this[i + start]
    }
  } else if (len < 1000 || !Buffer.TYPED_ARRAY_SUPPORT) {
    // ascending copy from start
    for (i = 0; i < len; ++i) {
      target[i + targetStart] = this[i + start]
    }
  } else {
    Uint8Array.prototype.set.call(
      target,
      this.subarray(start, start + len),
      targetStart
    )
  }

  return len
}

// Usage:
//    buffer.fill(number[, offset[, end]])
//    buffer.fill(buffer[, offset[, end]])
//    buffer.fill(string[, offset[, end]][, encoding])
Buffer.prototype.fill = function fill (val, start, end, encoding) {
  // Handle string cases:
  if (typeof val === 'string') {
    if (typeof start === 'string') {
      encoding = start
      start = 0
      end = this.length
    } else if (typeof end === 'string') {
      encoding = end
      end = this.length
    }
    if (val.length === 1) {
      var code = val.charCodeAt(0)
      if (code < 256) {
        val = code
      }
    }
    if (encoding !== undefined && typeof encoding !== 'string') {
      throw new TypeError('encoding must be a string')
    }
    if (typeof encoding === 'string' && !Buffer.isEncoding(encoding)) {
      throw new TypeError('Unknown encoding: ' + encoding)
    }
  } else if (typeof val === 'number') {
    val = val & 255
  }

  // Invalid ranges are not set to a default, so can range check early.
  if (start < 0 || this.length < start || this.length < end) {
    throw new RangeError('Out of range index')
  }

  if (end <= start) {
    return this
  }

  start = start >>> 0
  end = end === undefined ? this.length : end >>> 0

  if (!val) val = 0

  var i
  if (typeof val === 'number') {
    for (i = start; i < end; ++i) {
      this[i] = val
    }
  } else {
    var bytes = Buffer.isBuffer(val)
      ? val
      : utf8ToBytes(new Buffer(val, encoding).toString())
    var len = bytes.length
    for (i = 0; i < end - start; ++i) {
      this[i + start] = bytes[i % len]
    }
  }

  return this
}

// HELPER FUNCTIONS
// ================

var INVALID_BASE64_RE = /[^+\/0-9A-Za-z-_]/g

function base64clean (str) {
  // Node strips out invalid characters like \n and \t from the string, base64-js does not
  str = stringtrim(str).replace(INVALID_BASE64_RE, '')
  // Node converts strings with length < 2 to ''
  if (str.length < 2) return ''
  // Node allows for non-padded base64 strings (missing trailing ===), base64-js does not
  while (str.length % 4 !== 0) {
    str = str + '='
  }
  return str
}

function stringtrim (str) {
  if (str.trim) return str.trim()
  return str.replace(/^\s+|\s+$/g, '')
}

function toHex (n) {
  if (n < 16) return '0' + n.toString(16)
  return n.toString(16)
}

function utf8ToBytes (string, units) {
  units = units || Infinity
  var codePoint
  var length = string.length
  var leadSurrogate = null
  var bytes = []

  for (var i = 0; i < length; ++i) {
    codePoint = string.charCodeAt(i)

    // is surrogate component
    if (codePoint > 0xD7FF && codePoint < 0xE000) {
      // last char was a lead
      if (!leadSurrogate) {
        // no lead yet
        if (codePoint > 0xDBFF) {
          // unexpected trail
          if ((units -= 3) > -1) bytes.push(0xEF, 0xBF, 0xBD)
          continue
        } else if (i + 1 === length) {
          // unpaired lead
          if ((units -= 3) > -1) bytes.push(0xEF, 0xBF, 0xBD)
          continue
        }

        // valid lead
        leadSurrogate = codePoint

        continue
      }

      // 2 leads in a row
      if (codePoint < 0xDC00) {
        if ((units -= 3) > -1) bytes.push(0xEF, 0xBF, 0xBD)
        leadSurrogate = codePoint
        continue
      }

      // valid surrogate pair
      codePoint = (leadSurrogate - 0xD800 << 10 | codePoint - 0xDC00) + 0x10000
    } else if (leadSurrogate) {
      // valid bmp char, but last char was a lead
      if ((units -= 3) > -1) bytes.push(0xEF, 0xBF, 0xBD)
    }

    leadSurrogate = null

    // encode utf8
    if (codePoint < 0x80) {
      if ((units -= 1) < 0) break
      bytes.push(codePoint)
    } else if (codePoint < 0x800) {
      if ((units -= 2) < 0) break
      bytes.push(
        codePoint >> 0x6 | 0xC0,
        codePoint & 0x3F | 0x80
      )
    } else if (codePoint < 0x10000) {
      if ((units -= 3) < 0) break
      bytes.push(
        codePoint >> 0xC | 0xE0,
        codePoint >> 0x6 & 0x3F | 0x80,
        codePoint & 0x3F | 0x80
      )
    } else if (codePoint < 0x110000) {
      if ((units -= 4) < 0) break
      bytes.push(
        codePoint >> 0x12 | 0xF0,
        codePoint >> 0xC & 0x3F | 0x80,
        codePoint >> 0x6 & 0x3F | 0x80,
        codePoint & 0x3F | 0x80
      )
    } else {
      throw new Error('Invalid code point')
    }
  }

  return bytes
}

function asciiToBytes (str) {
  var byteArray = []
  for (var i = 0; i < str.length; ++i) {
    // Node's code seems to be doing this and not & 0x7F..
    byteArray.push(str.charCodeAt(i) & 0xFF)
  }
  return byteArray
}

function utf16leToBytes (str, units) {
  var c, hi, lo
  var byteArray = []
  for (var i = 0; i < str.length; ++i) {
    if ((units -= 2) < 0) break

    c = str.charCodeAt(i)
    hi = c >> 8
    lo = c % 256
    byteArray.push(lo)
    byteArray.push(hi)
  }

  return byteArray
}

function base64ToBytes (str) {
  return base64.toByteArray(base64clean(str))
}

function blitBuffer (src, dst, offset, length) {
  for (var i = 0; i < length; ++i) {
    if ((i + offset >= dst.length) || (i >= src.length)) break
    dst[i + offset] = src[i]
  }
  return i
}

function isnan (val) {
  return val !== val // eslint-disable-line no-self-compare
}


//# sourceURL=webpack:///./node_modules/buffer/index.js?
},"./node_modules/buffer/node_modules/isarray/index.js":
/*!***********************************************************!*\
  !*** ./node_modules/buffer/node_modules/isarray/index.js ***!
  \***********************************************************/
/*! no static exports found */function(module,exports){var toString = {}.toString;

module.exports = Array.isArray || function (arr) {
  return toString.call(arr) == '[object Array]';
};


//# sourceURL=webpack:///./node_modules/buffer/node_modules/isarray/index.js?
},"./node_modules/ieee754/index.js":
/*!***************************************!*\
  !*** ./node_modules/ieee754/index.js ***!
  \***************************************/
/*! no static exports found */function(module,exports){/*! ieee754. BSD-3-Clause License. Feross Aboukhadijeh <https://feross.org/opensource> */
exports.read = function (buffer, offset, isLE, mLen, nBytes) {
  var e, m
  var eLen = (nBytes * 8) - mLen - 1
  var eMax = (1 << eLen) - 1
  var eBias = eMax >> 1
  var nBits = -7
  var i = isLE ? (nBytes - 1) : 0
  var d = isLE ? -1 : 1
  var s = buffer[offset + i]

  i += d

  e = s & ((1 << (-nBits)) - 1)
  s >>= (-nBits)
  nBits += eLen
  for (; nBits > 0; e = (e * 256) + buffer[offset + i], i += d, nBits -= 8) {}

  m = e & ((1 << (-nBits)) - 1)
  e >>= (-nBits)
  nBits += mLen
  for (; nBits > 0; m = (m * 256) + buffer[offset + i], i += d, nBits -= 8) {}

  if (e === 0) {
    e = 1 - eBias
  } else if (e === eMax) {
    return m ? NaN : ((s ? -1 : 1) * Infinity)
  } else {
    m = m + Math.pow(2, mLen)
    e = e - eBias
  }
  return (s ? -1 : 1) * m * Math.pow(2, e - mLen)
}

exports.write = function (buffer, value, offset, isLE, mLen, nBytes) {
  var e, m, c
  var eLen = (nBytes * 8) - mLen - 1
  var eMax = (1 << eLen) - 1
  var eBias = eMax >> 1
  var rt = (mLen === 23 ? Math.pow(2, -24) - Math.pow(2, -77) : 0)
  var i = isLE ? 0 : (nBytes - 1)
  var d = isLE ? 1 : -1
  var s = value < 0 || (value === 0 && 1 / value < 0) ? 1 : 0

  value = Math.abs(value)

  if (isNaN(value) || value === Infinity) {
    m = isNaN(value) ? 1 : 0
    e = eMax
  } else {
    e = Math.floor(Math.log(value) / Math.LN2)
    if (value * (c = Math.pow(2, -e)) < 1) {
      e--
      c *= 2
    }
    if (e + eBias >= 1) {
      value += rt / c
    } else {
      value += rt * Math.pow(2, 1 - eBias)
    }
    if (value * c >= 2) {
      e++
      c /= 2
    }

    if (e + eBias >= eMax) {
      m = 0
      e = eMax
    } else if (e + eBias >= 1) {
      m = ((value * c) - 1) * Math.pow(2, mLen)
      e = e + eBias
    } else {
      m = value * Math.pow(2, eBias - 1) * Math.pow(2, mLen)
      e = 0
    }
  }

  for (; mLen >= 8; buffer[offset + i] = m & 0xff, i += d, m /= 256, mLen -= 8) {}

  e = (e << mLen) | m
  eLen += mLen
  for (; eLen > 0; buffer[offset + i] = e & 0xff, i += d, e /= 256, eLen -= 8) {}

  buffer[offset + i - d] |= s * 128
}


//# sourceURL=webpack:///./node_modules/ieee754/index.js?
},"./src/extension-support/argument-type.js":
/*!************************************************!*\
  !*** ./src/extension-support/argument-type.js ***!
  \************************************************/
/*! no static exports found */function(module,exports,__webpack_require__){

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
  DIRSETTINGS: 'dir_setting',
  SETTINGS: 'settings',
  FORMSETTING: 'form_settings',
  EVENTHEADINNER: 'specialBlock_eventHead_origin'
};
module.exports = ArgumentType;

//# sourceURL=webpack:///./src/extension-support/argument-type.js?
},"./src/extension-support/block-type.js":
/*!*********************************************!*\
  !*** ./src/extension-support/block-type.js ***!
  \*********************************************/
/*! no static exports found */function(module,exports,__webpack_require__){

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
},"./src/image/menu.svg":
/*!****************************!*\
  !*** ./src/image/menu.svg ***!
  \****************************/
/*! exports provided: default */function(module,__webpack_exports__,__webpack_require__){__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+DQo8IS0tIENyZWF0ZWQgd2l0aCBJbmtzY2FwZSAoaHR0cDovL3d3dy5pbmtzY2FwZS5vcmcvKSAtLT4NCg0KPHN2Zw0KICAgeG1sbnM6ZGM9Imh0dHA6Ly9wdXJsLm9yZy9kYy9lbGVtZW50cy8xLjEvIg0KICAgeG1sbnM6Y2M9Imh0dHA6Ly9jcmVhdGl2ZWNvbW1vbnMub3JnL25zIyINCiAgIHhtbG5zOnJkZj0iaHR0cDovL3d3dy53My5vcmcvMTk5OS8wMi8yMi1yZGYtc3ludGF4LW5zIyINCiAgIHhtbG5zOnN2Zz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciDQogICB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciDQogICB4bWxuczpzb2RpcG9kaT0iaHR0cDovL3NvZGlwb2RpLnNvdXJjZWZvcmdlLm5ldC9EVEQvc29kaXBvZGktMC5kdGQiDQogICB4bWxuczppbmtzY2FwZT0iaHR0cDovL3d3dy5pbmtzY2FwZS5vcmcvbmFtZXNwYWNlcy9pbmtzY2FwZSINCiAgIHdpZHRoPSIzMS45OTM3OTltbSINCiAgIGhlaWdodD0iMjkuNzIwNzA1bW0iDQogICB2aWV3Qm94PSIwIDAgMzEuOTkzNzk5IDI5LjcyMDcwNSINCiAgIHZlcnNpb249IjEuMSINCiAgIGlkPSJTVkdSb290Ig0KICAgaW5rc2NhcGU6dmVyc2lvbj0iMC45Mi40ICg1ZGE2ODljMzEzLCAyMDE5LTAxLTE0KSINCiAgIHNvZGlwb2RpOmRvY25hbWU9IuWunuaXtuS4iuS8oOmAmuS/oWljb24uc3ZnIj4NCiAgPGRlZnMNCiAgICAgaWQ9ImRlZnMxMzc5IiAvPg0KICA8c29kaXBvZGk6bmFtZWR2aWV3DQogICAgIGlkPSJiYXNlIg0KICAgICBwYWdlY29sb3I9IiMwMDAwMDAiDQogICAgIGJvcmRlcmNvbG9yPSIjOTk5OTk5Ig0KICAgICBib3JkZXJvcGFjaXR5PSIxLjAiDQogICAgIGlua3NjYXBlOnBhZ2VvcGFjaXR5PSIxLjAiDQogICAgIGlua3NjYXBlOnBhZ2VzaGFkb3c9IjAiDQogICAgIGlua3NjYXBlOnpvb209IjEuNCINCiAgICAgaW5rc2NhcGU6Y3g9Ii0zMy4wMjc1NDMiDQogICAgIGlua3NjYXBlOmN5PSI4Mi4xMDY0NTMiDQogICAgIGlua3NjYXBlOmRvY3VtZW50LXVuaXRzPSJtbSINCiAgICAgaW5rc2NhcGU6Y3VycmVudC1sYXllcj0ibGF5ZXIxIg0KICAgICBzaG93Z3JpZD0iZmFsc2UiDQogICAgIGlua3NjYXBlOndpbmRvdy13aWR0aD0iMTkyMCINCiAgICAgaW5rc2NhcGU6d2luZG93LWhlaWdodD0iMTAxNyINCiAgICAgaW5rc2NhcGU6d2luZG93LXg9Ii04Ig0KICAgICBpbmtzY2FwZTp3aW5kb3cteT0iLTgiDQogICAgIGlua3NjYXBlOndpbmRvdy1tYXhpbWl6ZWQ9IjEiDQogICAgIGZpdC1tYXJnaW4tdG9wPSIwIg0KICAgICBmaXQtbWFyZ2luLWxlZnQ9IjAiDQogICAgIGZpdC1tYXJnaW4tcmlnaHQ9IjAiDQogICAgIGZpdC1tYXJnaW4tYm90dG9tPSIwIiAvPg0KICA8bWV0YWRhdGENCiAgICAgaWQ9Im1ldGFkYXRhMTM4MiI+DQogICAgPHJkZjpSREY+DQogICAgICA8Y2M6V29yaw0KICAgICAgICAgcmRmOmFib3V0PSIiPg0KICAgICAgICA8ZGM6Zm9ybWF0PmltYWdlL3N2Zyt4bWw8L2RjOmZvcm1hdD4NCiAgICAgICAgPGRjOnR5cGUNCiAgICAgICAgICAgcmRmOnJlc291cmNlPSJodHRwOi8vcHVybC5vcmcvZGMvZGNtaXR5cGUvU3RpbGxJbWFnZSIgLz4NCiAgICAgICAgPGRjOnRpdGxlPjwvZGM6dGl0bGU+DQogICAgICA8L2NjOldvcms+DQogICAgPC9yZGY6UkRGPg0KICA8L21ldGFkYXRhPg0KICA8Zw0KICAgICBpbmtzY2FwZTpsYWJlbD0iTGF5ZXIgMSINCiAgICAgaW5rc2NhcGU6Z3JvdXBtb2RlPSJsYXllciINCiAgICAgaWQ9ImxheWVyMSINCiAgICAgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTE0My41MDkwNiwtMTI5LjQzNzI3KSI+DQogICAgPGcNCiAgICAgICBpZD0iZzU2NjUiPg0KICAgICAgPHBvbHlnb24NCiAgICAgICAgIHN0eWxlPSJmaWxsOiNFQjJGOTYiDQogICAgICAgICBpZD0icG9seWdvbjYiDQogICAgICAgICBwb2ludHM9IjkxLjM0LDU4LjMgOTEuMzQsNzAuNzcgOTQuNTUsNjcuNTYgOTYuODcsNzIuMDUgOTguNTYsNzEuMTcgOTYuMzIsNjYuODUgMTAwLjY1LDY2Ljg1ICINCiAgICAgICAgIGNsYXNzPSJjbHMtMSINCiAgICAgICAgIHRyYW5zZm9ybT0ibWF0cml4KDAuMjY0NTgzMzMsMCwwLDAuMjY0NTgzMzMsMTM1Ljg2MjYyLDEyMC42NTE1NikiIC8+DQogICAgICA8cGF0aA0KICAgICAgICAgc3R5bGU9ImZpbGw6I0VCMkY5NjtzdHJva2Utd2lkdGg6MC4yNjQ1ODMzMiINCiAgICAgICAgIGlkPSJwYXRoOCINCiAgICAgICAgIGQ9Im0gMTYyLjU1MTE0LDEzNi43OTExNSAwLjAxNTksLTAuMDk1MyB2IC0wLjA1MDMgLTAuMDkgLTAuMDcxNCBhIDAuNjk4NSwwLjY5ODUgMCAwIDEgMCwtMC4wNzQxIGMgMCwtMC4wNTAzIDAsLTAuMTAwNTQgMCwtMC4xNTA4MSAwLC0wLjA1MDMgMCwtMC4wOTc5IDAsLTAuMTQ1NTMgdiAtMC4wOTI2IGMgMCwtMC4wMTU5IDAsLTAuMDMxNyAwLC0wLjA0NzYgMCwtMC4wMTU5IDAsLTAuMDc2NyAwLC0wLjExNjQyIDAsLTAuMDM5NyAwLDAgMCwtMC4wMTg1IDAsLTAuMDE4NSAwLC0wLjA3OTQgLTAuMDE4NSwtMC4xMjE3MSB2IDAgMCBhIDMuMDk1NjI1LDMuMDk1NjI1IDAgMCAwIC0yLjc2NDksLTIuNTI5NDIgdiAwIGggLTAuMTI3IC0wLjI5MTA0IC0wLjEyNyB2IDAgYSAzLjEwMDkxNjcsMy4xMDA5MTY3IDAgMCAwIC0yLjc2NDksMi41Mjk0MiB2IDAgMCBjIDAsMC4wNDIzIDAsMC4wODIgLTAuMDE4NSwwLjEyMTcxIGEgMC4wNTI5MTY2NywwLjA1MjkxNjY3IDAgMCAwIDAsMC4wMTg1IGMgMCwwLjAzOTcgMCwwLjA3OTQgMCwwLjExNjQyIDAsMC4wMzcgMCwwLjAzMTcgMCwwLjA0NzYgMCwwLjAxNTkgMCwwLjA2MDkgMCwwLjA5MjYgMCwwLjAzMTcgMCwwLjA5NzkgMCwwLjE0NTUzIDAsMC4wNDc2IDAsMC4wOTc5IDAsMC4xNDU1MiAwLDAuMDQ3NiAwLDAuMDY2MSAwLDAuMDk3OSAwLDAuMDMxOCAwLDAuMDI5MSAwLDAuMDQyMyAwLDAuMDEzMiAwLDAuMDc5NCAwLDAuMTE5MDYgdiAwLjAxNTkgYyAwLDAuMDQyMyAwLDAuMDg0NyAwLjAxODUsMC4xMjcgdiAwIGEgMy4wOTU2MjUsMy4wOTU2MjUgMCAwIDAgMi40OTUwMiwyLjQ5MjM4IGggMC4wMjkxIGwgMC4wODczLDAuMDEzMiBhIDAuNDM5MjA4MzMsMC40MzkyMDgzMyAwIDAgMCAwLjA1ODIsMCBoIDAuMDgyIDAuMDc5NCAwLjA2NjEgMC4xNTYxMSB2IC0wLjY4NTI3IDAgYSAyLjU5MjkxNjcsMi41OTI5MTY3IDAgMCAxIC0wLjQwNzQ2LC0wLjAzNDQgNi40NjM3NzA4LDYuNDYzNzcwOCAwIDAgMSAtMC4yNTEzNiwtMS4yMjc2NyBjIDAuMjExNjcsMCAwLjQzMzkyLDAuMDIxMiAwLjY1ODgxLDAuMDIxMiB2IDAgLTAuNDEyNzUgMCBjIC0wLjI0ODcsMCAtMC40Nzg4OSwwIC0wLjY5NTg1LC0wLjAyMzggLTAuMDE1OSwtMC4yMTY5NiAtMC4wMjM4LC0wLjQ0NzE1IC0wLjAyMzgsLTAuNjk1ODYgMCwtMC4yNDg3IDAsLTAuNDc4ODkgMC4wMjM4LC0wLjY5NTg1IDAuMjE2OTYsLTAuMDE1OSAwLjQ0NzE1LC0wLjAyMzggMC42OTU4NSwtMC4wMjM4IDAuMjQ4NzEsMCAwLjQ3ODksMCAwLjY5NTg2LDAuMDIzOCBhIDAuMTc0NjI1LDAuMTc0NjI1IDAgMCAwIDAsMC4wMzcgMC41MjkxNjY2NywwLjUyOTE2NjY3IDAgMCAxIDAuMTcxOTgsMC4xMDMxOSBsIDAuMjY0NTgsMC4yMzI4MyBjIDAsLTAuMTEzNzcgMCwtMC4yMjQ4OSAtMC4wMTU5LC0wLjMzNjAyIGEgNi4xNTY4NTQyLDYuMTU2ODU0MiAwIDAgMSAxLjIyNzY3LDAuMjY0NTggMi4yODA3MDgzLDIuMjgwNzA4MyAwIDAgMSAwLjAwOCwwLjQwMjE3IDIuMjM1NzI5MiwyLjIzNTcyOTIgMCAwIDEgLTAuMDM3LDAuNDA0ODEgYyAtMC4wOTUzLDAuMDMxOCAtMC4yMDEwOSwwLjA2MzUgLTAuMzE3NSwwLjA5MjYgbCAwLjI0MDc3LDAuMjIyMjUgdiAwIGwgMC41NzE1LDAuNTI5MTYgYSAyLjkyNjI5MTcsMi45MjYyOTE3IDAgMCAwIDAuMjExNjYsLTAuNjkzMiB2IDAgYSAwLjA0NDk3OTE3LDAuMDQ0OTc5MTcgMCAwIDAgMC4wMDMsLTAuMDI2NSB6IG0gLTMuOTIxMTIsLTIuNzQxMDkgYSA3LjY5NDA4MzMsNy42OTQwODMzIDAgMCAwIC0wLjIwMTA5LDEuMTI5NzggNy40OTMsNy40OTMgMCAwIDAgLTEuMTI5NzcsMC4xOTg0MyAyLjM5NDQ3OTIsMi4zOTQ0NzkyIDAgMCAxIDEuMzMwODYsLTEuMzI4MjEgeiBtIDAsNC40MTA2MSBhIDIuMzk5NzcwOCwyLjM5OTc3MDggMCAwIDEgLTEuMzIyOTIsLTEuMzIyOTIgNy44MjM3MjkyLDcuODIzNzI5MiAwIDAgMCAxLjEyOTc3LDAuMjAxMDkgNy44MjM3MjkyLDcuODIzNzI5MiAwIDAgMCAwLjE5MzE1LDEuMTIxODMgeiBtIC0wLjIzNTQ4LC0xLjU0NzgxIGEgNi40NjM3NzA4LDYuNDYzNzcwOCAwIDAgMSAtMS4yMjc2NywtMC4yNjQ1OSAyLjQxNTY0NTgsMi40MTU2NDU4IDAgMCAxIDAsLTAuODEyMjcgNi4yNDE1MjA4LDYuMjQxNTIwOCAwIDAgMSAxLjIyNzY3LC0wLjI2NDU4IGMgMCwwLjIxNDMxIC0wLjAyMTIsMC40MzM5MiAtMC4wMjEyLDAuNjU4ODEgMCwwLjIyNDkgMC4wMDgsMC40NzA5NiAwLjAyMTIsMC42ODI2MyB6IG0gMS4xMTEyNSwtMS43ODg1OSBjIC0wLjIyNDksMCAtMC40NDQ1LDAgLTAuNjU4ODIsMC4wMTg1IGEgNi4xNjc0Mzc1LDYuMTY3NDM3NSAwIDAgMSAwLjI2NDU5LC0xLjIyNTAyIDIuMjMwNDM3NSwyLjIzMDQzNzUgMCAwIDEgMC44MDk2MiwwIDYuMzg3MDQxNyw2LjM4NzA0MTcgMCAwIDEgMC4yNjQ1OSwxLjIyNTAyIGMgLTAuMjQ2MDcsLTAuMDEzMiAtMC40NTUwOSwtMC4wMTg1IC0wLjY3OTk4LC0wLjAxODUgeiBtIDEuMDc0MjEsMC4wNTU2IGEgNy4wNTExNDU4LDcuMDUxMTQ1OCAwIDAgMCAtMC4yMDEwOSwtMS4xMjk3OCAyLjM4MTI1LDIuMzgxMjUgMCAwIDEgMS4zMjI5MiwxLjMyMjkyIDcuMzczOTM3NSw3LjM3MzkzNzUgMCAwIDAgLTEuMTIxODMsLTAuMTkzMTQgeiINCiAgICAgICAgIGNsYXNzPSJjbHMtMSINCiAgICAgICAgIGlua3NjYXBlOmNvbm5lY3Rvci1jdXJ2YXR1cmU9IjAiIC8+DQogICAgICA8cGF0aA0KICAgICAgICAgc3R5bGU9ImZpbGw6I0VCMkY5NjtzdHJva2Utd2lkdGg6MC4yNjQ1ODMzMiINCiAgICAgICAgIGlkPSJwYXRoMTAiDQogICAgICAgICBkPSJtIDE1MS4yNzk4OSwxMzYuNzE5NzEgLTAuMTM0OTQsMC40MTgwNCBoIC0wLjQzMTI3IGEgNi40Nzk2NDU4LDYuNDc5NjQ1OCAwIDAgMCAwLjgyNTUsMTIuOTI0OSBoIDMuMDM3NDIgYSAwLjY3NzMzMzMzLDAuNjc3MzMzMzMgMCAxIDEgMCwxLjM0MTQ0IGggLTMuMDM3NDIgYSA4LjExNzQxNjcsOC4xMTc0MTY3IDAgMCAxIC01LjY4MzI1LC0yLjIzODM4IDcuNzA0NjY2Nyw3LjcwNDY2NjcgMCAwIDEgLTIuMzQ2ODUsLTUuNTU2MjUgNy44OTI1MjA4LDcuODkyNTIwOCAwIDAgMSA2LjQ2NjQyLC03LjY3MjkyIGwgMC4xNjEzOSwtMC4xMzQ5MyBhIDkuODMxOTE2Nyw5LjgzMTkxNjcgMCAwIDEgMy4zOTQ2MSwtNC40MDc5NiAxMC4xODExNjcsMTAuMTgxMTY3IDAgMCAxIDEyLjAwMTUsMCA5LjkxOTIyOTIsOS45MTkyMjkyIDAgMCAxIDMuMzg0MDIsNC40MjY0OCBsIDAuMTU4NzUsMC4xMzc1OCBhIDguMTA2ODMzMyw4LjEwNjgzMzMgMCAwIDEgNC40MDI2NiwyLjQ1Nzk4IDcuNjg4NzkxNyw3LjY4ODc5MTcgMCAwIDEgLTAuMzQzOTYsMTAuNzUwMDIgOC4xMjgsOC4xMjggMCAwIDEgLTUuNjgzMjUsMi4yODYgaCAtMi44ODkyNSBhIDAuNjc0Njg3NSwwLjY3NDY4NzUgMCAwIDEgLTAuNjYxNDUsLTAuMzA2OTIgMC42NzczMzMzMywwLjY3NzMzMzMzIDAgMCAxIDAuNjYxNDUsLTEuMDM0NTIgaCAyLjg4OTI1IGEgNi41OTA3NzA4LDYuNTkwNzcwOCAwIDAgMCA2LjY1NDI3LC02LjQ5Mjg3IDYuMzk3NjI1LDYuMzk3NjI1IDAgMCAwIC0xLjY1ODkzLC00LjI5MTU0IDYuNzc1OTc5Miw2Ljc3NTk3OTIgMCAwIDAgLTQuMTA4OTgsLTIuMTQwNDggaCAtMC40MzEyNyBsIC0wLjEzNDk0LC0wLjM5NDIzIGEgOC40NjY2NjY3LDguNDY2NjY2NyAwIDAgMCAtMy4wNjkxNywtNC4yNjUwOSA4LjgwNTMzMzMsOC44MDUzMzMzIDAgMCAwIC0xMC4zNDI1NiwwIDguNDk4NDE2Nyw4LjQ5ODQxNjcgMCAwIDAgLTMuMDc5NzUsNC4xOTM2NSB6IG0gMTkuNjc3MDYsMTYuNjI2NDIgYSAyLjQ2MDYyNSwyLjQ2MDYyNSAwIDAgMSAwLDQuOTE4NiAyLjUzNDcwODMsMi41MzQ3MDgzIDAgMCAxIC0yLjM4MTI1LC0xLjYzNTEyIHYgLTAuMTQ4MTcgaCAtNS42MzU2MiB2IDAuMTUzNDYgYSAzLjQzOTU4MzMsMy40Mzk1ODMzIDAgMCAxIC02LjYzMDQ2LDAgdiAtMC4xNjE0IGggLTUuNzQxNDYgdiAwLjE2MTQgYSAyLjQ2MDYyNSwyLjQ2MDYyNSAwIDEgMSAwLC0xLjY0ODM2IHYgMC4xNDgxNyBoIDUuNjY3MzggdiAtMC4xNTg3NSBhIDMuNDA3ODMzMywzLjQwNzgzMzMgMCAwIDEgMi40NjA2MiwtMi4zOTk3NyBoIDAuMTg1MjEgdiAtNS43OTcwMiBoIC02Ljk4NSBhIDIuNzU0MzEyNSwyLjc1NDMxMjUgMCAxIDEgMCwtNS40OTAxMSBoIDE1LjM4Mjg4IGEgMi43NTQzMTI1LDIuNzU0MzEyNSAwIDEgMSAwLDUuNDk4MDUgaCAtNi45OTU1OSB2IDUuNzQ2NzUgaCAwLjE1ODc1IGEgMy4zOTcyNSwzLjM5NzI1IDAgMCAxIDIuNDYwNjMsMi4zOTk3NyB2IDAuMTU4NzUgaCA1LjU5MzI5IHYgLTAuMTQ4MTcgYSAyLjUzMjA2MjUsMi41MzIwNjI1IDAgMCAxIDIuNDg0NDQsLTEuNTg3NSB6IG0gLTE5LjA1LC0xMC41MDM5NiBhIDEuMjMwMzEyNSwxLjIzMDMxMjUgMCAxIDAgMCwyLjM4MTI1IGggMTUuMzgyODggYSAxLjIzMDMxMjUsMS4yMzAzMTI1IDAgMSAwIDAsLTIuMzgxMjUgeiBtIDcuNjk2NzMsMTQuNzU4NDYgYSAxLjc3MDA2MjUsMS43NzAwNjI1IDAgMSAwIC0xLjgyMDMzLC0xLjc5Mzg4IDEuNzk2NTIwOCwxLjc5NjUyMDggMCAwIDAgMS44MjAzMywxLjc3MDA2IHogbSAwLDAiDQogICAgICAgICBjbGFzcz0iY2xzLTEiDQogICAgICAgICBpbmtzY2FwZTpjb25uZWN0b3ItY3VydmF0dXJlPSIwIiAvPg0KICAgIDwvZz4NCiAgPC9nPg0KPC9zdmc+DQo=");

//# sourceURL=webpack:///./src/image/menu.svg?
},"./src/image/serialPort.svg":
/*!**********************************!*\
  !*** ./src/image/serialPort.svg ***!
  \**********************************/
/*! exports provided: default */function(module,__webpack_exports__,__webpack_require__){__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+DQo8IS0tIENyZWF0ZWQgd2l0aCBJbmtzY2FwZSAoaHR0cDovL3d3dy5pbmtzY2FwZS5vcmcvKSAtLT4NCg0KPHN2Zw0KICAgeG1sbnM6ZGM9Imh0dHA6Ly9wdXJsLm9yZy9kYy9lbGVtZW50cy8xLjEvIg0KICAgeG1sbnM6Y2M9Imh0dHA6Ly9jcmVhdGl2ZWNvbW1vbnMub3JnL25zIyINCiAgIHhtbG5zOnJkZj0iaHR0cDovL3d3dy53My5vcmcvMTk5OS8wMi8yMi1yZGYtc3ludGF4LW5zIyINCiAgIHhtbG5zOnN2Zz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciDQogICB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciDQogICB4bWxuczpzb2RpcG9kaT0iaHR0cDovL3NvZGlwb2RpLnNvdXJjZWZvcmdlLm5ldC9EVEQvc29kaXBvZGktMC5kdGQiDQogICB4bWxuczppbmtzY2FwZT0iaHR0cDovL3d3dy5pbmtzY2FwZS5vcmcvbmFtZXNwYWNlcy9pbmtzY2FwZSINCiAgIHdpZHRoPSIzMS45OTM3OTltbSINCiAgIGhlaWdodD0iMjkuNzIwNzA1bW0iDQogICB2aWV3Qm94PSIwIDAgMzEuOTkzNzk5IDI5LjcyMDcwNSINCiAgIHZlcnNpb249IjEuMSINCiAgIGlkPSJTVkdSb290Ig0KICAgaW5rc2NhcGU6dmVyc2lvbj0iMC45Mi40ICg1ZGE2ODljMzEzLCAyMDE5LTAxLTE0KSINCiAgIHNvZGlwb2RpOmRvY25hbWU9IuWunuaXtuS4iuS8oOmAmuS/oWljb24uc3ZnIj4NCiAgPGRlZnMNCiAgICAgaWQ9ImRlZnMxMzc5IiAvPg0KICA8c29kaXBvZGk6bmFtZWR2aWV3DQogICAgIGlkPSJiYXNlIg0KICAgICBwYWdlY29sb3I9IiMwMDAwMDAiDQogICAgIGJvcmRlcmNvbG9yPSIjOTk5OTk5Ig0KICAgICBib3JkZXJvcGFjaXR5PSIxLjAiDQogICAgIGlua3NjYXBlOnBhZ2VvcGFjaXR5PSIxLjAiDQogICAgIGlua3NjYXBlOnBhZ2VzaGFkb3c9IjAiDQogICAgIGlua3NjYXBlOnpvb209IjEuNCINCiAgICAgaW5rc2NhcGU6Y3g9Ii0zMy4wMjc1NDMiDQogICAgIGlua3NjYXBlOmN5PSI4Mi4xMDY0NTMiDQogICAgIGlua3NjYXBlOmRvY3VtZW50LXVuaXRzPSJtbSINCiAgICAgaW5rc2NhcGU6Y3VycmVudC1sYXllcj0ibGF5ZXIxIg0KICAgICBzaG93Z3JpZD0iZmFsc2UiDQogICAgIGlua3NjYXBlOndpbmRvdy13aWR0aD0iMTkyMCINCiAgICAgaW5rc2NhcGU6d2luZG93LWhlaWdodD0iMTAxNyINCiAgICAgaW5rc2NhcGU6d2luZG93LXg9Ii04Ig0KICAgICBpbmtzY2FwZTp3aW5kb3cteT0iLTgiDQogICAgIGlua3NjYXBlOndpbmRvdy1tYXhpbWl6ZWQ9IjEiDQogICAgIGZpdC1tYXJnaW4tdG9wPSIwIg0KICAgICBmaXQtbWFyZ2luLWxlZnQ9IjAiDQogICAgIGZpdC1tYXJnaW4tcmlnaHQ9IjAiDQogICAgIGZpdC1tYXJnaW4tYm90dG9tPSIwIiAvPg0KICA8bWV0YWRhdGENCiAgICAgaWQ9Im1ldGFkYXRhMTM4MiI+DQogICAgPHJkZjpSREY+DQogICAgICA8Y2M6V29yaw0KICAgICAgICAgcmRmOmFib3V0PSIiPg0KICAgICAgICA8ZGM6Zm9ybWF0PmltYWdlL3N2Zyt4bWw8L2RjOmZvcm1hdD4NCiAgICAgICAgPGRjOnR5cGUNCiAgICAgICAgICAgcmRmOnJlc291cmNlPSJodHRwOi8vcHVybC5vcmcvZGMvZGNtaXR5cGUvU3RpbGxJbWFnZSIgLz4NCiAgICAgICAgPGRjOnRpdGxlPjwvZGM6dGl0bGU+DQogICAgICA8L2NjOldvcms+DQogICAgPC9yZGY6UkRGPg0KICA8L21ldGFkYXRhPg0KICA8Zw0KICAgICBpbmtzY2FwZTpsYWJlbD0iTGF5ZXIgMSINCiAgICAgaW5rc2NhcGU6Z3JvdXBtb2RlPSJsYXllciINCiAgICAgaWQ9ImxheWVyMSINCiAgICAgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTE0My41MDkwNiwtMTI5LjQzNzI3KSI+DQogICAgPGcNCiAgICAgICBpZD0iZzU2NjUiPg0KICAgICAgPHBvbHlnb24NCiAgICAgICAgIHN0eWxlPSJmaWxsOiNmZmZmZmYiDQogICAgICAgICBpZD0icG9seWdvbjYiDQogICAgICAgICBwb2ludHM9IjkxLjM0LDU4LjMgOTEuMzQsNzAuNzcgOTQuNTUsNjcuNTYgOTYuODcsNzIuMDUgOTguNTYsNzEuMTcgOTYuMzIsNjYuODUgMTAwLjY1LDY2Ljg1ICINCiAgICAgICAgIGNsYXNzPSJjbHMtMSINCiAgICAgICAgIHRyYW5zZm9ybT0ibWF0cml4KDAuMjY0NTgzMzMsMCwwLDAuMjY0NTgzMzMsMTM1Ljg2MjYyLDEyMC42NTE1NikiIC8+DQogICAgICA8cGF0aA0KICAgICAgICAgc3R5bGU9ImZpbGw6I2ZmZmZmZjtzdHJva2Utd2lkdGg6MC4yNjQ1ODMzMiINCiAgICAgICAgIGlkPSJwYXRoOCINCiAgICAgICAgIGQ9Im0gMTYyLjU1MTE0LDEzNi43OTExNSAwLjAxNTksLTAuMDk1MyB2IC0wLjA1MDMgLTAuMDkgLTAuMDcxNCBhIDAuNjk4NSwwLjY5ODUgMCAwIDEgMCwtMC4wNzQxIGMgMCwtMC4wNTAzIDAsLTAuMTAwNTQgMCwtMC4xNTA4MSAwLC0wLjA1MDMgMCwtMC4wOTc5IDAsLTAuMTQ1NTMgdiAtMC4wOTI2IGMgMCwtMC4wMTU5IDAsLTAuMDMxNyAwLC0wLjA0NzYgMCwtMC4wMTU5IDAsLTAuMDc2NyAwLC0wLjExNjQyIDAsLTAuMDM5NyAwLDAgMCwtMC4wMTg1IDAsLTAuMDE4NSAwLC0wLjA3OTQgLTAuMDE4NSwtMC4xMjE3MSB2IDAgMCBhIDMuMDk1NjI1LDMuMDk1NjI1IDAgMCAwIC0yLjc2NDksLTIuNTI5NDIgdiAwIGggLTAuMTI3IC0wLjI5MTA0IC0wLjEyNyB2IDAgYSAzLjEwMDkxNjcsMy4xMDA5MTY3IDAgMCAwIC0yLjc2NDksMi41Mjk0MiB2IDAgMCBjIDAsMC4wNDIzIDAsMC4wODIgLTAuMDE4NSwwLjEyMTcxIGEgMC4wNTI5MTY2NywwLjA1MjkxNjY3IDAgMCAwIDAsMC4wMTg1IGMgMCwwLjAzOTcgMCwwLjA3OTQgMCwwLjExNjQyIDAsMC4wMzcgMCwwLjAzMTcgMCwwLjA0NzYgMCwwLjAxNTkgMCwwLjA2MDkgMCwwLjA5MjYgMCwwLjAzMTcgMCwwLjA5NzkgMCwwLjE0NTUzIDAsMC4wNDc2IDAsMC4wOTc5IDAsMC4xNDU1MiAwLDAuMDQ3NiAwLDAuMDY2MSAwLDAuMDk3OSAwLDAuMDMxOCAwLDAuMDI5MSAwLDAuMDQyMyAwLDAuMDEzMiAwLDAuMDc5NCAwLDAuMTE5MDYgdiAwLjAxNTkgYyAwLDAuMDQyMyAwLDAuMDg0NyAwLjAxODUsMC4xMjcgdiAwIGEgMy4wOTU2MjUsMy4wOTU2MjUgMCAwIDAgMi40OTUwMiwyLjQ5MjM4IGggMC4wMjkxIGwgMC4wODczLDAuMDEzMiBhIDAuNDM5MjA4MzMsMC40MzkyMDgzMyAwIDAgMCAwLjA1ODIsMCBoIDAuMDgyIDAuMDc5NCAwLjA2NjEgMC4xNTYxMSB2IC0wLjY4NTI3IDAgYSAyLjU5MjkxNjcsMi41OTI5MTY3IDAgMCAxIC0wLjQwNzQ2LC0wLjAzNDQgNi40NjM3NzA4LDYuNDYzNzcwOCAwIDAgMSAtMC4yNTEzNiwtMS4yMjc2NyBjIDAuMjExNjcsMCAwLjQzMzkyLDAuMDIxMiAwLjY1ODgxLDAuMDIxMiB2IDAgLTAuNDEyNzUgMCBjIC0wLjI0ODcsMCAtMC40Nzg4OSwwIC0wLjY5NTg1LC0wLjAyMzggLTAuMDE1OSwtMC4yMTY5NiAtMC4wMjM4LC0wLjQ0NzE1IC0wLjAyMzgsLTAuNjk1ODYgMCwtMC4yNDg3IDAsLTAuNDc4ODkgMC4wMjM4LC0wLjY5NTg1IDAuMjE2OTYsLTAuMDE1OSAwLjQ0NzE1LC0wLjAyMzggMC42OTU4NSwtMC4wMjM4IDAuMjQ4NzEsMCAwLjQ3ODksMCAwLjY5NTg2LDAuMDIzOCBhIDAuMTc0NjI1LDAuMTc0NjI1IDAgMCAwIDAsMC4wMzcgMC41MjkxNjY2NywwLjUyOTE2NjY3IDAgMCAxIDAuMTcxOTgsMC4xMDMxOSBsIDAuMjY0NTgsMC4yMzI4MyBjIDAsLTAuMTEzNzcgMCwtMC4yMjQ4OSAtMC4wMTU5LC0wLjMzNjAyIGEgNi4xNTY4NTQyLDYuMTU2ODU0MiAwIDAgMSAxLjIyNzY3LDAuMjY0NTggMi4yODA3MDgzLDIuMjgwNzA4MyAwIDAgMSAwLjAwOCwwLjQwMjE3IDIuMjM1NzI5MiwyLjIzNTcyOTIgMCAwIDEgLTAuMDM3LDAuNDA0ODEgYyAtMC4wOTUzLDAuMDMxOCAtMC4yMDEwOSwwLjA2MzUgLTAuMzE3NSwwLjA5MjYgbCAwLjI0MDc3LDAuMjIyMjUgdiAwIGwgMC41NzE1LDAuNTI5MTYgYSAyLjkyNjI5MTcsMi45MjYyOTE3IDAgMCAwIDAuMjExNjYsLTAuNjkzMiB2IDAgYSAwLjA0NDk3OTE3LDAuMDQ0OTc5MTcgMCAwIDAgMC4wMDMsLTAuMDI2NSB6IG0gLTMuOTIxMTIsLTIuNzQxMDkgYSA3LjY5NDA4MzMsNy42OTQwODMzIDAgMCAwIC0wLjIwMTA5LDEuMTI5NzggNy40OTMsNy40OTMgMCAwIDAgLTEuMTI5NzcsMC4xOTg0MyAyLjM5NDQ3OTIsMi4zOTQ0NzkyIDAgMCAxIDEuMzMwODYsLTEuMzI4MjEgeiBtIDAsNC40MTA2MSBhIDIuMzk5NzcwOCwyLjM5OTc3MDggMCAwIDEgLTEuMzIyOTIsLTEuMzIyOTIgNy44MjM3MjkyLDcuODIzNzI5MiAwIDAgMCAxLjEyOTc3LDAuMjAxMDkgNy44MjM3MjkyLDcuODIzNzI5MiAwIDAgMCAwLjE5MzE1LDEuMTIxODMgeiBtIC0wLjIzNTQ4LC0xLjU0NzgxIGEgNi40NjM3NzA4LDYuNDYzNzcwOCAwIDAgMSAtMS4yMjc2NywtMC4yNjQ1OSAyLjQxNTY0NTgsMi40MTU2NDU4IDAgMCAxIDAsLTAuODEyMjcgNi4yNDE1MjA4LDYuMjQxNTIwOCAwIDAgMSAxLjIyNzY3LC0wLjI2NDU4IGMgMCwwLjIxNDMxIC0wLjAyMTIsMC40MzM5MiAtMC4wMjEyLDAuNjU4ODEgMCwwLjIyNDkgMC4wMDgsMC40NzA5NiAwLjAyMTIsMC42ODI2MyB6IG0gMS4xMTEyNSwtMS43ODg1OSBjIC0wLjIyNDksMCAtMC40NDQ1LDAgLTAuNjU4ODIsMC4wMTg1IGEgNi4xNjc0Mzc1LDYuMTY3NDM3NSAwIDAgMSAwLjI2NDU5LC0xLjIyNTAyIDIuMjMwNDM3NSwyLjIzMDQzNzUgMCAwIDEgMC44MDk2MiwwIDYuMzg3MDQxNyw2LjM4NzA0MTcgMCAwIDEgMC4yNjQ1OSwxLjIyNTAyIGMgLTAuMjQ2MDcsLTAuMDEzMiAtMC40NTUwOSwtMC4wMTg1IC0wLjY3OTk4LC0wLjAxODUgeiBtIDEuMDc0MjEsMC4wNTU2IGEgNy4wNTExNDU4LDcuMDUxMTQ1OCAwIDAgMCAtMC4yMDEwOSwtMS4xMjk3OCAyLjM4MTI1LDIuMzgxMjUgMCAwIDEgMS4zMjI5MiwxLjMyMjkyIDcuMzczOTM3NSw3LjM3MzkzNzUgMCAwIDAgLTEuMTIxODMsLTAuMTkzMTQgeiINCiAgICAgICAgIGNsYXNzPSJjbHMtMSINCiAgICAgICAgIGlua3NjYXBlOmNvbm5lY3Rvci1jdXJ2YXR1cmU9IjAiIC8+DQogICAgICA8cGF0aA0KICAgICAgICAgc3R5bGU9ImZpbGw6I2ZmZmZmZjtzdHJva2Utd2lkdGg6MC4yNjQ1ODMzMiINCiAgICAgICAgIGlkPSJwYXRoMTAiDQogICAgICAgICBkPSJtIDE1MS4yNzk4OSwxMzYuNzE5NzEgLTAuMTM0OTQsMC40MTgwNCBoIC0wLjQzMTI3IGEgNi40Nzk2NDU4LDYuNDc5NjQ1OCAwIDAgMCAwLjgyNTUsMTIuOTI0OSBoIDMuMDM3NDIgYSAwLjY3NzMzMzMzLDAuNjc3MzMzMzMgMCAxIDEgMCwxLjM0MTQ0IGggLTMuMDM3NDIgYSA4LjExNzQxNjcsOC4xMTc0MTY3IDAgMCAxIC01LjY4MzI1LC0yLjIzODM4IDcuNzA0NjY2Nyw3LjcwNDY2NjcgMCAwIDEgLTIuMzQ2ODUsLTUuNTU2MjUgNy44OTI1MjA4LDcuODkyNTIwOCAwIDAgMSA2LjQ2NjQyLC03LjY3MjkyIGwgMC4xNjEzOSwtMC4xMzQ5MyBhIDkuODMxOTE2Nyw5LjgzMTkxNjcgMCAwIDEgMy4zOTQ2MSwtNC40MDc5NiAxMC4xODExNjcsMTAuMTgxMTY3IDAgMCAxIDEyLjAwMTUsMCA5LjkxOTIyOTIsOS45MTkyMjkyIDAgMCAxIDMuMzg0MDIsNC40MjY0OCBsIDAuMTU4NzUsMC4xMzc1OCBhIDguMTA2ODMzMyw4LjEwNjgzMzMgMCAwIDEgNC40MDI2NiwyLjQ1Nzk4IDcuNjg4NzkxNyw3LjY4ODc5MTcgMCAwIDEgLTAuMzQzOTYsMTAuNzUwMDIgOC4xMjgsOC4xMjggMCAwIDEgLTUuNjgzMjUsMi4yODYgaCAtMi44ODkyNSBhIDAuNjc0Njg3NSwwLjY3NDY4NzUgMCAwIDEgLTAuNjYxNDUsLTAuMzA2OTIgMC42NzczMzMzMywwLjY3NzMzMzMzIDAgMCAxIDAuNjYxNDUsLTEuMDM0NTIgaCAyLjg4OTI1IGEgNi41OTA3NzA4LDYuNTkwNzcwOCAwIDAgMCA2LjY1NDI3LC02LjQ5Mjg3IDYuMzk3NjI1LDYuMzk3NjI1IDAgMCAwIC0xLjY1ODkzLC00LjI5MTU0IDYuNzc1OTc5Miw2Ljc3NTk3OTIgMCAwIDAgLTQuMTA4OTgsLTIuMTQwNDggaCAtMC40MzEyNyBsIC0wLjEzNDk0LC0wLjM5NDIzIGEgOC40NjY2NjY3LDguNDY2NjY2NyAwIDAgMCAtMy4wNjkxNywtNC4yNjUwOSA4LjgwNTMzMzMsOC44MDUzMzMzIDAgMCAwIC0xMC4zNDI1NiwwIDguNDk4NDE2Nyw4LjQ5ODQxNjcgMCAwIDAgLTMuMDc5NzUsNC4xOTM2NSB6IG0gMTkuNjc3MDYsMTYuNjI2NDIgYSAyLjQ2MDYyNSwyLjQ2MDYyNSAwIDAgMSAwLDQuOTE4NiAyLjUzNDcwODMsMi41MzQ3MDgzIDAgMCAxIC0yLjM4MTI1LC0xLjYzNTEyIHYgLTAuMTQ4MTcgaCAtNS42MzU2MiB2IDAuMTUzNDYgYSAzLjQzOTU4MzMsMy40Mzk1ODMzIDAgMCAxIC02LjYzMDQ2LDAgdiAtMC4xNjE0IGggLTUuNzQxNDYgdiAwLjE2MTQgYSAyLjQ2MDYyNSwyLjQ2MDYyNSAwIDEgMSAwLC0xLjY0ODM2IHYgMC4xNDgxNyBoIDUuNjY3MzggdiAtMC4xNTg3NSBhIDMuNDA3ODMzMywzLjQwNzgzMzMgMCAwIDEgMi40NjA2MiwtMi4zOTk3NyBoIDAuMTg1MjEgdiAtNS43OTcwMiBoIC02Ljk4NSBhIDIuNzU0MzEyNSwyLjc1NDMxMjUgMCAxIDEgMCwtNS40OTAxMSBoIDE1LjM4Mjg4IGEgMi43NTQzMTI1LDIuNzU0MzEyNSAwIDEgMSAwLDUuNDk4MDUgaCAtNi45OTU1OSB2IDUuNzQ2NzUgaCAwLjE1ODc1IGEgMy4zOTcyNSwzLjM5NzI1IDAgMCAxIDIuNDYwNjMsMi4zOTk3NyB2IDAuMTU4NzUgaCA1LjU5MzI5IHYgLTAuMTQ4MTcgYSAyLjUzMjA2MjUsMi41MzIwNjI1IDAgMCAxIDIuNDg0NDQsLTEuNTg3NSB6IG0gLTE5LjA1LC0xMC41MDM5NiBhIDEuMjMwMzEyNSwxLjIzMDMxMjUgMCAxIDAgMCwyLjM4MTI1IGggMTUuMzgyODggYSAxLjIzMDMxMjUsMS4yMzAzMTI1IDAgMSAwIDAsLTIuMzgxMjUgeiBtIDcuNjk2NzMsMTQuNzU4NDYgYSAxLjc3MDA2MjUsMS43NzAwNjI1IDAgMSAwIC0xLjgyMDMzLC0xLjc5Mzg4IDEuNzk2NTIwOCwxLjc5NjUyMDggMCAwIDAgMS44MjAzMywxLjc3MDA2IHogbSAwLDAiDQogICAgICAgICBjbGFzcz0iY2xzLTEiDQogICAgICAgICBpbmtzY2FwZTpjb25uZWN0b3ItY3VydmF0dXJlPSIwIiAvPg0KICAgIDwvZz4NCiAgPC9nPg0KPC9zdmc+DQo=");

//# sourceURL=webpack:///./src/image/serialPort.svg?
},"./src/index.js":
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
/*! no static exports found */function(module,exports,__webpack_require__){

var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ "./node_modules/@babel/runtime/helpers/interopRequireDefault.js");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _classCallCheck2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/classCallCheck */ "./node_modules/@babel/runtime/helpers/classCallCheck.js"));
var _createClass2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/createClass */ "./node_modules/@babel/runtime/helpers/createClass.js"));
var _blockType = _interopRequireDefault(__webpack_require__(/*! ./extension-support/block-type */ "./src/extension-support/block-type.js"));
var _onlineFunc = _interopRequireDefault(__webpack_require__(/*! ./onlineFunc */ "./src/onlineFunc.js"));
var _translation = __webpack_require__(/*! ./translation */ "./src/translation/index.js");
var _serialPort = _interopRequireDefault(__webpack_require__(/*! ./image/serialPort.svg */ "./src/image/serialPort.svg"));
var _menu = _interopRequireDefault(__webpack_require__(/*! ./image/menu.svg */ "./src/image/menu.svg"));
var _argumentType = _interopRequireDefault(__webpack_require__(/*! ./extension-support/argument-type */ "./src/extension-support/argument-type.js"));
var BAUD = {
  A: "1200",
  B: "2400",
  C: "4800",
  D: "9600",
  E: "19200",
  F: "38400",
  G: "57600",
  H: "76800",
  I: "115200"
};
var ExtensionSerialPort = /*#__PURE__*/function () {
  function ExtensionSerialPort(runtime, extensionId) {
    (0, _classCallCheck2["default"])(this, ExtensionSerialPort);
    this.runtime = runtime;
    // 实时模式的执行方法
    this.onlineFuncs = new _onlineFunc["default"](runtime, extensionId);
  }
  return (0, _createClass2["default"])(ExtensionSerialPort, [{
    key: "setLocale",
    value: function setLocale(locale) {
      (0, _translation.setLocale)(locale);
    }

    // 固定函数名, 返回block的执行方法, 可选
  }, {
    key: "getPrimitives",
    value: function getPrimitives() {
      return this.onlineFuncs;
    }
  }, {
    key: "getDevice",
    value: function getDevice() {
      return this.onlineFuncs.serialPort;
    }

    // 固定函数名, 返回block信息, 必须有该方法
  }, {
    key: "getInfo",
    value: function getInfo() {
      return {
        name: (0, _translation.formatMessage)({
          id: "gui.extensionName.serialPort",
          "default": "serialport"
        }),
        blockIconURI: _serialPort["default"],
        menuIconURI: _menu["default"],
        showStatusButton: true,
        color1: "#EB2F96",
        color2: "#C41D7F",
        color3: "#C41D7F",
        blocks: [{
          opcode: 'serialPortWhenReceivedData',
          blockType: _blockType["default"].HAT,
          isEdgeActivated: false,
          shouldRestartExistingThreads: false,
          text: (0, _translation.formatMessage)({
            //@todo translation
            id: 'gui.blocklyText.serialPort.whenReceivedData',
            description: 'block msg for whenReceivedData',
            "default": 'When a serial port message is received [MESSAGE] [VALUE]'
          }),
          arguments: {
            MESSAGE: {
              type: _argumentType["default"].STRING,
              defaultValue: 'message'
            },
            VALUE: {
              type: _argumentType["default"].EVENTHEADINNER,
              name: 'VALUE',
              specialType: 'string',
              inputParams: {
                parent: 'serialPortWhenReceivedData',
                block: "serialPort_argumentReporterStringNumber_eventHeadInner_"
              }
            }
          }
        }, {
          opcode: 'serialPort_argumentReporterStringNumber_eventHeadInner_',
          blockType: _blockType["default"].REPORTER,
          noIcon: true,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.serialPort.value',
            description: 'block msg for default value',
            "default": 'Value'
          })
        }, {
          opcode: 'serialPortSendMessage',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: "gui.blocklyText.serialPort.serialPortSendMessage",
            description: 'Label for the microbit blocklyText of serialPortSendMessage',
            "default": 'Sending serial port messages [MESSAGE] value [VALUE]'
          }),
          arguments: {
            MESSAGE: {
              type: _argumentType["default"].STRING,
              defaultValue: 'message'
            },
            VALUE: {
              type: _argumentType["default"].STRING,
              defaultValue: 1
            }
          }
        }, {
          opcode: 'setBaud',
          text: (0, _translation.formatMessage)({
            id: "gui.blocklyText.romeo.setBaudRate",
            description: 'Label for the blocklyText of set serial interface baud rate %1',
            "default": 'set serial interface baud rate [BAUD]'
          }),
          blockType: _blockType["default"].COMMAND,
          arguments: {
            BAUD: {
              type: _argumentType["default"].STRING,
              menu: 'baudMenu',
              defaultValue: BAUD.D
            }
          }
        }],
        menus: {
          baudMenu: [BAUD.A, BAUD.B, BAUD.C, BAUD.D, BAUD.E, BAUD.F, BAUD.G, BAUD.H, BAUD.I]
        }
      };
    }
  }]);
}();
var _default = exports["default"] = ExtensionSerialPort;

//# sourceURL=webpack:///./src/index.js?
},"./src/onlineFunc.js":
/*!***************************!*\
  !*** ./src/onlineFunc.js ***!
  \***************************/
/*! no static exports found */function(module,exports,__webpack_require__){

var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ "./node_modules/@babel/runtime/helpers/interopRequireDefault.js");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _classCallCheck2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/classCallCheck */ "./node_modules/@babel/runtime/helpers/classCallCheck.js"));
var _createClass2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/createClass */ "./node_modules/@babel/runtime/helpers/createClass.js"));
var _serialPort = _interopRequireDefault(__webpack_require__(/*! ./serialPort */ "./src/serialPort.js"));
var OnlineFunc = /*#__PURE__*/function () {
  function OnlineFunc(runtime, extensionId) {
    (0, _classCallCheck2["default"])(this, OnlineFunc);
    this.runtime = runtime;
    this.extensionId = extensionId;
    this.serialPort = new _serialPort["default"](runtime, extensionId);
  }
  return (0, _createClass2["default"])(OnlineFunc, [{
    key: "serialPortWhenReceivedData",
    value: function serialPortWhenReceivedData(args, util) {
      util.initSpecialBlockParams();
      var value = this.serialPort.getValue(args.MESSAGE);
      if (value) {
        util.pushSpecialBlockParam('serialportValue', value);
        return true;
      } else {
        return false;
      }
    }
  }, {
    key: "serialPort_argumentReporterStringNumber_eventHeadInner_",
    value: function serialPort_argumentReporterStringNumber_eventHeadInner_(args, util) {
      return util.getSpecialBlockParam('serialportValue');
    }
  }, {
    key: "serialPortSendMessage",
    value: function serialPortSendMessage(args, util) {
      var message = args.MESSAGE;
      var value = args.VALUE;
      return this.serialPort.sendMessage(message, value, util);
    }
  }, {
    key: "setBaud",
    value: function setBaud(args, util) {
      var baud = args.BAUD;
      return this.serialPort.setBaud(baud, util);
    }
  }]);
}();
var _default = exports["default"] = OnlineFunc;

//# sourceURL=webpack:///./src/onlineFunc.js?
},"./src/serialPort.js":
/*!***************************!*\
  !*** ./src/serialPort.js ***!
  \***************************/
/*! no static exports found */function(module,exports,__webpack_require__){

var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ "./node_modules/@babel/runtime/helpers/interopRequireDefault.js");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _regenerator = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/regenerator */ "./node_modules/@babel/runtime/regenerator/index.js"));
var _slicedToArray2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/slicedToArray */ "./node_modules/@babel/runtime/helpers/slicedToArray.js"));
var _asyncToGenerator2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/asyncToGenerator */ "./node_modules/@babel/runtime/helpers/asyncToGenerator.js"));
var _classCallCheck2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/classCallCheck */ "./node_modules/@babel/runtime/helpers/classCallCheck.js"));
var _createClass2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/createClass */ "./node_modules/@babel/runtime/helpers/createClass.js"));
var _buffer = __webpack_require__(/*! buffer/ */ "./node_modules/buffer/index.js");
var userAgent = window.navigator.userAgent || window.navigator.vendor || window.opera;
var DEF_WIN = userAgent.indexOf("Windows NT") > -1;
var DEF_MAC = userAgent.indexOf("Mac OS X") > -1;
var DEF_LINUX = userAgent.indexOf("Linux") > -1;
var SerialPort = /*#__PURE__*/function () {
  function SerialPort(runtime, extensionId) {
    (0, _classCallCheck2["default"])(this, SerialPort);
    this._runtime = runtime;
    this._parser = null;
    this._extensionId = extensionId;
    this._timeoutID = null;
    this._intervalID = null;
    this._device = {
      transport: null,
      port: ''
    };
    this._availablePeripherals = {};
    this._IntervalPromise = {};
    this._serialport = {
      baudRate: 9600,
      dataBits: 8,
      parity: 'none',
      stopBits: 1,
      autoOpen: true,
      flowControl: false
    };
    this._runtime.registerPeripheralExtension(extensionId, this);
    this._message = {};
    this._idle = true;
    this._debug = false;
    this._data = [];
    this._handleDiscover = this._handleDiscover.bind(this);
  }
  return (0, _createClass2["default"])(SerialPort, [{
    key: "_connectPeripheral",
    value: function _connectPeripheral(id) {
      var _this = this;
      return new Promise(function (resolve, reject) {
        var port = id;
        if (_this._device.transport) {
          _this._disconnectPeripheral().then(function () {
            _this._device.transport = _this._runtime.createSerial(port, _this._serialport);
            _this._device.port = port;
          })["catch"](function (e) {
            reject(e);
          });
        } else {
          _this._device.transport = _this._runtime.createSerial(port, _this._serialport);
          _this._device.port = port;
        }
        _this._device.transport.on("open", /*#__PURE__*/function () {
          var _ref = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee(event) {
            return _regenerator["default"].wrap(function (_context) {
              while (1) switch (_context.prev = _context.next) {
                case 0:
                  if (_this._debug) console.log("扩展内部====串口打开成功");
                  resolve(_this._device.transport);
                case 1:
                case "end":
                  return _context.stop();
              }
            }, _callee);
          }));
          return function (_x) {
            return _ref.apply(this, arguments);
          };
        }());
        _this._device.transport.on("close", function (event) {
          _this._device.transport = null;
          _this._device.port = '';
          _this._runtime.emit(_this._runtime.constructor.PERIPHERAL_DISCONNECTED);
          _this._runtime.emit(_this._runtime.constructor.PERIPHERAL_REQUEST_ERROR);
          if (_this._debug) console.log("close");
        });
        _this._device.transport.on("error", function (error) {
          if (_this._debug) console.log("error");
          _this._runtime.emit(_this._runtime.constructor.PERIPHERAL_REQUEST_ERROR);
          reject("连接错误");
        });
        _this._device.transport && _this._device.transport.on("data", function (data) {
          _this.parse(data);
        });
        if (_this._debug) console.log("port==", port);
        if (_this._debug) console.log("SerialPort==", _this._device.transport);
      });
    }
  }, {
    key: "_handleRequestError",
    value: function _handleRequestError(type, data) {
      this._runtime.emit(this._runtime.constructor.PERIPHERAL_REQUEST_ERROR, {
        message: "Scratch lost connection to",
        type: type,
        content: data,
        extensionId: this._extensionId
      });
    }
  }, {
    key: "_discover",
    value: function _discover() {
      var _this2 = this;
      var promise = new Promise(function (resolve, reject) {
        _this2._IntervalPromise = {
          resolve: resolve,
          reject: reject
        };
      });
      var scan = function scan() {
        _this2._handleDiscover().then(/*#__PURE__*/function () {
          var _ref2 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee2(ports) {
            return _regenerator["default"].wrap(function (_context2) {
              while (1) switch (_context2.prev = _context2.next) {
                case 0:
                  _context2.next = 1;
                  return ports.map(function (port) {
                    _this2._availablePeripherals[port.peripheralId] = port;
                  });
                case 1:
                  _this2._IntervalPromise.resolve('complete');
                case 2:
                case "end":
                  return _context2.stop();
              }
            }, _callee2);
          }));
          return function (_x2) {
            return _ref2.apply(this, arguments);
          };
        }())["catch"](function (err) {
          console.log("scan", err);
          _this2._IntervalPromise.reject(err);
        })["finally"](function () {
          if (_this2._intervalID) window.clearInterval(_this2._intervalID);
        });
      };
      this._intervalID = window.setInterval(scan, 100);
      return promise;
    }
  }, {
    key: "_handleDiscover",
    value: function () {
      var _handleDiscover2 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee3() {
        var _this3 = this;
        var checkPort, getPidAndVid, getPortName, ports, ret;
        return _regenerator["default"].wrap(function (_context3) {
          while (1) switch (_context3.prev = _context3.next) {
            case 0:
              // port格式验证函数
              checkPort = function checkPort(port) {
                if (DEF_WIN) {
                  if (!port.pnpId || port.pnpId.indexOf('USB') !== 0 && port.pnpId.indexOf('FTDIBUS') !== 0) return false;
                }
                if (DEF_MAC) {
                  if (!port.path || port.path.indexOf('/dev/cu.wchusb') === -1 && port.path.indexOf('/dev/cu.usb') === -1 && port.path.indexOf('/dev/cu.SLAB') === -1) return false;
                }
                if (DEF_LINUX) {
                  if (!port.pnpId || port.pnpId.indexOf('usb-') !== 0) return false;
                }
                return true;
              }; // 获取pidid
              getPidAndVid = function getPidAndVid(port) {
                var pid = '',
                  vid = '';
                if (DEF_WIN) {
                  var reg = /VID_(\w{4})[&\+]PID_(\w{4})/;
                  var _ret = reg.exec(port.pnpId);
                  vid = _ret[1];
                  pid = _ret[2];
                }
                if (DEF_MAC || DEF_LINUX) {
                  pid = port.productId;
                  vid = port.vendorId;
                }
                return [vid.toLowerCase(), pid.toLowerCase()];
              }; // 获取串口名称
              getPortName = function getPortName(port) {
                var portsName = {
                  // key: vid&pid 小写
                  '1a86&7523': 'CH340',
                  '2341&0043': 'Uno',
                  '3343&0043': 'Uno',
                  '0d28&0204': 'Microbit',
                  '2341&8036': 'Leonardo',
                  '3343&8036': 'Leonardo',
                  '3343&8035': 'Leonardo',
                  '2341&0036': 'Leonardo-bootloader',
                  '3343&0036': 'Leonardo-bootloader',
                  '3343&0035': 'Leonardo-bootloader',
                  '0403&6001': 'FT232',
                  '10c4&ea60': 'CP210x',
                  '1a86&55d4': 'CH9102',
                  '2341&0042': 'Mega2560',
                  '3343&0042': 'Mega2560',
                  '0403&6010': 'Maixduino',
                  '1366&1025': 'Calliope',
                  '1366&1015': 'Calliope',
                  '1a86&7522': 'CH340K',
                  '2e8a&000a': 'Pico',
                  '2e8a&0005': 'Pico',
                  '2e8a&00c0': 'Pico'
                };
                // 解析pidid
                var _getPidAndVid = getPidAndVid(port),
                  _getPidAndVid2 = (0, _slicedToArray2["default"])(_getPidAndVid, 2),
                  vid = _getPidAndVid2[0],
                  pid = _getPidAndVid2[1];
                // console.log(`id: ${vid}&${pid}`)
                var name = portsName["".concat(vid, "&").concat(pid)];
                // 特殊处理
                if (name === 'Microbit') {
                  if (DEF_WIN) {
                    var num = port.pnpId.indexOf('VID_0D28&PID_0204') + 'VID_0D28&PID_0204'.length + 1;
                    var serialNumber = port.pnpId.slice(num, num + 48);
                    if (serialNumber.indexOf('9904') === 0 || serialNumber.indexOf('9905') === 0 || serialNumber.indexOf('9906') === 0) {
                      name = 'Microbit V2';
                    }
                  }
                  if (DEF_MAC && (port.serialNumber.indexOf('9904') === 0 || port.serialNumber.indexOf('9905') === 0 || port.serialNumber.indexOf('9906') === 0)) name = 'Microbit V2';
                  if (DEF_LINUX && Number(port.serialNumber.substr(3, 1)) >= 4) name = 'Microbit V2';
                }
                if (name === 'Maixduino') {
                  if (DEF_WIN) {
                    if (port.pnpId.indexOf("A\\") !== -1) name = 'Maixduino';else if (port.pnpId.indexOf("B\\") !== -1) name = "ESP32".concat(_this3.props.intl.formatMessage(messages.networkInterfaceCard));
                  }
                  if (DEF_MAC) {
                    if (/0$/g.test(port.path)) name = 'Maixduino';else if (/1$/g.test(port.path)) name = "ESP32".concat(_this3.props.intl.formatMessage(messages.networkInterfaceCard));
                  }
                  if (DEF_LINUX) {
                    if (port.pnpId.indexOf("if00") !== -1) name = 'Maixduino';else if (port.pnpId.indexOf("if01") !== -1) name = "ESP32".concat(_this3.props.intl.formatMessage(messages.networkInterfaceCard));
                  }
                }
                return name;
              }; // 扫描串口
              _context3.next = 1;
              return this._runtime.SerialPort.list();
            case 1:
              ports = _context3.sent;
              console.log("ports===", ports);

              // 遍历串口
              ret = ports.map(function (port) {
                // 如果MAC还需要做一下处理
                if (DEF_MAC) port.path = port.path.replace("/dev/tty.", "/dev/cu.");
                // 不合符格式的串口, 排除
                if (!checkPort(port)) return;
                // 获取串口名称
                var name = getPortName(port);
                var comName = port.path;
                return {
                  name: name ? "".concat(comName, "-").concat(name) : comName,
                  peripheralId: comName,
                  rssi: 100
                };
              }); // 返回串口列表
              return _context3.abrupt("return", ret.filter(function (item) {
                return item;
              }));
            case 2:
            case "end":
              return _context3.stop();
          }
        }, _callee3, this);
      }));
      function _handleDiscover() {
        return _handleDiscover2.apply(this, arguments);
      }
      return _handleDiscover;
    }()
  }, {
    key: "_handleDiscoverTimeout",
    value: function _handleDiscoverTimeout() {
      if (this._intervalID) {
        window.clearInterval(this._intervalID);
      }
      if (this._timeoutID) {
        window.clearTimeout(this._timeoutID);
      }
      if (Object.keys(this._IntervalPromise).length) {
        this._IntervalPromise.resolve('timeout');
      }
    }
  }, {
    key: "_disconnectPeripheral",
    value: function _disconnectPeripheral() {
      var _this4 = this;
      if (this._debug) console.log("_disconnectPeripheral");
      return new Promise(function (resolve, reject) {
        if (_this4._device.transport && _this4._device.transport.isOpen) {
          _this4._device.transport.close(function () {
            if (_this4._debug) console.log("串口关闭成功");
            resolve();
          });
        } else {
          _this4._device.transport = null;
          _this4._device.port = '';
          if (_this4._debug) console.log("串口已关闭");
          resolve();
        }
      });
    }
  }, {
    key: "_reset",
    value: function _reset() {
      if (this._timeoutID) {
        window.clearTimeout(this._timeoutID);
      }
      if (this._intervalID) {
        window.clearInterval(this._intervalID);
      }
    }
  }, {
    key: "scan",
    value: function scan() {
      var _this5 = this;
      if (this._debug) console.log("scan");
      this._availablePeripherals = {};
      this._IntervalPromise = {};
      this._reset();
      this._timeoutID = window.setTimeout(this._handleDiscoverTimeout.bind(this), 4000);
      this._discover().then(function (result) {
        if (_this5._timeoutID) {
          window.clearTimeout(_this5._timeoutID);
        }
        switch (result) {
          case 'complete':
            _this5._runtime.emit(_this5._runtime.constructor.PERIPHERAL_LIST_UPDATE, _this5._availablePeripherals);
            break;
          case 'timeout':
            _this5._runtime.emit(_this5._runtime.constructor.PERIPHERAL_SCAN_TIMEOUT);
            if (_this5._debug) console.log("scan => ", "4s超时");
            break;
        }
      })["catch"](function (e) {
        if (_this5._timeoutID) {
          window.clearTimeout(_this5._timeoutID);
        }
        if (_this5._debug) console.log("scan => ", e);
        _this5._handleRequestError(e);
      });
    }
  }, {
    key: "connect",
    value: function () {
      var _connect = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee4(id) {
        var _this6 = this;
        return _regenerator["default"].wrap(function (_context4) {
          while (1) switch (_context4.prev = _context4.next) {
            case 0:
              if (this._debug) console.log("connect");
              this._IntervalPromise = {};
              if (this._timeoutID) {
                window.clearTimeout(this._timeoutID);
              }
              if (this._intervalID) {
                window.clearInterval(this._intervalID);
              }
              return _context4.abrupt("return", this._connectPeripheral(id).then(function (port) {
                console.log("等待resolve的串口====", port.isConnected);
                _this6._reset();
                _this6._runtime.emit(_this6._runtime.constructor.PERIPHERAL_CONNECTED);
                return _this6._device.transport;
              })["catch"](function (e) {
                _this6.disconnect();
                _this6._handleRequestError(e);
                if (_this6._debug) console.log(e);
              }));
            case 1:
            case "end":
              return _context4.stop();
          }
        }, _callee4, this);
      }));
      function connect(_x3) {
        return _connect.apply(this, arguments);
      }
      return connect;
    }()
  }, {
    key: "disconnect",
    value: function disconnect() {
      var _this7 = this;
      if (this._debug) console.log("disconnect");
      if (this._timeoutID) {
        window.clearTimeout(this._timeoutID);
      }
      this._disconnectPeripheral()["catch"](function (e) {
        _this7._handleRequestError(e);
      });
    }
  }, {
    key: "isConnected",
    value: function isConnected() {
      if (this._debug) console.log("isConnected");
      var connected = false;
      if (this._device.transport && this._device.transport.isOpen && this._device.port) {
        connected = true;
      } else {
        this._device.transport = null;
        this._device.port = '';
      }
      return connected;
    }
  }, {
    key: "parse",
    value: function parse(data) {
      if (this._debug) console.log("data===", data);
      for (var i = 0; i < data.length; ++i) {
        var asc = data[i];
        if (asc === 0x0A) {
          try {
            var msg = _buffer.Buffer.from(this._data).toString();
            this._data = [];
            msg = JSON.parse(msg);
            var key = Object.keys(msg)[0];
            this._runtime.extensionStartHats("".concat(this._extensionId, "_serialPortWhenReceivedData"), {
              MESSAGE: key
            });
            this._message[key] = msg[key];
          } catch (error) {
            console.log("serialport parse error", error);
          }
        } else {
          this._data = this._data.concat(asc);
        }
      }
    }
  }, {
    key: "sendMessage",
    value: function () {
      var _sendMessage = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee5(key, value, util) {
        var data;
        return _regenerator["default"].wrap(function (_context5) {
          while (1) switch (_context5.prev = _context5.next) {
            case 0:
              if (this.isConnected()) {
                _context5.next = 1;
                break;
              }
              return _context5.abrupt("return", Promise.reject('未连接'));
            case 1:
              if (!this._idle) {
                _context5.next = 3;
                break;
              }
              data = {};
              data[key] = value;
              data = JSON.stringify(data) + "\n";
              this._idle = false;
              this._device.transport.write(_buffer.Buffer.from(data));
              _context5.next = 2;
              return this.delay(10);
            case 2:
              this._idle = true;
              return _context5.abrupt("return", "成功");
            case 3:
              util["yield"]();
              this._runtime.requestBreakThreads();
            case 4:
            case "end":
              return _context5.stop();
          }
        }, _callee5, this);
      }));
      function sendMessage(_x4, _x5, _x6) {
        return _sendMessage.apply(this, arguments);
      }
      return sendMessage;
    }()
  }, {
    key: "delay",
    value: function delay(time) {
      return new Promise(function (resolve, reject) {
        setTimeout(function () {
          resolve();
        }, time);
      });
    }
  }, {
    key: "setBaud",
    value: function () {
      var _setBaud = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee6(baud, util) {
        var _this8 = this;
        return _regenerator["default"].wrap(function (_context6) {
          while (1) switch (_context6.prev = _context6.next) {
            case 0:
              this._serialport.baudRate = Number(baud);
              if (this.isConnected()) {
                _context6.next = 1;
                break;
              }
              return _context6.abrupt("return", Promise.reject('未连接'));
            case 1:
              if (!this._idle) {
                _context6.next = 2;
                break;
              }
              this._idle = false;
              return _context6.abrupt("return", new Promise(function (resolve, reject) {
                _this8._serialport.baudRate = Number(baud);
                var options = {
                  baudRate: _this8._serialport.baudRate
                };
                _this8._device.transport.update(options);
                var portName = _this8._availablePeripherals[_this8._device.port].name;
                if (portName === "".concat(_this8._device.port, "-FT232")) {
                  _this8._device.transport.set({
                    dtr: false,
                    rts: true
                  }, function () {
                    _this8._device.transport.set({
                      dtr: true,
                      rts: true
                    }, function () {
                      _this8._idle = true;
                      resolve("成功");
                    });
                  });
                } else {
                  _this8._device.transport.set({
                    dtr: true,
                    rts: true
                  }, function () {
                    _this8._idle = true;
                    resolve("成功");
                  });
                }
              }));
            case 2:
              util["yield"]();
              this._runtime.requestBreakThreads();
            case 3:
            case "end":
              return _context6.stop();
          }
        }, _callee6, this);
      }));
      function setBaud(_x7, _x8) {
        return _setBaud.apply(this, arguments);
      }
      return setBaud;
    }()
  }, {
    key: "getValue",
    value: function getValue(key) {
      var value = this._message[key];
      delete this._message[key];
      return value;
    }
  }]);
}();
var _default = exports["default"] = SerialPort;

//# sourceURL=webpack:///./src/serialPort.js?
},"./src/translation/index.js":
/*!**********************************!*\
  !*** ./src/translation/index.js ***!
  \**********************************/
/*! no static exports found */function(module,exports,__webpack_require__){

var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ "./node_modules/@babel/runtime/helpers/interopRequireDefault.js");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.formatMessage = formatMessage;
exports.setLocale = setLocale;
exports.setLocaleData = setLocaleData;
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
/*! no static exports found */function(module,exports,__webpack_require__){

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
// GENERATED FILE:
var _default = exports["default"] = {
  "cs": {
    "gui.extensionName.serialPort": "Příjem dat",
    "gui.blocklyText.serialPort.whenReceivedData": "Když je přijata zpráva sériového portu [MESSAGE] [VALUE]",
    "gui.blocklyText.serialPort.value": "Hodnota",
    "gui.blocklyText.serialPort.serialPortSendMessage": "Odeslat zprávu sériového portu [MESSAGE] hodnota [VALUE]",
    "gui.blocklyText.romeo.setBaudRate": "Nastavit přenosovou rychlost sériového portu na [BAUD]"
  },
  "de": {
    "gui.blocklyText.romeo.setBaudRate": "set serial-port baud rate to [BAUD]"
  },
  "el": {
    "gui.blocklyText.romeo.setBaudRate": "set serial-port baud rate to [BAUD]"
  },
  "en": {
    "gui.extensionName.serialPort": "Data Reception",
    "gui.blocklyText.serialPort.whenReceivedData": "When a serial port message is received [MESSAGE] [VALUE]",
    "gui.blocklyText.serialPort.value": "Value",
    "gui.blocklyText.serialPort.serialPortSendMessage": "Sending serial port messages [MESSAGE] value [VALUE]",
    "gui.blocklyText.romeo.setBaudRate": "set serial-port baud rate to [BAUD]"
  },
  "es-419": {
    "gui.blocklyText.romeo.setBaudRate": "Establecer la frecuencia en baudios del puerto serie como [BAUD]"
  },
  "fr": {
    "gui.blocklyText.romeo.setBaudRate": "set serial-port baud rate to [BAUD]"
  },
  "ko": {
    "gui.blocklyText.romeo.setBaudRate": "시리어포트 전송률을 [BAUD] 설정하기"
  },
  "hu": {
    "gui.blocklyText.romeo.setBaudRate": "set serial-port baud rate to [BAUD]"
  },
  "ja": {
    "gui.blocklyText.romeo.setBaudRate": "シリアルポートのボーレートを [BAUD] に設定"
  },
  "th": {
    "gui.blocklyText.romeo.setBaudRate": "ตั้งค่าพอร์ตอัตราบอดเป็น [BAUD]"
  },
  "pt": {
    "gui.blocklyText.romeo.setBaudRate": "Defina a taxa de transmissão da porta de série [BAUD]"
  },
  "pt-br": {
    "gui.blocklyText.romeo.setBaudRate": "configurar taxa de baud da porta serial para [BAUD]"
  },
  "ro": {
    "gui.extensionName.serialPort": "Recepție date",
    "gui.blocklyText.serialPort.whenReceivedData": "Când se primește un mesaj pe portul serial [MESSAGE] [VALUE]",
    "gui.blocklyText.serialPort.value": "Valoare",
    "gui.blocklyText.serialPort.serialPortSendMessage": "Se trimit mesaje pe portul serial [MESSAGE] valoare [VALUE]",
    "gui.blocklyText.romeo.setBaudRate": "Setează rata baud a portului serial la [BAUD]"
  },
  "tr": {
    "gui.blocklyText.romeo.setBaudRate": "seri-port baud değerini  [BAUD] yap"
  },
  "uk": {
    "gui.extensionName.serialPort": "Послідовний порт",
    "gui.blocklyText.serialPort.whenReceivedData": "Коли отримано повідомлення з послідовного порту [MESSAGE] [VALUE]",
    "gui.blocklyText.serialPort.value": "Значення",
    "gui.blocklyText.serialPort.serialPortSendMessage": "Надсилання повідомлень через послідовний порт [MESSAGE] значення [VALUE]",
    "gui.blocklyText.romeo.setBaudRate": "Встановити швидкість передачі даних послідовного порту на [BAUD]"
  },
  "zh-cn": {
    "gui.extensionName.serialPort": "数据接收",
    "gui.blocklyText.serialPort.whenReceivedData": "当接收到串口消息 [MESSAGE] [VALUE]",
    "gui.blocklyText.serialPort.value": "值",
    "gui.blocklyText.serialPort.serialPortSendMessage": "发送串口消息 [MESSAGE] 值 [VALUE]",
    "gui.blocklyText.romeo.setBaudRate": "设置串口波特率为 [BAUD]"
  },
  "zh-tw": {
    "gui.blocklyText.serialPort.whenReceivedData": "当接收到串口消息 [MESSAGE] [VALUE]",
    "gui.blocklyText.serialPort.value": "值",
    "gui.blocklyText.serialPort.serialPortSendMessage": "发送串口消息 [MESSAGE] 值 [VALUE]",
    "gui.blocklyText.romeo.setBaudRate": "設置串口波特率為 [BAUD]"
  }
};

//# sourceURL=webpack:///./src/translation/locales/index.js?
}});
const value=module.exports;Ctor=value.default||value;if(typeof Ctor!=='function')throw new Error('WEB_PACKAGE_EXPORT_NOT_CONSTRUCTOR');loaded=true;}
return new Ctor(runtime,instanceId);},dispose(){disposed=true;Ctor=undefined;}};}
