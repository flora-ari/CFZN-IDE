// Fixed source 770d2e29420dc53a8e36ef00f1ade052f1a8e3288bcaf1d8ace5812079dbc528; bootstrap is explicit, never module-import work.
export function createFreshRealm(){
let loaded=false,disposed=false,Ctor;
return {construct(runtime,instanceId){
if(disposed)throw new Error('WEB_PACKAGE_REALM_DISPOSED');
if(!loaded){const module={exports:{}};const exports=module.exports;
module.exports=function(modules){var installedModules={};function __webpack_require__(moduleId){if(installedModules[moduleId])return installedModules[moduleId].exports;var module=installedModules[moduleId]={i:moduleId,l:!1,exports:{}};return modules[moduleId].call(module.exports,module,module.exports,__webpack_require__),module.l=!0,module.exports}return __webpack_require__.m=modules,__webpack_require__.c=installedModules,__webpack_require__.d=function(exports,name,getter){__webpack_require__.o(exports,name)||Object.defineProperty(exports,name,{enumerable:!0,get:getter})},__webpack_require__.r=function(exports){"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(exports,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(exports,"__esModule",{value:!0})},__webpack_require__.t=function(value,mode){if(1&mode&&(value=__webpack_require__(value)),8&mode)return value;if(4&mode&&"object"==typeof value&&value&&value.__esModule)return value;var ns=Object.create(null);if(__webpack_require__.r(ns),Object.defineProperty(ns,"default",{enumerable:!0,value:value}),2&mode&&"string"!=typeof value)for(var key in value)__webpack_require__.d(ns,key,function(key){return value[key]}.bind(null,key));return ns},__webpack_require__.n=function(module){var getter=module&&module.__esModule?function getDefault(){return module.default}:function getModuleExports(){return module};return __webpack_require__.d(getter,"a",getter),getter},__webpack_require__.o=function(object,property){return Object.prototype.hasOwnProperty.call(object,property)},__webpack_require__.p="",__webpack_require__(__webpack_require__.s="./src/index.js")}({"./node_modules/@babel/runtime/helpers/asyncToGenerator.js":
/*!*****************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/asyncToGenerator.js ***!
  \*****************************************************************/
/*! no static exports found */function(module,exports){function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) {
  try {
    var info = gen[key](arg);
    var value = info.value;
  } catch (error) {
    reject(error);
    return;
  }

  if (info.done) {
    resolve(value);
  } else {
    Promise.resolve(value).then(_next, _throw);
  }
}

function _asyncToGenerator(fn) {
  return function () {
    var self = this,
        args = arguments;
    return new Promise(function (resolve, reject) {
      var gen = fn.apply(self, args);

      function _next(value) {
        asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value);
      }

      function _throw(err) {
        asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err);
      }

      _next(undefined);
    });
  };
}

module.exports = _asyncToGenerator;

//# sourceURL=webpack:///./node_modules/@babel/runtime/helpers/asyncToGenerator.js?
},"./node_modules/@babel/runtime/helpers/classCallCheck.js":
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
},"./node_modules/@babel/runtime/regenerator/index.js":
/*!**********************************************************!*\
  !*** ./node_modules/@babel/runtime/regenerator/index.js ***!
  \**********************************************************/
/*! no static exports found */function(module,exports,__webpack_require__){module.exports = __webpack_require__(/*! regenerator-runtime */ "./node_modules/regenerator-runtime/runtime.js");


//# sourceURL=webpack:///./node_modules/@babel/runtime/regenerator/index.js?
},"./node_modules/regenerator-runtime/runtime.js":
/*!*****************************************************!*\
  !*** ./node_modules/regenerator-runtime/runtime.js ***!
  \*****************************************************/
/*! no static exports found */function(module,exports,__webpack_require__){/**
 * Copyright (c) 2014-present, Facebook, Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

var runtime = (function (exports) {
  "use strict";

  var Op = Object.prototype;
  var hasOwn = Op.hasOwnProperty;
  var undefined; // More compressible than void 0.
  var $Symbol = typeof Symbol === "function" ? Symbol : {};
  var iteratorSymbol = $Symbol.iterator || "@@iterator";
  var asyncIteratorSymbol = $Symbol.asyncIterator || "@@asyncIterator";
  var toStringTagSymbol = $Symbol.toStringTag || "@@toStringTag";

  function wrap(innerFn, outerFn, self, tryLocsList) {
    // If outerFn provided and outerFn.prototype is a Generator, then outerFn.prototype instanceof Generator.
    var protoGenerator = outerFn && outerFn.prototype instanceof Generator ? outerFn : Generator;
    var generator = Object.create(protoGenerator.prototype);
    var context = new Context(tryLocsList || []);

    // The ._invoke method unifies the implementations of the .next,
    // .throw, and .return methods.
    generator._invoke = makeInvokeMethod(innerFn, self, context);

    return generator;
  }
  exports.wrap = wrap;

  // Try/catch helper to minimize deoptimizations. Returns a completion
  // record like context.tryEntries[i].completion. This interface could
  // have been (and was previously) designed to take a closure to be
  // invoked without arguments, but in all the cases we care about we
  // already have an existing method we want to call, so there's no need
  // to create a new function object. We can even get away with assuming
  // the method takes exactly one argument, since that happens to be true
  // in every case, so we don't have to touch the arguments object. The
  // only additional allocation required is the completion record, which
  // has a stable shape and so hopefully should be cheap to allocate.
  function tryCatch(fn, obj, arg) {
    try {
      return { type: "normal", arg: fn.call(obj, arg) };
    } catch (err) {
      return { type: "throw", arg: err };
    }
  }

  var GenStateSuspendedStart = "suspendedStart";
  var GenStateSuspendedYield = "suspendedYield";
  var GenStateExecuting = "executing";
  var GenStateCompleted = "completed";

  // Returning this object from the innerFn has the same effect as
  // breaking out of the dispatch switch statement.
  var ContinueSentinel = {};

  // Dummy constructor functions that we use as the .constructor and
  // .constructor.prototype properties for functions that return Generator
  // objects. For full spec compliance, you may wish to configure your
  // minifier not to mangle the names of these two functions.
  function Generator() {}
  function GeneratorFunction() {}
  function GeneratorFunctionPrototype() {}

  // This is a polyfill for %IteratorPrototype% for environments that
  // don't natively support it.
  var IteratorPrototype = {};
  IteratorPrototype[iteratorSymbol] = function () {
    return this;
  };

  var getProto = Object.getPrototypeOf;
  var NativeIteratorPrototype = getProto && getProto(getProto(values([])));
  if (NativeIteratorPrototype &&
      NativeIteratorPrototype !== Op &&
      hasOwn.call(NativeIteratorPrototype, iteratorSymbol)) {
    // This environment has a native %IteratorPrototype%; use it instead
    // of the polyfill.
    IteratorPrototype = NativeIteratorPrototype;
  }

  var Gp = GeneratorFunctionPrototype.prototype =
    Generator.prototype = Object.create(IteratorPrototype);
  GeneratorFunction.prototype = Gp.constructor = GeneratorFunctionPrototype;
  GeneratorFunctionPrototype.constructor = GeneratorFunction;
  GeneratorFunctionPrototype[toStringTagSymbol] =
    GeneratorFunction.displayName = "GeneratorFunction";

  // Helper for defining the .next, .throw, and .return methods of the
  // Iterator interface in terms of a single ._invoke method.
  function defineIteratorMethods(prototype) {
    ["next", "throw", "return"].forEach(function(method) {
      prototype[method] = function(arg) {
        return this._invoke(method, arg);
      };
    });
  }

  exports.isGeneratorFunction = function(genFun) {
    var ctor = typeof genFun === "function" && genFun.constructor;
    return ctor
      ? ctor === GeneratorFunction ||
        // For the native GeneratorFunction constructor, the best we can
        // do is to check its .name property.
        (ctor.displayName || ctor.name) === "GeneratorFunction"
      : false;
  };

  exports.mark = function(genFun) {
    if (Object.setPrototypeOf) {
      Object.setPrototypeOf(genFun, GeneratorFunctionPrototype);
    } else {
      genFun.__proto__ = GeneratorFunctionPrototype;
      if (!(toStringTagSymbol in genFun)) {
        genFun[toStringTagSymbol] = "GeneratorFunction";
      }
    }
    genFun.prototype = Object.create(Gp);
    return genFun;
  };

  // Within the body of any async function, `await x` is transformed to
  // `yield regeneratorRuntime.awrap(x)`, so that the runtime can test
  // `hasOwn.call(value, "__await")` to determine if the yielded value is
  // meant to be awaited.
  exports.awrap = function(arg) {
    return { __await: arg };
  };

  function AsyncIterator(generator, PromiseImpl) {
    function invoke(method, arg, resolve, reject) {
      var record = tryCatch(generator[method], generator, arg);
      if (record.type === "throw") {
        reject(record.arg);
      } else {
        var result = record.arg;
        var value = result.value;
        if (value &&
            typeof value === "object" &&
            hasOwn.call(value, "__await")) {
          return PromiseImpl.resolve(value.__await).then(function(value) {
            invoke("next", value, resolve, reject);
          }, function(err) {
            invoke("throw", err, resolve, reject);
          });
        }

        return PromiseImpl.resolve(value).then(function(unwrapped) {
          // When a yielded Promise is resolved, its final value becomes
          // the .value of the Promise<{value,done}> result for the
          // current iteration.
          result.value = unwrapped;
          resolve(result);
        }, function(error) {
          // If a rejected Promise was yielded, throw the rejection back
          // into the async generator function so it can be handled there.
          return invoke("throw", error, resolve, reject);
        });
      }
    }

    var previousPromise;

    function enqueue(method, arg) {
      function callInvokeWithMethodAndArg() {
        return new PromiseImpl(function(resolve, reject) {
          invoke(method, arg, resolve, reject);
        });
      }

      return previousPromise =
        // If enqueue has been called before, then we want to wait until
        // all previous Promises have been resolved before calling invoke,
        // so that results are always delivered in the correct order. If
        // enqueue has not been called before, then it is important to
        // call invoke immediately, without waiting on a callback to fire,
        // so that the async generator function has the opportunity to do
        // any necessary setup in a predictable way. This predictability
        // is why the Promise constructor synchronously invokes its
        // executor callback, and why async functions synchronously
        // execute code before the first await. Since we implement simple
        // async functions in terms of async generators, it is especially
        // important to get this right, even though it requires care.
        previousPromise ? previousPromise.then(
          callInvokeWithMethodAndArg,
          // Avoid propagating failures to Promises returned by later
          // invocations of the iterator.
          callInvokeWithMethodAndArg
        ) : callInvokeWithMethodAndArg();
    }

    // Define the unified helper method that is used to implement .next,
    // .throw, and .return (see defineIteratorMethods).
    this._invoke = enqueue;
  }

  defineIteratorMethods(AsyncIterator.prototype);
  AsyncIterator.prototype[asyncIteratorSymbol] = function () {
    return this;
  };
  exports.AsyncIterator = AsyncIterator;

  // Note that simple async functions are implemented on top of
  // AsyncIterator objects; they just return a Promise for the value of
  // the final result produced by the iterator.
  exports.async = function(innerFn, outerFn, self, tryLocsList, PromiseImpl) {
    if (PromiseImpl === void 0) PromiseImpl = Promise;

    var iter = new AsyncIterator(
      wrap(innerFn, outerFn, self, tryLocsList),
      PromiseImpl
    );

    return exports.isGeneratorFunction(outerFn)
      ? iter // If outerFn is a generator, return the full iterator.
      : iter.next().then(function(result) {
          return result.done ? result.value : iter.next();
        });
  };

  function makeInvokeMethod(innerFn, self, context) {
    var state = GenStateSuspendedStart;

    return function invoke(method, arg) {
      if (state === GenStateExecuting) {
        throw new Error("Generator is already running");
      }

      if (state === GenStateCompleted) {
        if (method === "throw") {
          throw arg;
        }

        // Be forgiving, per 25.3.3.3.3 of the spec:
        // https://people.mozilla.org/~jorendorff/es6-draft.html#sec-generatorresume
        return doneResult();
      }

      context.method = method;
      context.arg = arg;

      while (true) {
        var delegate = context.delegate;
        if (delegate) {
          var delegateResult = maybeInvokeDelegate(delegate, context);
          if (delegateResult) {
            if (delegateResult === ContinueSentinel) continue;
            return delegateResult;
          }
        }

        if (context.method === "next") {
          // Setting context._sent for legacy support of Babel's
          // function.sent implementation.
          context.sent = context._sent = context.arg;

        } else if (context.method === "throw") {
          if (state === GenStateSuspendedStart) {
            state = GenStateCompleted;
            throw context.arg;
          }

          context.dispatchException(context.arg);

        } else if (context.method === "return") {
          context.abrupt("return", context.arg);
        }

        state = GenStateExecuting;

        var record = tryCatch(innerFn, self, context);
        if (record.type === "normal") {
          // If an exception is thrown from innerFn, we leave state ===
          // GenStateExecuting and loop back for another invocation.
          state = context.done
            ? GenStateCompleted
            : GenStateSuspendedYield;

          if (record.arg === ContinueSentinel) {
            continue;
          }

          return {
            value: record.arg,
            done: context.done
          };

        } else if (record.type === "throw") {
          state = GenStateCompleted;
          // Dispatch the exception by looping back around to the
          // context.dispatchException(context.arg) call above.
          context.method = "throw";
          context.arg = record.arg;
        }
      }
    };
  }

  // Call delegate.iterator[context.method](context.arg) and handle the
  // result, either by returning a { value, done } result from the
  // delegate iterator, or by modifying context.method and context.arg,
  // setting context.delegate to null, and returning the ContinueSentinel.
  function maybeInvokeDelegate(delegate, context) {
    var method = delegate.iterator[context.method];
    if (method === undefined) {
      // A .throw or .return when the delegate iterator has no .throw
      // method always terminates the yield* loop.
      context.delegate = null;

      if (context.method === "throw") {
        // Note: ["return"] must be used for ES3 parsing compatibility.
        if (delegate.iterator["return"]) {
          // If the delegate iterator has a return method, give it a
          // chance to clean up.
          context.method = "return";
          context.arg = undefined;
          maybeInvokeDelegate(delegate, context);

          if (context.method === "throw") {
            // If maybeInvokeDelegate(context) changed context.method from
            // "return" to "throw", let that override the TypeError below.
            return ContinueSentinel;
          }
        }

        context.method = "throw";
        context.arg = new TypeError(
          "The iterator does not provide a 'throw' method");
      }

      return ContinueSentinel;
    }

    var record = tryCatch(method, delegate.iterator, context.arg);

    if (record.type === "throw") {
      context.method = "throw";
      context.arg = record.arg;
      context.delegate = null;
      return ContinueSentinel;
    }

    var info = record.arg;

    if (! info) {
      context.method = "throw";
      context.arg = new TypeError("iterator result is not an object");
      context.delegate = null;
      return ContinueSentinel;
    }

    if (info.done) {
      // Assign the result of the finished delegate to the temporary
      // variable specified by delegate.resultName (see delegateYield).
      context[delegate.resultName] = info.value;

      // Resume execution at the desired location (see delegateYield).
      context.next = delegate.nextLoc;

      // If context.method was "throw" but the delegate handled the
      // exception, let the outer generator proceed normally. If
      // context.method was "next", forget context.arg since it has been
      // "consumed" by the delegate iterator. If context.method was
      // "return", allow the original .return call to continue in the
      // outer generator.
      if (context.method !== "return") {
        context.method = "next";
        context.arg = undefined;
      }

    } else {
      // Re-yield the result returned by the delegate method.
      return info;
    }

    // The delegate iterator is finished, so forget it and continue with
    // the outer generator.
    context.delegate = null;
    return ContinueSentinel;
  }

  // Define Generator.prototype.{next,throw,return} in terms of the
  // unified ._invoke helper method.
  defineIteratorMethods(Gp);

  Gp[toStringTagSymbol] = "Generator";

  // A Generator should always return itself as the iterator object when the
  // @@iterator function is called on it. Some browsers' implementations of the
  // iterator prototype chain incorrectly implement this, causing the Generator
  // object to not be returned from this call. This ensures that doesn't happen.
  // See https://github.com/facebook/regenerator/issues/274 for more details.
  Gp[iteratorSymbol] = function() {
    return this;
  };

  Gp.toString = function() {
    return "[object Generator]";
  };

  function pushTryEntry(locs) {
    var entry = { tryLoc: locs[0] };

    if (1 in locs) {
      entry.catchLoc = locs[1];
    }

    if (2 in locs) {
      entry.finallyLoc = locs[2];
      entry.afterLoc = locs[3];
    }

    this.tryEntries.push(entry);
  }

  function resetTryEntry(entry) {
    var record = entry.completion || {};
    record.type = "normal";
    delete record.arg;
    entry.completion = record;
  }

  function Context(tryLocsList) {
    // The root entry object (effectively a try statement without a catch
    // or a finally block) gives us a place to store values thrown from
    // locations where there is no enclosing try statement.
    this.tryEntries = [{ tryLoc: "root" }];
    tryLocsList.forEach(pushTryEntry, this);
    this.reset(true);
  }

  exports.keys = function(object) {
    var keys = [];
    for (var key in object) {
      keys.push(key);
    }
    keys.reverse();

    // Rather than returning an object with a next method, we keep
    // things simple and return the next function itself.
    return function next() {
      while (keys.length) {
        var key = keys.pop();
        if (key in object) {
          next.value = key;
          next.done = false;
          return next;
        }
      }

      // To avoid creating an additional object, we just hang the .value
      // and .done properties off the next function object itself. This
      // also ensures that the minifier will not anonymize the function.
      next.done = true;
      return next;
    };
  };

  function values(iterable) {
    if (iterable) {
      var iteratorMethod = iterable[iteratorSymbol];
      if (iteratorMethod) {
        return iteratorMethod.call(iterable);
      }

      if (typeof iterable.next === "function") {
        return iterable;
      }

      if (!isNaN(iterable.length)) {
        var i = -1, next = function next() {
          while (++i < iterable.length) {
            if (hasOwn.call(iterable, i)) {
              next.value = iterable[i];
              next.done = false;
              return next;
            }
          }

          next.value = undefined;
          next.done = true;

          return next;
        };

        return next.next = next;
      }
    }

    // Return an iterator with no values.
    return { next: doneResult };
  }
  exports.values = values;

  function doneResult() {
    return { value: undefined, done: true };
  }

  Context.prototype = {
    constructor: Context,

    reset: function(skipTempReset) {
      this.prev = 0;
      this.next = 0;
      // Resetting context._sent for legacy support of Babel's
      // function.sent implementation.
      this.sent = this._sent = undefined;
      this.done = false;
      this.delegate = null;

      this.method = "next";
      this.arg = undefined;

      this.tryEntries.forEach(resetTryEntry);

      if (!skipTempReset) {
        for (var name in this) {
          // Not sure about the optimal order of these conditions:
          if (name.charAt(0) === "t" &&
              hasOwn.call(this, name) &&
              !isNaN(+name.slice(1))) {
            this[name] = undefined;
          }
        }
      }
    },

    stop: function() {
      this.done = true;

      var rootEntry = this.tryEntries[0];
      var rootRecord = rootEntry.completion;
      if (rootRecord.type === "throw") {
        throw rootRecord.arg;
      }

      return this.rval;
    },

    dispatchException: function(exception) {
      if (this.done) {
        throw exception;
      }

      var context = this;
      function handle(loc, caught) {
        record.type = "throw";
        record.arg = exception;
        context.next = loc;

        if (caught) {
          // If the dispatched exception was caught by a catch block,
          // then let that catch block handle the exception normally.
          context.method = "next";
          context.arg = undefined;
        }

        return !! caught;
      }

      for (var i = this.tryEntries.length - 1; i >= 0; --i) {
        var entry = this.tryEntries[i];
        var record = entry.completion;

        if (entry.tryLoc === "root") {
          // Exception thrown outside of any try block that could handle
          // it, so set the completion value of the entire function to
          // throw the exception.
          return handle("end");
        }

        if (entry.tryLoc <= this.prev) {
          var hasCatch = hasOwn.call(entry, "catchLoc");
          var hasFinally = hasOwn.call(entry, "finallyLoc");

          if (hasCatch && hasFinally) {
            if (this.prev < entry.catchLoc) {
              return handle(entry.catchLoc, true);
            } else if (this.prev < entry.finallyLoc) {
              return handle(entry.finallyLoc);
            }

          } else if (hasCatch) {
            if (this.prev < entry.catchLoc) {
              return handle(entry.catchLoc, true);
            }

          } else if (hasFinally) {
            if (this.prev < entry.finallyLoc) {
              return handle(entry.finallyLoc);
            }

          } else {
            throw new Error("try statement without catch or finally");
          }
        }
      }
    },

    abrupt: function(type, arg) {
      for (var i = this.tryEntries.length - 1; i >= 0; --i) {
        var entry = this.tryEntries[i];
        if (entry.tryLoc <= this.prev &&
            hasOwn.call(entry, "finallyLoc") &&
            this.prev < entry.finallyLoc) {
          var finallyEntry = entry;
          break;
        }
      }

      if (finallyEntry &&
          (type === "break" ||
           type === "continue") &&
          finallyEntry.tryLoc <= arg &&
          arg <= finallyEntry.finallyLoc) {
        // Ignore the finally entry if control is not jumping to a
        // location outside the try/catch block.
        finallyEntry = null;
      }

      var record = finallyEntry ? finallyEntry.completion : {};
      record.type = type;
      record.arg = arg;

      if (finallyEntry) {
        this.method = "next";
        this.next = finallyEntry.finallyLoc;
        return ContinueSentinel;
      }

      return this.complete(record);
    },

    complete: function(record, afterLoc) {
      if (record.type === "throw") {
        throw record.arg;
      }

      if (record.type === "break" ||
          record.type === "continue") {
        this.next = record.arg;
      } else if (record.type === "return") {
        this.rval = this.arg = record.arg;
        this.method = "return";
        this.next = "end";
      } else if (record.type === "normal" && afterLoc) {
        this.next = afterLoc;
      }

      return ContinueSentinel;
    },

    finish: function(finallyLoc) {
      for (var i = this.tryEntries.length - 1; i >= 0; --i) {
        var entry = this.tryEntries[i];
        if (entry.finallyLoc === finallyLoc) {
          this.complete(entry.completion, entry.afterLoc);
          resetTryEntry(entry);
          return ContinueSentinel;
        }
      }
    },

    "catch": function(tryLoc) {
      for (var i = this.tryEntries.length - 1; i >= 0; --i) {
        var entry = this.tryEntries[i];
        if (entry.tryLoc === tryLoc) {
          var record = entry.completion;
          if (record.type === "throw") {
            var thrown = record.arg;
            resetTryEntry(entry);
          }
          return thrown;
        }
      }

      // The context.catch method must only be called with a location
      // argument that corresponds to a known catch block.
      throw new Error("illegal catch attempt");
    },

    delegateYield: function(iterable, resultName, nextLoc) {
      this.delegate = {
        iterator: values(iterable),
        resultName: resultName,
        nextLoc: nextLoc
      };

      if (this.method === "next") {
        // Deliberately forget the last sent value so that we don't
        // accidentally pass it on to the delegate.
        this.arg = undefined;
      }

      return ContinueSentinel;
    }
  };

  // Regardless of whether this script is executing as a CommonJS module
  // or not, return the runtime object so that we can declare the variable
  // regeneratorRuntime in the outer scope, which allows this module to be
  // injected easily by `bin/regenerator --include-runtime script.js`.
  return exports;

}(
  // If this script is executing as a CommonJS module, use module.exports
  // as the regeneratorRuntime namespace. Otherwise create a new empty
  // object. Either way, the resulting object will be used to initialize
  // the regeneratorRuntime variable at the top of this file.
   true ? module.exports : undefined
));

try {
  regeneratorRuntime = runtime;
} catch (accidentalStrictMode) {
  // This module should not be running in strict mode, so the above
  // assignment should always work unless something is misconfigured. Just
  // in case runtime.js accidentally runs in strict mode, we can escape
  // strict mode using a global Function call. This could conceivably fail
  // if a Content Security Policy forbids using Function, but in that case
  // the proper solution is to fix the accidental strict mode problem. If
  // you've misconfigured your bundler to force strict mode and applied a
  // CSP to forbid Function, and you're not willing to fix either of those
  // problems, please detail your unique predicament in a GitHub issue.
  (function anonymous(r){globalThis.regeneratorRuntime=r;})(runtime);
}


//# sourceURL=webpack:///./node_modules/regenerator-runtime/runtime.js?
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
  MQTTPARAMETER: 'mqtt_setting_parameter',
  EVENTHEADINNER: 'specialBlock_eventHead_origin'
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
/* harmony default export */ __webpack_exports__["default"] = ("data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+DQo8IS0tIENyZWF0ZWQgd2l0aCBJbmtzY2FwZSAoaHR0cDovL3d3dy5pbmtzY2FwZS5vcmcvKSAtLT4NCg0KPHN2Zw0KICAgeG1sbnM6ZGM9Imh0dHA6Ly9wdXJsLm9yZy9kYy9lbGVtZW50cy8xLjEvIg0KICAgeG1sbnM6Y2M9Imh0dHA6Ly9jcmVhdGl2ZWNvbW1vbnMub3JnL25zIyINCiAgIHhtbG5zOnJkZj0iaHR0cDovL3d3dy53My5vcmcvMTk5OS8wMi8yMi1yZGYtc3ludGF4LW5zIyINCiAgIHhtbG5zOnN2Zz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciDQogICB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciDQogICB4bWxuczpzb2RpcG9kaT0iaHR0cDovL3NvZGlwb2RpLnNvdXJjZWZvcmdlLm5ldC9EVEQvc29kaXBvZGktMC5kdGQiDQogICB4bWxuczppbmtzY2FwZT0iaHR0cDovL3d3dy5pbmtzY2FwZS5vcmcvbmFtZXNwYWNlcy9pbmtzY2FwZSINCiAgIHdpZHRoPSI0Mi4wNjY4NTNtbSINCiAgIGhlaWdodD0iNDguMTIzNTgxbW0iDQogICB2aWV3Qm94PSIwIDAgNDIuMDY2ODUzIDQ4LjEyMzU4MSINCiAgIHZlcnNpb249IjEuMSINCiAgIGlkPSJzdmc2Mzg5Ig0KICAgaW5rc2NhcGU6dmVyc2lvbj0iMC45Mi40ICg1ZGE2ODljMzEzLCAyMDE5LTAxLTE0KSINCiAgIHNvZGlwb2RpOmRvY25hbWU9InVkcC5zdmciPg0KICA8ZGVmcw0KICAgICBpZD0iZGVmczYzODMiIC8+DQogIDxzb2RpcG9kaTpuYW1lZHZpZXcNCiAgICAgaWQ9ImJhc2UiDQogICAgIHBhZ2Vjb2xvcj0iI2ZmZmZmZiINCiAgICAgYm9yZGVyY29sb3I9IiM2NjY2NjYiDQogICAgIGJvcmRlcm9wYWNpdHk9IjEuMCINCiAgICAgaW5rc2NhcGU6cGFnZW9wYWNpdHk9IjAuMCINCiAgICAgaW5rc2NhcGU6cGFnZXNoYWRvdz0iMiINCiAgICAgaW5rc2NhcGU6em9vbT0iMC4zNSINCiAgICAgaW5rc2NhcGU6Y3g9IjIyLjM1MzU1OCINCiAgICAgaW5rc2NhcGU6Y3k9Ii03Ny42MjkxODIiDQogICAgIGlua3NjYXBlOmRvY3VtZW50LXVuaXRzPSJtbSINCiAgICAgaW5rc2NhcGU6Y3VycmVudC1sYXllcj0ibGF5ZXIxIg0KICAgICBzaG93Z3JpZD0iZmFsc2UiDQogICAgIGZpdC1tYXJnaW4tdG9wPSIwIg0KICAgICBmaXQtbWFyZ2luLWxlZnQ9IjAiDQogICAgIGZpdC1tYXJnaW4tcmlnaHQ9IjAiDQogICAgIGZpdC1tYXJnaW4tYm90dG9tPSIwIg0KICAgICBpbmtzY2FwZTp3aW5kb3ctd2lkdGg9IjE5MjAiDQogICAgIGlua3NjYXBlOndpbmRvdy1oZWlnaHQ9IjEwMTciDQogICAgIGlua3NjYXBlOndpbmRvdy14PSItOCINCiAgICAgaW5rc2NhcGU6d2luZG93LXk9Ii04Ig0KICAgICBpbmtzY2FwZTp3aW5kb3ctbWF4aW1pemVkPSIxIiAvPg0KICA8bWV0YWRhdGENCiAgICAgaWQ9Im1ldGFkYXRhNjM4NiI+DQogICAgPHJkZjpSREY+DQogICAgICA8Y2M6V29yaw0KICAgICAgICAgcmRmOmFib3V0PSIiPg0KICAgICAgICA8ZGM6Zm9ybWF0PmltYWdlL3N2Zyt4bWw8L2RjOmZvcm1hdD4NCiAgICAgICAgPGRjOnR5cGUNCiAgICAgICAgICAgcmRmOnJlc291cmNlPSJodHRwOi8vcHVybC5vcmcvZGMvZGNtaXR5cGUvU3RpbGxJbWFnZSIgLz4NCiAgICAgICAgPGRjOnRpdGxlPjwvZGM6dGl0bGU+DQogICAgICA8L2NjOldvcms+DQogICAgPC9yZGY6UkRGPg0KICA8L21ldGFkYXRhPg0KICA8Zw0KICAgICBpbmtzY2FwZTpsYWJlbD0iTGF5ZXIgMSINCiAgICAgaW5rc2NhcGU6Z3JvdXBtb2RlPSJsYXllciINCiAgICAgaWQ9ImxheWVyMSINCiAgICAgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTk5LjkxODk1NCwtODAuMTcwMzY1KSI+DQogICAgPGcNCiAgICAgICB0cmFuc2Zvcm09Im1hdHJpeCgwLjI2NDU4MzMzLDAsMCwwLjI2NDU4MzMzLDgwLjQzMTkwNSwtMTE2OS40NjMpIg0KICAgICAgIGRhdGEtbmFtZT0i57uEIDQwNCINCiAgICAgICBpZD0i57uEXzQwNCI+DQogICAgICA8Zw0KICAgICAgICAgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNDQ3MC4wMTgsLTE3NS4zOTgpIg0KICAgICAgICAgZGF0YS1uYW1lPSLnu4QgNDAzIg0KICAgICAgICAgaWQ9Iue7hF80MDMtNSI+DQogICAgICAgIDxwYXRoDQogICAgICAgICAgIGQ9Im0gLTQzMzMuNyw1MDAxLjIyNCBhIDE3LjA3MSwxNy4wNzEgMCAwIDAgMTcuMDcxLDE3LjA3IDE3LjA3MSwxNy4wNzEgMCAwIDAgMTcuMDcyLC0xNy4wNyAxNy4wNzIsMTcuMDcyIDAgMCAwIC0xNy4wNzIsLTE3LjA3MSAxNy4wNzIsMTcuMDcyIDAgMCAwIC0xNy4wNzEsMTcuMDcxIHogbSAwLDAiDQogICAgICAgICAgIGRhdGEtbmFtZT0i6Lev5b6EIDUzOSINCiAgICAgICAgICAgaWQ9Iui3r+W+hF81MzkiDQogICAgICAgICAgIGlua3NjYXBlOmNvbm5lY3Rvci1jdXJ2YXR1cmU9IjAiDQogICAgICAgICAgIHN0eWxlPSJmaWxsOiNmZmZmZmYiIC8+DQogICAgICAgIDxnDQogICAgICAgICAgIGRhdGEtbmFtZT0i57uEIDI4MCINCiAgICAgICAgICAgaWQ9Iue7hF8yODAiPg0KICAgICAgICAgIDxwYXRoDQogICAgICAgICAgICAgZD0ibSAtNDI4OS43NDcsNDk0Mi45MSBhIDY5LjIxNCw2OS4yMTQgMCAwIDAgLTI3LjExMiwtNS40NzYgNjkuMjE0LDY5LjIxNCAwIDAgMCAtMjcuMTEyLDUuNDc2IDY5LjQwNSw2OS40MDUgMCAwIDAgLTIyLjEzNSwxNC45MjIgOS4xLDkuMSAwIDAgMCAwLDEyLjg3NiA5LjEsOS4xIDAgMCAwIDEyLjg3NiwwIDUxLjI2Myw1MS4yNjMgMCAwIDEgMTYuMzUyLC0xMS4wMjYgNTEuMSw1MS4xIDAgMCAxIDIwLjAxOSwtNC4wMzkgNTEuMSw1MS4xIDAgMCAxIDIwLjAxOCw0LjAzOSA1MS4yNjcsNTEuMjY3IDAgMCAxIDE2LjM1MywxMS4wMjYgOS4wNzYsOS4wNzYgMCAwIDAgNi40MzgsMi42NjcgOS4wNzgsOS4wNzggMCAwIDAgNi40MzgsLTIuNjY3IDkuMSw5LjEgMCAwIDAgMCwtMTIuODc2IDY5LjQyOSw2OS40MjkgMCAwIDAgLTIyLjEzNSwtMTQuOTIyIHogbSAwLDAiDQogICAgICAgICAgICAgZGF0YS1uYW1lPSLot6/lvoQgNTQwIg0KICAgICAgICAgICAgIGlkPSLot6/lvoRfNTQwIg0KICAgICAgICAgICAgIGlua3NjYXBlOmNvbm5lY3Rvci1jdXJ2YXR1cmU9IjAiDQogICAgICAgICAgICAgc3R5bGU9ImZpbGw6I2ZmZmZmZiIgLz4NCiAgICAgICAgICA8cGF0aA0KICAgICAgICAgICAgIGQ9Im0gLTQyNDAuMDI3LDQ5MzAuMjQ2IGEgMTA4LjMsMTA4LjMgMCAwIDAgLTM0LjUzNSwtMjMuMjgxIDEwNy45NzgsMTA3Ljk3OCAwIDAgMCAtNDIuMywtOC41NDMgMTA3Ljk3MSwxMDcuOTcxIDAgMCAwIC00Mi4zLDguNTQzIDEwOC4yNzksMTA4LjI3OSAwIDAgMCAtMzQuNTM1LDIzLjI4MSA5LjEsOS4xIDAgMCAwIDAsMTIuODc3IDkuMDc1LDkuMDc1IDAgMCAwIDYuNDM4LDIuNjY3IDkuMDc2LDkuMDc2IDAgMCAwIDYuNDM4LC0yLjY2NyA5MC4xNDksOTAuMTQ5IDAgMCAxIDI4Ljc1MiwtMTkuMzg4IDg5Ljg3Niw4OS44NzYgMCAwIDEgMzUuMiwtNy4xIDg5Ljg3LDg5Ljg3IDAgMCAxIDM1LjIsNy4xIDkwLjE3NCw5MC4xNzQgMCAwIDEgMjguNzUzLDE5LjM4OCA5LjEwNSw5LjEwNSAwIDAgMCAxMi44NzYsMCA5LjEwNiw5LjEwNiAwIDAgMCAwLC0xMi44NzcgeiBtIDAsMCINCiAgICAgICAgICAgICBkYXRhLW5hbWU9Iui3r+W+hCA1NDEiDQogICAgICAgICAgICAgaWQ9Iui3r+W+hF81NDEiDQogICAgICAgICAgICAgaW5rc2NhcGU6Y29ubmVjdG9yLWN1cnZhdHVyZT0iMCINCiAgICAgICAgICAgICBzdHlsZT0iZmlsbDojZmZmZmZmIiAvPg0KICAgICAgICA8L2c+DQogICAgICA8L2c+DQogICAgICA8dGV4dA0KICAgICAgICAgbGV0dGVyLXNwYWNpbmc9IjAuMDJlbSINCiAgICAgICAgIGZvbnQtd2VpZ2h0PSI1MDAiDQogICAgICAgICBmb250LXNpemU9IjYwIg0KICAgICAgICAgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTUzLDQ5MDQpIg0KICAgICAgICAgaWQ9IlVEUCINCiAgICAgICAgIHN0eWxlPSJmb250LXdlaWdodDo1MDA7Zm9udC1zaXplOjYwcHg7Zm9udC1mYW1pbHk6S296R29QcjZOLU1lZGl1bSwgJ0tvenVrYSBHb3RoaWMgUHI2Tic7bGV0dGVyLXNwYWNpbmc6MC4wMmVtO2ZpbGw6I2ZmZmZmZiI+DQogICAgICAgIDx0c3Bhbg0KICAgICAgICAgICBpZD0idHNwYW40OTc1Ig0KICAgICAgICAgICB5PSIwIg0KICAgICAgICAgICB4PSItNjAuODY5OTk5Ij5VRFA8L3RzcGFuPg0KICAgICAgPC90ZXh0Pg0KICAgIDwvZz4NCiAgPC9nPg0KPC9zdmc+DQo=");

//# sourceURL=webpack:///./src/image/block.svg?
},"./src/image/menu.svg":
/*!****************************!*\
  !*** ./src/image/menu.svg ***!
  \****************************/
/*! exports provided: default */function(module,__webpack_exports__,__webpack_require__){"use strict";__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+DQo8IS0tIENyZWF0ZWQgd2l0aCBJbmtzY2FwZSAoaHR0cDovL3d3dy5pbmtzY2FwZS5vcmcvKSAtLT4NCg0KPHN2Zw0KICAgeG1sbnM6ZGM9Imh0dHA6Ly9wdXJsLm9yZy9kYy9lbGVtZW50cy8xLjEvIg0KICAgeG1sbnM6Y2M9Imh0dHA6Ly9jcmVhdGl2ZWNvbW1vbnMub3JnL25zIyINCiAgIHhtbG5zOnJkZj0iaHR0cDovL3d3dy53My5vcmcvMTk5OS8wMi8yMi1yZGYtc3ludGF4LW5zIyINCiAgIHhtbG5zOnN2Zz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciDQogICB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciDQogICB4bWxuczpzb2RpcG9kaT0iaHR0cDovL3NvZGlwb2RpLnNvdXJjZWZvcmdlLm5ldC9EVEQvc29kaXBvZGktMC5kdGQiDQogICB4bWxuczppbmtzY2FwZT0iaHR0cDovL3d3dy5pbmtzY2FwZS5vcmcvbmFtZXNwYWNlcy9pbmtzY2FwZSINCiAgIHdpZHRoPSI0Mi4wNjY4NTNtbSINCiAgIGhlaWdodD0iNDguMTIzNTgxbW0iDQogICB2aWV3Qm94PSIwIDAgNDIuMDY2ODUzIDQ4LjEyMzU4MSINCiAgIHZlcnNpb249IjEuMSINCiAgIGlkPSJzdmc2Mzg5Ig0KICAgaW5rc2NhcGU6dmVyc2lvbj0iMC45Mi40ICg1ZGE2ODljMzEzLCAyMDE5LTAxLTE0KSINCiAgIHNvZGlwb2RpOmRvY25hbWU9InVkcC5zdmciPg0KICA8ZGVmcw0KICAgICBpZD0iZGVmczYzODMiIC8+DQogIDxzb2RpcG9kaTpuYW1lZHZpZXcNCiAgICAgaWQ9ImJhc2UiDQogICAgIHBhZ2Vjb2xvcj0iIzhCOTJFOCINCiAgICAgYm9yZGVyY29sb3I9IiM2NjY2NjYiDQogICAgIGJvcmRlcm9wYWNpdHk9IjEuMCINCiAgICAgaW5rc2NhcGU6cGFnZW9wYWNpdHk9IjAuMCINCiAgICAgaW5rc2NhcGU6cGFnZXNoYWRvdz0iMiINCiAgICAgaW5rc2NhcGU6em9vbT0iMC4zNSINCiAgICAgaW5rc2NhcGU6Y3g9IjIyLjM1MzU1OCINCiAgICAgaW5rc2NhcGU6Y3k9Ii03Ny42MjkxODIiDQogICAgIGlua3NjYXBlOmRvY3VtZW50LXVuaXRzPSJtbSINCiAgICAgaW5rc2NhcGU6Y3VycmVudC1sYXllcj0ibGF5ZXIxIg0KICAgICBzaG93Z3JpZD0iZmFsc2UiDQogICAgIGZpdC1tYXJnaW4tdG9wPSIwIg0KICAgICBmaXQtbWFyZ2luLWxlZnQ9IjAiDQogICAgIGZpdC1tYXJnaW4tcmlnaHQ9IjAiDQogICAgIGZpdC1tYXJnaW4tYm90dG9tPSIwIg0KICAgICBpbmtzY2FwZTp3aW5kb3ctd2lkdGg9IjE5MjAiDQogICAgIGlua3NjYXBlOndpbmRvdy1oZWlnaHQ9IjEwMTciDQogICAgIGlua3NjYXBlOndpbmRvdy14PSItOCINCiAgICAgaW5rc2NhcGU6d2luZG93LXk9Ii04Ig0KICAgICBpbmtzY2FwZTp3aW5kb3ctbWF4aW1pemVkPSIxIiAvPg0KICA8bWV0YWRhdGENCiAgICAgaWQ9Im1ldGFkYXRhNjM4NiI+DQogICAgPHJkZjpSREY+DQogICAgICA8Y2M6V29yaw0KICAgICAgICAgcmRmOmFib3V0PSIiPg0KICAgICAgICA8ZGM6Zm9ybWF0PmltYWdlL3N2Zyt4bWw8L2RjOmZvcm1hdD4NCiAgICAgICAgPGRjOnR5cGUNCiAgICAgICAgICAgcmRmOnJlc291cmNlPSJodHRwOi8vcHVybC5vcmcvZGMvZGNtaXR5cGUvU3RpbGxJbWFnZSIgLz4NCiAgICAgICAgPGRjOnRpdGxlPjwvZGM6dGl0bGU+DQogICAgICA8L2NjOldvcms+DQogICAgPC9yZGY6UkRGPg0KICA8L21ldGFkYXRhPg0KICA8Zw0KICAgICBpbmtzY2FwZTpsYWJlbD0iTGF5ZXIgMSINCiAgICAgaW5rc2NhcGU6Z3JvdXBtb2RlPSJsYXllciINCiAgICAgaWQ9ImxheWVyMSINCiAgICAgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTk5LjkxODk1NCwtODAuMTcwMzY1KSI+DQogICAgPGcNCiAgICAgICB0cmFuc2Zvcm09Im1hdHJpeCgwLjI2NDU4MzMzLDAsMCwwLjI2NDU4MzMzLDgwLjQzMTkwNSwtMTE2OS40NjMpIg0KICAgICAgIGRhdGEtbmFtZT0i57uEIDQwNCINCiAgICAgICBpZD0i57uEXzQwNCI+DQogICAgICA8Zw0KICAgICAgICAgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNDQ3MC4wMTgsLTE3NS4zOTgpIg0KICAgICAgICAgZGF0YS1uYW1lPSLnu4QgNDAzIg0KICAgICAgICAgaWQ9Iue7hF80MDMtNSI+DQogICAgICAgIDxwYXRoDQogICAgICAgICAgIGQ9Im0gLTQzMzMuNyw1MDAxLjIyNCBhIDE3LjA3MSwxNy4wNzEgMCAwIDAgMTcuMDcxLDE3LjA3IDE3LjA3MSwxNy4wNzEgMCAwIDAgMTcuMDcyLC0xNy4wNyAxNy4wNzIsMTcuMDcyIDAgMCAwIC0xNy4wNzIsLTE3LjA3MSAxNy4wNzIsMTcuMDcyIDAgMCAwIC0xNy4wNzEsMTcuMDcxIHogbSAwLDAiDQogICAgICAgICAgIGRhdGEtbmFtZT0i6Lev5b6EIDUzOSINCiAgICAgICAgICAgaWQ9Iui3r+W+hF81MzkiDQogICAgICAgICAgIGlua3NjYXBlOmNvbm5lY3Rvci1jdXJ2YXR1cmU9IjAiDQogICAgICAgICAgIHN0eWxlPSJmaWxsOiM4QjkyRTgiIC8+DQogICAgICAgIDxnDQogICAgICAgICAgIGRhdGEtbmFtZT0i57uEIDI4MCINCiAgICAgICAgICAgaWQ9Iue7hF8yODAiPg0KICAgICAgICAgIDxwYXRoDQogICAgICAgICAgICAgZD0ibSAtNDI4OS43NDcsNDk0Mi45MSBhIDY5LjIxNCw2OS4yMTQgMCAwIDAgLTI3LjExMiwtNS40NzYgNjkuMjE0LDY5LjIxNCAwIDAgMCAtMjcuMTEyLDUuNDc2IDY5LjQwNSw2OS40MDUgMCAwIDAgLTIyLjEzNSwxNC45MjIgOS4xLDkuMSAwIDAgMCAwLDEyLjg3NiA5LjEsOS4xIDAgMCAwIDEyLjg3NiwwIDUxLjI2Myw1MS4yNjMgMCAwIDEgMTYuMzUyLC0xMS4wMjYgNTEuMSw1MS4xIDAgMCAxIDIwLjAxOSwtNC4wMzkgNTEuMSw1MS4xIDAgMCAxIDIwLjAxOCw0LjAzOSA1MS4yNjcsNTEuMjY3IDAgMCAxIDE2LjM1MywxMS4wMjYgOS4wNzYsOS4wNzYgMCAwIDAgNi40MzgsMi42NjcgOS4wNzgsOS4wNzggMCAwIDAgNi40MzgsLTIuNjY3IDkuMSw5LjEgMCAwIDAgMCwtMTIuODc2IDY5LjQyOSw2OS40MjkgMCAwIDAgLTIyLjEzNSwtMTQuOTIyIHogbSAwLDAiDQogICAgICAgICAgICAgZGF0YS1uYW1lPSLot6/lvoQgNTQwIg0KICAgICAgICAgICAgIGlkPSLot6/lvoRfNTQwIg0KICAgICAgICAgICAgIGlua3NjYXBlOmNvbm5lY3Rvci1jdXJ2YXR1cmU9IjAiDQogICAgICAgICAgICAgc3R5bGU9ImZpbGw6IzhCOTJFOCIgLz4NCiAgICAgICAgICA8cGF0aA0KICAgICAgICAgICAgIGQ9Im0gLTQyNDAuMDI3LDQ5MzAuMjQ2IGEgMTA4LjMsMTA4LjMgMCAwIDAgLTM0LjUzNSwtMjMuMjgxIDEwNy45NzgsMTA3Ljk3OCAwIDAgMCAtNDIuMywtOC41NDMgMTA3Ljk3MSwxMDcuOTcxIDAgMCAwIC00Mi4zLDguNTQzIDEwOC4yNzksMTA4LjI3OSAwIDAgMCAtMzQuNTM1LDIzLjI4MSA5LjEsOS4xIDAgMCAwIDAsMTIuODc3IDkuMDc1LDkuMDc1IDAgMCAwIDYuNDM4LDIuNjY3IDkuMDc2LDkuMDc2IDAgMCAwIDYuNDM4LC0yLjY2NyA5MC4xNDksOTAuMTQ5IDAgMCAxIDI4Ljc1MiwtMTkuMzg4IDg5Ljg3Niw4OS44NzYgMCAwIDEgMzUuMiwtNy4xIDg5Ljg3LDg5Ljg3IDAgMCAxIDM1LjIsNy4xIDkwLjE3NCw5MC4xNzQgMCAwIDEgMjguNzUzLDE5LjM4OCA5LjEwNSw5LjEwNSAwIDAgMCAxMi44NzYsMCA5LjEwNiw5LjEwNiAwIDAgMCAwLC0xMi44NzcgeiBtIDAsMCINCiAgICAgICAgICAgICBkYXRhLW5hbWU9Iui3r+W+hCA1NDEiDQogICAgICAgICAgICAgaWQ9Iui3r+W+hF81NDEiDQogICAgICAgICAgICAgaW5rc2NhcGU6Y29ubmVjdG9yLWN1cnZhdHVyZT0iMCINCiAgICAgICAgICAgICBzdHlsZT0iZmlsbDojOEI5MkU4IiAvPg0KICAgICAgICA8L2c+DQogICAgICA8L2c+DQogICAgICA8dGV4dA0KICAgICAgICAgbGV0dGVyLXNwYWNpbmc9IjAuMDJlbSINCiAgICAgICAgIGZvbnQtd2VpZ2h0PSI1MDAiDQogICAgICAgICBmb250LXNpemU9IjYwIg0KICAgICAgICAgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTUzLDQ5MDQpIg0KICAgICAgICAgaWQ9IlVEUCINCiAgICAgICAgIHN0eWxlPSJmb250LXdlaWdodDo1MDA7Zm9udC1zaXplOjYwcHg7Zm9udC1mYW1pbHk6S296R29QcjZOLU1lZGl1bSwgJ0tvenVrYSBHb3RoaWMgUHI2Tic7bGV0dGVyLXNwYWNpbmc6MC4wMmVtO2ZpbGw6IzhCOTJFOCI+DQogICAgICAgIDx0c3Bhbg0KICAgICAgICAgICBpZD0idHNwYW40OTc1Ig0KICAgICAgICAgICB5PSIwIg0KICAgICAgICAgICB4PSItNjAuODY5OTk5Ij5VRFA8L3RzcGFuPg0KICAgICAgPC90ZXh0Pg0KICAgIDwvZz4NCiAgPC9nPg0KPC9zdmc+DQo=");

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

var ScratchUdpExtension = /*#__PURE__*/function () {
  function ScratchUdpExtension(runtime, extensionId) {
    (0, _classCallCheck2["default"])(this, ScratchUdpExtension);
    this.runtime = runtime; // 实时模式的执行方法

    this.onlineFuncs = new _onlineFunc["default"](runtime, extensionId);
  }

  (0, _createClass2["default"])(ScratchUdpExtension, [{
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
        name: 'UDP',
        menuIconURI: _menu["default"],
        blockIconURI: _block["default"],
        color1: "#8B92E8",
        color2: "#6E78E6",
        color3: "#3E46A7",
        blocks: [{
          opcode: 'udpWhenServerRecvMsg',
          blockType: _blockType["default"].HAT,
          isEdgeActivated: false,
          shouldRestartExistingThreads: false,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.udp.udpWhenServerRecvMsg',
            description: 'block msg for udpWhenServerRecvMsg',
            "default": 'when udp server recv [RMSGS]'
          }),
          arguments: {
            RMSGS: {
              type: _argumentType["default"].EVENTHEADINNER,
              name: 'VALUE',
              specialType: 'string',
              inputParams: {
                parent: 'udpWhenServerRecvMsg',
                block: "udp_ServerRecvedMsg_eventHeadInner_"
              }
            }
          }
        }, {
          opcode: 'udpSetServerPort',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.udp.udpSetServerPort',
            description: 'block msg for udpSetServerPort',
            "default": 'set udp server port [PORT]'
          }),
          arguments: {
            PORT: {
              type: _argumentType["default"].NUMBER,
              defaultValue: 8888
            }
          }
        }, {
          opcode: 'udpServerSendBroadcast',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.udp.udpServerSendBroadcast',
            description: 'block msg for udpServerSendBroadcast',
            "default": 'udp server send broadcast [MSGS]'
          }),
          arguments: {
            MSGS: {
              type: _argumentType["default"].STRING,
              defaultValue: 'hello,I am server'
            }
          }
        }, {
          opcode: 'udpWhenClientRecvMsg',
          blockType: _blockType["default"].HAT,
          isSpecialData: true,
          specialDataName: 'udp.udpWhenClientRecvMsg',
          isEdgeActivated: false,
          shouldRestartExistingThreads: false,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.udp.udpWhenClientRecvMsg',
            description: 'block msg for udpWhenClientRecvMsg',
            "default": 'when udp client recv [RMSGC]'
          }),
          arguments: {
            RMSGC: {
              type: _argumentType["default"].EVENTHEADINNER,
              name: 'VALUE',
              specialType: 'string',
              inputParams: {
                parent: 'udpWhenClientRecvMsg',
                block: "udp_ServerRecvedMsg_eventHeadInner_"
              }
            }
          }
        }, {
          opcode: 'udp_ServerRecvedMsg_eventHeadInner_',
          blockType: _blockType["default"].REPORTER,
          text: (0, _translation.formatMessage)({
            id: "gui.blocklyText.udp.ServerRecvedMsg",
            description: 'Label for the blocklyText of recvedServerMsg',
            "default": 'message'
          })
        }, {
          opcode: 'udpSetClientIpPort',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.udp.udpSetClientIpPort',
            description: 'block msg for udpSetClientIpPort',
            "default": 'set udp client IP [IPADDR] port [PORT]'
          }),
          arguments: {
            IPADDR: {
              type: _argumentType["default"].STRING,
              defaultValue: '192.168.4.1'
            },
            PORT: {
              type: _argumentType["default"].NUMBER,
              defaultValue: 8888
            }
          }
        }, {
          opcode: 'udpClientSendBroadcast',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.udp.udpClientSendBroadcast',
            description: 'block msg for udpClientSendBroadcast',
            "default": 'udp client send broadcast [MSGC]'
          }),
          arguments: {
            MSGC: {
              type: _argumentType["default"].STRING,
              defaultValue: 'hello,I am client'
            }
          }
        }],
        menus: {}
      };
    }
  }]);
  return ScratchUdpExtension;
}();

var _default = ScratchUdpExtension;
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

var _regenerator = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/regenerator */ "./node_modules/@babel/runtime/regenerator/index.js"));

var _asyncToGenerator2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/asyncToGenerator */ "./node_modules/@babel/runtime/helpers/asyncToGenerator.js"));

var _classCallCheck2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/classCallCheck */ "./node_modules/@babel/runtime/helpers/classCallCheck.js"));

var _createClass2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/createClass */ "./node_modules/@babel/runtime/helpers/createClass.js"));

var _translation = __webpack_require__(/*! ./translation */ "./src/translation/index.js");

var _config = _interopRequireDefault(__webpack_require__(/*! ../template/config.json */ "./template/config.json"));

var OnlineFunc = /*#__PURE__*/function () {
  function OnlineFunc(runtime, extensionId) {
    (0, _classCallCheck2["default"])(this, OnlineFunc);
    this.runtime = runtime;
    this.extensionId = extensionId;
    this.udp = new Udp(runtime);
  }

  (0, _createClass2["default"])(OnlineFunc, [{
    key: "udpWhenServerRecvMsg",
    value: function udpWhenServerRecvMsg(args, util) {
      util.initSpecialBlockParams();
      var str = this.udp.getServerMsg();

      if (str) {
        util.pushSpecialBlockParam('udpMsg', str);
        return true;
      } else {
        return false;
      }
    }
  }, {
    key: "udpSetServerPort",
    value: function udpSetServerPort(args, util) {
      var _this = this;

      return this.udp.setServerPort(args.PORT).then(function () {
        return "Local IP: ".concat(_this.udp.serverAddress);
      });
    }
  }, {
    key: "udpServerSendBroadcast",
    value: function udpServerSendBroadcast(args, util) {
      this.udp.serverSendMsg(args.MSGS);
    }
  }, {
    key: "udpWhenClientRecvMsg",
    value: function udpWhenClientRecvMsg(args, util) {
      util.initSpecialBlockParams();
      var str = this.udp.getClientMsg();

      if (str) {
        util.pushSpecialBlockParam('udpMsg', str);
        return true;
      } else {
        return false;
      }
    }
  }, {
    key: "udpSetClientIpPort",
    value: function udpSetClientIpPort(args, util) {
      return this.udp.clientConnectServer(args.IPADDR, args.PORT);
    }
  }, {
    key: "udpClientSendBroadcast",
    value: function udpClientSendBroadcast(args, util) {
      this.udp.clientSendMsg(args.MSGC);
    }
  }, {
    key: "udp_ServerRecvedMsg_eventHeadInner_",
    value: function udp_ServerRecvedMsg_eventHeadInner_(args, util) {
      var value = util.getSpecialBlockParam('udpMsg');

      if (value === null) {
        return 0;
      }

      return value;
    }
  }]);
  return OnlineFunc;
}();

var Udp = /*#__PURE__*/function () {
  function Udp(runtime) {
    (0, _classCallCheck2["default"])(this, Udp);
    this.runtime = runtime;
    this.serverPort = 0;
    this.clientPort = 0;
    this.clientIp = '';
    this.server = null;
    this.client = null;
    this.serverMsg = '';
    this.clientMsg = '';
    this.serverAddress = null;
  }

  (0, _createClass2["default"])(Udp, [{
    key: "closeSocket",
    value: function closeSocket(socket) {
      var _this2 = this;

      return new Promise(function (resolve, reject) {
        if (socket) {
          socket.removeAllListeners('close');
          socket.removeAllListeners('error');
          socket.removeAllListeners('listening');
          socket.removeAllListeners('message');
          socket.closeUdp(resolve);
          clearTimeout(_this2.msgTimer);
        } else {
          resolve();
        }
      });
    }
  }, {
    key: "setServerPort",
    value: function setServerPort(port) {
      var _this3 = this;

      return this.closeSocket(this.server).then( /*#__PURE__*/(0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee() {
        var ifaces;
        return _regenerator["default"].wrap(function _callee$(_context) {
          while (1) {
            switch (_context.prev = _context.next) {
              case 0:
                _this3.serverPort = port;
                _this3.server = _this3.runtime.createDgram();

                _this3.server.createSocket('udp4');

                _this3.server.on('close', function () {
                  if (_this3.server) {
                    _this3.server.removeAllListeners('close');

                    _this3.server.removeAllListeners('error');

                    _this3.server.removeAllListeners('listening');

                    _this3.server.removeAllListeners('message');

                    _this3.server = null;
                  }
                });

                _this3.server.on('error', function (err) {
                  console.log("udp server error: ", err);
                });

                _this3.server.on('listening', function () {});

                _this3.server.on('message', function (_ref2) {
                  var message = _ref2.message,
                      rinfo = _ref2.rinfo;
                  _this3.serverMsg = message.toString();

                  _this3.runtime.extensionStartHats("ext-".concat(_config["default"].author, "-").concat(_config["default"].id, "@").concat(_config["default"].version, "_udpWhenServerRecvMsg"));
                });

                _this3.serverAddress = null;
                _context.next = 10;
                return _this3.runtime.os.networkInterfaces();

              case 10:
                ifaces = _context.sent;
                Object.keys(ifaces).forEach(function (ifname) {
                  ifaces[ifname].forEach(function (iface) {
                    if ('IPv4' === iface.family && iface.internal === false && iface.address !== '127.0.0.1' && !_this3.serverAddress) {
                      _this3.serverAddress = iface.address;
                    }
                  });
                });

                _this3.server.bindPort({
                  port: port,
                  ip: _this3.serverAddress
                }, function () {
                  _this3.server.setBroadcast(true);
                });

              case 13:
              case "end":
                return _context.stop();
            }
          }
        }, _callee);
      })));
    }
  }, {
    key: "getServerMsg",
    value: function getServerMsg() {
      var ret = this.serverMsg || '';
      this.serverMsg = '';
      return ret;
    }
  }, {
    key: "serverSendMsg",
    value: function serverSendMsg(message) {
      if (this.server) {
        this.server.sendUdpMessage({
          message: message.toString(),
          offset: 0,
          length: message.length,
          address: "255.255.255.255",
          port: this.serverPort
        });
      }
    }
  }, {
    key: "clientConnectServer",
    value: function clientConnectServer(addr, port) {
      var _this4 = this;

      return this.closeSocket(this.client).then(function () {
        _this4.clientPort = port;
        _this4.clientIp = addr;
        _this4.client = _this4.runtime.createDgram();

        _this4.client.createSocket('udp4');

        _this4.client.on('close', function () {
          if (_this4.client) {
            _this4.client.removeAllListeners('close');

            _this4.client.removeAllListeners('error');

            _this4.client.removeAllListeners('listening');

            _this4.client.removeAllListeners('message');

            _this4.client = null;
          }
        });

        _this4.client.on('error', function (err) {
          _this4.clientMsg = "error";
        });

        _this4.client.on('listening', function () {});

        _this4.client.on('message', function (_ref3) {
          var message = _ref3.message,
              rinfo = _ref3.rinfo;

          if (rinfo.address && rinfo.address === _this4.clientIp) {
            _this4.clientMsg = message;

            _this4.runtime.extensionStartHats("ext-".concat(_config["default"].author, "-").concat(_config["default"].id, "@").concat(_config["default"].version, "_udpWhenClientRecvMsg"));
          }
        });

        _this4.client.bindPort({
          port: port
        });
      });
    }
  }, {
    key: "getClientMsg",
    value: function getClientMsg() {
      var ret = this.clientMsg || '';
      this.clientMsg = '';
      return ret;
    }
  }, {
    key: "getLatestClientMsg",
    value: function getLatestClientMsg() {
      var _this5 = this;

      var getMsg = function getMsg() {
        return new Promise(function (resolve, reject) {
          clearTimeout(_this5.msgTimer);
          _this5.msgTimer = setTimeout(function () {
            return resolve(getLatestClientMsg());
          }, 50);
        });
      };

      var getLatestClientMsg = /*#__PURE__*/function () {
        var _ref4 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee2() {
          var msg;
          return _regenerator["default"].wrap(function _callee2$(_context2) {
            while (1) {
              switch (_context2.prev = _context2.next) {
                case 0:
                  _this5.infoCount = _this5.infoCount || 0;
                  msg = _this5.clientMsg;

                  if (!msg) {
                    _context2.next = 8;
                    break;
                  }

                  _this5.infoCount = 0;
                  clearTimeout(_this5.msgTimer);
                  return _context2.abrupt("return", _this5.getClientMsg());

                case 8:
                  if (!(_this5.infoCount > 150)) {
                    _context2.next = 14;
                    break;
                  }

                  _this5.infoCount = 0;
                  clearTimeout(_this5.msgTimer);
                  return _context2.abrupt("return", "no replay");

                case 14:
                  _this5.infoCount++;
                  _context2.next = 17;
                  return getMsg();

                case 17:
                  return _context2.abrupt("return", _context2.sent);

                case 18:
                case "end":
                  return _context2.stop();
              }
            }
          }, _callee2);
        }));

        return function getLatestClientMsg() {
          return _ref4.apply(this, arguments);
        };
      }();

      return getLatestClientMsg();
    }
  }, {
    key: "clientSendMsg",
    value: function clientSendMsg(message) {
      message = message.toString();

      if (this.client) {
        this.client.sendUdpMessage({
          message: message,
          offset: 0,
          length: message.length,
          address: this.clientIp,
          port: this.clientPort
        });
      }
    }
  }]);
  return Udp;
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
    "gui.blocklyText.udp.udpWhenServerRecvMsg": "když UDP server přijme [RMSGS]",
    "gui.blocklyText.udp.udpSetServerPort": "nastavit port UDP serveru [PORT]",
    "gui.blocklyText.udp.udpServerSendBroadcast": "UDP server odešle zprávu [MSGS]",
    "gui.blocklyText.udp.udpWhenClientRecvMsg": "když UDP klient přijme [RMSGC]",
    "gui.blocklyText.udp.ServerRecvedMsg": "Broadcastová zpráva",
    "gui.blocklyText.udp.udpSetClientIpPort": "Připojit UDP klienta k IP adrese serveru [IPADDR], port [PORT]",
    "gui.blocklyText.udp.udpClientSendBroadcast": "UDP klient odešle zprávu [MSGC]"
  },
  "de": {
    "gui.blocklyText.udp.udpWhenServerRecvMsg": "wenn udp server recv [RMSGS]",
    "gui.blocklyText.udp.udpSetServerPort": "udp server port setzen [PORT]",
    "gui.blocklyText.udp.udpServerSendBroadcast": "udp server sendet broadcast [MSGS]",
    "gui.blocklyText.udp.udpWhenClientRecvMsg": "wenn udp client recv [RMSGC]",
    "gui.blocklyText.udp.ServerRecvedMsg": "Nachricht",
    "gui.blocklyText.udp.udpSetClientIpPort": "udp-Client IP [IPADDR] auf Port [PORT] setzen",
    "gui.blocklyText.udp.udpClientSendBroadcast": "udp-client sendet broadcast [MSGC]"
  },
  "el": {
    "gui.blocklyText.udp.udpWhenServerRecvMsg": "when udp server recv [RMSGS]",
    "gui.blocklyText.udp.udpSetServerPort": "set udp server port [PORT]",
    "gui.blocklyText.udp.udpServerSendBroadcast": "udp server send broadcast [MSGS]",
    "gui.blocklyText.udp.udpWhenClientRecvMsg": "when udp client recv [RMSGC]",
    "gui.blocklyText.udp.ServerRecvedMsg": "message",
    "gui.blocklyText.udp.udpSetClientIpPort": "set udp client IP [IPADDR] port [PORT]",
    "gui.blocklyText.udp.udpClientSendBroadcast": "udp client send broadcast [MSGC]"
  },
  "en": {
    "gui.blocklyText.udp.udpWhenServerRecvMsg": "when udp server recv [RMSGS]",
    "gui.blocklyText.udp.udpSetServerPort": "set udp server port [PORT]",
    "gui.blocklyText.udp.udpServerSendBroadcast": "UDP server sends message [MSGS]",
    "gui.blocklyText.udp.udpWhenClientRecvMsg": "when udp client recv [RMSGC]",
    "gui.blocklyText.udp.ServerRecvedMsg": "Broadcast Message",
    "gui.blocklyText.udp.udpSetClientIpPort": "Set UDP client to connect to server IP [IPADDR] port [PORT]",
    "gui.blocklyText.udp.udpClientSendBroadcast": "UDP client sends message [MSGC]"
  },
  "es-419": {
    "gui.blocklyText.udp.udpWhenServerRecvMsg": "when udp server recv [RMSGS]",
    "gui.blocklyText.udp.udpSetServerPort": "set udp server port [PORT]",
    "gui.blocklyText.udp.udpServerSendBroadcast": "udp server send broadcast [MSGS]",
    "gui.blocklyText.udp.udpWhenClientRecvMsg": "when udp client recv [RMSGC]",
    "gui.blocklyText.udp.ServerRecvedMsg": "message",
    "gui.blocklyText.udp.udpSetClientIpPort": "set udp client IP [IPADDR] port [PORT]",
    "gui.blocklyText.udp.udpClientSendBroadcast": "udp client send broadcast [MSGC]"
  },
  "fr": {
    "gui.blocklyText.udp.udpWhenServerRecvMsg": "when udp server recv [RMSGS]",
    "gui.blocklyText.udp.udpSetServerPort": "set udp server port [PORT]",
    "gui.blocklyText.udp.udpServerSendBroadcast": "udp server send broadcast [MSGS]",
    "gui.blocklyText.udp.udpWhenClientRecvMsg": "when udp client recv [RMSGC]",
    "gui.blocklyText.udp.ServerRecvedMsg": "message",
    "gui.blocklyText.udp.udpSetClientIpPort": "set udp client IP [IPADDR] port [PORT]",
    "gui.blocklyText.udp.udpClientSendBroadcast": "udp client send broadcast [MSGC]"
  },
  "ko": {
    "gui.blocklyText.udp.udpWhenServerRecvMsg": "when udp server recv [RMSGS]",
    "gui.blocklyText.udp.udpSetServerPort": "set udp server port [PORT]",
    "gui.blocklyText.udp.udpServerSendBroadcast": "udp server send broadcast [MSGS]",
    "gui.blocklyText.udp.udpWhenClientRecvMsg": "when udp client recv [RMSGC]",
    "gui.blocklyText.udp.ServerRecvedMsg": "message",
    "gui.blocklyText.udp.udpSetClientIpPort": "set udp client IP [IPADDR] port [PORT]",
    "gui.blocklyText.udp.udpClientSendBroadcast": "udp client send broadcast [MSGC]"
  },
  "hu": {
    "gui.blocklyText.udp.udpWhenServerRecvMsg": "when udp server recv [RMSGS]",
    "gui.blocklyText.udp.udpSetServerPort": "set udp server port [PORT]",
    "gui.blocklyText.udp.udpServerSendBroadcast": "udp server send broadcast [MSGS]",
    "gui.blocklyText.udp.udpWhenClientRecvMsg": "when udp client recv [RMSGC]",
    "gui.blocklyText.udp.ServerRecvedMsg": "message",
    "gui.blocklyText.udp.udpSetClientIpPort": "set udp client IP [IPADDR] port [PORT]",
    "gui.blocklyText.udp.udpClientSendBroadcast": "udp client send broadcast [MSGC]"
  },
  "ja": {
    "gui.blocklyText.udp.udpWhenServerRecvMsg": "when udp server recv [RMSGS]",
    "gui.blocklyText.udp.udpSetServerPort": "set udp server port [PORT]",
    "gui.blocklyText.udp.udpServerSendBroadcast": "udp server send broadcast [MSGS]",
    "gui.blocklyText.udp.udpWhenClientRecvMsg": "when udp client recv [RMSGC]",
    "gui.blocklyText.udp.ServerRecvedMsg": "message",
    "gui.blocklyText.udp.udpSetClientIpPort": "set udp client IP [IPADDR] port [PORT]",
    "gui.blocklyText.udp.udpClientSendBroadcast": "udp client send broadcast [MSGC]"
  },
  "th": {
    "gui.blocklyText.udp.udpWhenServerRecvMsg": "เมื่อUDPเซิร์ฟเวอร์ได้รับ [RMSGS]",
    "gui.blocklyText.udp.udpSetServerPort": "ตั้งค่าUDPพอร์ตเซิร์ฟเวอร์ [PORT]",
    "gui.blocklyText.udp.udpServerSendBroadcast": "UDPเซิร์ฟเวอร์ส่งข่างสาร [MSGS]",
    "gui.blocklyText.udp.udpWhenClientRecvMsg": "เมื่อUDPไคลเอ็นท์ได้รับ [RMSGC]",
    "gui.blocklyText.udp.ServerRecvedMsg": "ประกาศข่าวสาร",
    "gui.blocklyText.udp.udpSetClientIpPort": "ตั้งค่าUDP ไคลเอนต์IP [IPADDR] พอร์ต [PORT]",
    "gui.blocklyText.udp.udpClientSendBroadcast": "UPDไคลเอ็นท์ส่งข่าวสาร [MSGC]"
  },
  "pt": {
    "gui.blocklyText.udp.udpWhenServerRecvMsg": "Quando o servidor UDP recebe [RMSGS]",
    "gui.blocklyText.udp.udpSetServerPort": "Definir a porta do servidor UDP [PORT]",
    "gui.blocklyText.udp.udpServerSendBroadcast": "Servidor UDP enviar mensagem [MSGS]",
    "gui.blocklyText.udp.udpWhenClientRecvMsg": "Quando o cliente UDP recebe [RMSGC]",
    "gui.blocklyText.udp.ServerRecvedMsg": "mensagem",
    "gui.blocklyText.udp.udpSetClientIpPort": "Defina o cliente UDP para se conectar ao servidor IP [IPADDR] Porta [PORT]",
    "gui.blocklyText.udp.udpClientSendBroadcast": "Cliente UPD envia mensagem [MSGC]"
  },
  "pt-br": {
    "gui.blocklyText.udp.udpWhenServerRecvMsg": "quando o servidor UDP receber [RMSGS]",
    "gui.blocklyText.udp.udpSetServerPort": "definir porta do servidor UDP [PORT]",
    "gui.blocklyText.udp.udpServerSendBroadcast": "servidor UDP enviar broadcast [MSGS]",
    "gui.blocklyText.udp.udpWhenClientRecvMsg": "quando o cliente UDP receber [RMSGC]",
    "gui.blocklyText.udp.ServerRecvedMsg": "mensagem",
    "gui.blocklyText.udp.udpSetClientIpPort": "definir IP do cliente UDP [IPADDR] porta [PORT]",
    "gui.blocklyText.udp.udpClientSendBroadcast": "cliente UDP enviar broadcast [MSGC]"
  },
  "ro": {
    "gui.blocklyText.udp.udpWhenServerRecvMsg": "când serverul UDP primește [RMSGS]",
    "gui.blocklyText.udp.udpSetServerPort": "setează portul serverului UDP [PORT]",
    "gui.blocklyText.udp.udpServerSendBroadcast": "Serverul UDP trimite mesajul [MSGS]",
    "gui.blocklyText.udp.udpWhenClientRecvMsg": "când clientul UDP primește [RMSGC]",
    "gui.blocklyText.udp.ServerRecvedMsg": "Mesaj Broadcast",
    "gui.blocklyText.udp.udpSetClientIpPort": "Conectează clientul UDP la adresa IP a serverului [IPADDR], portul [PORT]",
    "gui.blocklyText.udp.udpClientSendBroadcast": "Clientul UDP trimite mesajul [MSGC]"
  },
  "uk": {
    "gui.blocklyText.udp.udpWhenServerRecvMsg": "коли UDP-сервер отримує [RMSGS]",
    "gui.blocklyText.udp.udpSetServerPort": "встановити порт UDP-сервера [PORT]",
    "gui.blocklyText.udp.udpServerSendBroadcast": "UDP-сервер надсилає повідомлення [MSGS]",
    "gui.blocklyText.udp.udpWhenClientRecvMsg": "коли UDP-клієнт отримує [RMSGC]",
    "gui.blocklyText.udp.ServerRecvedMsg": "Широкомовне повідомлення",
    "gui.blocklyText.udp.udpSetClientIpPort": "Підключити UDP-клієнт до IP-адреси сервера [IPADDR], порт [PORT]",
    "gui.blocklyText.udp.udpClientSendBroadcast": "UDP-клієнт надсилає повідомлення [MSGC]"
  },
  "zh-cn": {
    "gui.blocklyText.udp.udpWhenServerRecvMsg": "当UDP服务器收到 [RMSGS]",
    "gui.blocklyText.udp.udpSetServerPort": "设置UDP服务器端口 [PORT]",
    "gui.blocklyText.udp.udpServerSendBroadcast": "UDP服务器发送消息 [MSGS]",
    "gui.blocklyText.udp.udpWhenClientRecvMsg": "当UDP客户端收到 [RMSGC]",
    "gui.blocklyText.udp.ServerRecvedMsg": "广播消息",
    "gui.blocklyText.udp.udpSetClientIpPort": "设置UDP客户端连接到服务器IP [IPADDR] 端口 [PORT]",
    "gui.blocklyText.udp.udpClientSendBroadcast": "UDP客户端发送消息 [MSGC]"
  },
  "zh-tw": {
    "gui.blocklyText.udp.udpWhenServerRecvMsg": "當UDP服務器收到 [RMSGS]",
    "gui.blocklyText.udp.udpSetServerPort": "設置UDP服務器端口 [PORT]",
    "gui.blocklyText.udp.udpServerSendBroadcast": "UDP服務器發送消息 [MSGS]",
    "gui.blocklyText.udp.udpWhenClientRecvMsg": "當UDP客戶端收到 [RMSGC]",
    "gui.blocklyText.udp.ServerRecvedMsg": "廣播消息",
    "gui.blocklyText.udp.udpSetClientIpPort": "設置UDP客戶端連接到服務器IP [IPADDR] 端口 [PORT]",
    "gui.blocklyText.udp.udpClientSendBroadcast": "UPD客戶端發送消息 [MSGC]"
  }
};
exports["default"] = _default;

//# sourceURL=webpack:///./src/translation/locales/index.js?
},"./template/config.json":
/*!******************************!*\
  !*** ./template/config.json ***!
  \******************************/
/*! exports provided: id, version, name, description, cover, author, feature, isSupportStage, compatibilityId, default */function(module){module.exports = JSON.parse("{\"id\":\"udp\",\"version\":\"0.0.2\",\"name\":{\"zh-cn\":\"UDP\",\"en\":\"UDP broadcast\"},\"description\":{\"zh-cn\":\"让设备与设备通过UDP通信\",\"en\":\"Let devices and devices in the local area network realize multi-machine broadcast communication through UDP protocol\"},\"cover\":\"_images/udp.jpg\",\"author\":\"DFRobot\",\"feature\":[\"internetService\"],\"isSupportStage\":true,\"compatibilityId\":\"udp\"}");

//# sourceURL=webpack:///./template/config.json?
}});
const value=module.exports;Ctor=value.default||value;if(typeof Ctor!=='function')throw new Error('WEB_PACKAGE_EXPORT_NOT_CONSTRUCTOR');loaded=true;}
return new Ctor(runtime,instanceId);},dispose(){disposed=true;Ctor=undefined;}};}
