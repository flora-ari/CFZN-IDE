// Fixed source 2fbfb5d50232dfcef91723c980401451f89e2e70c292cd50b922f6441250cd69; bootstrap is explicit, never module-import work.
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
  CAMERALIST: 'cameralist_menu',
  MICPHONELIST: 'micphonelist_menu',
  BLOCK_ASSET: 'block_asset'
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
  REPORTER: 'reporter',
  SUBMENU: 'submenu'
};
module.exports = BlockType;

//# sourceURL=webpack:///./src/extension-support/block-type.js?
},"./src/image/blockIcon.svg":
/*!*********************************!*\
  !*** ./src/image/blockIcon.svg ***!
  \*********************************/
/*! exports provided: default */function(module,__webpack_exports__,__webpack_require__){"use strict";__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiBmaWxsPSJub25lIiB2ZXJzaW9uPSIxLjEiIHdpZHRoPSIxNi4yNSIgaGVpZ2h0PSIxNy41IiB2aWV3Qm94PSIwIDAgMTYuMjUgMTcuNSI+PGc+PHBhdGggZD0iTTE1LjE5NDMxMSw1LjAxMjMxNjJMOC42OTQ3MzU1LDguNzQ3MDMzMUw4LjY5NDczNTUsMTYuMTA4ODczQzguNjk0NzM1NSwxNi4xMDg4NzMsMTIuNzcxNzQyLDEzLjY2Nzg4OSwxMi45ODA1MTYsMTMuNTQ5OTIzQzEzLjE4MTQxMiwxMy40MzU4NDYsMTMuNDUzMjEzLDEzLjU2Mjg4NywxMy40OTkxNjksMTMuODYxMDQxQzEzLjUwMTc5NiwxMy44NzQwMDUsMTMuNTI1NDMsMTMuOTQ5MTkyLDEzLjUyNTQzLDEzLjk2MjE1NEMxMy41NTMwMDQsMTQuMjg0OTQsMTMuNTEyMjk5LDE0LjQzNjYwOSwxMy4yOTk1ODUsMTQuNTU5NzYxTDguMzgwOTE3NSwxNy40NDQwODhDOC4yNTYxNzg5LDE3LjUwNjMxMSw4LjA5MjA0NzcsMTcuNTQxMzEzLDcuODI5NDM5MiwxNy40MTI5NzVDNy43MDA3NjA4LDE3LjM1NTkzOCwwLjIxMjQ2MDc0LDEyLjg4ODc5NiwwLjIxMjQ2MDc0LDEyLjg4ODc5NkMwLjA4Mjk3NDMzLDEyLjgwOTksMC4wMDM2Mjk0NzU2LDEyLjY3MDg1OCwwLjAwMjM3MzQwMzIsMTIuNTIwNjM5TDAuMDAyMzczNDAzMiw0LjQ1ODc4NDZDMC4wMDIzNzM0MDMyLDQuNDE0NzEsLTAuMDQwOTU3MDU2LDQuMDA2MzY2NywwLjI0MjY2MDcsMy44MjIyODgzTDcuODk2NDAzMywwLjA0NjA4ODM4M0M4LjAxOTQwNjMsLTAuMDE1MzYyNzk1LDguMTY0Njg3MiwtMC4wMTUzNjI3OTUsOC4yODc2OTExLDAuMDQ2MDg4MzgzTDE1Ljk0MDEyMSwzLjgyMzU4NDZDMTYuMTEwODE3LDMuOTA5MTQyLDE2LjI1MzkzOSw0LjA4Mjg1MDUsMTYuMjQwODA4LDQuMjQ2MTg3MkMxNi4yNDY4NDMsNC4yNzc4MTc3LDE2LjI0OTkyLDQuMzA5OTI4OSwxNi4yNSw0LjM0MjExNTRMMTYuMjUsMTIuMDg3NjY3QzE2LjI1LDEyLjM3NDE1NCwxNi4wMTM2NTEsMTIuNjA2MTk3LDE1LjcyMzQ2OCwxMi42MDYxOTdMMTUuNzIyMTU2LDEyLjYwNjE5N0MxNS40MzExNDgsMTIuNjA2MiwxNS4xOTUwMzYsMTIuMzczNjc0LDE1LjE5NDMxMSwxMi4wODYzN0wxNS4xOTQzMTEsNS4wMTIzMTYyWk03LjUwNzc0MTksMTYuMDIwNzIxTDcuNTA3NzQxOSw4Ljc0OTYyNjJMMS4xNDczNDg4LDUuMTQzMjQ1N0wxLjE0NzM0ODgsMTIuMTkxMzczTDcuNTA3NzQxOSwxNi4wMjIwMThMNy41MDc3NDE5LDE2LjAyMDcyMVpNMi4wMzc1OTM4LDQuMTg2NTU1OUw4LjA5MDczNDUsNy41NzM4NTc4TDE0LjE0MTI1LDQuMTg2NTU1OUw4LjA4OTQyMDMsMS4yMDI0MTE4TDIuMDM3NTkzOCw0LjE4NjU1NTlaIiBmaWxsPSIjZmZmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMSIgc3R5bGU9Im1peC1ibGVuZC1tb2RlOnBhc3N0aHJvdWdoIi8+PC9nPjwvc3ZnPg==");

//# sourceURL=webpack:///./src/image/blockIcon.svg?
},"./src/image/menuIcon.svg":
/*!********************************!*\
  !*** ./src/image/menuIcon.svg ***!
  \********************************/
/*! exports provided: default */function(module,__webpack_exports__,__webpack_require__){"use strict";__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiBmaWxsPSJub25lIiB2ZXJzaW9uPSIxLjEiIHdpZHRoPSIxNi4yNSIgaGVpZ2h0PSIxNy41IiB2aWV3Qm94PSIwIDAgMTYuMjUgMTcuNSI+PGc+PHBhdGggZD0iTTE1LjE5NDMxMSw1LjAxMjMxNjJMOC42OTQ3MzU1LDguNzQ3MDMzMUw4LjY5NDczNTUsMTYuMTA4ODczQzguNjk0NzM1NSwxNi4xMDg4NzMsMTIuNzcxNzQyLDEzLjY2Nzg4OSwxMi45ODA1MTYsMTMuNTQ5OTIzQzEzLjE4MTQxMiwxMy40MzU4NDYsMTMuNDUzMjEzLDEzLjU2Mjg4NywxMy40OTkxNjksMTMuODYxMDQxQzEzLjUwMTc5NiwxMy44NzQwMDUsMTMuNTI1NDMsMTMuOTQ5MTkyLDEzLjUyNTQzLDEzLjk2MjE1NEMxMy41NTMwMDQsMTQuMjg0OTQsMTMuNTEyMjk5LDE0LjQzNjYwOSwxMy4yOTk1ODUsMTQuNTU5NzYxTDguMzgwOTE3NSwxNy40NDQwODhDOC4yNTYxNzg5LDE3LjUwNjMxMSw4LjA5MjA0NzcsMTcuNTQxMzEzLDcuODI5NDM5MiwxNy40MTI5NzVDNy43MDA3NjA4LDE3LjM1NTkzOCwwLjIxMjQ2MDc0LDEyLjg4ODc5NiwwLjIxMjQ2MDc0LDEyLjg4ODc5NkMwLjA4Mjk3NDMzLDEyLjgwOTksMC4wMDM2Mjk0NzU2LDEyLjY3MDg1OCwwLjAwMjM3MzQwMzIsMTIuNTIwNjM5TDAuMDAyMzczNDAzMiw0LjQ1ODc4NDZDMC4wMDIzNzM0MDMyLDQuNDE0NzEsLTAuMDQwOTU3MDU2LDQuMDA2MzY2NywwLjI0MjY2MDcsMy44MjIyODgzTDcuODk2NDAzMywwLjA0NjA4ODM4M0M4LjAxOTQwNjMsLTAuMDE1MzYyNzk1LDguMTY0Njg3MiwtMC4wMTUzNjI3OTUsOC4yODc2OTExLDAuMDQ2MDg4MzgzTDE1Ljk0MDEyMSwzLjgyMzU4NDZDMTYuMTEwODE3LDMuOTA5MTQyLDE2LjI1MzkzOSw0LjA4Mjg1MDUsMTYuMjQwODA4LDQuMjQ2MTg3MkMxNi4yNDY4NDMsNC4yNzc4MTc3LDE2LjI0OTkyLDQuMzA5OTI4OSwxNi4yNSw0LjM0MjExNTRMMTYuMjUsMTIuMDg3NjY3QzE2LjI1LDEyLjM3NDE1NCwxNi4wMTM2NTEsMTIuNjA2MTk3LDE1LjcyMzQ2OCwxMi42MDYxOTdMMTUuNzIyMTU2LDEyLjYwNjE5N0MxNS40MzExNDgsMTIuNjA2MiwxNS4xOTUwMzYsMTIuMzczNjc0LDE1LjE5NDMxMSwxMi4wODYzN0wxNS4xOTQzMTEsNS4wMTIzMTYyWk03LjUwNzc0MTksMTYuMDIwNzIxTDcuNTA3NzQxOSw4Ljc0OTYyNjJMMS4xNDczNDg4LDUuMTQzMjQ1N0wxLjE0NzM0ODgsMTIuMTkxMzczTDcuNTA3NzQxOSwxNi4wMjIwMThMNy41MDc3NDE5LDE2LjAyMDcyMVpNMi4wMzc1OTM4LDQuMTg2NTU1OUw4LjA5MDczNDUsNy41NzM4NTc4TDE0LjE0MTI1LDQuMTg2NTU1OUw4LjA4OTQyMDMsMS4yMDI0MTE4TDIuMDM3NTkzOCw0LjE4NjU1NTlaIiBmaWxsPSIjM2Y3ZWUxIiBmaWxsLW9wYWNpdHk9IjEiIHN0eWxlPSJtaXgtYmxlbmQtbW9kZTpwYXNzdGhyb3VnaCIvPjwvZz48L3N2Zz4=");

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
exports["default"] = exports.PreviewState = void 0;

var _classCallCheck2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/classCallCheck */ "./node_modules/@babel/runtime/helpers/classCallCheck.js"));

var _createClass2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/createClass */ "./node_modules/@babel/runtime/helpers/createClass.js"));

var _argumentType = _interopRequireDefault(__webpack_require__(/*! ./extension-support/argument-type */ "./src/extension-support/argument-type.js"));

var _blockType = _interopRequireDefault(__webpack_require__(/*! ./extension-support/block-type */ "./src/extension-support/block-type.js"));

var _onlineFunc = _interopRequireDefault(__webpack_require__(/*! ./onlineFunc */ "./src/onlineFunc.js"));

var _translation = __webpack_require__(/*! ./translation */ "./src/translation/index.js");

var _locales = _interopRequireDefault(__webpack_require__(/*! ./translation/locales */ "./src/translation/locales/index.js"));

var _menuIcon = _interopRequireDefault(__webpack_require__(/*! ./image/menuIcon.svg */ "./src/image/menuIcon.svg"));

var _blockIcon = _interopRequireDefault(__webpack_require__(/*! ./image/blockIcon.svg */ "./src/image/blockIcon.svg"));

var VideoState = {
  OFF: 'off',
  ON: 'on',
  ON_FLIPPED: 'onFlipped'
};
var AudioState = {
  OFF: 'off',
  ON: 'on'
};
var PreviewState = {
  MODAL: 'modal',
  STAGE: 'stage'
};
exports.PreviewState = PreviewState;

var ModelInference = /*#__PURE__*/function () {
  function ModelInference(runtime, extensionId) {
    (0, _classCallCheck2["default"])(this, ModelInference);
    this.runtime = runtime; // 实时模式的执行方法

    this.onlineFuncs = new _onlineFunc["default"](runtime, extensionId); // 初始化多语言数据并同步当前语言

    (0, _translation.setLocaleData)(_locales["default"]);

    if (this.runtime && this.runtime.getLocale) {
      (0, _translation.setLocale)(this.runtime.getLocale());
    }
  }

  (0, _createClass2["default"])(ModelInference, [{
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
        name: (0, _translation.formatMessage)({
          id: 'modelInference.name',
          "default": 'Model Inference'
        }),
        blockIconURI: _blockIcon["default"],
        menuIconURI: _menuIcon["default"],
        blockIconWidth: 50,
        blockIconHeight: 40,
        color1: "#3f7ee1",
        color2: "#1d5fcb",
        color3: "#cfe2fa",
        blocks: [////////////////////////////// 定义二级菜单///////////////////////////////
        {
          blockType: _blockType["default"].SUBMENU,
          id: 'classification',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.submenu.classification',
            "default": 'Image Classification'
          })
        }, {
          blockType: _blockType["default"].SUBMENU,
          id: 'detection',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.submenu.detection',
            "default": 'Object Detection'
          })
        }, {
          blockType: _blockType["default"].SUBMENU,
          id: 'segmentation',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.submenu.segmentation',
            "default": 'Image Segmentation'
          })
        }, {
          blockType: _blockType["default"].SUBMENU,
          id: 'audio',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.submenu.audio',
            "default": 'Audio Classification'
          })
        }, {
          blockType: _blockType["default"].SUBMENU,
          id: 'text',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.submenu.text',
            "default": 'Text Classification'
          })
        }, {
          blockType: _blockType["default"].SUBMENU,
          id: 'pose',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.submenu.pose',
            "default": 'Pose Classification'
          })
        }, {
          blockType: _blockType["default"].SUBMENU,
          id: 'gesture',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.submenu.gesture',
            "default": 'Gesture Classification'
          })
        }, ////////////////////////////// 主程序///////////////////////////////
        {
          opcode: 'turnVideoState',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.turnVideoState',
            "default": 'Turn camera [VIDEO_STATE]'
          }),
          arguments: {
            VIDEO_STATE: {
              type: _argumentType["default"].STRING,
              menu: "videoToggle",
              defaultValue: VideoState.ON
            }
          }
        }, {
          opcode: 'cameraToggle',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.cameraToggle',
            "default": 'Toggle camera [CAMERA_LIST]'
          }),
          arguments: {
            CAMERA_LIST: {
              type: _argumentType["default"].CAMERALIST,
              inputParams: {
                color1: "#3f7ee1",
                color2: "#1d5fcb",
                color3: "#cfe2fa"
              }
            }
          }
        }, {
          opcode: 'toggleWebRtcVideo',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.toggleWebRtcVideo',
            "default": '[VIDEO_STATE] WebRTC stream IP address [IP_ADDRESS]'
          }),
          arguments: {
            VIDEO_STATE: {
              type: _argumentType["default"].STRING,
              menu: "audioToggle",
              defaultValue: AudioState.ON
            },
            IP_ADDRESS: {
              type: _argumentType["default"].STRING,
              defaultValue: '192.168.88.1'
            }
          }
        }, {
          opcode: 'toggleModalOrStage',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.toggleModalOrStage',
            "default": 'use [PREVIEW_MODE] show camera preview'
          }),
          arguments: {
            PREVIEW_MODE: {
              type: _argumentType["default"].STRING,
              menu: "previewMode",
              defaultValue: PreviewState.MODAL
            }
          }
        }, {
          opcode: 'setVideoTransparency',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.setTransparent',
            "default": 'Set video transparency to [TRANSPARENCY]'
          }),
          arguments: {
            TRANSPARENCY: {
              type: _argumentType["default"].NUMBER,
              defaultValue: 50
            }
          }
        }, {
          opcode: 'toggleShowInferenceResult',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.toggleShowInference',
            "default": '[SHOW_STATE] inference result'
          }),
          arguments: {
            SHOW_STATE: {
              type: _argumentType["default"].STRING,
              menu: "audioToggle",
              defaultValue: AudioState.ON
            }
          }
        }, {
          opcode: 'saveCameraImgToLocal',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.saveCameraImgToLocal',
            "default": 'The computer camera take photo and save to local folder [LOCAL_FOLDER]'
          }),
          arguments: {
            LOCAL_FOLDER: {
              type: _argumentType["default"].DIRSETTINGS,
              inputParams: {
                color1: "#3f7ee1",
                color2: "#1d5fcb",
                color3: "#cfe2fa"
              }
            }
          }
        }, {
          opcode: 'classifyInit',
          blockType: _blockType["default"].COMMAND,
          submenuId: 'classification',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.classifyInit',
            "default": 'Init image classification'
          })
        }, // {
        //     opcode: 'classifySetModelInputSize',
        //     blockType: BlockType.COMMAND,
        //     submenuId: 'classification',
        //     text: formatMessage({
        //         id: 'modelInference.block.classifySetModelInputSize',
        //         default: 'Set classification model input size [MODEL_INPUT_SIZE]'
        //     }),
        //     arguments: {
        //         MODEL_INPUT_SIZE: {
        //             type: ArgumentType.NUMBER,
        //             defaultValue: 224
        //         },
        //     },
        // },
        {
          opcode: 'classifyLoadModel',
          blockType: _blockType["default"].COMMAND,
          submenuId: 'classification',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.classifyLoadModel',
            "default": 'Load image classification model from [MODEL_FILE]'
          }),
          arguments: {
            MODEL_FILE: {
              type: _argumentType["default"].BLOCK_ASSET,
              defaultValue: '',
              inputParams: {
                color1: "#3f7ee1",
                color2: "#1d5fcb",
                color3: "#cfe2fa"
              }
            }
          }
        }, {
          opcode: 'classifyUseCameraInference',
          blockType: _blockType["default"].COMMAND,
          submenuId: 'classification',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.classifyUseCameraInference',
            "default": 'Start image classification by camera'
          })
        }, {
          opcode: 'classifyStopCameraInference',
          blockType: _blockType["default"].COMMAND,
          submenuId: 'classification',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.classifyStopCameraInference',
            "default": 'Stop image classification inference'
          })
        }, {
          opcode: 'classifyInferenceImage',
          blockType: _blockType["default"].COMMAND,
          submenuId: 'classification',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.classifyInferenceImage',
            "default": 'Classify use image [IMAGE] to inference once'
          }),
          arguments: {
            IMAGE: {
              type: _argumentType["default"].BLOCK_ASSET,
              defaultValue: '',
              inputParams: {
                color1: "#3f7ee1",
                color2: "#1d5fcb",
                color3: "#cfe2fa"
              }
            }
          }
        }, {
          opcode: 'classifyGetConfidenceByIndex',
          blockType: _blockType["default"].REPORTER,
          submenuId: 'classification',
          // checkboxInFlyout: true,
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.classifyGetConfidenceByIndex',
            "default": 'Confidence of image class #[INDEX]'
          }),
          arguments: {
            INDEX: {
              type: _argumentType["default"].NUMBER,
              defaultValue: 0
            }
          }
        }, {
          opcode: 'classifyGetMaxConfidenceTag',
          blockType: _blockType["default"].REPORTER,
          checkboxInFlyout: true,
          submenuId: 'classification',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.classifyGetMaxConfidenceTag',
            "default": 'Top confidence class'
          }),
          arguments: {
            INDEX: {
              type: _argumentType["default"].NUMBER,
              defaultValue: 0
            }
          }
        }, {
          opcode: 'classifyGetMaxConfidenceTagIndex',
          blockType: _blockType["default"].REPORTER,
          checkboxInFlyout: true,
          submenuId: 'classification',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.classifyGetMaxConfidenceTagIndex',
            "default": 'Top confidence class id'
          })
        }, {
          opcode: 'classifyClearResult',
          blockType: _blockType["default"].COMMAND,
          submenuId: 'classification',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.classifyClearResult',
            "default": 'Clear classification results'
          })
        }, ////////////////////////////// 手势分类///////////////////////////////
        {
          opcode: 'gestureInit',
          blockType: _blockType["default"].COMMAND,
          submenuId: 'gesture',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.gestureInit',
            "default": 'Init gesture classification'
          })
        }, {
          opcode: 'gestureLoadModel',
          blockType: _blockType["default"].COMMAND,
          submenuId: 'gesture',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.gestureLoadModel',
            "default": 'Load gesture model from [MODEL_FILE]'
          }),
          arguments: {
            MODEL_FILE: {
              type: _argumentType["default"].BLOCK_ASSET,
              defaultValue: '',
              inputParams: {
                color1: "#3f7ee1",
                color2: "#1d5fcb",
                color3: "#cfe2fa"
              }
            }
          }
        }, {
          opcode: 'gestureUseCameraInference',
          blockType: _blockType["default"].COMMAND,
          submenuId: 'gesture',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.gestureUseCameraInference',
            "default": 'Start gesture classification by camera'
          })
        }, {
          opcode: 'gestureStopCameraInference',
          blockType: _blockType["default"].COMMAND,
          submenuId: 'gesture',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.gestureStopCameraInference',
            "default": 'Stop gesture classification inference'
          })
        }, {
          opcode: 'gestureInferenceImage',
          blockType: _blockType["default"].COMMAND,
          submenuId: 'gesture',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.gestureInferenceImage',
            "default": 'Classify gesture in image [IMAGE]'
          }),
          arguments: {
            IMAGE: {
              type: _argumentType["default"].BLOCK_ASSET,
              defaultValue: '',
              inputParams: {
                color1: "#3f7ee1",
                color2: "#1d5fcb",
                color3: "#cfe2fa"
              }
            }
          }
        }, {
          opcode: 'gestureGetConfidenceByIndex',
          blockType: _blockType["default"].REPORTER,
          submenuId: 'gesture',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.gestureGetConfidenceByIndex',
            "default": 'Gesture confidence for ID [INDEX]'
          }),
          arguments: {
            INDEX: {
              type: _argumentType["default"].NUMBER,
              defaultValue: 0
            }
          }
        }, {
          opcode: 'gestureGetMaxConfidenceTag',
          blockType: _blockType["default"].REPORTER,
          submenuId: 'gesture',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.gestureGetMaxConfidenceTag',
            "default": 'Top confidence gesture'
          }),
          checkboxInFlyout: true
        }, {
          opcode: 'gestureGetMaxConfidenceTagIndex',
          blockType: _blockType["default"].REPORTER,
          submenuId: 'gesture',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.gestureGetMaxConfidenceTagIndex',
            "default": 'Top confidence gesture ID'
          }),
          checkboxInFlyout: true
        }, {
          opcode: 'gestureClearResult',
          blockType: _blockType["default"].COMMAND,
          submenuId: 'gesture',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.gestureClearResult',
            "default": 'Clear gesture classification results'
          })
        }, ////////////////////////////// 姿态分类///////////////////////////////
        {
          opcode: 'poseInit',
          blockType: _blockType["default"].COMMAND,
          submenuId: 'pose',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.poseInit',
            "default": 'Init pose classification'
          })
        }, {
          opcode: 'poseLoadModel',
          blockType: _blockType["default"].COMMAND,
          submenuId: 'pose',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.poseLoadModel',
            "default": 'Load pose classification model from [MODEL_FILE]'
          }),
          arguments: {
            MODEL_FILE: {
              type: _argumentType["default"].BLOCK_ASSET,
              defaultValue: '',
              inputParams: {
                color1: "#3f7ee1",
                color2: "#1d5fcb",
                color3: "#cfe2fa"
              }
            }
          }
        }, {
          opcode: 'poseUseCameraInference',
          blockType: _blockType["default"].COMMAND,
          submenuId: 'pose',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.poseUseCameraInference',
            "default": 'Start pose classification by camera'
          })
        }, {
          opcode: 'poseStopCameraInference',
          blockType: _blockType["default"].COMMAND,
          submenuId: 'pose',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.poseStopCameraInference',
            "default": 'Stop pose classification inference'
          })
        }, {
          opcode: 'poseInferenceImage',
          blockType: _blockType["default"].COMMAND,
          submenuId: 'pose',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.poseInferenceImage',
            "default": 'Pose use image [IMAGE] to inference once'
          }),
          arguments: {
            IMAGE: {
              type: _argumentType["default"].BLOCK_ASSET,
              defaultValue: '',
              inputParams: {
                color1: "#3f7ee1",
                color2: "#1d5fcb",
                color3: "#cfe2fa"
              }
            }
          }
        }, {
          opcode: 'poseGetConfidenceByIndex',
          blockType: _blockType["default"].REPORTER,
          // checkboxInFlyout: true,
          submenuId: 'pose',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.poseGetConfidenceByIndex',
            "default": 'Confidence of pose class #[INDEX]'
          }),
          arguments: {
            INDEX: {
              type: _argumentType["default"].NUMBER,
              defaultValue: 0
            }
          }
        }, {
          opcode: 'poseGetMaxConfidenceTag',
          blockType: _blockType["default"].REPORTER,
          checkboxInFlyout: true,
          submenuId: 'pose',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.poseGetMaxConfidenceTag',
            "default": 'Top confidence pose class'
          })
        }, {
          opcode: 'poseGetMaxConfidenceTagIndex',
          blockType: _blockType["default"].REPORTER,
          checkboxInFlyout: true,
          submenuId: 'pose',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.poseGetMaxConfidenceTagIndex',
            "default": 'Top confidence pose class id'
          })
        }, {
          opcode: 'poseClearResult',
          blockType: _blockType["default"].COMMAND,
          submenuId: 'pose',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.poseClearResult',
            "default": 'Clear pose classification results'
          })
        }, ////////////////////////////// 文本///////////////////////////////
        {
          opcode: 'textInit',
          blockType: _blockType["default"].COMMAND,
          submenuId: 'text',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.textInit',
            "default": 'Init text classification'
          })
        }, {
          opcode: 'textLoadModel',
          blockType: _blockType["default"].COMMAND,
          submenuId: 'text',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.textLoadModel',
            "default": 'Load text classification model from [MODEL_FILE]'
          }),
          arguments: {
            MODEL_FILE: {
              type: _argumentType["default"].BLOCK_ASSET,
              defaultValue: '',
              inputParams: {
                color1: "#3f7ee1",
                color2: "#1d5fcb",
                color3: "#cfe2fa"
              }
            }
          }
        }, {
          opcode: 'textInferenceText',
          blockType: _blockType["default"].COMMAND,
          submenuId: 'text',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.textInferenceText',
            "default": 'Classify text [INFERENCETEXT]'
          }),
          arguments: {
            INFERENCETEXT: {
              type: _argumentType["default"].STRING,
              defaultValue: (0, _translation.formatMessage)({
                id: 'modelInference.default.sampleText',
                "default": 'hello'
              })
            }
          }
        }, {
          opcode: 'textGetConfidenceByIndex',
          blockType: _blockType["default"].REPORTER,
          // checkboxInFlyout: true,
          submenuId: 'text',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.textGetConfidenceByIndex',
            "default": 'Confidence of text class #[INDEX]'
          }),
          arguments: {
            INDEX: {
              type: _argumentType["default"].NUMBER,
              defaultValue: 0
            }
          }
        }, {
          opcode: 'textGetMaxConfidenceTag',
          blockType: _blockType["default"].REPORTER,
          checkboxInFlyout: true,
          submenuId: 'text',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.textGetMaxConfidenceTag',
            "default": 'Top confidence text class'
          })
        }, {
          opcode: 'textGetMaxConfidenceTagIndex',
          blockType: _blockType["default"].REPORTER,
          checkboxInFlyout: true,
          submenuId: 'text',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.textGetMaxConfidenceTagIndex',
            "default": 'Top confidence text class id'
          })
        }, {
          opcode: 'textClearResult',
          blockType: _blockType["default"].COMMAND,
          submenuId: 'text',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.textClearResult',
            "default": 'Clear text classification results'
          })
        }, ////////////////////////////// 音频 ///////////////////////////////
        {
          opcode: 'audioInit',
          blockType: _blockType["default"].COMMAND,
          submenuId: 'audio',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.audioInit',
            "default": 'Init audio classification'
          })
        }, // 语音识别暂不需要[打卡/关闭]、[切换]麦克风功能
        // {
        //     opcode: 'turnAudioState',
        //     blockType: BlockType.COMMAND,
        //     submenuId: 'audio',
        //     text: formatMessage({
        //         id: 'modelInference.block.turnAudioState',
        //         default: 'Turn audio [AUDIO_STATE]'
        //     }),
        //     arguments: {
        //         AUDIO_STATE: {
        //             type: ArgumentType.STRING,
        //             menu: "audioToggle",
        //             defaultValue: AudioState.ON
        //         }
        //     },
        // },
        // {
        //     opcode: 'audioToggle',
        //     blockType: BlockType.COMMAND,
        //     submenuId: 'audio',
        //     text: formatMessage({
        //         id: 'modelInference.block.audioToggle',
        //         default: 'Toggle audio [AUDIO_LIST]'
        //     }),
        //     arguments: {
        //         AUDIO_LIST: {
        //             type: ArgumentType.MICPHONELIST,
        //             inputParams: {
        //                 color1: "#3f7ee1",
        //                 color2: "#1d5fcb",
        //                 color3: "#cfe2fa",
        //             }
        //         }
        //     },
        // },
        {
          opcode: 'audioLoadModel',
          blockType: _blockType["default"].COMMAND,
          submenuId: 'audio',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.audioLoadModel',
            "default": 'Load audio classification model from [MODEL_FILE]'
          }),
          arguments: {
            MODEL_FILE: {
              type: _argumentType["default"].BLOCK_ASSET,
              defaultValue: '',
              inputParams: {
                color1: "#3f7ee1",
                color2: "#1d5fcb",
                color3: "#cfe2fa"
              }
            }
          }
        }, {
          opcode: 'audioStartInference',
          blockType: _blockType["default"].COMMAND,
          submenuId: 'audio',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.audioStartInference',
            "default": 'Start audio classification'
          })
        }, {
          opcode: 'audioStopInference',
          blockType: _blockType["default"].COMMAND,
          submenuId: 'audio',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.audioStopInference',
            "default": 'Stop audio classification'
          })
        }, {
          opcode: 'audioGetConfidenceByIndex',
          blockType: _blockType["default"].REPORTER,
          // checkboxInFlyout: true,
          submenuId: 'audio',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.audioGetConfidenceByIndex',
            "default": 'Confidence of audio class #[INDEX]'
          }),
          arguments: {
            INDEX: {
              type: _argumentType["default"].NUMBER,
              defaultValue: 0
            }
          }
        }, {
          opcode: 'audioGetMaxConfidenceTag',
          blockType: _blockType["default"].REPORTER,
          checkboxInFlyout: true,
          submenuId: 'audio',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.audioGetMaxConfidenceTag',
            "default": 'Top confidence audio class'
          })
        }, {
          opcode: 'audioGetMaxConfidenceTagIndex',
          blockType: _blockType["default"].REPORTER,
          checkboxInFlyout: true,
          submenuId: 'audio',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.audioGetMaxConfidenceTagIndex',
            "default": 'Top confidence audio class id'
          })
        }, {
          opcode: 'audioClearResult',
          blockType: _blockType["default"].COMMAND,
          submenuId: 'audio',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.audioClearResult',
            "default": 'Clear audio classification results'
          })
        }, {
          opcode: 'detectionInit',
          blockType: _blockType["default"].COMMAND,
          submenuId: 'detection',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.detectionInit',
            "default": 'Init image detection'
          })
        }, // 目标检测暂不需要设置模型输入大小
        // {
        //     opcode: 'detectionSetModelInputSize',
        //     blockType: BlockType.COMMAND,
        //     submenuId: 'detection',
        //     text: formatMessage({
        //         id: 'modelInference.block.detectionSetModelInputSize',
        //         default: 'Set detection model input size [MODEL_INPUT_SIZE]'
        //     }),
        //     arguments: {
        //         MODEL_INPUT_SIZE: {
        //             type: ArgumentType.NUMBER,
        //             defaultValue: 224
        //         },
        //     },
        // },
        {
          opcode: 'detectionLoadModel',
          blockType: _blockType["default"].COMMAND,
          submenuId: 'detection',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.detectionLoadModel',
            "default": 'Load image detection model from [MODEL_FILE]'
          }),
          arguments: {
            MODEL_FILE: {
              type: _argumentType["default"].BLOCK_ASSET,
              defaultValue: '',
              inputParams: {
                color1: "#3f7ee1",
                color2: "#1d5fcb",
                color3: "#cfe2fa"
              }
            }
          }
        }, {
          opcode: 'detectionUseCameraInference',
          blockType: _blockType["default"].COMMAND,
          submenuId: 'detection',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.detectionUseCameraInference',
            "default": 'Start image detection by camera'
          })
        }, {
          opcode: 'detectionStopCameraInference',
          blockType: _blockType["default"].COMMAND,
          submenuId: 'detection',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.detectionStopCameraInference',
            "default": 'Stop image detection inference'
          })
        }, {
          opcode: 'detectionInferenceImage',
          blockType: _blockType["default"].COMMAND,
          submenuId: 'detection',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.detectionInferenceImage',
            "default": 'Detection use image [IMAGE] to inference once'
          }),
          arguments: {
            IMAGE: {
              type: _argumentType["default"].BLOCK_ASSET,
              defaultValue: '',
              inputParams: {
                color1: "#3f7ee1",
                color2: "#1d5fcb",
                color3: "#cfe2fa"
              }
            }
          }
        }, {
          opcode: 'isDetectionResultEmpty',
          blockType: _blockType["default"].BOOLEAN,
          submenuId: 'detection',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.isDetectionResultEmpty',
            "default": 'Is detection result empty'
          })
        }, {
          opcode: 'detectionGetPropertyResultByIndex',
          blockType: _blockType["default"].REPORTER,
          // checkboxInFlyout: true,
          submenuId: 'detection',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.detectionGetResult',
            "default": 'Get detection result [INDEX] [PROPERTY]'
          }),
          arguments: {
            INDEX: {
              type: _argumentType["default"].NUMBER,
              defaultValue: 0
            },
            PROPERTY: {
              type: _argumentType["default"].STRING,
              defaultValue: 'label',
              menu: 'detectionPropertyMenu'
            }
          }
        }, {
          opcode: 'detectionGetResultCount',
          blockType: _blockType["default"].REPORTER,
          checkboxInFlyout: true,
          submenuId: 'detection',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.detectionGetResultCount',
            "default": 'Get detection result count'
          })
        }, {
          opcode: 'segmentationInit',
          blockType: _blockType["default"].COMMAND,
          submenuId: 'segmentation',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.segmentationInit',
            "default": 'Init image segmentation'
          })
        }, {
          opcode: 'detectionClearResult',
          blockType: _blockType["default"].COMMAND,
          submenuId: 'detection',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.detectionClearResult',
            "default": 'Clear detection results'
          })
        }, // {
        //     opcode: 'segmentationSetModelInputSize',
        //     blockType: BlockType.COMMAND,
        //     submenuId: 'segmentation',
        //     text: formatMessage({
        //         id: 'modelInference.block.segmentationSetModelInputSize',
        //         default: 'Set segmentation model input size [MODEL_INPUT_SIZE]'
        //     }),
        //     arguments: {
        //         MODEL_INPUT_SIZE: {
        //             type: ArgumentType.NUMBER,
        //             defaultValue: 224
        //         },
        //     },
        // },
        {
          opcode: 'segmentationLoadModel',
          blockType: _blockType["default"].COMMAND,
          submenuId: 'segmentation',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.segmentationLoadModel',
            "default": 'Load image segmentation model from [MODEL_FILE]'
          }),
          arguments: {
            MODEL_FILE: {
              type: _argumentType["default"].BLOCK_ASSET,
              defaultValue: '',
              inputParams: {
                color1: "#3f7ee1",
                color2: "#1d5fcb",
                color3: "#cfe2fa"
              }
            }
          }
        }, {
          opcode: 'segmentationUseCameraInference',
          blockType: _blockType["default"].COMMAND,
          submenuId: 'segmentation',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.segmentationUseCameraInference',
            "default": 'Start image segmentation by camera'
          })
        }, {
          opcode: 'segmentationStopCameraInference',
          blockType: _blockType["default"].COMMAND,
          submenuId: 'segmentation',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.segmentationStopCameraInference',
            "default": 'Stop image segmentation inference'
          })
        }, {
          opcode: 'segmentationInferenceImage',
          blockType: _blockType["default"].COMMAND,
          submenuId: 'segmentation',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.segmentationInferenceImage',
            "default": 'Segmentation use image [IMAGE] to inference once'
          }),
          arguments: {
            IMAGE: {
              type: _argumentType["default"].BLOCK_ASSET,
              defaultValue: '',
              inputParams: {
                color1: "#3f7ee1",
                color2: "#1d5fcb",
                color3: "#cfe2fa"
              }
            }
          }
        }, {
          opcode: 'isSegmentationResultEmpty',
          blockType: _blockType["default"].BOOLEAN,
          submenuId: 'segmentation',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.isSegmentationResultEmpty',
            "default": 'Is segmentation result empty'
          })
        }, {
          opcode: 'segmentationGetPropertyResultByIndex',
          blockType: _blockType["default"].REPORTER,
          // checkboxInFlyout: true,
          submenuId: 'segmentation',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.segmentationGetPropertyResultByIndex',
            "default": 'Get segmentation result [INDEX] [PROPERTY]'
          }),
          arguments: {
            INDEX: {
              type: _argumentType["default"].NUMBER,
              defaultValue: 0
            },
            PROPERTY: {
              type: _argumentType["default"].STRING,
              defaultValue: 'label',
              menu: 'detectionPropertyMenu'
            }
          }
        }, {
          opcode: 'segmentationGetResultCount',
          blockType: _blockType["default"].REPORTER,
          checkboxInFlyout: true,
          submenuId: 'segmentation',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.segmentationGetResultCount',
            "default": 'Get segmentation result count'
          })
        }, {
          opcode: 'segmentationClearResult',
          blockType: _blockType["default"].COMMAND,
          submenuId: 'segmentation',
          text: (0, _translation.formatMessage)({
            id: 'modelInference.block.segmentationClearResult',
            "default": 'Clear segmentation results'
          })
        }],
        menus: {
          videoToggle: this.video_state_info(),
          audioToggle: this.audio_state_info(),
          previewMode: this.previewMode(),
          detectionPropertyMenu: this.detectionPropertyMenu()
        }
      };
    }
  }, {
    key: "audio_state_info",
    value: function audio_state_info() {
      return [{
        text: (0, _translation.formatMessage)({
          id: 'modelInference.menu.videoOn',
          "default": 'On'
        }),
        value: VideoState.ON
      }, {
        text: (0, _translation.formatMessage)({
          id: 'modelInference.menu.videoOff',
          "default": 'Off'
        }),
        value: VideoState.OFF
      }];
    }
  }, {
    key: "previewMode",
    value: function previewMode() {
      return [{
        text: (0, _translation.formatMessage)({
          id: 'modelInference.menu.previewModal',
          "default": 'Modal'
        }),
        value: PreviewState.MODAL
      }, {
        text: (0, _translation.formatMessage)({
          id: 'modelInference.menu.previewStage',
          "default": 'Stage'
        }),
        value: PreviewState.STAGE
      }];
    }
  }, {
    key: "video_state_info",
    value: function video_state_info() {
      return [{
        text: (0, _translation.formatMessage)({
          id: 'modelInference.menu.videoOff',
          "default": 'Off'
        }),
        value: VideoState.OFF
      }, {
        text: (0, _translation.formatMessage)({
          id: 'modelInference.menu.videoOn',
          "default": 'On'
        }),
        value: VideoState.ON
      }, {
        text: (0, _translation.formatMessage)({
          id: 'modelInference.menu.videoOnFlipped',
          "default": 'On Flipped'
        }),
        value: VideoState.ON_FLIPPED
      }];
    }
  }, {
    key: "detectionPropertyMenu",
    value: function detectionPropertyMenu() {
      return [{
        text: (0, _translation.formatMessage)({
          id: 'modelInference.menu.detectionPropertyLabel',
          "default": 'label'
        }),
        value: 'label'
      }, {
        text: (0, _translation.formatMessage)({
          id: 'modelInference.menu.detectionPropertyConfidence',
          "default": 'confidence'
        }),
        value: 'confidence'
      }, {
        text: 'x',
        value: 'x'
      }, {
        text: 'y',
        value: 'y'
      }, {
        text: (0, _translation.formatMessage)({
          id: 'modelInference.menu.detectionPropertyWidth',
          "default": 'width'
        }),
        value: 'width'
      }, {
        text: (0, _translation.formatMessage)({
          id: 'modelInference.menu.detectionPropertyHeight',
          "default": 'height'
        }),
        value: 'height'
      }];
    }
  }, {
    key: "dispose",
    value: function dispose() {
      if (this.runtime.modelInference && this.runtime.modelInference.dispose) {
        this.runtime.modelInference.dispose();
      }
    }
  }]);
  return ModelInference;
}();

var _default = ModelInference;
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

var OnlineFunc = /*#__PURE__*/function () {
  function OnlineFunc(runtime, extensionId) {
    (0, _classCallCheck2["default"])(this, OnlineFunc);
    this.runtime = runtime;
    this.extensionId = extensionId;
  }

  (0, _createClass2["default"])(OnlineFunc, [{
    key: "turnVideoState",
    value: function turnVideoState(args, util) {
      var _this = this;

      return new Promise( /*#__PURE__*/function () {
        var _ref = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee(resolve, reject) {
          var VIDEO_STATE;
          return _regenerator["default"].wrap(function _callee$(_context) {
            while (1) {
              switch (_context.prev = _context.next) {
                case 0:
                  _context.prev = 0;
                  VIDEO_STATE = args.VIDEO_STATE;

                  if (!(VIDEO_STATE === 'onFlipped')) {
                    _context.next = 8;
                    break;
                  }

                  _context.next = 5;
                  return _this.runtime.modelInference.setCameraMirror(true);

                case 5:
                  _context.next = 7;
                  return _this.runtime.modelInference.toggleCamera('on');

                case 7:
                  return _context.abrupt("return", resolve('success'));

                case 8:
                  if (!(VIDEO_STATE === 'on')) {
                    _context.next = 11;
                    break;
                  }

                  _context.next = 11;
                  return _this.runtime.modelInference.setCameraMirror(false);

                case 11:
                  _context.next = 13;
                  return _this.runtime.modelInference.toggleCamera(VIDEO_STATE);

                case 13:
                  resolve('success');
                  _context.next = 20;
                  break;

                case 16:
                  _context.prev = 16;
                  _context.t0 = _context["catch"](0);
                  console.log("切换视频状态失败", _context.t0);
                  reject(_context.t0);

                case 20:
                case "end":
                  return _context.stop();
              }
            }
          }, _callee, null, [[0, 16]]);
        }));

        return function (_x, _x2) {
          return _ref.apply(this, arguments);
        };
      }());
    }
  }, {
    key: "cameraToggle",
    value: function cameraToggle(args, util) {
      var _this2 = this;

      return new Promise( /*#__PURE__*/function () {
        var _ref2 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee2(resolve, reject) {
          var cameraId;
          return _regenerator["default"].wrap(function _callee2$(_context2) {
            while (1) {
              switch (_context2.prev = _context2.next) {
                case 0:
                  _context2.prev = 0;
                  cameraId = args.CAMERA_LIST;
                  _context2.next = 4;
                  return _this2.runtime.modelInference.switchCamera(cameraId);

                case 4:
                  resolve('success');
                  _context2.next = 10;
                  break;

                case 7:
                  _context2.prev = 7;
                  _context2.t0 = _context2["catch"](0);
                  reject(_context2.t0);

                case 10:
                case "end":
                  return _context2.stop();
              }
            }
          }, _callee2, null, [[0, 7]]);
        }));

        return function (_x3, _x4) {
          return _ref2.apply(this, arguments);
        };
      }());
    }
  }, {
    key: "toggleWebRtcVideo",
    value: function toggleWebRtcVideo(args, util) {
      var _this3 = this;

      return new Promise( /*#__PURE__*/function () {
        var _ref3 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee3(resolve, reject) {
          var VIDEO_STATE, IP_ADDRESS;
          return _regenerator["default"].wrap(function _callee3$(_context3) {
            while (1) {
              switch (_context3.prev = _context3.next) {
                case 0:
                  _context3.prev = 0;
                  VIDEO_STATE = args.VIDEO_STATE, IP_ADDRESS = args.IP_ADDRESS;
                  _context3.next = 4;
                  return _this3.runtime.modelInference.toggleWebRtcCamera(VIDEO_STATE, IP_ADDRESS);

                case 4:
                  resolve('success');
                  _context3.next = 10;
                  break;

                case 7:
                  _context3.prev = 7;
                  _context3.t0 = _context3["catch"](0);
                  reject(_context3.t0);

                case 10:
                case "end":
                  return _context3.stop();
              }
            }
          }, _callee3, null, [[0, 7]]);
        }));

        return function (_x5, _x6) {
          return _ref3.apply(this, arguments);
        };
      }());
    }
  }, {
    key: "classifyInit",
    value: function classifyInit(args, util) {
      var _this4 = this;

      return new Promise( /*#__PURE__*/function () {
        var _ref4 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee4(resolve, reject) {
          return _regenerator["default"].wrap(function _callee4$(_context4) {
            while (1) {
              switch (_context4.prev = _context4.next) {
                case 0:
                  _context4.prev = 0;
                  _context4.next = 3;
                  return _this4.runtime.modelInference.switchTaskType('classification');

                case 3:
                  resolve('success');
                  _context4.next = 9;
                  break;

                case 6:
                  _context4.prev = 6;
                  _context4.t0 = _context4["catch"](0);
                  reject(_context4.t0);

                case 9:
                case "end":
                  return _context4.stop();
              }
            }
          }, _callee4, null, [[0, 6]]);
        }));

        return function (_x7, _x8) {
          return _ref4.apply(this, arguments);
        };
      }());
    }
  }, {
    key: "classifySetModelInputSize",
    value: function classifySetModelInputSize(args, util) {
      var _this5 = this;

      return new Promise( /*#__PURE__*/function () {
        var _ref5 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee5(resolve, reject) {
          var MODEL_INPUT_SIZE;
          return _regenerator["default"].wrap(function _callee5$(_context5) {
            while (1) {
              switch (_context5.prev = _context5.next) {
                case 0:
                  _context5.prev = 0;
                  MODEL_INPUT_SIZE = args.MODEL_INPUT_SIZE;
                  _context5.next = 4;
                  return _this5.runtime.modelInference.changeModelInputSize(MODEL_INPUT_SIZE, 'classification');

                case 4:
                  resolve('success');
                  _context5.next = 10;
                  break;

                case 7:
                  _context5.prev = 7;
                  _context5.t0 = _context5["catch"](0);
                  reject(_context5.t0);

                case 10:
                case "end":
                  return _context5.stop();
              }
            }
          }, _callee5, null, [[0, 7]]);
        }));

        return function (_x9, _x10) {
          return _ref5.apply(this, arguments);
        };
      }());
    }
  }, {
    key: "classifyLoadModel",
    value: function classifyLoadModel(args, util) {
      var _this6 = this;

      return new Promise( /*#__PURE__*/function () {
        var _ref6 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee6(resolve, reject) {
          var MODEL_FILE, blockId;
          return _regenerator["default"].wrap(function _callee6$(_context6) {
            while (1) {
              switch (_context6.prev = _context6.next) {
                case 0:
                  _context6.prev = 0;
                  MODEL_FILE = args.MODEL_FILE;

                  if (MODEL_FILE) {
                    _context6.next = 5;
                    break;
                  }

                  _this6.runtime.modelInference.resetModelState();

                  return _context6.abrupt("return", reject((0, _translation.formatMessage)({
                    id: 'modelInference.error.selectModelFile',
                    "default": 'Please select a model file and try again'
                  })));

                case 5:
                  blockId = util.thread.peekStack();
                  _context6.next = 8;
                  return _this6.runtime.modelInference.loadModel(blockId, 'classification');

                case 8:
                  resolve('success');
                  _context6.next = 14;
                  break;

                case 11:
                  _context6.prev = 11;
                  _context6.t0 = _context6["catch"](0);
                  reject(_context6.t0);

                case 14:
                case "end":
                  return _context6.stop();
              }
            }
          }, _callee6, null, [[0, 11]]);
        }));

        return function (_x11, _x12) {
          return _ref6.apply(this, arguments);
        };
      }());
    }
  }, {
    key: "classifyInferenceImage",
    value: function classifyInferenceImage(args, util) {
      var _this7 = this;

      return new Promise( /*#__PURE__*/function () {
        var _ref7 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee7(resolve, reject) {
          var IMAGE, blockId;
          return _regenerator["default"].wrap(function _callee7$(_context7) {
            while (1) {
              switch (_context7.prev = _context7.next) {
                case 0:
                  _context7.prev = 0;
                  IMAGE = args.IMAGE;

                  if (!IMAGE) {
                    reject((0, _translation.formatMessage)({
                      id: 'modelInference.error.selectImage',
                      "default": 'Please select an image and try again'
                    }));
                  }

                  blockId = util.thread.peekStack();
                  _context7.next = 6;
                  return _this7.runtime.modelInference.startInferenceByImage(blockId, 'classification');

                case 6:
                  resolve('success');
                  _context7.next = 12;
                  break;

                case 9:
                  _context7.prev = 9;
                  _context7.t0 = _context7["catch"](0);
                  reject(_context7.t0);

                case 12:
                case "end":
                  return _context7.stop();
              }
            }
          }, _callee7, null, [[0, 9]]);
        }));

        return function (_x13, _x14) {
          return _ref7.apply(this, arguments);
        };
      }());
    }
  }, {
    key: "classifyUseCameraInference",
    value: function classifyUseCameraInference(args, util) {
      var _this8 = this;

      return new Promise( /*#__PURE__*/function () {
        var _ref8 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee8(resolve, reject) {
          return _regenerator["default"].wrap(function _callee8$(_context8) {
            while (1) {
              switch (_context8.prev = _context8.next) {
                case 0:
                  _context8.prev = 0;
                  _context8.next = 3;
                  return _this8.runtime.modelInference.startInferenceByWebcam('classification');

                case 3:
                  resolve('success');
                  _context8.next = 10;
                  break;

                case 6:
                  _context8.prev = 6;
                  _context8.t0 = _context8["catch"](0);
                  console.log('this.runtime.modelInference.startInferenceByWebcam error', _context8.t0);
                  reject(_context8.t0);

                case 10:
                case "end":
                  return _context8.stop();
              }
            }
          }, _callee8, null, [[0, 6]]);
        }));

        return function (_x15, _x16) {
          return _ref8.apply(this, arguments);
        };
      }());
    }
  }, {
    key: "classifyStopCameraInference",
    value: function classifyStopCameraInference(args, util) {
      var _this9 = this;

      return new Promise( /*#__PURE__*/function () {
        var _ref9 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee9(resolve, reject) {
          return _regenerator["default"].wrap(function _callee9$(_context9) {
            while (1) {
              switch (_context9.prev = _context9.next) {
                case 0:
                  _context9.prev = 0;
                  _context9.next = 3;
                  return _this9.runtime.modelInference.stopInference('classification');

                case 3:
                  resolve('success');
                  _context9.next = 9;
                  break;

                case 6:
                  _context9.prev = 6;
                  _context9.t0 = _context9["catch"](0);
                  reject(_context9.t0);

                case 9:
                case "end":
                  return _context9.stop();
              }
            }
          }, _callee9, null, [[0, 6]]);
        }));

        return function (_x17, _x18) {
          return _ref9.apply(this, arguments);
        };
      }());
    }
  }, {
    key: "classifyGetConfidenceByIndex",
    value: function classifyGetConfidenceByIndex(args, util) {
      var _this10 = this;

      return new Promise( /*#__PURE__*/function () {
        var _ref10 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee10(resolve, reject) {
          var INDEX, results;
          return _regenerator["default"].wrap(function _callee10$(_context10) {
            while (1) {
              switch (_context10.prev = _context10.next) {
                case 0:
                  _context10.prev = 0;
                  INDEX = args.INDEX;
                  _context10.next = 4;
                  return _this10.runtime.modelInference.getInferenceResults('classification');

                case 4:
                  results = _context10.sent;

                  if (results.length === 0) {
                    reject((0, _translation.formatMessage)({
                      id: 'modelInference.error.noResults',
                      "default": 'No results available'
                    }));
                  }

                  if (INDEX < 0 || INDEX >= results.length) {
                    reject((0, _translation.formatMessage)({
                      id: 'modelInference.error.indexOutOfBounds',
                      "default": 'Index out of bounds'
                    }));
                  }

                  resolve(results[INDEX].confidence.toFixed(2));
                  _context10.next = 13;
                  break;

                case 10:
                  _context10.prev = 10;
                  _context10.t0 = _context10["catch"](0);
                  reject(_context10.t0);

                case 13:
                case "end":
                  return _context10.stop();
              }
            }
          }, _callee10, null, [[0, 10]]);
        }));

        return function (_x19, _x20) {
          return _ref10.apply(this, arguments);
        };
      }());
    }
  }, {
    key: "classifyGetMaxConfidenceTag",
    value: function classifyGetMaxConfidenceTag(args, util) {
      var _this11 = this;

      return new Promise(function (resolve, reject) {
        try {
          var results = _this11.runtime.modelInference.getInferenceResults('classification');

          if (results.length === 0) {
            reject((0, _translation.formatMessage)({
              id: 'modelInference.error.noResults',
              "default": 'No results available'
            }));
          }

          var maxConfidenceResult = results.reduce(function (prev, current) {
            return prev.confidence > current.confidence ? prev : current;
          });
          resolve(maxConfidenceResult.label);
        } catch (error) {
          reject(error);
        }
      });
    }
  }, {
    key: "classifyGetMaxConfidenceTagIndex",
    value: function classifyGetMaxConfidenceTagIndex(args, util) {
      var _this12 = this;

      return new Promise( /*#__PURE__*/function () {
        var _ref11 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee11(resolve, reject) {
          var results, maxConfidenceResult;
          return _regenerator["default"].wrap(function _callee11$(_context11) {
            while (1) {
              switch (_context11.prev = _context11.next) {
                case 0:
                  try {
                    results = _this12.runtime.modelInference.getInferenceResults('classification');

                    if (results.length === 0) {
                      reject((0, _translation.formatMessage)({
                        id: 'modelInference.error.noResults',
                        "default": 'No results available'
                      }));
                    }

                    maxConfidenceResult = results.reduce(function (prev, current) {
                      return prev.confidence > current.confidence ? prev : current;
                    });
                    resolve(results.indexOf(maxConfidenceResult));
                  } catch (error) {
                    reject(error);
                  }

                case 1:
                case "end":
                  return _context11.stop();
              }
            }
          }, _callee11);
        }));

        return function (_x21, _x22) {
          return _ref11.apply(this, arguments);
        };
      }());
    }
  }, {
    key: "classifyClearResult",
    value: function classifyClearResult(args, util) {
      var _this13 = this;

      return new Promise( /*#__PURE__*/function () {
        var _ref12 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee12(resolve, reject) {
          return _regenerator["default"].wrap(function _callee12$(_context12) {
            while (1) {
              switch (_context12.prev = _context12.next) {
                case 0:
                  _context12.prev = 0;
                  _context12.next = 3;
                  return _this13.runtime.modelInference.clearInferenceResults('classification');

                case 3:
                  resolve('success');
                  _context12.next = 9;
                  break;

                case 6:
                  _context12.prev = 6;
                  _context12.t0 = _context12["catch"](0);
                  reject(_context12.t0);

                case 9:
                case "end":
                  return _context12.stop();
              }
            }
          }, _callee12, null, [[0, 6]]);
        }));

        return function (_x23, _x24) {
          return _ref12.apply(this, arguments);
        };
      }());
    }
  }, {
    key: "gestureInit",
    value: function gestureInit() {
      return this.runtime.modelInference.switchTaskType('gesture');
    }
  }, {
    key: "gestureLoadModel",
    value: function gestureLoadModel(args, util) {
      if (!args.MODEL_FILE) {
        this.runtime.modelInference.resetModelState();
        return Promise.reject((0, _translation.formatMessage)({
          id: 'modelInference.error.selectModelFile',
          "default": 'Please select a model file and try again'
        }));
      }

      return this.runtime.modelInference.loadModel(util.thread.peekStack(), 'gesture').then(function () {
        return undefined;
      });
    }
  }, {
    key: "gestureUseCameraInference",
    value: function gestureUseCameraInference() {
      return this.runtime.modelInference.startInferenceByWebcam('gesture').then(function () {
        return undefined;
      });
    }
  }, {
    key: "gestureStopCameraInference",
    value: function gestureStopCameraInference() {
      return this.runtime.modelInference.stopInference('gesture');
    }
  }, {
    key: "gestureInferenceImage",
    value: function gestureInferenceImage(args, util) {
      if (!args.IMAGE) return Promise.reject((0, _translation.formatMessage)({
        id: 'modelInference.error.selectImage',
        "default": 'Please select an image and try again'
      }));
      return this.runtime.modelInference.startInferenceByImage(util.thread.peekStack(), 'gesture');
    }
  }, {
    key: "gestureGetConfidenceByIndex",
    value: function gestureGetConfidenceByIndex(args) {
      var results = this.runtime.modelInference.getInferenceResults('gesture');
      if (!results.length) return Promise.reject((0, _translation.formatMessage)({
        id: 'modelInference.error.noResults',
        "default": 'No results available'
      }));
      var index = Number(args.INDEX);

      if (!Number.isInteger(index) || index < 0 || index >= results.length) {
        return Promise.reject((0, _translation.formatMessage)({
          id: 'modelInference.error.indexOutOfBounds',
          "default": 'Index out of bounds'
        }));
      }

      return Number(results[index].confidence).toFixed(2);
    }
  }, {
    key: "gestureGetMaxConfidenceTag",
    value: function gestureGetMaxConfidenceTag() {
      var results = this.runtime.modelInference.getInferenceResults('gesture');
      if (!results.length) return Promise.reject((0, _translation.formatMessage)({
        id: 'modelInference.error.noResults',
        "default": 'No results available'
      }));
      return results.reduce(function (best, result) {
        return result.confidence > best.confidence ? result : best;
      }).label;
    }
  }, {
    key: "gestureGetMaxConfidenceTagIndex",
    value: function gestureGetMaxConfidenceTagIndex() {
      var results = this.runtime.modelInference.getInferenceResults('gesture');
      if (!results.length) return Promise.reject((0, _translation.formatMessage)({
        id: 'modelInference.error.noResults',
        "default": 'No results available'
      }));
      return results.indexOf(results.reduce(function (best, result) {
        return result.confidence > best.confidence ? result : best;
      }));
    }
  }, {
    key: "gestureClearResult",
    value: function gestureClearResult() {
      return this.runtime.modelInference.clearInferenceResults('gesture');
    }
  }, {
    key: "poseInit",
    value: function poseInit(args, util) {
      var _this14 = this;

      return new Promise( /*#__PURE__*/function () {
        var _ref13 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee13(resolve, reject) {
          return _regenerator["default"].wrap(function _callee13$(_context13) {
            while (1) {
              switch (_context13.prev = _context13.next) {
                case 0:
                  _context13.prev = 0;
                  _context13.next = 3;
                  return _this14.runtime.modelInference.switchTaskType('pose');

                case 3:
                  resolve('success');
                  _context13.next = 9;
                  break;

                case 6:
                  _context13.prev = 6;
                  _context13.t0 = _context13["catch"](0);
                  reject(_context13.t0);

                case 9:
                case "end":
                  return _context13.stop();
              }
            }
          }, _callee13, null, [[0, 6]]);
        }));

        return function (_x25, _x26) {
          return _ref13.apply(this, arguments);
        };
      }());
    }
  }, {
    key: "poseLoadModel",
    value: function poseLoadModel(args, util) {
      var _this15 = this;

      return new Promise( /*#__PURE__*/function () {
        var _ref14 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee14(resolve, reject) {
          var MODEL_FILE, blockId;
          return _regenerator["default"].wrap(function _callee14$(_context14) {
            while (1) {
              switch (_context14.prev = _context14.next) {
                case 0:
                  _context14.prev = 0;
                  MODEL_FILE = args.MODEL_FILE;

                  if (MODEL_FILE) {
                    _context14.next = 5;
                    break;
                  }

                  _this15.runtime.modelInference.resetModelState();

                  return _context14.abrupt("return", reject((0, _translation.formatMessage)({
                    id: 'modelInference.error.selectModelFile',
                    "default": 'Please select a model file and try again'
                  })));

                case 5:
                  blockId = util.thread.peekStack();
                  _context14.next = 8;
                  return _this15.runtime.modelInference.loadModel(blockId, 'pose');

                case 8:
                  resolve('success');
                  _context14.next = 14;
                  break;

                case 11:
                  _context14.prev = 11;
                  _context14.t0 = _context14["catch"](0);
                  reject(_context14.t0);

                case 14:
                case "end":
                  return _context14.stop();
              }
            }
          }, _callee14, null, [[0, 11]]);
        }));

        return function (_x27, _x28) {
          return _ref14.apply(this, arguments);
        };
      }());
    }
  }, {
    key: "poseUseCameraInference",
    value: function poseUseCameraInference(args, util) {
      var _this16 = this;

      return new Promise( /*#__PURE__*/function () {
        var _ref15 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee15(resolve, reject) {
          return _regenerator["default"].wrap(function _callee15$(_context15) {
            while (1) {
              switch (_context15.prev = _context15.next) {
                case 0:
                  _context15.prev = 0;
                  _context15.next = 3;
                  return _this16.runtime.modelInference.startInferenceByWebcam('pose');

                case 3:
                  resolve('success');
                  _context15.next = 9;
                  break;

                case 6:
                  _context15.prev = 6;
                  _context15.t0 = _context15["catch"](0);
                  reject(_context15.t0);

                case 9:
                case "end":
                  return _context15.stop();
              }
            }
          }, _callee15, null, [[0, 6]]);
        }));

        return function (_x29, _x30) {
          return _ref15.apply(this, arguments);
        };
      }());
    }
  }, {
    key: "poseStopCameraInference",
    value: function poseStopCameraInference(args, util) {
      var _this17 = this;

      return new Promise( /*#__PURE__*/function () {
        var _ref16 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee16(resolve, reject) {
          return _regenerator["default"].wrap(function _callee16$(_context16) {
            while (1) {
              switch (_context16.prev = _context16.next) {
                case 0:
                  _context16.prev = 0;
                  _context16.next = 3;
                  return _this17.runtime.modelInference.stopInference('pose');

                case 3:
                  resolve('success');
                  _context16.next = 9;
                  break;

                case 6:
                  _context16.prev = 6;
                  _context16.t0 = _context16["catch"](0);
                  reject(_context16.t0);

                case 9:
                case "end":
                  return _context16.stop();
              }
            }
          }, _callee16, null, [[0, 6]]);
        }));

        return function (_x31, _x32) {
          return _ref16.apply(this, arguments);
        };
      }());
    }
  }, {
    key: "poseInferenceImage",
    value: function poseInferenceImage(args, util) {
      var _this18 = this;

      return new Promise( /*#__PURE__*/function () {
        var _ref17 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee17(resolve, reject) {
          var IMAGE, blockId;
          return _regenerator["default"].wrap(function _callee17$(_context17) {
            while (1) {
              switch (_context17.prev = _context17.next) {
                case 0:
                  _context17.prev = 0;
                  IMAGE = args.IMAGE;

                  if (!IMAGE) {
                    reject((0, _translation.formatMessage)({
                      id: 'modelInference.error.selectImage',
                      "default": 'Please select an image and try again'
                    }));
                  }

                  blockId = util.thread.peekStack();
                  _context17.next = 6;
                  return _this18.runtime.modelInference.startInferenceByImage(blockId, 'pose');

                case 6:
                  resolve('success');
                  _context17.next = 12;
                  break;

                case 9:
                  _context17.prev = 9;
                  _context17.t0 = _context17["catch"](0);
                  reject(_context17.t0);

                case 12:
                case "end":
                  return _context17.stop();
              }
            }
          }, _callee17, null, [[0, 9]]);
        }));

        return function (_x33, _x34) {
          return _ref17.apply(this, arguments);
        };
      }());
    }
  }, {
    key: "poseGetConfidenceByIndex",
    value: function poseGetConfidenceByIndex(args, util) {
      var _this19 = this;

      return new Promise(function (resolve, reject) {
        try {
          var INDEX = args.INDEX;

          var results = _this19.runtime.modelInference.getInferenceResults('pose');

          if (results.length === 0) {
            reject((0, _translation.formatMessage)({
              id: 'modelInference.error.noResults',
              "default": 'No results available'
            }));
          }

          if (INDEX < 0 || INDEX >= results.length) {
            reject((0, _translation.formatMessage)({
              id: 'modelInference.error.indexOutOfBounds',
              "default": 'Index out of bounds'
            }));
          }

          resolve(results[INDEX].confidence.toFixed(2));
        } catch (error) {
          reject(error);
        }
      });
    }
  }, {
    key: "poseGetMaxConfidenceTag",
    value: function poseGetMaxConfidenceTag(args, util) {
      var _this20 = this;

      return new Promise(function (resolve, reject) {
        try {
          var results = _this20.runtime.modelInference.getInferenceResults('pose');

          if (results.length === 0) {
            reject((0, _translation.formatMessage)({
              id: 'modelInference.error.noResults',
              "default": 'No results available'
            }));
          }

          var maxConfidenceResult = results.reduce(function (prev, current) {
            return prev.confidence > current.confidence ? prev : current;
          });
          resolve(maxConfidenceResult.label);
        } catch (error) {
          reject(error);
        }
      });
    }
  }, {
    key: "poseGetMaxConfidenceTagIndex",
    value: function poseGetMaxConfidenceTagIndex(args, util) {
      var _this21 = this;

      return new Promise(function (resolve, reject) {
        try {
          var results = _this21.runtime.modelInference.getInferenceResults('pose');

          if (results.length === 0) {
            reject((0, _translation.formatMessage)({
              id: 'modelInference.error.noResults',
              "default": 'No results available'
            }));
          }

          var maxConfidenceResult = results.reduce(function (prev, current) {
            return prev.confidence > current.confidence ? prev : current;
          });
          resolve(results.indexOf(maxConfidenceResult));
        } catch (error) {
          reject(error);
        }
      });
    }
  }, {
    key: "poseClearResult",
    value: function poseClearResult() {
      var _this22 = this;

      return new Promise( /*#__PURE__*/function () {
        var _ref18 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee18(resolve, reject) {
          return _regenerator["default"].wrap(function _callee18$(_context18) {
            while (1) {
              switch (_context18.prev = _context18.next) {
                case 0:
                  _context18.prev = 0;
                  _context18.next = 3;
                  return _this22.runtime.modelInference.clearInferenceResults('pose');

                case 3:
                  resolve('success');
                  _context18.next = 9;
                  break;

                case 6:
                  _context18.prev = 6;
                  _context18.t0 = _context18["catch"](0);
                  reject(_context18.t0);

                case 9:
                case "end":
                  return _context18.stop();
              }
            }
          }, _callee18, null, [[0, 6]]);
        }));

        return function (_x35, _x36) {
          return _ref18.apply(this, arguments);
        };
      }());
    }
  }, {
    key: "textInit",
    value: function textInit(args, util) {
      var _this23 = this;

      return new Promise( /*#__PURE__*/function () {
        var _ref19 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee19(resolve, reject) {
          return _regenerator["default"].wrap(function _callee19$(_context19) {
            while (1) {
              switch (_context19.prev = _context19.next) {
                case 0:
                  _context19.prev = 0;
                  _context19.next = 3;
                  return _this23.runtime.modelInference.switchTaskType('text');

                case 3:
                  resolve('success');
                  _context19.next = 9;
                  break;

                case 6:
                  _context19.prev = 6;
                  _context19.t0 = _context19["catch"](0);
                  reject(_context19.t0);

                case 9:
                case "end":
                  return _context19.stop();
              }
            }
          }, _callee19, null, [[0, 6]]);
        }));

        return function (_x37, _x38) {
          return _ref19.apply(this, arguments);
        };
      }());
    }
  }, {
    key: "textLoadModel",
    value: function textLoadModel(args, util) {
      var _this24 = this;

      return new Promise( /*#__PURE__*/function () {
        var _ref20 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee20(resolve, reject) {
          var MODEL_FILE, blockId;
          return _regenerator["default"].wrap(function _callee20$(_context20) {
            while (1) {
              switch (_context20.prev = _context20.next) {
                case 0:
                  _context20.prev = 0;
                  MODEL_FILE = args.MODEL_FILE;

                  if (MODEL_FILE) {
                    _context20.next = 5;
                    break;
                  }

                  _this24.runtime.modelInference.resetModelState();

                  return _context20.abrupt("return", reject((0, _translation.formatMessage)({
                    id: 'modelInference.error.selectModelFile',
                    "default": 'Please select a model file and try again'
                  })));

                case 5:
                  blockId = util.thread.peekStack();
                  _context20.next = 8;
                  return _this24.runtime.modelInference.loadModel(blockId, 'text');

                case 8:
                  resolve('success');
                  _context20.next = 14;
                  break;

                case 11:
                  _context20.prev = 11;
                  _context20.t0 = _context20["catch"](0);
                  reject(_context20.t0);

                case 14:
                case "end":
                  return _context20.stop();
              }
            }
          }, _callee20, null, [[0, 11]]);
        }));

        return function (_x39, _x40) {
          return _ref20.apply(this, arguments);
        };
      }());
    }
  }, {
    key: "textInferenceText",
    value: function textInferenceText(args, util) {
      var _this25 = this;

      return new Promise( /*#__PURE__*/function () {
        var _ref21 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee21(resolve, reject) {
          var INFERENCETEXT;
          return _regenerator["default"].wrap(function _callee21$(_context21) {
            while (1) {
              switch (_context21.prev = _context21.next) {
                case 0:
                  _context21.prev = 0;
                  INFERENCETEXT = args.INFERENCETEXT;
                  _context21.next = 4;
                  return _this25.runtime.modelInference.inferenceText(INFERENCETEXT);

                case 4:
                  resolve('success');
                  _context21.next = 10;
                  break;

                case 7:
                  _context21.prev = 7;
                  _context21.t0 = _context21["catch"](0);
                  reject(_context21.t0);

                case 10:
                case "end":
                  return _context21.stop();
              }
            }
          }, _callee21, null, [[0, 7]]);
        }));

        return function (_x41, _x42) {
          return _ref21.apply(this, arguments);
        };
      }());
    }
  }, {
    key: "textGetConfidenceByIndex",
    value: function textGetConfidenceByIndex(args, util) {
      var _this26 = this;

      return new Promise(function (resolve, reject) {
        try {
          var INDEX = args.INDEX;

          var results = _this26.runtime.modelInference.getInferenceResults('text');

          if (results.length === 0) {
            reject((0, _translation.formatMessage)({
              id: 'modelInference.error.noResults',
              "default": 'No results available'
            }));
          }

          if (INDEX < 0 || INDEX >= results.length) {
            reject((0, _translation.formatMessage)({
              id: 'modelInference.error.indexOutOfBounds',
              "default": 'Index out of bounds'
            }));
          }

          resolve(results[INDEX].confidence.toFixed(2));
        } catch (error) {
          reject(error);
        }
      });
    }
  }, {
    key: "textGetMaxConfidenceTag",
    value: function textGetMaxConfidenceTag(args, util) {
      var _this27 = this;

      return new Promise(function (resolve, reject) {
        try {
          var results = _this27.runtime.modelInference.getInferenceResults('text');

          if (results.length === 0) {
            reject((0, _translation.formatMessage)({
              id: 'modelInference.error.noResults',
              "default": 'No results available'
            }));
          }

          var maxConfidenceResult = results.reduce(function (prev, current) {
            return prev.confidence > current.confidence ? prev : current;
          });
          resolve(maxConfidenceResult.label);
        } catch (error) {
          reject(error);
        }
      });
    }
  }, {
    key: "textGetMaxConfidenceTagIndex",
    value: function textGetMaxConfidenceTagIndex(args, util) {
      var _this28 = this;

      return new Promise(function (resolve, reject) {
        try {
          var results = _this28.runtime.modelInference.getInferenceResults('text');

          if (results.length === 0) {
            reject((0, _translation.formatMessage)({
              id: 'modelInference.error.noResults',
              "default": 'No results available'
            }));
          }

          var maxConfidenceResult = results.reduce(function (prev, current) {
            return prev.confidence > current.confidence ? prev : current;
          });
          resolve(results.indexOf(maxConfidenceResult));
        } catch (error) {
          reject(error);
        }
      });
    }
  }, {
    key: "textClearResult",
    value: function textClearResult() {
      var _this29 = this;

      return new Promise( /*#__PURE__*/function () {
        var _ref22 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee22(resolve, reject) {
          return _regenerator["default"].wrap(function _callee22$(_context22) {
            while (1) {
              switch (_context22.prev = _context22.next) {
                case 0:
                  _context22.prev = 0;
                  _context22.next = 3;
                  return _this29.runtime.modelInference.clearInferenceResults('text');

                case 3:
                  resolve('success');
                  _context22.next = 9;
                  break;

                case 6:
                  _context22.prev = 6;
                  _context22.t0 = _context22["catch"](0);
                  reject(_context22.t0);

                case 9:
                case "end":
                  return _context22.stop();
              }
            }
          }, _callee22, null, [[0, 6]]);
        }));

        return function (_x43, _x44) {
          return _ref22.apply(this, arguments);
        };
      }());
    }
  }, {
    key: "turnAudioState",
    value: function turnAudioState(args, util) {
      var _this30 = this;

      return new Promise( /*#__PURE__*/function () {
        var _ref23 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee23(resolve, reject) {
          var AUDIO_STATE;
          return _regenerator["default"].wrap(function _callee23$(_context23) {
            while (1) {
              switch (_context23.prev = _context23.next) {
                case 0:
                  AUDIO_STATE = args.AUDIO_STATE;
                  _context23.prev = 1;
                  _context23.next = 4;
                  return _this30.runtime.modelInference.changeAudioOpenState(AUDIO_STATE);

                case 4:
                  resolve('success');
                  _context23.next = 11;
                  break;

                case 7:
                  _context23.prev = 7;
                  _context23.t0 = _context23["catch"](1);
                  console.log("切换音频状态失败", _context23.t0);
                  reject(_context23.t0);

                case 11:
                case "end":
                  return _context23.stop();
              }
            }
          }, _callee23, null, [[1, 7]]);
        }));

        return function (_x45, _x46) {
          return _ref23.apply(this, arguments);
        };
      }());
    }
  }, {
    key: "audioToggle",
    value: function audioToggle(args, util) {
      var _this31 = this;

      return new Promise( /*#__PURE__*/function () {
        var _ref24 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee24(resolve, reject) {
          var audioId;
          return _regenerator["default"].wrap(function _callee24$(_context24) {
            while (1) {
              switch (_context24.prev = _context24.next) {
                case 0:
                  _context24.prev = 0;
                  audioId = args.AUDIO_LIST;
                  _context24.next = 4;
                  return _this31.runtime.modelInference.changeAudioDevice(audioId);

                case 4:
                  resolve('success');
                  _context24.next = 10;
                  break;

                case 7:
                  _context24.prev = 7;
                  _context24.t0 = _context24["catch"](0);
                  reject(_context24.t0);

                case 10:
                case "end":
                  return _context24.stop();
              }
            }
          }, _callee24, null, [[0, 7]]);
        }));

        return function (_x47, _x48) {
          return _ref24.apply(this, arguments);
        };
      }());
    }
  }, {
    key: "audioInit",
    value: function audioInit(args, util) {
      var _this32 = this;

      return new Promise( /*#__PURE__*/function () {
        var _ref25 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee25(resolve, reject) {
          return _regenerator["default"].wrap(function _callee25$(_context25) {
            while (1) {
              switch (_context25.prev = _context25.next) {
                case 0:
                  _context25.prev = 0;
                  _context25.next = 3;
                  return _this32.runtime.modelInference.switchTaskType('audio');

                case 3:
                  resolve('success');
                  _context25.next = 9;
                  break;

                case 6:
                  _context25.prev = 6;
                  _context25.t0 = _context25["catch"](0);
                  reject(_context25.t0);

                case 9:
                case "end":
                  return _context25.stop();
              }
            }
          }, _callee25, null, [[0, 6]]);
        }));

        return function (_x49, _x50) {
          return _ref25.apply(this, arguments);
        };
      }());
    }
  }, {
    key: "audioLoadModel",
    value: function audioLoadModel(args, util) {
      var _this33 = this;

      return new Promise( /*#__PURE__*/function () {
        var _ref26 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee26(resolve, reject) {
          var MODEL_FILE, blockId;
          return _regenerator["default"].wrap(function _callee26$(_context26) {
            while (1) {
              switch (_context26.prev = _context26.next) {
                case 0:
                  _context26.prev = 0;
                  MODEL_FILE = args.MODEL_FILE;

                  if (MODEL_FILE) {
                    _context26.next = 5;
                    break;
                  }

                  _this33.runtime.modelInference.resetModelState();

                  return _context26.abrupt("return", reject((0, _translation.formatMessage)({
                    id: 'modelInference.error.selectModelFile',
                    "default": 'Please select a model file and try again'
                  })));

                case 5:
                  blockId = util.thread.peekStack();
                  _context26.next = 8;
                  return _this33.runtime.modelInference.loadModel(blockId, 'audio');

                case 8:
                  resolve('success');
                  _context26.next = 14;
                  break;

                case 11:
                  _context26.prev = 11;
                  _context26.t0 = _context26["catch"](0);
                  reject(_context26.t0);

                case 14:
                case "end":
                  return _context26.stop();
              }
            }
          }, _callee26, null, [[0, 11]]);
        }));

        return function (_x51, _x52) {
          return _ref26.apply(this, arguments);
        };
      }());
    }
  }, {
    key: "audioStartInference",
    value: function audioStartInference(args, util) {
      var _this34 = this;

      return new Promise( /*#__PURE__*/function () {
        var _ref27 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee27(resolve, reject) {
          return _regenerator["default"].wrap(function _callee27$(_context27) {
            while (1) {
              switch (_context27.prev = _context27.next) {
                case 0:
                  _context27.prev = 0;
                  _context27.next = 3;
                  return _this34.runtime.modelInference.inferenceAudio();

                case 3:
                  resolve('success');
                  _context27.next = 9;
                  break;

                case 6:
                  _context27.prev = 6;
                  _context27.t0 = _context27["catch"](0);
                  reject(_context27.t0);

                case 9:
                case "end":
                  return _context27.stop();
              }
            }
          }, _callee27, null, [[0, 6]]);
        }));

        return function (_x53, _x54) {
          return _ref27.apply(this, arguments);
        };
      }());
    }
  }, {
    key: "audioStopInference",
    value: function audioStopInference(args, util) {
      var _this35 = this;

      return new Promise( /*#__PURE__*/function () {
        var _ref28 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee28(resolve, reject) {
          return _regenerator["default"].wrap(function _callee28$(_context28) {
            while (1) {
              switch (_context28.prev = _context28.next) {
                case 0:
                  _context28.prev = 0;
                  _context28.next = 3;
                  return _this35.runtime.modelInference.stopInferenceAudio();

                case 3:
                  resolve('success');
                  _context28.next = 9;
                  break;

                case 6:
                  _context28.prev = 6;
                  _context28.t0 = _context28["catch"](0);
                  reject(_context28.t0);

                case 9:
                case "end":
                  return _context28.stop();
              }
            }
          }, _callee28, null, [[0, 6]]);
        }));

        return function (_x55, _x56) {
          return _ref28.apply(this, arguments);
        };
      }());
    }
  }, {
    key: "audioGetConfidenceByIndex",
    value: function audioGetConfidenceByIndex(args, util) {
      var _this36 = this;

      return new Promise(function (resolve, reject) {
        try {
          var INDEX = args.INDEX;

          var results = _this36.runtime.modelInference.getInferenceResults('audio');

          if (results.length === 0) {
            reject((0, _translation.formatMessage)({
              id: 'modelInference.error.noResults',
              "default": 'No results available'
            }));
          }

          if (INDEX < 0 || INDEX >= results.length) {
            reject((0, _translation.formatMessage)({
              id: 'modelInference.error.indexOutOfBounds',
              "default": 'Index out of bounds'
            }));
          }

          resolve(results[INDEX].confidence.toFixed(2));
        } catch (error) {
          reject(error);
        }
      });
    }
  }, {
    key: "audioGetMaxConfidenceTag",
    value: function audioGetMaxConfidenceTag(args, util) {
      var _this37 = this;

      return new Promise(function (resolve, reject) {
        try {
          var results = _this37.runtime.modelInference.getInferenceResults('audio');

          if (results.length === 0) {
            reject((0, _translation.formatMessage)({
              id: 'modelInference.error.noResults',
              "default": 'No results available'
            }));
          }

          var maxConfidenceResult = results.reduce(function (prev, current) {
            return prev.confidence > current.confidence ? prev : current;
          });
          resolve(maxConfidenceResult.label);
        } catch (error) {
          reject(error);
        }
      });
    }
  }, {
    key: "audioGetMaxConfidenceTagIndex",
    value: function audioGetMaxConfidenceTagIndex(args, util) {
      var _this38 = this;

      return new Promise(function (resolve, reject) {
        try {
          var results = _this38.runtime.modelInference.getInferenceResults('audio');

          if (results.length === 0) {
            reject((0, _translation.formatMessage)({
              id: 'modelInference.error.noResults',
              "default": 'No results available'
            }));
          }

          var maxConfidenceResult = results.reduce(function (prev, current) {
            return prev.confidence > current.confidence ? prev : current;
          });
          resolve(results.indexOf(maxConfidenceResult));
        } catch (error) {
          reject(error);
        }
      });
    }
  }, {
    key: "audioClearResult",
    value: function audioClearResult() {
      var _this39 = this;

      return new Promise( /*#__PURE__*/function () {
        var _ref29 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee29(resolve, reject) {
          return _regenerator["default"].wrap(function _callee29$(_context29) {
            while (1) {
              switch (_context29.prev = _context29.next) {
                case 0:
                  _context29.prev = 0;
                  _context29.next = 3;
                  return _this39.runtime.modelInference.clearInferenceResults('audio');

                case 3:
                  resolve('success');
                  _context29.next = 9;
                  break;

                case 6:
                  _context29.prev = 6;
                  _context29.t0 = _context29["catch"](0);
                  reject(_context29.t0);

                case 9:
                case "end":
                  return _context29.stop();
              }
            }
          }, _callee29, null, [[0, 6]]);
        }));

        return function (_x57, _x58) {
          return _ref29.apply(this, arguments);
        };
      }());
    }
  }, {
    key: "detectionInit",
    value: function detectionInit(args, util) {
      var _this40 = this;

      return new Promise( /*#__PURE__*/function () {
        var _ref30 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee30(resolve, reject) {
          return _regenerator["default"].wrap(function _callee30$(_context30) {
            while (1) {
              switch (_context30.prev = _context30.next) {
                case 0:
                  _context30.prev = 0;
                  _context30.next = 3;
                  return _this40.runtime.modelInference.switchTaskType('detection');

                case 3:
                  resolve('success');
                  _context30.next = 9;
                  break;

                case 6:
                  _context30.prev = 6;
                  _context30.t0 = _context30["catch"](0);
                  reject(_context30.t0);

                case 9:
                case "end":
                  return _context30.stop();
              }
            }
          }, _callee30, null, [[0, 6]]);
        }));

        return function (_x59, _x60) {
          return _ref30.apply(this, arguments);
        };
      }());
    } // 目标检测暂不需要设置模型输入大小

  }, {
    key: "detectionSetModelInputSize",
    value: function detectionSetModelInputSize(args, util) {
      var _this41 = this;

      return new Promise( /*#__PURE__*/function () {
        var _ref31 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee31(resolve, reject) {
          var MODEL_INPUT_SIZE;
          return _regenerator["default"].wrap(function _callee31$(_context31) {
            while (1) {
              switch (_context31.prev = _context31.next) {
                case 0:
                  _context31.prev = 0;
                  MODEL_INPUT_SIZE = args.MODEL_INPUT_SIZE;
                  _context31.next = 4;
                  return _this41.runtime.modelInference.changeModelInputSize(MODEL_INPUT_SIZE, 'detection');

                case 4:
                  resolve('success');
                  _context31.next = 10;
                  break;

                case 7:
                  _context31.prev = 7;
                  _context31.t0 = _context31["catch"](0);
                  reject(_context31.t0);

                case 10:
                case "end":
                  return _context31.stop();
              }
            }
          }, _callee31, null, [[0, 7]]);
        }));

        return function (_x61, _x62) {
          return _ref31.apply(this, arguments);
        };
      }());
    }
  }, {
    key: "detectionLoadModel",
    value: function detectionLoadModel(args, util) {
      var _this42 = this;

      return new Promise( /*#__PURE__*/function () {
        var _ref32 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee32(resolve, reject) {
          var MODEL_FILE, blockId;
          return _regenerator["default"].wrap(function _callee32$(_context32) {
            while (1) {
              switch (_context32.prev = _context32.next) {
                case 0:
                  _context32.prev = 0;
                  MODEL_FILE = args.MODEL_FILE;

                  if (MODEL_FILE) {
                    _context32.next = 5;
                    break;
                  }

                  _this42.runtime.modelInference.resetModelState();

                  return _context32.abrupt("return", reject((0, _translation.formatMessage)({
                    id: 'modelInference.error.selectModelFile',
                    "default": 'Please select a model file and try again'
                  })));

                case 5:
                  blockId = util.thread.peekStack();
                  _context32.next = 8;
                  return _this42.runtime.modelInference.loadModel(blockId, 'detection');

                case 8:
                  resolve('success');
                  _context32.next = 14;
                  break;

                case 11:
                  _context32.prev = 11;
                  _context32.t0 = _context32["catch"](0);
                  reject(_context32.t0);

                case 14:
                case "end":
                  return _context32.stop();
              }
            }
          }, _callee32, null, [[0, 11]]);
        }));

        return function (_x63, _x64) {
          return _ref32.apply(this, arguments);
        };
      }());
    }
  }, {
    key: "detectionUseCameraInference",
    value: function detectionUseCameraInference(args, util) {
      var _this43 = this;

      return new Promise( /*#__PURE__*/function () {
        var _ref33 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee33(resolve, reject) {
          return _regenerator["default"].wrap(function _callee33$(_context33) {
            while (1) {
              switch (_context33.prev = _context33.next) {
                case 0:
                  _context33.prev = 0;
                  _context33.next = 3;
                  return _this43.runtime.modelInference.startInferenceByWebcam('detection');

                case 3:
                  resolve('success');
                  _context33.next = 10;
                  break;

                case 6:
                  _context33.prev = 6;
                  _context33.t0 = _context33["catch"](0);
                  console.log('this.runtime.modelInference.startInferenceByWebcam error', _context33.t0);
                  reject(_context33.t0);

                case 10:
                case "end":
                  return _context33.stop();
              }
            }
          }, _callee33, null, [[0, 6]]);
        }));

        return function (_x65, _x66) {
          return _ref33.apply(this, arguments);
        };
      }());
    }
  }, {
    key: "detectionStopCameraInference",
    value: function detectionStopCameraInference(args, util) {
      var _this44 = this;

      return new Promise( /*#__PURE__*/function () {
        var _ref34 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee34(resolve, reject) {
          return _regenerator["default"].wrap(function _callee34$(_context34) {
            while (1) {
              switch (_context34.prev = _context34.next) {
                case 0:
                  _context34.prev = 0;
                  _context34.next = 3;
                  return _this44.runtime.modelInference.stopInference('detection');

                case 3:
                  resolve('success');
                  _context34.next = 9;
                  break;

                case 6:
                  _context34.prev = 6;
                  _context34.t0 = _context34["catch"](0);
                  reject(_context34.t0);

                case 9:
                case "end":
                  return _context34.stop();
              }
            }
          }, _callee34, null, [[0, 6]]);
        }));

        return function (_x67, _x68) {
          return _ref34.apply(this, arguments);
        };
      }());
    }
  }, {
    key: "detectionInferenceImage",
    value: function detectionInferenceImage(args, util) {
      var _this45 = this;

      return new Promise( /*#__PURE__*/function () {
        var _ref35 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee35(resolve, reject) {
          var IMAGE, blockId;
          return _regenerator["default"].wrap(function _callee35$(_context35) {
            while (1) {
              switch (_context35.prev = _context35.next) {
                case 0:
                  _context35.prev = 0;
                  IMAGE = args.IMAGE;

                  if (!IMAGE) {
                    reject((0, _translation.formatMessage)({
                      id: 'modelInference.error.selectImage',
                      "default": 'Please select an image and try again'
                    }));
                  }

                  blockId = util.thread.peekStack();
                  _context35.next = 6;
                  return _this45.runtime.modelInference.startInferenceByImage(blockId, 'detection');

                case 6:
                  resolve('success');
                  _context35.next = 12;
                  break;

                case 9:
                  _context35.prev = 9;
                  _context35.t0 = _context35["catch"](0);
                  reject(_context35.t0);

                case 12:
                case "end":
                  return _context35.stop();
              }
            }
          }, _callee35, null, [[0, 9]]);
        }));

        return function (_x69, _x70) {
          return _ref35.apply(this, arguments);
        };
      }());
    }
  }, {
    key: "isDetectionResultEmpty",
    value: function isDetectionResultEmpty(args, util) {
      var results = this.runtime.modelInference.getInferenceResults('detection');
      return results.length > 0;
    }
  }, {
    key: "detectionClearResult",
    value: function detectionClearResult(args, util) {
      var _this46 = this;

      return new Promise( /*#__PURE__*/function () {
        var _ref36 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee36(resolve, reject) {
          return _regenerator["default"].wrap(function _callee36$(_context36) {
            while (1) {
              switch (_context36.prev = _context36.next) {
                case 0:
                  _context36.prev = 0;
                  _context36.next = 3;
                  return _this46.runtime.modelInference.clearInferenceResults('detection');

                case 3:
                  resolve('success');
                  _context36.next = 9;
                  break;

                case 6:
                  _context36.prev = 6;
                  _context36.t0 = _context36["catch"](0);
                  reject(_context36.t0);

                case 9:
                case "end":
                  return _context36.stop();
              }
            }
          }, _callee36, null, [[0, 6]]);
        }));

        return function (_x71, _x72) {
          return _ref36.apply(this, arguments);
        };
      }());
    }
  }, {
    key: "detectionGetPropertyResultByIndex",
    value: function detectionGetPropertyResultByIndex(args, util) {
      var _this47 = this;

      return new Promise( /*#__PURE__*/function () {
        var _ref37 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee37(resolve, reject) {
          var INDEX, PROPERTY, results;
          return _regenerator["default"].wrap(function _callee37$(_context37) {
            while (1) {
              switch (_context37.prev = _context37.next) {
                case 0:
                  try {
                    INDEX = args.INDEX, PROPERTY = args.PROPERTY;
                    results = _this47.runtime.modelInference.getInferenceResults('detection');

                    if (results.length === 0) {
                      reject((0, _translation.formatMessage)({
                        id: 'modelInference.error.noResults',
                        "default": 'No results available'
                      }));
                    }

                    if (INDEX < 0 || INDEX >= results.length) {
                      reject((0, _translation.formatMessage)({
                        id: 'modelInference.error.indexOutOfBounds',
                        "default": 'Index out of bounds'
                      }));
                    }

                    if (PROPERTY === 'confidence') {
                      resolve(results[INDEX].score.toFixed(2));
                    } else if (PROPERTY === 'label') {
                      resolve(results[INDEX].label);
                    } else if (PROPERTY === 'x') {
                      resolve(results[INDEX].bbox[0].toFixed(2));
                    } else if (PROPERTY === 'y') {
                      resolve(results[INDEX].bbox[1].toFixed(2));
                    } else if (PROPERTY === 'width') {
                      resolve(results[INDEX].bbox[2].toFixed(2));
                    } else if (PROPERTY === 'height') {
                      resolve(results[INDEX].bbox[3].toFixed(2));
                    } else {
                      reject((0, _translation.formatMessage)({
                        id: 'modelInference.error.invalidProperty',
                        "default": 'Invalid property. Please use "confidence", "label", "x", "y", "width", or "height"'
                      }));
                    }
                  } catch (error) {
                    reject(error);
                  }

                case 1:
                case "end":
                  return _context37.stop();
              }
            }
          }, _callee37);
        }));

        return function (_x73, _x74) {
          return _ref37.apply(this, arguments);
        };
      }());
    }
  }, {
    key: "detectionGetResultCount",
    value: function detectionGetResultCount(args, util) {
      var _this48 = this;

      return new Promise(function (resolve, reject) {
        try {
          var results = _this48.runtime.modelInference.getInferenceResults('detection');

          resolve(results.length);
        } catch (error) {
          reject(error);
        }
      });
    }
  }, {
    key: "segmentationInit",
    value: function segmentationInit() {
      var _this49 = this;

      return new Promise( /*#__PURE__*/function () {
        var _ref38 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee38(resolve, reject) {
          return _regenerator["default"].wrap(function _callee38$(_context38) {
            while (1) {
              switch (_context38.prev = _context38.next) {
                case 0:
                  _context38.prev = 0;
                  _context38.next = 3;
                  return _this49.runtime.modelInference.switchTaskType('segmentation');

                case 3:
                  resolve('success');
                  _context38.next = 9;
                  break;

                case 6:
                  _context38.prev = 6;
                  _context38.t0 = _context38["catch"](0);
                  reject(_context38.t0);

                case 9:
                case "end":
                  return _context38.stop();
              }
            }
          }, _callee38, null, [[0, 6]]);
        }));

        return function (_x75, _x76) {
          return _ref38.apply(this, arguments);
        };
      }());
    }
  }, {
    key: "segmentationSetModelInputSize",
    value: function segmentationSetModelInputSize(args, util) {
      var _this50 = this;

      return new Promise( /*#__PURE__*/function () {
        var _ref39 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee39(resolve, reject) {
          var MODEL_INPUT_SIZE;
          return _regenerator["default"].wrap(function _callee39$(_context39) {
            while (1) {
              switch (_context39.prev = _context39.next) {
                case 0:
                  _context39.prev = 0;
                  MODEL_INPUT_SIZE = args.MODEL_INPUT_SIZE;
                  _context39.next = 4;
                  return _this50.runtime.modelInference.changeModelInputSize(MODEL_INPUT_SIZE, 'segmentation');

                case 4:
                  resolve('success');
                  _context39.next = 10;
                  break;

                case 7:
                  _context39.prev = 7;
                  _context39.t0 = _context39["catch"](0);
                  reject(_context39.t0);

                case 10:
                case "end":
                  return _context39.stop();
              }
            }
          }, _callee39, null, [[0, 7]]);
        }));

        return function (_x77, _x78) {
          return _ref39.apply(this, arguments);
        };
      }());
    }
  }, {
    key: "segmentationLoadModel",
    value: function segmentationLoadModel(args, util) {
      var _this51 = this;

      return new Promise( /*#__PURE__*/function () {
        var _ref40 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee40(resolve, reject) {
          var MODEL_FILE, blockId;
          return _regenerator["default"].wrap(function _callee40$(_context40) {
            while (1) {
              switch (_context40.prev = _context40.next) {
                case 0:
                  _context40.prev = 0;
                  MODEL_FILE = args.MODEL_FILE;

                  if (MODEL_FILE) {
                    _context40.next = 5;
                    break;
                  }

                  _this51.runtime.modelInference.resetModelState();

                  return _context40.abrupt("return", reject((0, _translation.formatMessage)({
                    id: 'modelInference.error.selectModelFile',
                    "default": 'Please select a model file and try again'
                  })));

                case 5:
                  blockId = util.thread.peekStack();
                  _context40.next = 8;
                  return _this51.runtime.modelInference.loadModel(blockId, 'segmentation');

                case 8:
                  resolve('success');
                  _context40.next = 14;
                  break;

                case 11:
                  _context40.prev = 11;
                  _context40.t0 = _context40["catch"](0);
                  reject(_context40.t0);

                case 14:
                case "end":
                  return _context40.stop();
              }
            }
          }, _callee40, null, [[0, 11]]);
        }));

        return function (_x79, _x80) {
          return _ref40.apply(this, arguments);
        };
      }());
    }
  }, {
    key: "segmentationUseCameraInference",
    value: function segmentationUseCameraInference(args, util) {
      var _this52 = this;

      return new Promise( /*#__PURE__*/function () {
        var _ref41 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee41(resolve, reject) {
          return _regenerator["default"].wrap(function _callee41$(_context41) {
            while (1) {
              switch (_context41.prev = _context41.next) {
                case 0:
                  _context41.prev = 0;
                  _context41.next = 3;
                  return _this52.runtime.modelInference.startInferenceByWebcam('segmentation');

                case 3:
                  resolve('success');
                  _context41.next = 10;
                  break;

                case 6:
                  _context41.prev = 6;
                  _context41.t0 = _context41["catch"](0);
                  console.log('this.runtime.modelInference.startInferenceByWebcam error', _context41.t0);
                  reject(_context41.t0);

                case 10:
                case "end":
                  return _context41.stop();
              }
            }
          }, _callee41, null, [[0, 6]]);
        }));

        return function (_x81, _x82) {
          return _ref41.apply(this, arguments);
        };
      }());
    }
  }, {
    key: "segmentationStopCameraInference",
    value: function segmentationStopCameraInference(args, util) {
      var _this53 = this;

      return new Promise( /*#__PURE__*/function () {
        var _ref42 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee42(resolve, reject) {
          return _regenerator["default"].wrap(function _callee42$(_context42) {
            while (1) {
              switch (_context42.prev = _context42.next) {
                case 0:
                  _context42.prev = 0;
                  _context42.next = 3;
                  return _this53.runtime.modelInference.stopInference('segmentation');

                case 3:
                  resolve('success');
                  _context42.next = 9;
                  break;

                case 6:
                  _context42.prev = 6;
                  _context42.t0 = _context42["catch"](0);
                  reject(_context42.t0);

                case 9:
                case "end":
                  return _context42.stop();
              }
            }
          }, _callee42, null, [[0, 6]]);
        }));

        return function (_x83, _x84) {
          return _ref42.apply(this, arguments);
        };
      }());
    }
  }, {
    key: "segmentationInferenceImage",
    value: function segmentationInferenceImage(args, util) {
      var _this54 = this;

      return new Promise( /*#__PURE__*/function () {
        var _ref43 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee43(resolve, reject) {
          var IMAGE, blockId;
          return _regenerator["default"].wrap(function _callee43$(_context43) {
            while (1) {
              switch (_context43.prev = _context43.next) {
                case 0:
                  _context43.prev = 0;
                  IMAGE = args.IMAGE;

                  if (!IMAGE) {
                    reject((0, _translation.formatMessage)({
                      id: 'modelInference.error.selectImage',
                      "default": 'Please select an image and try again'
                    }));
                  }

                  blockId = util.thread.peekStack();
                  _context43.next = 6;
                  return _this54.runtime.modelInference.startInferenceByImage(blockId, 'segmentation');

                case 6:
                  resolve('success');
                  _context43.next = 12;
                  break;

                case 9:
                  _context43.prev = 9;
                  _context43.t0 = _context43["catch"](0);
                  reject(_context43.t0);

                case 12:
                case "end":
                  return _context43.stop();
              }
            }
          }, _callee43, null, [[0, 9]]);
        }));

        return function (_x85, _x86) {
          return _ref43.apply(this, arguments);
        };
      }());
    }
  }, {
    key: "isSegmentationResultEmpty",
    value: function isSegmentationResultEmpty(args, util) {
      var results = this.runtime.modelInference.getInferenceResults('segmentation');
      return results.length > 0;
    }
  }, {
    key: "segmentationClearResult",
    value: function segmentationClearResult(args, util) {
      var _this55 = this;

      return new Promise( /*#__PURE__*/function () {
        var _ref44 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee44(resolve, reject) {
          return _regenerator["default"].wrap(function _callee44$(_context44) {
            while (1) {
              switch (_context44.prev = _context44.next) {
                case 0:
                  _context44.prev = 0;
                  _context44.next = 3;
                  return _this55.runtime.modelInference.clearInferenceResults('segmentation');

                case 3:
                  resolve('success');
                  _context44.next = 9;
                  break;

                case 6:
                  _context44.prev = 6;
                  _context44.t0 = _context44["catch"](0);
                  reject(_context44.t0);

                case 9:
                case "end":
                  return _context44.stop();
              }
            }
          }, _callee44, null, [[0, 6]]);
        }));

        return function (_x87, _x88) {
          return _ref44.apply(this, arguments);
        };
      }());
    }
  }, {
    key: "segmentationGetPropertyResultByIndex",
    value: function segmentationGetPropertyResultByIndex(args, util) {
      var _this56 = this;

      return new Promise(function (resolve, reject) {
        try {
          var INDEX = args.INDEX,
              PROPERTY = args.PROPERTY;

          var results = _this56.runtime.modelInference.getInferenceResults('segmentation');

          if (results.length === 0) {
            reject((0, _translation.formatMessage)({
              id: 'modelInference.error.noResults',
              "default": 'No results available'
            }));
          }

          if (INDEX < 0 || INDEX >= results.length) {
            reject((0, _translation.formatMessage)({
              id: 'modelInference.error.indexOutOfBounds',
              "default": 'Index out of bounds'
            }));
          }

          if (PROPERTY === 'confidence') {
            resolve(results[INDEX].score.toFixed(2));
          } else if (PROPERTY === 'label') {
            resolve(results[INDEX].label);
          } else if (PROPERTY === 'x') {
            resolve(results[INDEX].bbox[0].toFixed(2));
          } else if (PROPERTY === 'y') {
            resolve(results[INDEX].bbox[1].toFixed(2));
          } else if (PROPERTY === 'width') {
            resolve(results[INDEX].bbox[2].toFixed(2));
          } else if (PROPERTY === 'height') {
            resolve(results[INDEX].bbox[3].toFixed(2));
          } else {
            reject((0, _translation.formatMessage)({
              id: 'modelInference.error.invalidProperty',
              "default": 'Invalid property. Please use "confidence", "label", "x", "y", "width", or "height"'
            }));
          }
        } catch (error) {
          reject(error);
        }
      });
    }
  }, {
    key: "segmentationGetResultCount",
    value: function segmentationGetResultCount(args, util) {
      var _this57 = this;

      return new Promise(function (resolve, reject) {
        try {
          var results = _this57.runtime.modelInference.getInferenceResults('segmentation');

          resolve(results.length);
        } catch (error) {
          reject(error);
        }
      });
    }
  }, {
    key: "saveCameraImgToLocal",
    value: function saveCameraImgToLocal(args, util) {
      var _this58 = this;

      return new Promise( /*#__PURE__*/function () {
        var _ref45 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee45(resolve, reject) {
          var LOCAL_FOLDER;
          return _regenerator["default"].wrap(function _callee45$(_context45) {
            while (1) {
              switch (_context45.prev = _context45.next) {
                case 0:
                  _context45.prev = 0;
                  LOCAL_FOLDER = args.LOCAL_FOLDER;
                  _context45.next = 4;
                  return _this58.runtime.modelInference.saveCameraImgToLocal(LOCAL_FOLDER);

                case 4:
                  resolve('success');
                  _context45.next = 11;
                  break;

                case 7:
                  _context45.prev = 7;
                  _context45.t0 = _context45["catch"](0);

                  _this58.runtime.dfrobotAlert("错误", _context45.t0.message || '保存图片失败', {
                    mode: 1,
                    timeout: 3000,
                    noCloseBtn: true
                  });

                  reject(_context45.t0);

                case 11:
                case "end":
                  return _context45.stop();
              }
            }
          }, _callee45, null, [[0, 7]]);
        }));

        return function (_x89, _x90) {
          return _ref45.apply(this, arguments);
        };
      }());
    }
  }, {
    key: "toggleShowInferenceResult",
    value: function toggleShowInferenceResult(args, util) {
      var _this59 = this;

      return new Promise( /*#__PURE__*/function () {
        var _ref46 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee46(resolve, reject) {
          var SHOW_STATE;
          return _regenerator["default"].wrap(function _callee46$(_context46) {
            while (1) {
              switch (_context46.prev = _context46.next) {
                case 0:
                  try {
                    SHOW_STATE = args.SHOW_STATE;

                    _this59.runtime.modelInference.setInferenceResultVisible(SHOW_STATE === 'on');

                    resolve('success');
                  } catch (error) {
                    reject(error);
                  }

                case 1:
                case "end":
                  return _context46.stop();
              }
            }
          }, _callee46);
        }));

        return function (_x91, _x92) {
          return _ref46.apply(this, arguments);
        };
      }());
    }
  }, {
    key: "setVideoTransparency",
    value: function setVideoTransparency(args, util) {
      var _this60 = this;

      return new Promise( /*#__PURE__*/function () {
        var _ref47 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee47(resolve, reject) {
          var TRANSPARENCY;
          return _regenerator["default"].wrap(function _callee47$(_context47) {
            while (1) {
              switch (_context47.prev = _context47.next) {
                case 0:
                  try {
                    TRANSPARENCY = args.TRANSPARENCY;

                    _this60.runtime.modelInference.setStageVideoOpacity(parseInt(TRANSPARENCY));

                    resolve('success');
                  } catch (error) {
                    reject(error);
                  }

                case 1:
                case "end":
                  return _context47.stop();
              }
            }
          }, _callee47);
        }));

        return function (_x93, _x94) {
          return _ref47.apply(this, arguments);
        };
      }());
    }
  }, {
    key: "toggleModalOrStage",
    value: function toggleModalOrStage(args, util) {
      var _this61 = this;

      return new Promise( /*#__PURE__*/function () {
        var _ref48 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee48(resolve, reject) {
          var PREVIEW_MODE;
          return _regenerator["default"].wrap(function _callee48$(_context48) {
            while (1) {
              switch (_context48.prev = _context48.next) {
                case 0:
                  try {
                    PREVIEW_MODE = args.PREVIEW_MODE;

                    _this61.runtime.modelInference.setCameraPreviewMode(PREVIEW_MODE);

                    resolve('success');
                  } catch (error) {
                    reject(error);
                  }

                case 1:
                case "end":
                  return _context48.stop();
              }
            }
          }, _callee48);
        }));

        return function (_x95, _x96) {
          return _ref48.apply(this, arguments);
        };
      }());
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
    "modelInference.name": "Inference modelu",
    "modelInference.submenu.imageInput": "Obrazový vstup",
    "modelInference.submenu.classification": "Klasifikace obrazu",
    "modelInference.submenu.pose": "Klasifikace póz",
    "modelInference.submenu.text": "Klasifikace textu",
    "modelInference.submenu.audio": "Klasifikace zvuku",
    "modelInference.submenu.detection": "Detekce objektů",
    "modelInference.submenu.segmentation": "Segmentace instancí",
    "modelInference.block.turnVideoState": "Nastavit kameru na [VIDEO_STATE]",
    "modelInference.block.cameraToggle": "Přepnout na kameru [CAMERA_LIST]",
    "modelInference.block.toggleWebRtcVideo": "[VIDEO_STATE] WebRTC stream, IP adresa [IP_ADDRESS]",
    "modelInference.block.classifyInit": "Inicializovat klasifikaci obrazu",
    "modelInference.block.classifySetModelInputSize": "Nastavit vstupní velikost modelu klasifikace [MODEL_INPUT_SIZE]",
    "modelInference.block.classifyLoadModel": "Načíst model klasifikace obrazu z [MODEL_FILE]",
    "modelInference.block.classifyUseCameraInference": "Spustit klasifikaci obrazu pomocí kamery",
    "modelInference.block.classifyStopCameraInference": "Zastavit odvozování klasifikace obrazu",
    "modelInference.block.classifyGetConfidenceByIndex": "Spolehlivost klasifikace pro ID [INDEX]",
    "modelInference.block.classifyGetMaxConfidenceTag": "Třída s nejvyšší spolehlivostí",
    "modelInference.block.classifyGetMaxConfidenceTagIndex": "ID třídy s nejvyšší spolehlivostí",
    "modelInference.block.classifyClearResult": "Vymazat výsledky klasifikace",
    "modelInference.block.poseInit": "Inicializovat klasifikaci póz",
    "modelInference.block.poseLoadModel": "Načíst model klasifikace póz z [MODEL_FILE]",
    "modelInference.block.poseUseCameraInference": "Spustit klasifikaci póz pomocí kamery",
    "modelInference.block.poseStopCameraInference": "Zastavit odvozování klasifikace póz",
    "modelInference.block.poseGetConfidenceByIndex": "Spolehlivost pózy pro ID [INDEX]",
    "modelInference.block.poseGetMaxConfidenceTag": "Třída póz s nejvyšší spolehlivostí",
    "modelInference.block.poseGetMaxConfidenceTagIndex": "ID třídy póz s nejvyšší spolehlivostí",
    "modelInference.block.poseClearResult": "Vymazat výsledky klasifikace póz",
    "modelInference.block.textInit": "Inicializovat klasifikaci textu",
    "modelInference.block.textLoadModel": "Načíst model klasifikace textu z [MODEL_FILE]",
    "modelInference.block.textInferenceText": "Klasifikovat text [INFERENCETEXT]",
    "modelInference.block.textGetConfidenceByIndex": "Spolehlivost textu pro ID [INDEX]",
    "modelInference.block.textGetMaxConfidenceTag": "Třída textu s nejvyšší spolehlivostí",
    "modelInference.block.textGetMaxConfidenceTagIndex": "ID třídy textu s nejvyšší spolehlivostí",
    "modelInference.block.textClearResult": "Vymazat výsledky klasifikace textu",
    "modelInference.block.turnAudioState": "Nastavit mikrofon na [AUDIO_STATE]",
    "modelInference.block.audioToggle": "Přepnout na mikrofon [AUDIO_LIST]",
    "modelInference.block.audioInit": "Inicializovat klasifikaci zvuku",
    "modelInference.block.audioLoadModel": "Načíst model klasifikace zvuku z [MODEL_FILE]",
    "modelInference.block.audioStartInference": "Spustit klasifikaci zvuku",
    "modelInference.block.audioStopInference": "Zastavit klasifikaci zvuku",
    "modelInference.block.audioGetConfidenceByIndex": "Spolehlivost zvuku pro ID [INDEX]",
    "modelInference.block.audioGetMaxConfidenceTag": "Třída zvuku s nejvyšší spolehlivostí",
    "modelInference.block.audioGetMaxConfidenceTagIndex": "ID třídy zvuku s nejvyšší spolehlivostí",
    "modelInference.block.audioClearResult": "Vymazat výsledky klasifikace zvuku",
    "modelInference.block.detectionInit": "Inicializovat detekci objektů",
    "modelInference.block.detectionSetModelInputSize": "Nastavit vstupní velikost modelu detekce [MODEL_INPUT_SIZE]",
    "modelInference.block.detectionLoadModel": "Načíst model detekce objektů z [MODEL_FILE]",
    "modelInference.block.detectionUseCameraInference": "Spustit detekci objektů pomocí kamery",
    "modelInference.block.detectionStopCameraInference": "Zastavit odvozování detekce objektů",
    "modelInference.block.isDetectionResultEmpty": "Byl detekován objekt?",
    "modelInference.block.detectionClearResult": "Vymazat výsledky detekce",
    "modelInference.block.detectionGetResult": "Získat [PROPERTY] objektu [INDEX]",
    "modelInference.block.detectionGetResultCount": "Získat počet detekovaných objektů",
    "modelInference.default.sampleText": "ahoj",
    "modelInference.menu.videoOn": "Zapnuto",
    "modelInference.menu.videoOff": "Vypnuto",
    "modelInference.menu.detectionPropertyLabel": "štítek",
    "modelInference.menu.detectionPropertyConfidence": "spolehlivost",
    "modelInference.menu.detectionPropertyWidth": "šířka",
    "modelInference.menu.detectionPropertyHeight": "výška",
    "modelInference.error.selectModelFile": "Vyberte soubor modelu a zkuste to znovu",
    "modelInference.error.noResults": "Nejsou k dispozici žádné výsledky",
    "modelInference.error.indexOutOfBounds": "Index mimo rozsah",
    "modelInference.error.invalidProperty": "Neplatná vlastnost. Použijte \"spolehlivost\", \"štítek\", \"x\", \"y\", \"šířka\" nebo \"výška\".",
    "modelInference.block.toggleModalOrStage": "Použít [PREVIEW_MODE] pro zobrazení náhledu kamery",
    "modelInference.block.setTransparent": "Nastavit průhlednost videa na [TRANSPARENCY]",
    "modelInference.block.toggleShowInference": "[SHOW_STATE] vykreslit výsledek odvozování",
    "modelInference.block.saveCameraImgToLocal": "Kamera počítače pořídí snímek a uloží do místní složky [LOCAL_FOLDER]",
    "modelInference.block.classifyInferenceImage": "Provést klasifikaci pomocí obrázku [IMAGE]",
    "modelInference.block.poseInferenceImage": "Provést klasifikaci póz pomocí obrázku [IMAGE]",
    "modelInference.block.detectionInferenceImage": "Provést detekci pomocí obrázku [IMAGE]",
    "modelInference.block.segmentationInit": "Inicializovat segmentaci instancí",
    "modelInference.block.segmentationSetModelInputSize": "Nastavit vstupní velikost modelu segmentace instancí [MODEL_INPUT_SIZE]",
    "modelInference.block.segmentationLoadModel": "Načíst model segmentace instancí z [MODEL_FILE]",
    "modelInference.block.segmentationUseCameraInference": "Spustit segmentaci instancí pomocí kamery",
    "modelInference.block.segmentationStopCameraInference": "Zastavit odvozování segmentace instancí",
    "modelInference.block.segmentationInferenceImage": "Provést segmentaci pomocí obrázku [IMAGE]",
    "modelInference.block.segmentationGetPropertyResultByIndex": "Získat vlastnost [PROPERTY] výsledku segmentace [INDEX]",
    "modelInference.block.segmentationGetResultCount": "Získat počet výsledků segmentace instancí",
    "modelInference.block.segmentationClearResult": "Vymazat výsledky segmentace instancí",
    "modelInference.block.isSegmentationResultEmpty": "Byla detekována instance?",
    "modelInference.error.selectImage": "Vyberte obrázek a zkuste to znovu",
    "modelInference.error.invalidTransparency": "Neplatná průhlednost. Zadejte číslo mezi 0 a 100.",
    "modelInference.menu.previewModal": "Modální okno",
    "modelInference.menu.previewStage": "Scéna",
    "modelInference.menu.videoOnFlipped": "Zapnuto (zrcadleně)",
    "modelInference.submenu.gesture": "Klasifikace gest",
    "modelInference.block.gestureInit": "Inicializovat klasifikaci gest",
    "modelInference.block.gestureLoadModel": "Načíst model klasifikace gest z [MODEL_FILE]",
    "modelInference.block.gestureUseCameraInference": "Spustit klasifikaci gest pomocí kamery",
    "modelInference.block.gestureStopCameraInference": "Zastavit klasifikaci gest",
    "modelInference.block.gestureInferenceImage": "Klasifikovat gesto na obrázku [IMAGE]",
    "modelInference.block.gestureGetConfidenceByIndex": "Spolehlivost gesta pro ID [INDEX]",
    "modelInference.block.gestureGetMaxConfidenceTag": "Třída gest s nejvyšší spolehlivostí",
    "modelInference.block.gestureGetMaxConfidenceTagIndex": "ID třídy gest s nejvyšší spolehlivostí",
    "modelInference.block.gestureClearResult": "Vymazat výsledky klasifikace gest"
  },
  "en": {
    "modelInference.name": "Model Inference",
    "modelInference.submenu.imageInput": "Image Input",
    "modelInference.submenu.classification": "Image Classification",
    "modelInference.submenu.pose": "Pose Classification",
    "modelInference.submenu.text": "Text Classification",
    "modelInference.submenu.audio": "Audio Classification",
    "modelInference.submenu.detection": "Object Detection",
    "modelInference.submenu.segmentation": "Instance Segmentation",
    "modelInference.block.turnVideoState": "Turn camera [VIDEO_STATE]",
    "modelInference.block.cameraToggle": "Toggle camera [CAMERA_LIST]",
    "modelInference.block.toggleWebRtcVideo": "[VIDEO_STATE] WebRTC stream IP address [IP_ADDRESS]",
    "modelInference.block.classifyInit": "Init image classification",
    "modelInference.block.classifySetModelInputSize": "Set classification model input size [MODEL_INPUT_SIZE]",
    "modelInference.block.classifyLoadModel": "Load image classification model from [MODEL_FILE]",
    "modelInference.block.classifyUseCameraInference": "Start image classification by camera",
    "modelInference.block.classifyStopCameraInference": "Stop image classification inference",
    "modelInference.block.classifyGetConfidenceByIndex": "Classification confidence for ID [INDEX]",
    "modelInference.block.classifyGetMaxConfidenceTag": "Top confidence class",
    "modelInference.block.classifyGetMaxConfidenceTagIndex": "Top confidence class id",
    "modelInference.block.classifyClearResult": "Clear classification results",
    "modelInference.block.poseInit": "Init pose classification",
    "modelInference.block.poseLoadModel": "Load pose classification model from [MODEL_FILE]",
    "modelInference.block.poseUseCameraInference": "Start pose classification by camera",
    "modelInference.block.poseStopCameraInference": "Stop pose classification inference",
    "modelInference.block.poseGetConfidenceByIndex": "Pose confidence for ID [INDEX]",
    "modelInference.block.poseGetMaxConfidenceTag": "Top confidence pose class",
    "modelInference.block.poseGetMaxConfidenceTagIndex": "Top confidence pose class id",
    "modelInference.block.poseClearResult": "Clear pose classification results",
    "modelInference.block.textInit": "Init text classification",
    "modelInference.block.textLoadModel": "Load text classification model from [MODEL_FILE]",
    "modelInference.block.textInferenceText": "Classify text [INFERENCETEXT]",
    "modelInference.block.textGetConfidenceByIndex": "Text confidence for ID [INDEX]",
    "modelInference.block.textGetMaxConfidenceTag": "Top confidence text class",
    "modelInference.block.textGetMaxConfidenceTagIndex": "Top confidence text class id",
    "modelInference.block.textClearResult": "Clear text classification results",
    "modelInference.block.turnAudioState": "Turn audio [AUDIO_STATE]",
    "modelInference.block.audioToggle": "Toggle audio [AUDIO_LIST]",
    "modelInference.block.audioInit": "Init audio classification",
    "modelInference.block.audioLoadModel": "Load audio classification model from [MODEL_FILE]",
    "modelInference.block.audioStartInference": "Start audio classification",
    "modelInference.block.audioStopInference": "Stop audio classification",
    "modelInference.block.audioGetConfidenceByIndex": "Audio confidence for ID [INDEX]",
    "modelInference.block.audioGetMaxConfidenceTag": "Top confidence audio class",
    "modelInference.block.audioGetMaxConfidenceTagIndex": "Top confidence audio class id",
    "modelInference.block.audioClearResult": "Clear audio classification results",
    "modelInference.block.detectionInit": "Init image detection",
    "modelInference.block.detectionSetModelInputSize": "Set detection model input size [MODEL_INPUT_SIZE]",
    "modelInference.block.detectionLoadModel": "Load image detection model from [MODEL_FILE]",
    "modelInference.block.detectionUseCameraInference": "Start image detection by camera",
    "modelInference.block.detectionStopCameraInference": "Stop image detection inference",
    "modelInference.block.detectionClearResult": "Clear detection results",
    "modelInference.block.detectionGetResult": "Get detection result [INDEX] [PROPERTY]",
    "modelInference.block.detectionGetResultCount": "Get detection result count",
    "modelInference.block.isDetectionResultEmpty": "Exists detection result?",
    "modelInference.default.sampleText": "hello",
    "modelInference.menu.videoOn": "On",
    "modelInference.menu.videoOff": "Off",
    "modelInference.menu.detectionPropertyLabel": "label",
    "modelInference.menu.detectionPropertyConfidence": "confidence",
    "modelInference.menu.detectionPropertyWidth": "width",
    "modelInference.menu.detectionPropertyHeight": "height",
    "modelInference.error.selectModelFile": "Please select a model file and try again",
    "modelInference.error.noResults": "No results available",
    "modelInference.error.indexOutOfBounds": "Index out of bounds",
    "modelInference.error.invalidProperty": "Invalid property. Please use \"confidence\", \"label\", \"x\", \"y\", \"width\", or \"height\"",
    "modelInference.block.toggleModalOrStage": "Use [PREVIEW_MODE] to show camera preview",
    "modelInference.block.setTransparent": "Set video transparency to [TRANSPARENCY]",
    "modelInference.block.toggleShowInference": "[SHOW_STATE] draw inference result",
    "modelInference.block.saveCameraImgToLocal": "The computer camera take photo and save to local folder [LOCAL_FOLDER]",
    "modelInference.block.classifyInferenceImage": "Classify use image [IMAGE] to inference once",
    "modelInference.block.poseInferenceImage": "Pose use image [IMAGE] to inference once",
    "modelInference.block.detectionInferenceImage": "Detection use image [IMAGE] to inference once",
    "modelInference.block.segmentationInit": "Init image segmentation",
    "modelInference.block.segmentationSetModelInputSize": "Set segmentation model input size [MODEL_INPUT_SIZE]",
    "modelInference.block.segmentationLoadModel": "Load image segmentation model from [MODEL_FILE]",
    "modelInference.block.segmentationUseCameraInference": "Start image segmentation by camera",
    "modelInference.block.segmentationStopCameraInference": "Stop image segmentation inference",
    "modelInference.block.segmentationInferenceImage": "Segmentation use image [IMAGE] to inference once",
    "modelInference.block.segmentationGetPropertyResultByIndex": "Get segmentation result [INDEX] [PROPERTY]",
    "modelInference.block.segmentationGetResultCount": "Get segmentation inference result count",
    "modelInference.block.segmentationClearResult": "Clear segmentation inference results",
    "modelInference.block.isSegmentationResultEmpty": "Exists segmentation inference result?",
    "modelInference.error.selectImage": "Please select an image and try again",
    "modelInference.error.invalidTransparency": "Invalid transparency. Please use a numeric value between 0 and 100.",
    "modelInference.menu.previewModal": "Modal",
    "modelInference.menu.previewStage": "Stage",
    "modelInference.menu.videoOnFlipped": "On Flipped",
    "modelInference.submenu.gesture": "Gesture Classification",
    "modelInference.block.gestureInit": "Init gesture classification",
    "modelInference.block.gestureLoadModel": "Load gesture model from [MODEL_FILE]",
    "modelInference.block.gestureUseCameraInference": "Start gesture classification by camera",
    "modelInference.block.gestureStopCameraInference": "Stop gesture classification inference",
    "modelInference.block.gestureInferenceImage": "Classify gesture in image [IMAGE]",
    "modelInference.block.gestureGetConfidenceByIndex": "Gesture confidence for ID [INDEX]",
    "modelInference.block.gestureGetMaxConfidenceTag": "Top confidence gesture",
    "modelInference.block.gestureGetMaxConfidenceTagIndex": "Top confidence gesture ID",
    "modelInference.block.gestureClearResult": "Clear gesture classification results"
  },
  "ko": {
    "modelInference.name": "모델 추론",
    "modelInference.submenu.imageInput": "이미지 입력",
    "modelInference.submenu.classification": "이미지 분류",
    "modelInference.submenu.pose": "자세 분류",
    "modelInference.submenu.text": "텍스트 분류",
    "modelInference.submenu.audio": "음성 분류",
    "modelInference.submenu.detection": "객체 탐지",
    "modelInference.submenu.segmentation": "인스턴스 분할",
    "modelInference.block.turnVideoState": "카메라 [VIDEO_STATE]",
    "modelInference.block.cameraToggle": "카메라 [CAMERA_LIST](으)로 전환하기",
    "modelInference.block.toggleWebRtcVideo": "WebRTC 영상 전송 [VIDEO_STATE] IP 주소 [IP_ADDRESS]",
    "modelInference.block.classifyInit": "이미지 분류 초기화하기",
    "modelInference.block.classifySetModelInputSize": "이미지 분류 모델 입력 크기를 [MODEL_INPUT_SIZE](으)로 설정하기",
    "modelInference.block.classifyLoadModel": "[MODEL_FILE]에서 이미지 분류 모델 불러오기",
    "modelInference.block.classifyUseCameraInference": "카메라를 사용한 이미지 분류 추론 시작하기",
    "modelInference.block.classifyStopCameraInference": "카메라를 사용한 이미지 분류 추론 중지하기",
    "modelInference.block.classifyGetConfidenceByIndex": "이미지 분류 ID [INDEX]의 신뢰도",
    "modelInference.block.classifyGetMaxConfidenceTag": "이미지 분류에서 신뢰도가 가장 높은 클래스",
    "modelInference.block.classifyGetMaxConfidenceTagIndex": "이미지 분류에서 신뢰도가 가장 높은 클래스의 ID",
    "modelInference.block.classifyClearResult": "이미지 분류 추론 결과 지우기",
    "modelInference.block.poseInit": "자세 분류 초기화하기",
    "modelInference.block.poseLoadModel": "[MODEL_FILE]에서 자세 분류 모델 불러오기",
    "modelInference.block.poseUseCameraInference": "카메라를 사용한 자세 분류 추론 시작하기",
    "modelInference.block.poseStopCameraInference": "카메라를 사용한 자세 분류 추론 중지하기",
    "modelInference.block.poseGetConfidenceByIndex": "자세 분류 ID [INDEX]의 신뢰도",
    "modelInference.block.poseGetMaxConfidenceTag": "자세 분류에서 신뢰도가 가장 높은 클래스",
    "modelInference.block.poseGetMaxConfidenceTagIndex": "자세 분류에서 신뢰도가 가장 높은 클래스의 ID",
    "modelInference.block.poseClearResult": "자세 분류 추론 결과 지우기",
    "modelInference.block.textInit": "텍스트 분류 초기화하기",
    "modelInference.block.textLoadModel": "[MODEL_FILE]에서 텍스트 분류 모델 불러오기",
    "modelInference.block.textInferenceText": "[INFERENCETEXT]에 대해 텍스트 분류 추론 한 번 실행하기",
    "modelInference.block.textGetConfidenceByIndex": "텍스트 분류 ID [INDEX]의 신뢰도",
    "modelInference.block.textGetMaxConfidenceTag": "텍스트 분류에서 신뢰도가 가장 높은 클래스",
    "modelInference.block.textGetMaxConfidenceTagIndex": "텍스트 분류에서 신뢰도가 가장 높은 클래스의 ID",
    "modelInference.block.textClearResult": "텍스트 분류 추론 결과 지우기",
    "modelInference.block.turnAudioState": "마이크 [AUDIO_STATE]",
    "modelInference.block.audioToggle": "마이크 [AUDIO_LIST](으)로 전환하기",
    "modelInference.block.audioInit": "음성 분류 초기화하기",
    "modelInference.block.audioLoadModel": "[MODEL_FILE]에서 음성 분류 모델 불러오기",
    "modelInference.block.audioStartInference": "마이크를 사용한 음성 분류 추론 시작하기",
    "modelInference.block.audioStopInference": "마이크를 사용한 음성 분류 추론 중지하기",
    "modelInference.block.audioGetConfidenceByIndex": "음성 분류 ID [INDEX]의 신뢰도",
    "modelInference.block.audioGetMaxConfidenceTag": "음성 분류에서 신뢰도가 가장 높은 클래스",
    "modelInference.block.audioGetMaxConfidenceTagIndex": "음성 분류에서 신뢰도가 가장 높은 클래스의 ID",
    "modelInference.block.audioClearResult": "음성 분류 추론 결과 지우기",
    "modelInference.block.detectionInit": "객체 탐지 초기화하기",
    "modelInference.block.detectionSetModelInputSize": "탐지 모델 입력 크기를 [MODEL_INPUT_SIZE](으)로 설정하기",
    "modelInference.block.detectionLoadModel": "[MODEL_FILE]에서 객체 탐지 모델 불러오기",
    "modelInference.block.detectionUseCameraInference": "카메라를 사용한 객체 탐지 추론 시작하기",
    "modelInference.block.detectionStopCameraInference": "카메라를 사용한 객체 탐지 추론 중지하기",
    "modelInference.block.isDetectionResultEmpty": "객체가 탐지되었는가?",
    "modelInference.block.detectionClearResult": "객체 탐지 추론 결과 지우기",
    "modelInference.block.detectionGetResult": "[INDEX]번째 객체의 [PROPERTY] 가져오기",
    "modelInference.block.detectionGetResultCount": "탐지된 객체의 총 개수 가져오기",
    "modelInference.default.sampleText": "안녕하세요",
    "modelInference.menu.videoOn": "켜기",
    "modelInference.menu.videoOff": "끄기",
    "modelInference.menu.detectionPropertyLabel": "레이블",
    "modelInference.menu.detectionPropertyConfidence": "신뢰도",
    "modelInference.menu.detectionPropertyWidth": "너비",
    "modelInference.menu.detectionPropertyHeight": "높이",
    "modelInference.error.selectModelFile": "모델 파일을 선택한 후 다시 시도하세요",
    "modelInference.error.noResults": "아직 추론 결과가 없습니다",
    "modelInference.error.indexOutOfBounds": "인덱스가 범위를 벗어났습니다",
    "modelInference.error.invalidProperty": "유효하지 않은 속성입니다. \"confidence\", \"label\", \"x\", \"y\", \"width\" 또는 \"height\"를 사용하세요",
    "modelInference.block.toggleModalOrStage": "[PREVIEW_MODE](으)로 카메라 미리 보기 표시하기",
    "modelInference.block.setTransparent": "비디오 투명도를 [TRANSPARENCY](으)로 설정하기",
    "modelInference.block.toggleShowInference": "추론 결과 그리기 [SHOW_STATE]",
    "modelInference.block.saveCameraImgToLocal": "컴퓨터 카메라로 사진을 찍어 로컬 폴더 [LOCAL_FOLDER]에 저장하기",
    "modelInference.block.classifyInferenceImage": "이미지 [IMAGE](으)로 이미지 분류 추론 한 번 실행하기",
    "modelInference.block.poseInferenceImage": "이미지 [IMAGE](으)로 자세 분류 추론 한 번 실행하기",
    "modelInference.block.detectionInferenceImage": "이미지 [IMAGE](으)로 객체 탐지 추론 한 번 실행하기",
    "modelInference.block.segmentationInit": "인스턴스 분할 초기화하기",
    "modelInference.block.segmentationSetModelInputSize": "인스턴스 분할 모델 입력 크기를 [MODEL_INPUT_SIZE](으)로 설정하기",
    "modelInference.block.segmentationLoadModel": "[MODEL_FILE]에서 인스턴스 분할 모델 불러오기",
    "modelInference.block.segmentationUseCameraInference": "카메라를 사용한 인스턴스 분할 추론 시작하기",
    "modelInference.block.segmentationStopCameraInference": "카메라를 사용한 인스턴스 분할 추론 중지하기",
    "modelInference.block.segmentationInferenceImage": "이미지 [IMAGE](으)로 인스턴스 분할 추론 한 번 실행하기",
    "modelInference.block.segmentationGetPropertyResultByIndex": "[INDEX]번째 분할 결과의 [PROPERTY]",
    "modelInference.block.segmentationGetResultCount": "인스턴스 분할 결과 개수",
    "modelInference.block.segmentationClearResult": "인스턴스 분할 추론 결과 지우기",
    "modelInference.block.isSegmentationResultEmpty": "인스턴스가 탐지되었는가?",
    "modelInference.error.selectImage": "이미지를 선택한 후 다시 시도하세요",
    "modelInference.error.invalidTransparency": "유효하지 않은 투명도입니다. 0에서 100 사이의 숫자를 입력하세요.",
    "modelInference.menu.previewModal": "팝업 창",
    "modelInference.menu.previewStage": "무대",
    "modelInference.menu.videoOnFlipped": "좌우 반전 켜기",
    "modelInference.submenu.gesture": "손동작 분류",
    "modelInference.block.gestureInit": "손동작 분류 초기화하기",
    "modelInference.block.gestureLoadModel": "[MODEL_FILE]에서 손동작 분류 모델 불러오기",
    "modelInference.block.gestureUseCameraInference": "카메라를 사용한 손동작 분류 추론 시작하기",
    "modelInference.block.gestureStopCameraInference": "카메라를 사용한 손동작 분류 추론 중지하기",
    "modelInference.block.gestureInferenceImage": "이미지 [IMAGE](으)로 손동작 분류 추론 한 번 실행하기",
    "modelInference.block.gestureGetConfidenceByIndex": "손동작 분류 ID [INDEX]의 신뢰도",
    "modelInference.block.gestureGetMaxConfidenceTag": "손동작 분류에서 신뢰도가 가장 높은 클래스",
    "modelInference.block.gestureGetMaxConfidenceTagIndex": "손동작 분류에서 신뢰도가 가장 높은 클래스의 ID",
    "modelInference.block.gestureClearResult": "손동작 분류 추론 결과 지우기"
  },
  "ro": {
    "modelInference.name": "Inferență model",
    "modelInference.submenu.imageInput": "Intrare imagine",
    "modelInference.submenu.classification": "Clasificare imagini",
    "modelInference.submenu.pose": "Clasificare postură",
    "modelInference.submenu.text": "Clasificare text",
    "modelInference.submenu.audio": "Clasificare audio",
    "modelInference.submenu.detection": "Detectare obiecte",
    "modelInference.submenu.segmentation": "Segmentare instanțe",
    "modelInference.block.turnVideoState": "Comută camera [VIDEO_STATE]",
    "modelInference.block.cameraToggle": "Comută camera [CAMERA_LIST]",
    "modelInference.block.toggleWebRtcVideo": "[VIDEO_STATE] flux WebRTC adresa IP [IP_ADDRESS]",
    "modelInference.block.classifyInit": "Inițializează clasificarea imaginilor",
    "modelInference.block.classifySetModelInputSize": "Setează dimensiunea de intrare a modelului de clasificare [MODEL_INPUT_SIZE]",
    "modelInference.block.classifyLoadModel": "Încarcă modelul de clasificare a imaginilor din [MODEL_FILE]",
    "modelInference.block.classifyUseCameraInference": "Pornește clasificarea imaginilor cu camera",
    "modelInference.block.classifyStopCameraInference": "Oprește inferența de clasificare a imaginilor",
    "modelInference.block.classifyGetConfidenceByIndex": "Confidența clasificării pentru ID [INDEX]",
    "modelInference.block.classifyGetMaxConfidenceTag": "Clasa cu cea mai mare confidență",
    "modelInference.block.classifyGetMaxConfidenceTagIndex": "ID-ul clasei cu confidența maximă",
    "modelInference.block.classifyClearResult": "Șterge rezultatele clasificării",
    "modelInference.block.poseInit": "Inițializează clasificarea posturii",
    "modelInference.block.poseLoadModel": "Încarcă modelul de clasificare a posturii din [MODEL_FILE]",
    "modelInference.block.poseUseCameraInference": "Pornește clasificarea posturii cu camera",
    "modelInference.block.poseStopCameraInference": "Oprește inferența de clasificare a posturii",
    "modelInference.block.poseGetConfidenceByIndex": "Confidența posturii pentru ID [INDEX]",
    "modelInference.block.poseGetMaxConfidenceTag": "Clasa de postură cu confidența maximă",
    "modelInference.block.poseGetMaxConfidenceTagIndex": "ID-ul clasei de postură cu confidența maximă",
    "modelInference.block.poseClearResult": "Șterge rezultatele clasificării posturii",
    "modelInference.block.textInit": "Inițializează clasificarea textului",
    "modelInference.block.textLoadModel": "Încarcă modelul de clasificare a textului din [MODEL_FILE]",
    "modelInference.block.textInferenceText": "Clasifică textul [INFERENCETEXT]",
    "modelInference.block.textGetConfidenceByIndex": "Confidența textului pentru ID [INDEX]",
    "modelInference.block.textGetMaxConfidenceTag": "Clasa de text cu confidența maximă",
    "modelInference.block.textGetMaxConfidenceTagIndex": "ID-ul clasei de text cu confidența maximă",
    "modelInference.block.textClearResult": "Șterge rezultatele clasificării textului",
    "modelInference.block.turnAudioState": "Comută microfonul [AUDIO_STATE]",
    "modelInference.block.audioToggle": "Comută microfonul [AUDIO_LIST]",
    "modelInference.block.audioInit": "Inițializează clasificarea audio",
    "modelInference.block.audioLoadModel": "Încarcă modelul de clasificare audio din [MODEL_FILE]",
    "modelInference.block.audioStartInference": "Pornește clasificarea audio",
    "modelInference.block.audioStopInference": "Oprește clasificarea audio",
    "modelInference.block.audioGetConfidenceByIndex": "Confidența audio pentru ID [INDEX]",
    "modelInference.block.audioGetMaxConfidenceTag": "Clasa audio cu confidența maximă",
    "modelInference.block.audioGetMaxConfidenceTagIndex": "ID-ul clasei audio cu confidența maximă",
    "modelInference.block.audioClearResult": "Șterge rezultatele clasificării audio",
    "modelInference.block.detectionInit": "Inițializează detectarea obiectelor",
    "modelInference.block.detectionSetModelInputSize": "Setează dimensiunea de intrare a modelului de detectare [MODEL_INPUT_SIZE]",
    "modelInference.block.detectionLoadModel": "Încarcă modelul de detectare a obiectelor din [MODEL_FILE]",
    "modelInference.block.detectionUseCameraInference": "Pornește detectarea obiectelor cu camera",
    "modelInference.block.detectionStopCameraInference": "Oprește inferența de detectare a obiectelor",
    "modelInference.block.isDetectionResultEmpty": "Există rezultat al detectării?",
    "modelInference.block.detectionClearResult": "Șterge rezultatele detectării",
    "modelInference.block.detectionGetResult": "Obține rezultatul detectării [INDEX] [PROPERTY]",
    "modelInference.block.detectionGetResultCount": "Obține numărul rezultatelor detectării",
    "modelInference.default.sampleText": "salut",
    "modelInference.menu.videoOn": "Pornit",
    "modelInference.menu.videoOff": "Oprit",
    "modelInference.menu.detectionPropertyLabel": "etichetă",
    "modelInference.menu.detectionPropertyConfidence": "confidență",
    "modelInference.menu.detectionPropertyWidth": "lățime",
    "modelInference.menu.detectionPropertyHeight": "înălțime",
    "modelInference.error.selectModelFile": "Vă rugăm să selectați un fișier model și încercați din nou",
    "modelInference.error.noResults": "Niciun rezultat disponibil",
    "modelInference.error.indexOutOfBounds": "Indexul este în afara limitelor",
    "modelInference.error.invalidProperty": "Proprietate nevalidă. Utilizați \"confidence\", \"label\", \"x\", \"y\", \"width\" sau \"height\"",
    "modelInference.block.toggleModalOrStage": "Folosiți [PREVIEW_MODE] pentru a afișa previzualizarea camerei",
    "modelInference.block.setTransparent": "Setați transparența video la [TRANSPARENCY]",
    "modelInference.block.toggleShowInference": "[SHOW_STATE] desenează rezultatul inferenței",
    "modelInference.block.saveCameraImgToLocal": "Camera computerului face o fotografie și o salvează în folderul local [LOCAL_FOLDER]",
    "modelInference.block.classifyInferenceImage": "Clasifică folosind imaginea [IMAGE] pentru o inferență",
    "modelInference.block.poseInferenceImage": "Postură folosind imaginea [IMAGE] pentru o inferență",
    "modelInference.block.detectionInferenceImage": "Detectare folosind imaginea [IMAGE] pentru o inferență",
    "modelInference.block.segmentationInit": "Inițializează segmentarea instanțelor",
    "modelInference.block.segmentationSetModelInputSize": "Setează dimensiunea de intrare a modelului de segmentare [MODEL_INPUT_SIZE]",
    "modelInference.block.segmentationLoadModel": "Încarcă modelul de segmentare a imaginilor din [MODEL_FILE]",
    "modelInference.block.segmentationUseCameraInference": "Pornește segmentarea imaginilor cu camera",
    "modelInference.block.segmentationStopCameraInference": "Oprește inferența de segmentare a imaginilor",
    "modelInference.block.segmentationInferenceImage": "Segmentare folosind imaginea [IMAGE] pentru o inferență",
    "modelInference.block.segmentationGetPropertyResultByIndex": "Obține rezultatul segmentării [INDEX] [PROPERTY]",
    "modelInference.block.segmentationGetResultCount": "Obține numărul rezultatelor inferenței de segmentare",
    "modelInference.block.segmentationClearResult": "Șterge rezultatele inferenței de segmentare",
    "modelInference.block.isSegmentationResultEmpty": "Există rezultat al inferenței de segmentare?",
    "modelInference.error.selectImage": "Vă rugăm să selectați o imagine și încercați din nou",
    "modelInference.error.invalidTransparency": "Transparență nevalidă. Utilizați o valoare numerică între 0 și 100.",
    "modelInference.menu.previewModal": "Modal",
    "modelInference.menu.previewStage": "Scenă",
    "modelInference.menu.videoOnFlipped": "Pornit oglindit",
    "modelInference.submenu.gesture": "Clasificarea gesturilor",
    "modelInference.block.gestureInit": "Inițializează clasificarea gesturilor",
    "modelInference.block.gestureLoadModel": "Încarcă modelul de clasificare a gesturilor din [MODEL_FILE]",
    "modelInference.block.gestureUseCameraInference": "Pornește clasificarea gesturilor cu camera",
    "modelInference.block.gestureStopCameraInference": "Oprește inferența de clasificare a gesturilor",
    "modelInference.block.gestureInferenceImage": "Clasifică gestul din imaginea [IMAGE]",
    "modelInference.block.gestureGetConfidenceByIndex": "Gradul de încredere pentru gestul cu ID [INDEX]",
    "modelInference.block.gestureGetMaxConfidenceTag": "Clasa de gesturi cu cea mai mare încredere",
    "modelInference.block.gestureGetMaxConfidenceTagIndex": "ID-ul clasei de gesturi cu cea mai mare încredere",
    "modelInference.block.gestureClearResult": "Șterge rezultatele clasificării gesturilor"
  },
  "uk": {
    "modelInference.name": "Висновування моделі",
    "modelInference.submenu.imageInput": "Вхідне зображення",
    "modelInference.submenu.classification": "Класифікація зображень",
    "modelInference.submenu.pose": "Класифікація пози",
    "modelInference.submenu.text": "Класифікація тексту",
    "modelInference.submenu.audio": "Класифікація аудіо",
    "modelInference.submenu.detection": "Виявлення об'єктів",
    "modelInference.submenu.segmentation": "Сегментація екземплярів",
    "modelInference.block.turnVideoState": "Перемкнути камеру [VIDEO_STATE]",
    "modelInference.block.cameraToggle": "Перемкнути камеру [CAMERA_LIST]",
    "modelInference.block.toggleWebRtcVideo": "[VIDEO_STATE] WebRTC потік, IP-адреса [IP_ADDRESS]",
    "modelInference.block.classifyInit": "Ініціалізувати класифікацію зображень",
    "modelInference.block.classifySetModelInputSize": "Встановити вхідний розмір моделі класифікації [MODEL_INPUT_SIZE]",
    "modelInference.block.classifyLoadModel": "Завантажити модель класифікації зображень з [MODEL_FILE]",
    "modelInference.block.classifyUseCameraInference": "Почати класифікацію зображень за допомогою камери",
    "modelInference.block.classifyStopCameraInference": "Зупинити класифікацію зображень",
    "modelInference.block.classifyGetConfidenceByIndex": "Впевненість класифікації для ID [INDEX]",
    "modelInference.block.classifyGetMaxConfidenceTag": "Клас з найвищою впевненістю",
    "modelInference.block.classifyGetMaxConfidenceTagIndex": "ID класу з найвищою впевненістю",
    "modelInference.block.classifyClearResult": "Очистити результати класифікації",
    "modelInference.block.poseInit": "Ініціалізувати класифікацію пози",
    "modelInference.block.poseLoadModel": "Завантажити модель класифікації пози з [MODEL_FILE]",
    "modelInference.block.poseUseCameraInference": "Почати класифікацію пози за допомогою камери",
    "modelInference.block.poseStopCameraInference": "Зупинити класифікацію пози",
    "modelInference.block.poseGetConfidenceByIndex": "Впевненість пози для ID [INDEX]",
    "modelInference.block.poseGetMaxConfidenceTag": "Клас пози з найвищою впевненістю",
    "modelInference.block.poseGetMaxConfidenceTagIndex": "ID класу пози з найвищою впевненістю",
    "modelInference.block.poseClearResult": "Очистити результати класифікації пози",
    "modelInference.block.textInit": "Ініціалізувати класифікацію тексту",
    "modelInference.block.textLoadModel": "Завантажити модель класифікації тексту з [MODEL_FILE]",
    "modelInference.block.textInferenceText": "Класифікувати текст [INFERENCETEXT]",
    "modelInference.block.textGetConfidenceByIndex": "Впевненість текстової класифікації для ID [INDEX]",
    "modelInference.block.textGetMaxConfidenceTag": "Текстовий клас з найвищою впевненістю",
    "modelInference.block.textGetMaxConfidenceTagIndex": "ID текстового класу з найвищою впевненістю",
    "modelInference.block.textClearResult": "Очистити результати класифікації тексту",
    "modelInference.block.turnAudioState": "Перемкнути аудіо [AUDIO_STATE]",
    "modelInference.block.audioToggle": "Перемкнути аудіо [AUDIO_LIST]",
    "modelInference.block.audioInit": "Ініціалізувати класифікацію аудіо",
    "modelInference.block.audioLoadModel": "Завантажити модель класифікації аудіо з [MODEL_FILE]",
    "modelInference.block.audioStartInference": "Почати класифікацію аудіо",
    "modelInference.block.audioStopInference": "Зупинити класифікацію аудіо",
    "modelInference.block.audioGetConfidenceByIndex": "Впевненість аудіо для ID [INDEX]",
    "modelInference.block.audioGetMaxConfidenceTag": "Клас аудіо з найвищою впевненістю",
    "modelInference.block.audioGetMaxConfidenceTagIndex": "ID класу аудіо з найвищою впевненістю",
    "modelInference.block.audioClearResult": "Очистити результати класифікації аудіо",
    "modelInference.block.detectionInit": "Ініціалізувати виявлення об'єктів",
    "modelInference.block.detectionSetModelInputSize": "Встановити вхідний розмір моделі виявлення [MODEL_INPUT_SIZE]",
    "modelInference.block.detectionLoadModel": "Завантажити модель виявлення об'єктів з [MODEL_FILE]",
    "modelInference.block.detectionUseCameraInference": "Почати виявлення об'єктів за допомогою камери",
    "modelInference.block.detectionStopCameraInference": "Зупинити виявлення об'єктів",
    "modelInference.block.isDetectionResultEmpty": "Чи є результат виявлення?",
    "modelInference.block.detectionClearResult": "Очистити результати виявлення",
    "modelInference.block.detectionGetResult": "Отримати [PROPERTY] об'єкта [INDEX]",
    "modelInference.block.detectionGetResultCount": "Отримати кількість виявлених об'єктів",
    "modelInference.default.sampleText": "Привіт",
    "modelInference.menu.videoOn": "Увімкнено",
    "modelInference.menu.videoOff": "Вимкнено",
    "modelInference.menu.detectionPropertyLabel": "Мітка",
    "modelInference.menu.detectionPropertyConfidence": "Впевненість",
    "modelInference.menu.detectionPropertyWidth": "Ширина",
    "modelInference.menu.detectionPropertyHeight": "Висота",
    "modelInference.error.selectModelFile": "Виберіть файл моделі та спробуйте знову",
    "modelInference.error.noResults": "Немає результатів",
    "modelInference.error.indexOutOfBounds": "Індекс поза допустимими межами",
    "modelInference.error.invalidProperty": "Неправильна властивість. Будь ласка, використовуйте \"confidence\", \"label\", \"x\", \"y\", \"width\" або \"height\"",
    "modelInference.block.toggleModalOrStage": "Використовувати [PREVIEW_MODE] для перегляду з камери",
    "modelInference.block.setTransparent": "Встановити прозорість відео: [TRANSPARENCY]",
    "modelInference.block.toggleShowInference": "[SHOW_STATE] малювати результати висновування",
    "modelInference.block.saveCameraImgToLocal": "Зробити фото з камери комп'ютера та зберегти в папку [LOCAL_FOLDER]",
    "modelInference.block.classifyInferenceImage": "Виконати класифікацію зображення [IMAGE] один раз",
    "modelInference.block.poseInferenceImage": "Виконати класифікацію пози для зображення [IMAGE] один раз",
    "modelInference.block.detectionInferenceImage": "Виконати виявлення об'єктів для зображення [IMAGE] один раз",
    "modelInference.block.segmentationInit": "Ініціалізувати сегментацію зображень",
    "modelInference.block.segmentationSetModelInputSize": "Встановити вхідний розмір моделі сегментації [MODEL_INPUT_SIZE]",
    "modelInference.block.segmentationLoadModel": "Завантажити модель сегментації зображень з [MODEL_FILE]",
    "modelInference.block.segmentationUseCameraInference": "Почати сегментацію зображень за допомогою камери",
    "modelInference.block.segmentationStopCameraInference": "Зупинити сегментацію зображень",
    "modelInference.block.segmentationInferenceImage": "Виконати сегментацію зображення [IMAGE] один раз",
    "modelInference.block.segmentationGetPropertyResultByIndex": "Отримати [PROPERTY] результату сегментації [INDEX]",
    "modelInference.block.segmentationGetResultCount": "Отримати кількість результатів сегментації",
    "modelInference.block.segmentationClearResult": "Очистити результати сегментації",
    "modelInference.block.isSegmentationResultEmpty": "Чи є результат сегментації?",
    "modelInference.error.selectImage": "Виберіть зображення та спробуйте знову",
    "modelInference.error.invalidTransparency": "Неправильне значення прозорості. Будь ласка, використовуйте числове значення від 0 до 100.",
    "modelInference.menu.previewModal": "Модальне вікно",
    "modelInference.menu.previewStage": "Сцена",
    "modelInference.menu.videoOnFlipped": "Увімкнено (дзеркальне відображення)",
    "modelInference.submenu.gesture": "Класифікація жестів",
    "modelInference.block.gestureInit": "Ініціалізувати класифікацію жестів",
    "modelInference.block.gestureLoadModel": "Завантажити модель класифікації жестів із [MODEL_FILE]",
    "modelInference.block.gestureUseCameraInference": "Почати класифікацію жестів за допомогою камери",
    "modelInference.block.gestureStopCameraInference": "Зупинити класифікацію жестів",
    "modelInference.block.gestureInferenceImage": "Класифікувати жест на зображенні [IMAGE]",
    "modelInference.block.gestureGetConfidenceByIndex": "Впевненість класу жестів з ID [INDEX]",
    "modelInference.block.gestureGetMaxConfidenceTag": "Клас жестів із найвищою впевненістю",
    "modelInference.block.gestureGetMaxConfidenceTagIndex": "ID класу жестів із найвищою впевненістю",
    "modelInference.block.gestureClearResult": "Очистити результати класифікації жестів"
  },
  "zh-cn": {
    "modelInference.name": "模型推理",
    "modelInference.submenu.imageInput": "图像输入",
    "modelInference.submenu.classification": "图像分类",
    "modelInference.submenu.pose": "姿态分类",
    "modelInference.submenu.text": "文本分类",
    "modelInference.submenu.audio": "语音分类",
    "modelInference.submenu.detection": "目标检测",
    "modelInference.submenu.segmentation": "实例分割",
    "modelInference.block.turnVideoState": "[VIDEO_STATE]摄像头",
    "modelInference.block.cameraToggle": "切换至摄像头 [CAMERA_LIST]",
    "modelInference.block.toggleWebRtcVideo": "[VIDEO_STATE]WebRTC图传 IP地址[IP_ADDRESS]",
    "modelInference.block.classifyInit": "初始化图像分类",
    "modelInference.block.classifySetModelInputSize": "设置图像分类模型输入大小 [MODEL_INPUT_SIZE]",
    "modelInference.block.classifyLoadModel": "从[MODEL_FILE]加载图像分类模型",
    "modelInference.block.classifyUseCameraInference": "图像分类开始使用摄像头推理",
    "modelInference.block.classifyStopCameraInference": "图像分类停止使用摄像头推理",
    "modelInference.block.classifyGetConfidenceByIndex": "图像分类ID[INDEX]的置信度",
    "modelInference.block.classifyGetMaxConfidenceTag": "图像分类最高置信度的分类",
    "modelInference.block.classifyGetMaxConfidenceTagIndex": "图像分类最高置信度分类的ID",
    "modelInference.block.classifyClearResult": "清空图像分类推理结果",
    "modelInference.block.poseInit": "初始化姿态分类",
    "modelInference.block.poseLoadModel": "从[MODEL_FILE]加载姿态分类模型",
    "modelInference.block.poseUseCameraInference": "姿态分类开始使用摄像头推理",
    "modelInference.block.poseStopCameraInference": "姿态分类停止使用摄像头推理",
    "modelInference.block.poseGetConfidenceByIndex": "姿态分类ID[INDEX]的置信度",
    "modelInference.block.poseGetMaxConfidenceTag": "姿态分类最高置信度的分类",
    "modelInference.block.poseGetMaxConfidenceTagIndex": "姿态分类最高置信度分类的ID",
    "modelInference.block.poseClearResult": "清空姿态分类推理结果",
    "modelInference.block.textInit": "初始化文本分类",
    "modelInference.block.textLoadModel": "从[MODEL_FILE]加载文本分类模型",
    "modelInference.block.textInferenceText": "对[INFERENCETEXT]进行一次文本分类推理",
    "modelInference.block.textGetConfidenceByIndex": "文本分类ID[INDEX]的置信度",
    "modelInference.block.textGetMaxConfidenceTag": "文本分类最高置信度的分类",
    "modelInference.block.textGetMaxConfidenceTagIndex": "文本分类最高置信度分类的ID",
    "modelInference.block.textClearResult": "清空文本分类推理结果",
    "modelInference.block.turnAudioState": "[AUDIO_STATE]麦克风",
    "modelInference.block.audioToggle": "切换到麦克风[AUDIO_LIST]",
    "modelInference.block.audioInit": "初始化语音分类",
    "modelInference.block.audioLoadModel": "从[MODEL_FILE]加载语音分类模型",
    "modelInference.block.audioStartInference": "语音分类开始使用麦克风推理",
    "modelInference.block.audioStopInference": "语音分类停止使用麦克风推理",
    "modelInference.block.audioGetConfidenceByIndex": "语音分类ID[INDEX]的置信度",
    "modelInference.block.audioGetMaxConfidenceTag": "语音分类最高置信度的分类",
    "modelInference.block.audioGetMaxConfidenceTagIndex": "语音分类最高置信度分类的ID",
    "modelInference.block.audioClearResult": "清空语音分类推理结果",
    "modelInference.block.detectionInit": "初始化目标检测",
    "modelInference.block.detectionSetModelInputSize": "设置检测模型输入大小 [MODEL_INPUT_SIZE]",
    "modelInference.block.detectionLoadModel": "从[MODEL_FILE]加载目标检测模型",
    "modelInference.block.detectionUseCameraInference": "目标检测开始使用摄像头推理",
    "modelInference.block.detectionStopCameraInference": "目标检测停止使用摄像头推理",
    "modelInference.block.isDetectionResultEmpty": "检测到目标?",
    "modelInference.block.detectionClearResult": "清空目标检测推理结果",
    "modelInference.block.detectionGetResult": "获取第[INDEX]个目标的[PROPERTY]",
    "modelInference.block.detectionGetResultCount": "获取检测目标总数",
    "modelInference.default.sampleText": "你好",
    "modelInference.menu.videoOn": "开启",
    "modelInference.menu.videoOff": "关闭",
    "modelInference.menu.detectionPropertyLabel": "标签",
    "modelInference.menu.detectionPropertyConfidence": "置信度",
    "modelInference.menu.detectionPropertyWidth": "宽度",
    "modelInference.menu.detectionPropertyHeight": "高度",
    "modelInference.error.selectModelFile": "请选择模型文件后重试",
    "modelInference.error.noResults": "暂无推理结果",
    "modelInference.error.indexOutOfBounds": "索引超出范围",
    "modelInference.error.invalidProperty": "属性无效，请使用 \"confidence\"、\"label\"、\"x\"、\"y\"、\"width\" 或 \"height\"",
    "modelInference.block.toggleModalOrStage": "使用[PREVIEW_MODE]显示摄像头预览",
    "modelInference.block.setTransparent": "设置视频透明度为[TRANSPARENCY]",
    "modelInference.block.toggleShowInference": "[SHOW_STATE]绘制推理结果",
    "modelInference.block.saveCameraImgToLocal": "电脑摄像头拍照并保存到本地文件夹[LOCAL_FOLDER]",
    "modelInference.block.classifyInferenceImage": "使用图片[IMAGE]进行一次图像分类推理",
    "modelInference.block.poseInferenceImage": "使用图片[IMAGE]进行一次姿态分类推理",
    "modelInference.block.detectionInferenceImage": "使用图片[IMAGE]进行一次目标检测推理",
    "modelInference.block.segmentationInit": "初始化实例分割",
    "modelInference.block.segmentationSetModelInputSize": "设置实例分割模型输入大小[MODEL_INPUT_SIZE]",
    "modelInference.block.segmentationLoadModel": "从[MODEL_FILE]加载实例分割模型",
    "modelInference.block.segmentationUseCameraInference": "实例分割开始使用摄像头推理",
    "modelInference.block.segmentationStopCameraInference": "实例分割停止使用摄像头推理",
    "modelInference.block.segmentationInferenceImage": "使用图片[IMAGE]进行一次实例分割推理",
    "modelInference.block.segmentationGetPropertyResultByIndex": "第[INDEX]个分割结果的[PROPERTY]",
    "modelInference.block.segmentationGetResultCount": "实例分割结果数量",
    "modelInference.block.segmentationClearResult": "清空实例分割推理结果",
    "modelInference.block.isSegmentationResultEmpty": "检测到实例?",
    "modelInference.error.selectImage": "请选择图片后重试",
    "modelInference.error.invalidTransparency": "透明度无效，请输入0到100之间的数字。",
    "modelInference.menu.previewModal": "弹窗",
    "modelInference.menu.previewStage": "舞台",
    "modelInference.menu.videoOnFlipped": "镜像开启",
    "modelInference.submenu.gesture": "手势分类",
    "modelInference.block.gestureInit": "初始化手势分类",
    "modelInference.block.gestureLoadModel": "从[MODEL_FILE]加载手势分类模型",
    "modelInference.block.gestureUseCameraInference": "手势分类开始使用摄像头推理",
    "modelInference.block.gestureStopCameraInference": "手势分类停止使用摄像头推理",
    "modelInference.block.gestureInferenceImage": "使用图片[IMAGE]进行一次手势分类推理",
    "modelInference.block.gestureGetConfidenceByIndex": "手势分类ID[INDEX]的置信度",
    "modelInference.block.gestureGetMaxConfidenceTag": "手势分类最高置信度的分类",
    "modelInference.block.gestureGetMaxConfidenceTagIndex": "手势分类最高置信度分类的ID",
    "modelInference.block.gestureClearResult": "清空手势分类推理结果"
  }
};
exports["default"] = _default;

//# sourceURL=webpack:///./src/translation/locales/index.js?
}});
const value=module.exports;Ctor=value.default||value;if(typeof Ctor!=='function')throw new Error('WEB_PACKAGE_EXPORT_NOT_CONSTRUCTOR');loaded=true;}
return new Ctor(runtime,instanceId);},dispose(){disposed=true;Ctor=undefined;}};}
