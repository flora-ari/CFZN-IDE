// Fixed source a9eed5ec719cab668fffe43716596781c1f63abf9813d3e679c8837356f5005d; bootstrap is explicit, never module-import work.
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
},"./node_modules/@babel/runtime/helpers/defineProperty.js":
/*!***************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/defineProperty.js ***!
  \***************************************************************/
/*! no static exports found */function(module,exports){function _defineProperty(obj, key, value) {
  if (key in obj) {
    Object.defineProperty(obj, key, {
      value: value,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    obj[key] = value;
  }

  return obj;
}

module.exports = _defineProperty;

//# sourceURL=webpack:///./node_modules/@babel/runtime/helpers/defineProperty.js?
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
},"./node_modules/base64-js/index.js":
/*!*****************************************!*\
  !*** ./node_modules/base64-js/index.js ***!
  \*****************************************/
/*! no static exports found */function(module,exports,__webpack_require__){"use strict";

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
    parts.push(encodeChunk(
      uint8, i, (i + maxChunkLength) > len2 ? len2 : (i + maxChunkLength)
    ))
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
/*! no static exports found */function(module,exports,__webpack_require__){"use strict";/*!
 * The buffer module from node.js, for the browser.
 *
 * @author   Feross Aboukhadijeh <https://feross.org>
 * @license  MIT
 */
/* eslint-disable no-proto */



const base64 = __webpack_require__(/*! base64-js */ "./node_modules/base64-js/index.js")
const ieee754 = __webpack_require__(/*! ieee754 */ "./node_modules/ieee754/index.js")
const customInspectSymbol =
  (typeof Symbol === 'function' && typeof Symbol['for'] === 'function') // eslint-disable-line dot-notation
    ? Symbol['for']('nodejs.util.inspect.custom') // eslint-disable-line dot-notation
    : null

exports.Buffer = Buffer
exports.SlowBuffer = SlowBuffer
exports.INSPECT_MAX_BYTES = 50

const K_MAX_LENGTH = 0x7fffffff
exports.kMaxLength = K_MAX_LENGTH

/**
 * If `Buffer.TYPED_ARRAY_SUPPORT`:
 *   === true    Use Uint8Array implementation (fastest)
 *   === false   Print warning and recommend using `buffer` v4.x which has an Object
 *               implementation (most compatible, even IE6)
 *
 * Browsers that support typed arrays are IE 10+, Firefox 4+, Chrome 7+, Safari 5.1+,
 * Opera 11.6+, iOS 4.2+.
 *
 * We report that the browser does not support typed arrays if the are not subclassable
 * using __proto__. Firefox 4-29 lacks support for adding new properties to `Uint8Array`
 * (See: https://bugzilla.mozilla.org/show_bug.cgi?id=695438). IE 10 lacks support
 * for __proto__ and has a buggy typed array implementation.
 */
Buffer.TYPED_ARRAY_SUPPORT = typedArraySupport()

if (!Buffer.TYPED_ARRAY_SUPPORT && typeof console !== 'undefined' &&
    typeof console.error === 'function') {
  console.error(
    'This browser lacks typed array (Uint8Array) support which is required by ' +
    '`buffer` v5.x. Use `buffer` v4.x if you require old browser support.'
  )
}

function typedArraySupport () {
  // Can typed array instances can be augmented?
  try {
    const arr = new Uint8Array(1)
    const proto = { foo: function () { return 42 } }
    Object.setPrototypeOf(proto, Uint8Array.prototype)
    Object.setPrototypeOf(arr, proto)
    return arr.foo() === 42
  } catch (e) {
    return false
  }
}

Object.defineProperty(Buffer.prototype, 'parent', {
  enumerable: true,
  get: function () {
    if (!Buffer.isBuffer(this)) return undefined
    return this.buffer
  }
})

Object.defineProperty(Buffer.prototype, 'offset', {
  enumerable: true,
  get: function () {
    if (!Buffer.isBuffer(this)) return undefined
    return this.byteOffset
  }
})

function createBuffer (length) {
  if (length > K_MAX_LENGTH) {
    throw new RangeError('The value "' + length + '" is invalid for option "size"')
  }
  // Return an augmented `Uint8Array` instance
  const buf = new Uint8Array(length)
  Object.setPrototypeOf(buf, Buffer.prototype)
  return buf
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
  // Common case.
  if (typeof arg === 'number') {
    if (typeof encodingOrOffset === 'string') {
      throw new TypeError(
        'The "string" argument must be of type string. Received type number'
      )
    }
    return allocUnsafe(arg)
  }
  return from(arg, encodingOrOffset, length)
}

Buffer.poolSize = 8192 // not used by this implementation

function from (value, encodingOrOffset, length) {
  if (typeof value === 'string') {
    return fromString(value, encodingOrOffset)
  }

  if (ArrayBuffer.isView(value)) {
    return fromArrayView(value)
  }

  if (value == null) {
    throw new TypeError(
      'The first argument must be one of type string, Buffer, ArrayBuffer, Array, ' +
      'or Array-like Object. Received type ' + (typeof value)
    )
  }

  if (isInstance(value, ArrayBuffer) ||
      (value && isInstance(value.buffer, ArrayBuffer))) {
    return fromArrayBuffer(value, encodingOrOffset, length)
  }

  if (typeof SharedArrayBuffer !== 'undefined' &&
      (isInstance(value, SharedArrayBuffer) ||
      (value && isInstance(value.buffer, SharedArrayBuffer)))) {
    return fromArrayBuffer(value, encodingOrOffset, length)
  }

  if (typeof value === 'number') {
    throw new TypeError(
      'The "value" argument must not be of type number. Received type number'
    )
  }

  const valueOf = value.valueOf && value.valueOf()
  if (valueOf != null && valueOf !== value) {
    return Buffer.from(valueOf, encodingOrOffset, length)
  }

  const b = fromObject(value)
  if (b) return b

  if (typeof Symbol !== 'undefined' && Symbol.toPrimitive != null &&
      typeof value[Symbol.toPrimitive] === 'function') {
    return Buffer.from(value[Symbol.toPrimitive]('string'), encodingOrOffset, length)
  }

  throw new TypeError(
    'The first argument must be one of type string, Buffer, ArrayBuffer, Array, ' +
    'or Array-like Object. Received type ' + (typeof value)
  )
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
  return from(value, encodingOrOffset, length)
}

// Note: Change prototype *after* Buffer.from is defined to workaround Chrome bug:
// https://github.com/feross/buffer/pull/148
Object.setPrototypeOf(Buffer.prototype, Uint8Array.prototype)
Object.setPrototypeOf(Buffer, Uint8Array)

function assertSize (size) {
  if (typeof size !== 'number') {
    throw new TypeError('"size" argument must be of type number')
  } else if (size < 0) {
    throw new RangeError('The value "' + size + '" is invalid for option "size"')
  }
}

function alloc (size, fill, encoding) {
  assertSize(size)
  if (size <= 0) {
    return createBuffer(size)
  }
  if (fill !== undefined) {
    // Only pay attention to encoding if it's a string. This
    // prevents accidentally sending in a number that would
    // be interpreted as a start offset.
    return typeof encoding === 'string'
      ? createBuffer(size).fill(fill, encoding)
      : createBuffer(size).fill(fill)
  }
  return createBuffer(size)
}

/**
 * Creates a new filled Buffer instance.
 * alloc(size[, fill[, encoding]])
 **/
Buffer.alloc = function (size, fill, encoding) {
  return alloc(size, fill, encoding)
}

function allocUnsafe (size) {
  assertSize(size)
  return createBuffer(size < 0 ? 0 : checked(size) | 0)
}

/**
 * Equivalent to Buffer(num), by default creates a non-zero-filled Buffer instance.
 * */
Buffer.allocUnsafe = function (size) {
  return allocUnsafe(size)
}
/**
 * Equivalent to SlowBuffer(num), by default creates a non-zero-filled Buffer instance.
 */
Buffer.allocUnsafeSlow = function (size) {
  return allocUnsafe(size)
}

function fromString (string, encoding) {
  if (typeof encoding !== 'string' || encoding === '') {
    encoding = 'utf8'
  }

  if (!Buffer.isEncoding(encoding)) {
    throw new TypeError('Unknown encoding: ' + encoding)
  }

  const length = byteLength(string, encoding) | 0
  let buf = createBuffer(length)

  const actual = buf.write(string, encoding)

  if (actual !== length) {
    // Writing a hex string, for example, that contains invalid characters will
    // cause everything after the first invalid character to be ignored. (e.g.
    // 'abxxcd' will be treated as 'ab')
    buf = buf.slice(0, actual)
  }

  return buf
}

function fromArrayLike (array) {
  const length = array.length < 0 ? 0 : checked(array.length) | 0
  const buf = createBuffer(length)
  for (let i = 0; i < length; i += 1) {
    buf[i] = array[i] & 255
  }
  return buf
}

function fromArrayView (arrayView) {
  if (isInstance(arrayView, Uint8Array)) {
    const copy = new Uint8Array(arrayView)
    return fromArrayBuffer(copy.buffer, copy.byteOffset, copy.byteLength)
  }
  return fromArrayLike(arrayView)
}

function fromArrayBuffer (array, byteOffset, length) {
  if (byteOffset < 0 || array.byteLength < byteOffset) {
    throw new RangeError('"offset" is outside of buffer bounds')
  }

  if (array.byteLength < byteOffset + (length || 0)) {
    throw new RangeError('"length" is outside of buffer bounds')
  }

  let buf
  if (byteOffset === undefined && length === undefined) {
    buf = new Uint8Array(array)
  } else if (length === undefined) {
    buf = new Uint8Array(array, byteOffset)
  } else {
    buf = new Uint8Array(array, byteOffset, length)
  }

  // Return an augmented `Uint8Array` instance
  Object.setPrototypeOf(buf, Buffer.prototype)

  return buf
}

function fromObject (obj) {
  if (Buffer.isBuffer(obj)) {
    const len = checked(obj.length) | 0
    const buf = createBuffer(len)

    if (buf.length === 0) {
      return buf
    }

    obj.copy(buf, 0, 0, len)
    return buf
  }

  if (obj.length !== undefined) {
    if (typeof obj.length !== 'number' || numberIsNaN(obj.length)) {
      return createBuffer(0)
    }
    return fromArrayLike(obj)
  }

  if (obj.type === 'Buffer' && Array.isArray(obj.data)) {
    return fromArrayLike(obj.data)
  }
}

function checked (length) {
  // Note: cannot use `length < K_MAX_LENGTH` here because that fails when
  // length is NaN (which is otherwise coerced to zero.)
  if (length >= K_MAX_LENGTH) {
    throw new RangeError('Attempt to allocate Buffer larger than maximum ' +
                         'size: 0x' + K_MAX_LENGTH.toString(16) + ' bytes')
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
  return b != null && b._isBuffer === true &&
    b !== Buffer.prototype // so Buffer.isBuffer(Buffer.prototype) will be false
}

Buffer.compare = function compare (a, b) {
  if (isInstance(a, Uint8Array)) a = Buffer.from(a, a.offset, a.byteLength)
  if (isInstance(b, Uint8Array)) b = Buffer.from(b, b.offset, b.byteLength)
  if (!Buffer.isBuffer(a) || !Buffer.isBuffer(b)) {
    throw new TypeError(
      'The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array'
    )
  }

  if (a === b) return 0

  let x = a.length
  let y = b.length

  for (let i = 0, len = Math.min(x, y); i < len; ++i) {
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
  if (!Array.isArray(list)) {
    throw new TypeError('"list" argument must be an Array of Buffers')
  }

  if (list.length === 0) {
    return Buffer.alloc(0)
  }

  let i
  if (length === undefined) {
    length = 0
    for (i = 0; i < list.length; ++i) {
      length += list[i].length
    }
  }

  const buffer = Buffer.allocUnsafe(length)
  let pos = 0
  for (i = 0; i < list.length; ++i) {
    let buf = list[i]
    if (isInstance(buf, Uint8Array)) {
      if (pos + buf.length > buffer.length) {
        if (!Buffer.isBuffer(buf)) buf = Buffer.from(buf)
        buf.copy(buffer, pos)
      } else {
        Uint8Array.prototype.set.call(
          buffer,
          buf,
          pos
        )
      }
    } else if (!Buffer.isBuffer(buf)) {
      throw new TypeError('"list" argument must be an Array of Buffers')
    } else {
      buf.copy(buffer, pos)
    }
    pos += buf.length
  }
  return buffer
}

function byteLength (string, encoding) {
  if (Buffer.isBuffer(string)) {
    return string.length
  }
  if (ArrayBuffer.isView(string) || isInstance(string, ArrayBuffer)) {
    return string.byteLength
  }
  if (typeof string !== 'string') {
    throw new TypeError(
      'The "string" argument must be one of type string, Buffer, or ArrayBuffer. ' +
      'Received type ' + typeof string
    )
  }

  const len = string.length
  const mustMatch = (arguments.length > 2 && arguments[2] === true)
  if (!mustMatch && len === 0) return 0

  // Use a for loop to avoid recursion
  let loweredCase = false
  for (;;) {
    switch (encoding) {
      case 'ascii':
      case 'latin1':
      case 'binary':
        return len
      case 'utf8':
      case 'utf-8':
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
        if (loweredCase) {
          return mustMatch ? -1 : utf8ToBytes(string).length // assume utf8
        }
        encoding = ('' + encoding).toLowerCase()
        loweredCase = true
    }
  }
}
Buffer.byteLength = byteLength

function slowToString (encoding, start, end) {
  let loweredCase = false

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

  // Force coercion to uint32. This will also coerce falsey/NaN values to 0.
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

// This property is used by `Buffer.isBuffer` (and the `is-buffer` npm package)
// to detect a Buffer instance. It's not possible to use `instanceof Buffer`
// reliably in a browserify context because there could be multiple different
// copies of the 'buffer' package in use. This method works even for Buffer
// instances that were created from another copy of the `buffer` package.
// See: https://github.com/feross/buffer/issues/154
Buffer.prototype._isBuffer = true

function swap (b, n, m) {
  const i = b[n]
  b[n] = b[m]
  b[m] = i
}

Buffer.prototype.swap16 = function swap16 () {
  const len = this.length
  if (len % 2 !== 0) {
    throw new RangeError('Buffer size must be a multiple of 16-bits')
  }
  for (let i = 0; i < len; i += 2) {
    swap(this, i, i + 1)
  }
  return this
}

Buffer.prototype.swap32 = function swap32 () {
  const len = this.length
  if (len % 4 !== 0) {
    throw new RangeError('Buffer size must be a multiple of 32-bits')
  }
  for (let i = 0; i < len; i += 4) {
    swap(this, i, i + 3)
    swap(this, i + 1, i + 2)
  }
  return this
}

Buffer.prototype.swap64 = function swap64 () {
  const len = this.length
  if (len % 8 !== 0) {
    throw new RangeError('Buffer size must be a multiple of 64-bits')
  }
  for (let i = 0; i < len; i += 8) {
    swap(this, i, i + 7)
    swap(this, i + 1, i + 6)
    swap(this, i + 2, i + 5)
    swap(this, i + 3, i + 4)
  }
  return this
}

Buffer.prototype.toString = function toString () {
  const length = this.length
  if (length === 0) return ''
  if (arguments.length === 0) return utf8Slice(this, 0, length)
  return slowToString.apply(this, arguments)
}

Buffer.prototype.toLocaleString = Buffer.prototype.toString

Buffer.prototype.equals = function equals (b) {
  if (!Buffer.isBuffer(b)) throw new TypeError('Argument must be a Buffer')
  if (this === b) return true
  return Buffer.compare(this, b) === 0
}

Buffer.prototype.inspect = function inspect () {
  let str = ''
  const max = exports.INSPECT_MAX_BYTES
  str = this.toString('hex', 0, max).replace(/(.{2})/g, '$1 ').trim()
  if (this.length > max) str += ' ... '
  return '<Buffer ' + str + '>'
}
if (customInspectSymbol) {
  Buffer.prototype[customInspectSymbol] = Buffer.prototype.inspect
}

Buffer.prototype.compare = function compare (target, start, end, thisStart, thisEnd) {
  if (isInstance(target, Uint8Array)) {
    target = Buffer.from(target, target.offset, target.byteLength)
  }
  if (!Buffer.isBuffer(target)) {
    throw new TypeError(
      'The "target" argument must be one of type Buffer or Uint8Array. ' +
      'Received type ' + (typeof target)
    )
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

  let x = thisEnd - thisStart
  let y = end - start
  const len = Math.min(x, y)

  const thisCopy = this.slice(thisStart, thisEnd)
  const targetCopy = target.slice(start, end)

  for (let i = 0; i < len; ++i) {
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
  byteOffset = +byteOffset // Coerce to Number.
  if (numberIsNaN(byteOffset)) {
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
    if (typeof Uint8Array.prototype.indexOf === 'function') {
      if (dir) {
        return Uint8Array.prototype.indexOf.call(buffer, val, byteOffset)
      } else {
        return Uint8Array.prototype.lastIndexOf.call(buffer, val, byteOffset)
      }
    }
    return arrayIndexOf(buffer, [val], byteOffset, encoding, dir)
  }

  throw new TypeError('val must be string, number or Buffer')
}

function arrayIndexOf (arr, val, byteOffset, encoding, dir) {
  let indexSize = 1
  let arrLength = arr.length
  let valLength = val.length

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

  let i
  if (dir) {
    let foundIndex = -1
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
      let found = true
      for (let j = 0; j < valLength; j++) {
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
  const remaining = buf.length - offset
  if (!length) {
    length = remaining
  } else {
    length = Number(length)
    if (length > remaining) {
      length = remaining
    }
  }

  const strLen = string.length

  if (length > strLen / 2) {
    length = strLen / 2
  }
  let i
  for (i = 0; i < length; ++i) {
    const parsed = parseInt(string.substr(i * 2, 2), 16)
    if (numberIsNaN(parsed)) return i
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
    offset = offset >>> 0
    if (isFinite(length)) {
      length = length >>> 0
      if (encoding === undefined) encoding = 'utf8'
    } else {
      encoding = length
      length = undefined
    }
  } else {
    throw new Error(
      'Buffer.write(string, encoding, offset[, length]) is no longer supported'
    )
  }

  const remaining = this.length - offset
  if (length === undefined || length > remaining) length = remaining

  if ((string.length > 0 && (length < 0 || offset < 0)) || offset > this.length) {
    throw new RangeError('Attempt to write outside buffer bounds')
  }

  if (!encoding) encoding = 'utf8'

  let loweredCase = false
  for (;;) {
    switch (encoding) {
      case 'hex':
        return hexWrite(this, string, offset, length)

      case 'utf8':
      case 'utf-8':
        return utf8Write(this, string, offset, length)

      case 'ascii':
      case 'latin1':
      case 'binary':
        return asciiWrite(this, string, offset, length)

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
  const res = []

  let i = start
  while (i < end) {
    const firstByte = buf[i]
    let codePoint = null
    let bytesPerSequence = (firstByte > 0xEF)
      ? 4
      : (firstByte > 0xDF)
          ? 3
          : (firstByte > 0xBF)
              ? 2
              : 1

    if (i + bytesPerSequence <= end) {
      let secondByte, thirdByte, fourthByte, tempCodePoint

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
const MAX_ARGUMENTS_LENGTH = 0x1000

function decodeCodePointsArray (codePoints) {
  const len = codePoints.length
  if (len <= MAX_ARGUMENTS_LENGTH) {
    return String.fromCharCode.apply(String, codePoints) // avoid extra slice()
  }

  // Decode in chunks to avoid "call stack size exceeded".
  let res = ''
  let i = 0
  while (i < len) {
    res += String.fromCharCode.apply(
      String,
      codePoints.slice(i, i += MAX_ARGUMENTS_LENGTH)
    )
  }
  return res
}

function asciiSlice (buf, start, end) {
  let ret = ''
  end = Math.min(buf.length, end)

  for (let i = start; i < end; ++i) {
    ret += String.fromCharCode(buf[i] & 0x7F)
  }
  return ret
}

function latin1Slice (buf, start, end) {
  let ret = ''
  end = Math.min(buf.length, end)

  for (let i = start; i < end; ++i) {
    ret += String.fromCharCode(buf[i])
  }
  return ret
}

function hexSlice (buf, start, end) {
  const len = buf.length

  if (!start || start < 0) start = 0
  if (!end || end < 0 || end > len) end = len

  let out = ''
  for (let i = start; i < end; ++i) {
    out += hexSliceLookupTable[buf[i]]
  }
  return out
}

function utf16leSlice (buf, start, end) {
  const bytes = buf.slice(start, end)
  let res = ''
  // If bytes.length is odd, the last 8 bits must be ignored (same as node.js)
  for (let i = 0; i < bytes.length - 1; i += 2) {
    res += String.fromCharCode(bytes[i] + (bytes[i + 1] * 256))
  }
  return res
}

Buffer.prototype.slice = function slice (start, end) {
  const len = this.length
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

  const newBuf = this.subarray(start, end)
  // Return an augmented `Uint8Array` instance
  Object.setPrototypeOf(newBuf, Buffer.prototype)

  return newBuf
}

/*
 * Need to make sure that buffer isn't trying to write out of bounds.
 */
function checkOffset (offset, ext, length) {
  if ((offset % 1) !== 0 || offset < 0) throw new RangeError('offset is not uint')
  if (offset + ext > length) throw new RangeError('Trying to access beyond buffer length')
}

Buffer.prototype.readUintLE =
Buffer.prototype.readUIntLE = function readUIntLE (offset, byteLength, noAssert) {
  offset = offset >>> 0
  byteLength = byteLength >>> 0
  if (!noAssert) checkOffset(offset, byteLength, this.length)

  let val = this[offset]
  let mul = 1
  let i = 0
  while (++i < byteLength && (mul *= 0x100)) {
    val += this[offset + i] * mul
  }

  return val
}

Buffer.prototype.readUintBE =
Buffer.prototype.readUIntBE = function readUIntBE (offset, byteLength, noAssert) {
  offset = offset >>> 0
  byteLength = byteLength >>> 0
  if (!noAssert) {
    checkOffset(offset, byteLength, this.length)
  }

  let val = this[offset + --byteLength]
  let mul = 1
  while (byteLength > 0 && (mul *= 0x100)) {
    val += this[offset + --byteLength] * mul
  }

  return val
}

Buffer.prototype.readUint8 =
Buffer.prototype.readUInt8 = function readUInt8 (offset, noAssert) {
  offset = offset >>> 0
  if (!noAssert) checkOffset(offset, 1, this.length)
  return this[offset]
}

Buffer.prototype.readUint16LE =
Buffer.prototype.readUInt16LE = function readUInt16LE (offset, noAssert) {
  offset = offset >>> 0
  if (!noAssert) checkOffset(offset, 2, this.length)
  return this[offset] | (this[offset + 1] << 8)
}

Buffer.prototype.readUint16BE =
Buffer.prototype.readUInt16BE = function readUInt16BE (offset, noAssert) {
  offset = offset >>> 0
  if (!noAssert) checkOffset(offset, 2, this.length)
  return (this[offset] << 8) | this[offset + 1]
}

Buffer.prototype.readUint32LE =
Buffer.prototype.readUInt32LE = function readUInt32LE (offset, noAssert) {
  offset = offset >>> 0
  if (!noAssert) checkOffset(offset, 4, this.length)

  return ((this[offset]) |
      (this[offset + 1] << 8) |
      (this[offset + 2] << 16)) +
      (this[offset + 3] * 0x1000000)
}

Buffer.prototype.readUint32BE =
Buffer.prototype.readUInt32BE = function readUInt32BE (offset, noAssert) {
  offset = offset >>> 0
  if (!noAssert) checkOffset(offset, 4, this.length)

  return (this[offset] * 0x1000000) +
    ((this[offset + 1] << 16) |
    (this[offset + 2] << 8) |
    this[offset + 3])
}

Buffer.prototype.readBigUInt64LE = defineBigIntMethod(function readBigUInt64LE (offset) {
  offset = offset >>> 0
  validateNumber(offset, 'offset')
  const first = this[offset]
  const last = this[offset + 7]
  if (first === undefined || last === undefined) {
    boundsError(offset, this.length - 8)
  }

  const lo = first +
    this[++offset] * 2 ** 8 +
    this[++offset] * 2 ** 16 +
    this[++offset] * 2 ** 24

  const hi = this[++offset] +
    this[++offset] * 2 ** 8 +
    this[++offset] * 2 ** 16 +
    last * 2 ** 24

  return BigInt(lo) + (BigInt(hi) << BigInt(32))
})

Buffer.prototype.readBigUInt64BE = defineBigIntMethod(function readBigUInt64BE (offset) {
  offset = offset >>> 0
  validateNumber(offset, 'offset')
  const first = this[offset]
  const last = this[offset + 7]
  if (first === undefined || last === undefined) {
    boundsError(offset, this.length - 8)
  }

  const hi = first * 2 ** 24 +
    this[++offset] * 2 ** 16 +
    this[++offset] * 2 ** 8 +
    this[++offset]

  const lo = this[++offset] * 2 ** 24 +
    this[++offset] * 2 ** 16 +
    this[++offset] * 2 ** 8 +
    last

  return (BigInt(hi) << BigInt(32)) + BigInt(lo)
})

Buffer.prototype.readIntLE = function readIntLE (offset, byteLength, noAssert) {
  offset = offset >>> 0
  byteLength = byteLength >>> 0
  if (!noAssert) checkOffset(offset, byteLength, this.length)

  let val = this[offset]
  let mul = 1
  let i = 0
  while (++i < byteLength && (mul *= 0x100)) {
    val += this[offset + i] * mul
  }
  mul *= 0x80

  if (val >= mul) val -= Math.pow(2, 8 * byteLength)

  return val
}

Buffer.prototype.readIntBE = function readIntBE (offset, byteLength, noAssert) {
  offset = offset >>> 0
  byteLength = byteLength >>> 0
  if (!noAssert) checkOffset(offset, byteLength, this.length)

  let i = byteLength
  let mul = 1
  let val = this[offset + --i]
  while (i > 0 && (mul *= 0x100)) {
    val += this[offset + --i] * mul
  }
  mul *= 0x80

  if (val >= mul) val -= Math.pow(2, 8 * byteLength)

  return val
}

Buffer.prototype.readInt8 = function readInt8 (offset, noAssert) {
  offset = offset >>> 0
  if (!noAssert) checkOffset(offset, 1, this.length)
  if (!(this[offset] & 0x80)) return (this[offset])
  return ((0xff - this[offset] + 1) * -1)
}

Buffer.prototype.readInt16LE = function readInt16LE (offset, noAssert) {
  offset = offset >>> 0
  if (!noAssert) checkOffset(offset, 2, this.length)
  const val = this[offset] | (this[offset + 1] << 8)
  return (val & 0x8000) ? val | 0xFFFF0000 : val
}

Buffer.prototype.readInt16BE = function readInt16BE (offset, noAssert) {
  offset = offset >>> 0
  if (!noAssert) checkOffset(offset, 2, this.length)
  const val = this[offset + 1] | (this[offset] << 8)
  return (val & 0x8000) ? val | 0xFFFF0000 : val
}

Buffer.prototype.readInt32LE = function readInt32LE (offset, noAssert) {
  offset = offset >>> 0
  if (!noAssert) checkOffset(offset, 4, this.length)

  return (this[offset]) |
    (this[offset + 1] << 8) |
    (this[offset + 2] << 16) |
    (this[offset + 3] << 24)
}

Buffer.prototype.readInt32BE = function readInt32BE (offset, noAssert) {
  offset = offset >>> 0
  if (!noAssert) checkOffset(offset, 4, this.length)

  return (this[offset] << 24) |
    (this[offset + 1] << 16) |
    (this[offset + 2] << 8) |
    (this[offset + 3])
}

Buffer.prototype.readBigInt64LE = defineBigIntMethod(function readBigInt64LE (offset) {
  offset = offset >>> 0
  validateNumber(offset, 'offset')
  const first = this[offset]
  const last = this[offset + 7]
  if (first === undefined || last === undefined) {
    boundsError(offset, this.length - 8)
  }

  const val = this[offset + 4] +
    this[offset + 5] * 2 ** 8 +
    this[offset + 6] * 2 ** 16 +
    (last << 24) // Overflow

  return (BigInt(val) << BigInt(32)) +
    BigInt(first +
    this[++offset] * 2 ** 8 +
    this[++offset] * 2 ** 16 +
    this[++offset] * 2 ** 24)
})

Buffer.prototype.readBigInt64BE = defineBigIntMethod(function readBigInt64BE (offset) {
  offset = offset >>> 0
  validateNumber(offset, 'offset')
  const first = this[offset]
  const last = this[offset + 7]
  if (first === undefined || last === undefined) {
    boundsError(offset, this.length - 8)
  }

  const val = (first << 24) + // Overflow
    this[++offset] * 2 ** 16 +
    this[++offset] * 2 ** 8 +
    this[++offset]

  return (BigInt(val) << BigInt(32)) +
    BigInt(this[++offset] * 2 ** 24 +
    this[++offset] * 2 ** 16 +
    this[++offset] * 2 ** 8 +
    last)
})

Buffer.prototype.readFloatLE = function readFloatLE (offset, noAssert) {
  offset = offset >>> 0
  if (!noAssert) checkOffset(offset, 4, this.length)
  return ieee754.read(this, offset, true, 23, 4)
}

Buffer.prototype.readFloatBE = function readFloatBE (offset, noAssert) {
  offset = offset >>> 0
  if (!noAssert) checkOffset(offset, 4, this.length)
  return ieee754.read(this, offset, false, 23, 4)
}

Buffer.prototype.readDoubleLE = function readDoubleLE (offset, noAssert) {
  offset = offset >>> 0
  if (!noAssert) checkOffset(offset, 8, this.length)
  return ieee754.read(this, offset, true, 52, 8)
}

Buffer.prototype.readDoubleBE = function readDoubleBE (offset, noAssert) {
  offset = offset >>> 0
  if (!noAssert) checkOffset(offset, 8, this.length)
  return ieee754.read(this, offset, false, 52, 8)
}

function checkInt (buf, value, offset, ext, max, min) {
  if (!Buffer.isBuffer(buf)) throw new TypeError('"buffer" argument must be a Buffer instance')
  if (value > max || value < min) throw new RangeError('"value" argument is out of bounds')
  if (offset + ext > buf.length) throw new RangeError('Index out of range')
}

Buffer.prototype.writeUintLE =
Buffer.prototype.writeUIntLE = function writeUIntLE (value, offset, byteLength, noAssert) {
  value = +value
  offset = offset >>> 0
  byteLength = byteLength >>> 0
  if (!noAssert) {
    const maxBytes = Math.pow(2, 8 * byteLength) - 1
    checkInt(this, value, offset, byteLength, maxBytes, 0)
  }

  let mul = 1
  let i = 0
  this[offset] = value & 0xFF
  while (++i < byteLength && (mul *= 0x100)) {
    this[offset + i] = (value / mul) & 0xFF
  }

  return offset + byteLength
}

Buffer.prototype.writeUintBE =
Buffer.prototype.writeUIntBE = function writeUIntBE (value, offset, byteLength, noAssert) {
  value = +value
  offset = offset >>> 0
  byteLength = byteLength >>> 0
  if (!noAssert) {
    const maxBytes = Math.pow(2, 8 * byteLength) - 1
    checkInt(this, value, offset, byteLength, maxBytes, 0)
  }

  let i = byteLength - 1
  let mul = 1
  this[offset + i] = value & 0xFF
  while (--i >= 0 && (mul *= 0x100)) {
    this[offset + i] = (value / mul) & 0xFF
  }

  return offset + byteLength
}

Buffer.prototype.writeUint8 =
Buffer.prototype.writeUInt8 = function writeUInt8 (value, offset, noAssert) {
  value = +value
  offset = offset >>> 0
  if (!noAssert) checkInt(this, value, offset, 1, 0xff, 0)
  this[offset] = (value & 0xff)
  return offset + 1
}

Buffer.prototype.writeUint16LE =
Buffer.prototype.writeUInt16LE = function writeUInt16LE (value, offset, noAssert) {
  value = +value
  offset = offset >>> 0
  if (!noAssert) checkInt(this, value, offset, 2, 0xffff, 0)
  this[offset] = (value & 0xff)
  this[offset + 1] = (value >>> 8)
  return offset + 2
}

Buffer.prototype.writeUint16BE =
Buffer.prototype.writeUInt16BE = function writeUInt16BE (value, offset, noAssert) {
  value = +value
  offset = offset >>> 0
  if (!noAssert) checkInt(this, value, offset, 2, 0xffff, 0)
  this[offset] = (value >>> 8)
  this[offset + 1] = (value & 0xff)
  return offset + 2
}

Buffer.prototype.writeUint32LE =
Buffer.prototype.writeUInt32LE = function writeUInt32LE (value, offset, noAssert) {
  value = +value
  offset = offset >>> 0
  if (!noAssert) checkInt(this, value, offset, 4, 0xffffffff, 0)
  this[offset + 3] = (value >>> 24)
  this[offset + 2] = (value >>> 16)
  this[offset + 1] = (value >>> 8)
  this[offset] = (value & 0xff)
  return offset + 4
}

Buffer.prototype.writeUint32BE =
Buffer.prototype.writeUInt32BE = function writeUInt32BE (value, offset, noAssert) {
  value = +value
  offset = offset >>> 0
  if (!noAssert) checkInt(this, value, offset, 4, 0xffffffff, 0)
  this[offset] = (value >>> 24)
  this[offset + 1] = (value >>> 16)
  this[offset + 2] = (value >>> 8)
  this[offset + 3] = (value & 0xff)
  return offset + 4
}

function wrtBigUInt64LE (buf, value, offset, min, max) {
  checkIntBI(value, min, max, buf, offset, 7)

  let lo = Number(value & BigInt(0xffffffff))
  buf[offset++] = lo
  lo = lo >> 8
  buf[offset++] = lo
  lo = lo >> 8
  buf[offset++] = lo
  lo = lo >> 8
  buf[offset++] = lo
  let hi = Number(value >> BigInt(32) & BigInt(0xffffffff))
  buf[offset++] = hi
  hi = hi >> 8
  buf[offset++] = hi
  hi = hi >> 8
  buf[offset++] = hi
  hi = hi >> 8
  buf[offset++] = hi
  return offset
}

function wrtBigUInt64BE (buf, value, offset, min, max) {
  checkIntBI(value, min, max, buf, offset, 7)

  let lo = Number(value & BigInt(0xffffffff))
  buf[offset + 7] = lo
  lo = lo >> 8
  buf[offset + 6] = lo
  lo = lo >> 8
  buf[offset + 5] = lo
  lo = lo >> 8
  buf[offset + 4] = lo
  let hi = Number(value >> BigInt(32) & BigInt(0xffffffff))
  buf[offset + 3] = hi
  hi = hi >> 8
  buf[offset + 2] = hi
  hi = hi >> 8
  buf[offset + 1] = hi
  hi = hi >> 8
  buf[offset] = hi
  return offset + 8
}

Buffer.prototype.writeBigUInt64LE = defineBigIntMethod(function writeBigUInt64LE (value, offset = 0) {
  return wrtBigUInt64LE(this, value, offset, BigInt(0), BigInt('0xffffffffffffffff'))
})

Buffer.prototype.writeBigUInt64BE = defineBigIntMethod(function writeBigUInt64BE (value, offset = 0) {
  return wrtBigUInt64BE(this, value, offset, BigInt(0), BigInt('0xffffffffffffffff'))
})

Buffer.prototype.writeIntLE = function writeIntLE (value, offset, byteLength, noAssert) {
  value = +value
  offset = offset >>> 0
  if (!noAssert) {
    const limit = Math.pow(2, (8 * byteLength) - 1)

    checkInt(this, value, offset, byteLength, limit - 1, -limit)
  }

  let i = 0
  let mul = 1
  let sub = 0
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
  offset = offset >>> 0
  if (!noAssert) {
    const limit = Math.pow(2, (8 * byteLength) - 1)

    checkInt(this, value, offset, byteLength, limit - 1, -limit)
  }

  let i = byteLength - 1
  let mul = 1
  let sub = 0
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
  offset = offset >>> 0
  if (!noAssert) checkInt(this, value, offset, 1, 0x7f, -0x80)
  if (value < 0) value = 0xff + value + 1
  this[offset] = (value & 0xff)
  return offset + 1
}

Buffer.prototype.writeInt16LE = function writeInt16LE (value, offset, noAssert) {
  value = +value
  offset = offset >>> 0
  if (!noAssert) checkInt(this, value, offset, 2, 0x7fff, -0x8000)
  this[offset] = (value & 0xff)
  this[offset + 1] = (value >>> 8)
  return offset + 2
}

Buffer.prototype.writeInt16BE = function writeInt16BE (value, offset, noAssert) {
  value = +value
  offset = offset >>> 0
  if (!noAssert) checkInt(this, value, offset, 2, 0x7fff, -0x8000)
  this[offset] = (value >>> 8)
  this[offset + 1] = (value & 0xff)
  return offset + 2
}

Buffer.prototype.writeInt32LE = function writeInt32LE (value, offset, noAssert) {
  value = +value
  offset = offset >>> 0
  if (!noAssert) checkInt(this, value, offset, 4, 0x7fffffff, -0x80000000)
  this[offset] = (value & 0xff)
  this[offset + 1] = (value >>> 8)
  this[offset + 2] = (value >>> 16)
  this[offset + 3] = (value >>> 24)
  return offset + 4
}

Buffer.prototype.writeInt32BE = function writeInt32BE (value, offset, noAssert) {
  value = +value
  offset = offset >>> 0
  if (!noAssert) checkInt(this, value, offset, 4, 0x7fffffff, -0x80000000)
  if (value < 0) value = 0xffffffff + value + 1
  this[offset] = (value >>> 24)
  this[offset + 1] = (value >>> 16)
  this[offset + 2] = (value >>> 8)
  this[offset + 3] = (value & 0xff)
  return offset + 4
}

Buffer.prototype.writeBigInt64LE = defineBigIntMethod(function writeBigInt64LE (value, offset = 0) {
  return wrtBigUInt64LE(this, value, offset, -BigInt('0x8000000000000000'), BigInt('0x7fffffffffffffff'))
})

Buffer.prototype.writeBigInt64BE = defineBigIntMethod(function writeBigInt64BE (value, offset = 0) {
  return wrtBigUInt64BE(this, value, offset, -BigInt('0x8000000000000000'), BigInt('0x7fffffffffffffff'))
})

function checkIEEE754 (buf, value, offset, ext, max, min) {
  if (offset + ext > buf.length) throw new RangeError('Index out of range')
  if (offset < 0) throw new RangeError('Index out of range')
}

function writeFloat (buf, value, offset, littleEndian, noAssert) {
  value = +value
  offset = offset >>> 0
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
  value = +value
  offset = offset >>> 0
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
  if (!Buffer.isBuffer(target)) throw new TypeError('argument should be a Buffer')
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
  if (start < 0 || start >= this.length) throw new RangeError('Index out of range')
  if (end < 0) throw new RangeError('sourceEnd out of bounds')

  // Are we oob?
  if (end > this.length) end = this.length
  if (target.length - targetStart < end - start) {
    end = target.length - targetStart + start
  }

  const len = end - start

  if (this === target && typeof Uint8Array.prototype.copyWithin === 'function') {
    // Use built-in when available, missing from IE11
    this.copyWithin(targetStart, start, end)
  } else {
    Uint8Array.prototype.set.call(
      target,
      this.subarray(start, end),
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
    if (encoding !== undefined && typeof encoding !== 'string') {
      throw new TypeError('encoding must be a string')
    }
    if (typeof encoding === 'string' && !Buffer.isEncoding(encoding)) {
      throw new TypeError('Unknown encoding: ' + encoding)
    }
    if (val.length === 1) {
      const code = val.charCodeAt(0)
      if ((encoding === 'utf8' && code < 128) ||
          encoding === 'latin1') {
        // Fast path: If `val` fits into a single byte, use that numeric value.
        val = code
      }
    }
  } else if (typeof val === 'number') {
    val = val & 255
  } else if (typeof val === 'boolean') {
    val = Number(val)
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

  let i
  if (typeof val === 'number') {
    for (i = start; i < end; ++i) {
      this[i] = val
    }
  } else {
    const bytes = Buffer.isBuffer(val)
      ? val
      : Buffer.from(val, encoding)
    const len = bytes.length
    if (len === 0) {
      throw new TypeError('The value "' + val +
        '" is invalid for argument "value"')
    }
    for (i = 0; i < end - start; ++i) {
      this[i + start] = bytes[i % len]
    }
  }

  return this
}

// CUSTOM ERRORS
// =============

// Simplified versions from Node, changed for Buffer-only usage
const errors = {}
function E (sym, getMessage, Base) {
  errors[sym] = class NodeError extends Base {
    constructor () {
      super()

      Object.defineProperty(this, 'message', {
        value: getMessage.apply(this, arguments),
        writable: true,
        configurable: true
      })

      // Add the error code to the name to include it in the stack trace.
      this.name = `${this.name} [${sym}]`
      // Access the stack to generate the error message including the error code
      // from the name.
      this.stack // eslint-disable-line no-unused-expressions
      // Reset the name to the actual name.
      delete this.name
    }

    get code () {
      return sym
    }

    set code (value) {
      Object.defineProperty(this, 'code', {
        configurable: true,
        enumerable: true,
        value,
        writable: true
      })
    }

    toString () {
      return `${this.name} [${sym}]: ${this.message}`
    }
  }
}

E('ERR_BUFFER_OUT_OF_BOUNDS',
  function (name) {
    if (name) {
      return `${name} is outside of buffer bounds`
    }

    return 'Attempt to access memory outside buffer bounds'
  }, RangeError)
E('ERR_INVALID_ARG_TYPE',
  function (name, actual) {
    return `The "${name}" argument must be of type number. Received type ${typeof actual}`
  }, TypeError)
E('ERR_OUT_OF_RANGE',
  function (str, range, input) {
    let msg = `The value of "${str}" is out of range.`
    let received = input
    if (Number.isInteger(input) && Math.abs(input) > 2 ** 32) {
      received = addNumericalSeparator(String(input))
    } else if (typeof input === 'bigint') {
      received = String(input)
      if (input > BigInt(2) ** BigInt(32) || input < -(BigInt(2) ** BigInt(32))) {
        received = addNumericalSeparator(received)
      }
      received += 'n'
    }
    msg += ` It must be ${range}. Received ${received}`
    return msg
  }, RangeError)

function addNumericalSeparator (val) {
  let res = ''
  let i = val.length
  const start = val[0] === '-' ? 1 : 0
  for (; i >= start + 4; i -= 3) {
    res = `_${val.slice(i - 3, i)}${res}`
  }
  return `${val.slice(0, i)}${res}`
}

// CHECK FUNCTIONS
// ===============

function checkBounds (buf, offset, byteLength) {
  validateNumber(offset, 'offset')
  if (buf[offset] === undefined || buf[offset + byteLength] === undefined) {
    boundsError(offset, buf.length - (byteLength + 1))
  }
}

function checkIntBI (value, min, max, buf, offset, byteLength) {
  if (value > max || value < min) {
    const n = typeof min === 'bigint' ? 'n' : ''
    let range
    if (byteLength > 3) {
      if (min === 0 || min === BigInt(0)) {
        range = `>= 0${n} and < 2${n} ** ${(byteLength + 1) * 8}${n}`
      } else {
        range = `>= -(2${n} ** ${(byteLength + 1) * 8 - 1}${n}) and < 2 ** ` +
                `${(byteLength + 1) * 8 - 1}${n}`
      }
    } else {
      range = `>= ${min}${n} and <= ${max}${n}`
    }
    throw new errors.ERR_OUT_OF_RANGE('value', range, value)
  }
  checkBounds(buf, offset, byteLength)
}

function validateNumber (value, name) {
  if (typeof value !== 'number') {
    throw new errors.ERR_INVALID_ARG_TYPE(name, 'number', value)
  }
}

function boundsError (value, length, type) {
  if (Math.floor(value) !== value) {
    validateNumber(value, type)
    throw new errors.ERR_OUT_OF_RANGE(type || 'offset', 'an integer', value)
  }

  if (length < 0) {
    throw new errors.ERR_BUFFER_OUT_OF_BOUNDS()
  }

  throw new errors.ERR_OUT_OF_RANGE(type || 'offset',
                                    `>= ${type ? 1 : 0} and <= ${length}`,
                                    value)
}

// HELPER FUNCTIONS
// ================

const INVALID_BASE64_RE = /[^+/0-9A-Za-z-_]/g

function base64clean (str) {
  // Node takes equal signs as end of the Base64 encoding
  str = str.split('=')[0]
  // Node strips out invalid characters like \n and \t from the string, base64-js does not
  str = str.trim().replace(INVALID_BASE64_RE, '')
  // Node converts strings with length < 2 to ''
  if (str.length < 2) return ''
  // Node allows for non-padded base64 strings (missing trailing ===), base64-js does not
  while (str.length % 4 !== 0) {
    str = str + '='
  }
  return str
}

function utf8ToBytes (string, units) {
  units = units || Infinity
  let codePoint
  const length = string.length
  let leadSurrogate = null
  const bytes = []

  for (let i = 0; i < length; ++i) {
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
  const byteArray = []
  for (let i = 0; i < str.length; ++i) {
    // Node's code seems to be doing this and not & 0x7F..
    byteArray.push(str.charCodeAt(i) & 0xFF)
  }
  return byteArray
}

function utf16leToBytes (str, units) {
  let c, hi, lo
  const byteArray = []
  for (let i = 0; i < str.length; ++i) {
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
  let i
  for (i = 0; i < length; ++i) {
    if ((i + offset >= dst.length) || (i >= src.length)) break
    dst[i + offset] = src[i]
  }
  return i
}

// ArrayBuffer or Uint8Array objects from other contexts (i.e. iframes) do not pass
// the `instanceof` check but they should be treated as of that type.
// See: https://github.com/feross/buffer/issues/166
function isInstance (obj, type) {
  return obj instanceof type ||
    (obj != null && obj.constructor != null && obj.constructor.name != null &&
      obj.constructor.name === type.name)
}
function numberIsNaN (obj) {
  // For IE11 support
  return obj !== obj // eslint-disable-line no-self-compare
}

// Create lookup table for `toString('hex')`
// See: https://github.com/feross/buffer/issues/219
const hexSliceLookupTable = (function () {
  const alphabet = '0123456789abcdef'
  const table = new Array(256)
  for (let i = 0; i < 16; ++i) {
    const i16 = i * 16
    for (let j = 0; j < 16; ++j) {
      table[i16 + j] = alphabet[i] + alphabet[j]
    }
  }
  return table
})()

// Return not function with Error if BigInt not supported
function defineBigIntMethod (fn) {
  return typeof BigInt === 'undefined' ? BufferBigIntNotDefined : fn
}

function BufferBigIntNotDefined () {
  throw new Error('BigInt not supported')
}


//# sourceURL=webpack:///./node_modules/buffer/index.js?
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
  PICTUREAIDIRSETTING: 'pictureai_dir_setting',
  SETTINGS: 'settings',
  PICTUREAIUSERCONFIG: 'pictureai_userserver',
  PICTUREAIIMAGESETTING: 'pictureai_img_setting',
  SLIDER: 'slider',
  IMGSETTINGS: 'img_setting',
  ONLINEIMGSETTING: 'online_img_setting',
  FORMSETTING: 'form_settings',
  DIRSETTINGS: 'dir_setting',
  CAMERALIST: 'cameralist_menu'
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
},"./src/image/block.png":
/*!*****************************!*\
  !*** ./src/image/block.png ***!
  \*****************************/
/*! exports provided: default */function(module,__webpack_exports__,__webpack_require__){"use strict";__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAH8AAAB/CAYAAADGvR0TAAAJuElEQVR4Xu2d65UeNQyG5QpgKyCpAFIBSQWECggVQCpItgLSAUkFhArYrYCkAkIFJBWI8y72xjuMRx5bHmu8nnNyNj88l0+PJEvyzTEzU6fLOec6vdrEa5n5MRH90eljLt2E30n0RHSv4fcT+3wzEfW1/ImgqwQm/K7i7/vyvvB7BXzM/JKIXnjZXzvnEHgdft3rPn/Ctx3tXxPRVSuTcM7BAg+/DFn+l0T0TUMBbKWRotu/7AWooUCQYplw+y1/I54tpPETPhF16/Mn/NYSWHn+tPwboUzLn5aftr4h+nxmRmD1NRGFAAupXUjvPhDRKyJ6R0TvnXMfOzijJq+8t30+M39HRE895Ac7pAsleE1EvzvnoBinve4VfGYGZBRvAB1WXnshzX3tnHtT+6Ae998L+N6t/0JEzwqE/Ld3+egGvkjcD2/w/dk8wfDwmfknIkLeXmrpt6me9xxQgp99jBDrAmKBJ845KMIprmHhV1p7DG81z2dmVN6gBD9EjU+lAEPC9+BRutQojW4WeZgZXcmvkQK8c849OoPpDwdfGTwYihW+NQUgordE9MZyHDAi/N98NK9lfCJ8vIiZUQtAfLG8fnTOITU0dw0Fn5mRwgG+5pULHwEl8v61jACBYLPRz9IfOxr8v4hoT8EmR25Z8L31I8YIVUJkGEERPjjnHua87Mg2w8D30fefDYSXDT9+98osHNQBEAeYuUaCn+pza4VdBN97AsBGGRkXgr+SIlPt9yfvHwk++tRvG0iqBn6cBppz/SPBb7WyqAY+4g/EIeF6aCn1GwK+L7vGQtZ0AEXwmRkDSLD8OAA1FfWPAr/lmjYRvi8sPUBd3wd6GERaqy6amv8w4cs+Qirvorb/3Fs5ijxbQd2EL8t7X4vGixtSAzvwNsHCMZKXM45gKuJn5lB4WguUL2+XSPuGoZG1vuswt8/MsHRY99Yqnk9+PUNI84I2i13IPrXXaR27/3ihzIRP9D6a/ZMzA+jSz/mDJ1guipjwdfT181Mau/3cz8VUrpchlUt804SfK83cdp3h34EevtlnAP8sfsOEnws1t10H+JjXh2HaV1tTuVdSKVMBX6SotwWy0/X5vo7eqsIXZIQgDrX6t7kDNCvwTaV6E77sXhDwPSuZmLkC3+QUr1NH+40tv7ifTlTQTA/tns7tN+7zteGbc/2ntvwJX+67tlpM+GnpFFl+ItXDW6bl1+nq3bstWv7GN034mvAtBnwb8GfA1wA+Rtawxl77KnX78b4+8TddWFvjf+o+31t+Sti1yqAJH2v6MThk6hoB/nK+nJaAS+HHM3fDt5hz+csu83R5flSmbGH9pfCXC0hMWv0w8P0PwYBLvGy61gPshr+ygASbVT611tcPU9uPCTMz1s1jipXGVQI/VsDd92t89J5nnL7PX/5YZsZGCaltVPbIZjc8ZsY4ftgJxGQ/vzCWcw/prsDXWr61C/5irf4n51zpdjB7FLSq7YiWrxX9Z8P3JV0EegG4uWrempYMB18x+NsDP842MPkDCznMb9o4KvytDRNyXWUW/JUI/7lzDl2P+WtI+N76ayN/Ef6Ku8c2rTmLOEwoxrDwvQKsVdtyBS8t14J3iXf+grt/XDLtK/eDtNuNDh+AMPDzVYHgkvD96mDsARRbudkNmFK/fWj43voBCGvT9ub+W2v1AD5O5U4H3stmrDw/kdJAAdAF7PEAd+B7a8dqXMQS8XVK8PcJPqwUmzbt2bHrpi7vt3zB39QS7Edn6ueHrvAlLB/bpGpuioTgLnQjiCmwetl8Xr9SDR3X7ScCs4LY7/YWeAMUdLDpIqAHBQB41PLNbbi49WOHDPiYGfsJBFddU2PH2jyADocr3J6wsbLvLuSMUT3EFogXzHuCIeD7KlsArnUEak6RZyuTgGeAIlw55+AxzF2nhB/BDgci1Vh3CooI30fMeDcgS3sBwnvc/LOiDKeAfxDspRJkwQ83+SnbUEZ0Nzmzibsrg1n4vm4edrnak6Jpuddd8BcpFLxB8EpQBqm+gPgA3gNDwYed3GUSvsL5OBoKUAx/JaWC8gZlwN8tZcCIIJSgecBoCn6D0zJqlEANfkIZECyGbmKpDLB+pI5ND20yA98YePBqBj+hDKgfHHpokwn4BsEfCn8RNKLvj4tHKB83iQOswG+x6KLG5XeB71NHxAfIBEJXgNTwSe2PSZS9+5Z3G++cXSOzw9z+SjewLB41GTnsbvnMrL3SpgZ4fG83+N4DxNPQmhzYYAF+vNBBC5zGc7rC9woQL0BRHzruCr/xzhq1CmABfrwARX0tQG/4FgO9oDQW4MfnBap/z4Sf9g/qwt7rihZrAtS/pzf8Vidj7ZXzWnt1YZd8VApQybNWsop+qd7iIAeN36P5jAm/5UkbzIxJlVZXuFiBj+reTcEn3jpFQ8t7u/3WO2bXyMgK/LhrVD3mZsI3HPD5XH/CrzHhwnutWH683nAMy294+nUh6//dZgV+XAtRrfF3c/vGq3vdRvVW0rEYvmqVb8K33+dP+Fq+fMdzrLj9+Dj2YSy/dueMHRyLmlqBH58aqrqbZ0+3b3lQx1KfH8NXVcgJ336fP+EXOe66m1StrPRTWo7s9bT8ms2SSmW55z4T8H2VL5TBPzrnLvb8iK22PeFbHs410+cv4KsO7iThM/MLrzVINcJaOUy2xCgTrKJqIwLjw7lDw4/YIugOV/j/tYu1YsV1VOebE36+8453EtcY1hXZig2ci7Um/5f4lsy8PJFi9zMa32Cpz4+7yOpZvCJbsUE9fMtj+dbcvuqwrshWbDDhN3Y8nx+vPZtKZCs2mPAn/FIJCMpV+ljN+yz1+fGSturjW0TDFhtUWP4JxvKt9fmqw7oiW7HBhK/pZTafxcwT/mHS/u9Fltz+hD/h30hAo8C2lWZfNq3wJbYuPZit+DpLlq86oUPs0sUGdX2+9Ykc1ty+6pi+yFZsMOGLrkOrwSI7qvZIIluxwYSvxVZ8zoQviki9QbWFaX2R9mwe0bDFBnWWb30ih6k+Hx+juU5fZCs2mPC1DDvrORN+lpjUGplx+9Py1ZhmP2jCT4iqqspkfEeO8JOtwY/35Luo2ZJd7NLFBnV9vvVZPBYDPrXZPCJbscGEn91/aDTUnM0jshUbTPgaTFef4begX57Tg904w+ZVVTt0iGxPMNOmmfD9g7v1+Z0nu4ijeq0Fb+H5OOJkeWjyUd8FC4el97gm/B5SN/LOCd8IiB6fMeH3kLqRd3aH3+RMGSPCzfkMLI6NT9rKuUerTV/4GosRtSTR4zmL2bpHf8IN/KqFmDVf7CpqCDXvtXJvdC5vj0+6+hdFsso7Cw5p7AAAAABJRU5ErkJggg==");

//# sourceURL=webpack:///./src/image/block.png?
},"./src/image/menu.svg":
/*!****************************!*\
  !*** ./src/image/menu.svg ***!
  \****************************/
/*! exports provided: default */function(module,__webpack_exports__,__webpack_require__){"use strict";__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("data:image/svg+xml;base64,PHN2ZyB2ZXJzaW9uPSIxLjIiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgdmlld0JveD0iMCAwIDEyNyAxMjciIHdpZHRoPSIxMjciIGhlaWdodD0iMTI3Ij4NCgk8dGl0bGU+bW1leHBvcnQxNzE4ODUxMTU4MDg5PC90aXRsZT4NCgk8ZGVmcz4NCgkJPGltYWdlICB3aWR0aD0iMTI3IiBoZWlnaHQ9IjEyNyIgaWQ9ImltZzEiIGhyZWY9ImRhdGE6aW1hZ2UvcG5nO2Jhc2U2NCxpVkJPUncwS0dnb0FBQUFOU1VoRVVnQUFBSDhBQUFCL0JBTUFBQUEwa3dBZ0FBQUFBWE5TUjBJQjJja3Nmd0FBQUJKUVRGUkZpNUxvQUFBQWk1SG5qSkRsam8vampKSG01SWd1aEFBQUFBWjBVazVUL3dELy8vLy9WTm1NdmdBQUFmUkpSRUZVZUp6dDJXMTJneUFRQlZCdEY5Q3dvSGJOWFVKM2hOMUFUWXdpRFBObUFORm9QZnFuUFFhdU0zeWJ0QTI5Mmx1alhuMFhWMWdiS0w2T0IwUnQwSGZzeGpFQjAwZ1hBeGgyZG1Cc01aRlBBbmI2S3dXUkFJSU9Fd1FkSUIyT0JSMlk0Ly9vMUJnbHdOVWZIbTZGRURUQUp6QlV0ZVhBSE1DejZsQVNSSmtQQ0Vrb1FOeUZGajZsQU1BNUtJRFB3SVdPMnJFSVFMUHExWURRVWhBSTU4SGNCalZBLzl1ak9QT0JNYVBsd05RaUFtQ3NPbzRlZ0d0Uk5KSk1ud1Q4VlFVWTFBc0ZnSUhkbUE4WVBKQmtJQnlKZmo0dUJZd0xhaUhnNXdLYVRSbHRjQmdBTHF2YkFYQk5QQUJRTnc0S0FYNjRnUHVyRE1SN0l4NEdHa0MzZCttMHBnRGtnTEVHZ0F2bEEzQXk2OERjQ09zQTRpRkpCc2d4VlFoQUIxd0kwOVpXQmVCUmxBSmNEdVBlaUl2b3dCVENjMjhVVDlzWmdBdWpEbGlTQXQzZXlodVJyQWo0b0Zxd29JeEhrZnoxZ0wrc1dKd0hCcUs5M1UxblJFQ0E3T3kram1OSldRVHdsK3NiL1lRV1pnQS9IUVZSczdZRVFKeEFsSGIwM3NBQmNMNmo3VVluNWdLQXJrMGM0Qm53bmlQUEt3Y2FXd3VFV3d3RDBCbjVoRUJqVHdDRTVROEhnSUY0QWZzQ2IzK1Z3UHZuenpZcFBHcXRDd3ovdUR1RkFQOEc0MVdBdTNVQkFJQmYzbHpBQld3RCtPMTVmNkQ5K3Q0cEFsTCsvd0hQTWd6UUxnU1F6MU5BOGdFWHNQNXY3OFhBSGMwc3dKNjF0TjhrQUFBQUFFbEZUa1N1UW1DQyIvPg0KCTwvZGVmcz4NCgk8c3R5bGU+DQoJPC9zdHlsZT4NCgk8dXNlIGlkPSJCYWNrZ3JvdW5kIiBocmVmPSIjaW1nMSIgeD0iMCIgeT0iMCIvPg0KPC9zdmc+");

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

var _typeof2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/typeof */ "./node_modules/@babel/runtime/helpers/typeof.js"));

var _classCallCheck2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/classCallCheck */ "./node_modules/@babel/runtime/helpers/classCallCheck.js"));

var _createClass2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/createClass */ "./node_modules/@babel/runtime/helpers/createClass.js"));

var _argumentType = _interopRequireDefault(__webpack_require__(/*! ./extension-support/argument-type */ "./src/extension-support/argument-type.js"));

var _blockType = _interopRequireDefault(__webpack_require__(/*! ./extension-support/block-type */ "./src/extension-support/block-type.js"));

var _onlineFunc = _interopRequireDefault(__webpack_require__(/*! ./onlineFunc */ "./src/onlineFunc.js"));

var _translation = __webpack_require__(/*! ./translation */ "./src/translation/index.js");

var _menu = _interopRequireDefault(__webpack_require__(/*! ./image/menu.svg */ "./src/image/menu.svg"));

var _block = _interopRequireDefault(__webpack_require__(/*! ./image/block.png */ "./src/image/block.png"));

var VideoContainer = {
  stage: "stage",
  popup: "popup"
};
var VideoState = {
  OFF: 'off',
  ON: 'on',
  ON_FLIPPED: 'on-flipped'
};
var TOPIC_FACE = {
  age: "age",
  gender: "gender",
  beauty: "beauty",
  type: "type",
  glasses: "glasses",
  expression: "expression",
  human: "human",
  X: "X",
  Y: "Y",
  width: "width",
  height: "height",
  emotion: "emotion",
  mask: "mask",
  left_eye: "left_eye",
  right_eye: "right_eye"
};
var TOPIC_BODY = {
  top_head: "top_head",
  left_ankle: "left_ankle",
  left_ear: "left_ear",
  left_elbow: "left_elbow",
  left_eye: "left_eye",
  left_hip: "left_hip",
  left_knee: "left_knee",
  left_mouth_corner: "left_mouth_corner",
  left_shoulder: "left_shoulder",
  left_wrist: "left_wrist",
  neck: "neck",
  nose: "nose",
  right_ankle: "right_ankle",
  right_ear: "right_ear",
  right_elbow: "right_elbow",
  right_eye: "right_eye",
  right_hip: "right_hip",
  right_knee: "right_knee",
  right_mouth_corner: "right_mouth_corner",
  right_shoulder: "right_shoulder",
  right_wrist: "right_wrist"
};
var TOPIC_P = {
  'A0': 'maininfo',
  'A1': 'global',
  'A': 'plant',
  'B': 'animal'
};
var TOPIC_W = {
  'A': 'words',
  'B': 'number',
  'C': 'carnumber',
  'D': 'handwriting'
};
var TOPIC_GESTURE = {
  One: {
    text: {
      id: 'gui.extension.pictureai.number',
      "default": 'number',
      description: '数字'
    },
    num: "1"
  },
  Two: {
    text: {
      id: 'gui.extension.pictureai.number',
      "default": 'number',
      description: '数字'
    },
    num: "2"
  },
  Three: {
    text: {
      id: 'gui.extension.pictureai.number',
      "default": 'number',
      description: '数字'
    },
    num: "3"
  },
  Four: {
    text: {
      id: 'gui.extension.pictureai.number',
      "default": 'number',
      description: '数字'
    },
    num: "4"
  },
  Five: {
    text: {
      id: 'gui.extension.pictureai.number',
      "default": 'number',
      description: '数字'
    },
    num: "5"
  },
  Six: {
    text: {
      id: 'gui.extension.pictureai.number',
      "default": 'number',
      description: '数字'
    },
    num: "6"
  },
  Seven: {
    text: {
      id: 'gui.extension.pictureai.number',
      "default": 'number',
      description: '数字'
    },
    num: "7"
  },
  Eight: {
    text: {
      id: 'gui.extension.pictureai.number',
      "default": 'number',
      description: '数字'
    },
    num: "8"
  },
  Nine: {
    text: {
      id: 'gui.extension.pictureai.number',
      "default": 'number',
      description: '数字'
    },
    num: "9"
  },
  Fist: {
    text: {
      id: 'gui.extension.pictureai.fist',
      "default": 'fist',
      description: '拳头'
    },
    num: "10"
  },
  OK: {
    text: "OK"
  },
  Prayer: {
    text: {
      id: 'gui.extension.pictureai.pray',
      "default": 'pray',
      description: '祈祷'
    }
  },
  Congratulation: {
    text: {
      id: 'gui.extension.pictureai.bow',
      "default": 'bow',
      description: '作揖'
    }
  },
  Honour: {
    text: {
      id: 'gui.extension.pictureai.farewell',
      "default": 'farewell',
      description: '作别'
    }
  },
  Heart_single: {
    text: {
      id: 'gui.extension.pictureai.one_heart',
      "default": 'one heart',
      description: '单手比心'
    }
  },
  Thumb_up: {
    text: {
      id: 'gui.extension.pictureai.thumbs_up',
      "default": 'thumbs up',
      description: '点赞'
    }
  },
  Thumb_down: {
    text: "Diss"
  },
  ILY: {
    text: {
      id: 'gui.extension.pictureai.love_you',
      "default": 'love you',
      description: '我爱你'
    }
  },
  Palm_up: {
    text: {
      id: 'gui.extension.pictureai.palm_up',
      "default": 'palm up',
      description: '掌心向上'
    }
  },
  Heart_1: {
    text: {
      id: 'gui.extension.pictureai.two_hearts',
      "default": 'two hearts',
      description: '双手比心'
    },
    num: "1"
  },
  Heart_2: {
    text: {
      id: 'gui.extension.pictureai.two_hearts',
      "default": 'two hearts',
      description: '双手比心'
    },
    num: "2"
  },
  Heart_3: {
    text: {
      id: 'gui.extension.pictureai.two_hearts',
      "default": 'two hearts',
      description: '双手比心'
    },
    num: "3"
  },
  Rock: {
    text: "Rock"
  },
  Insult: {
    text: {
      id: 'gui.extension.pictureai.middle_finger',
      "default": 'middle finger',
      description: '竖中指'
    }
  },
  Face: {
    text: {
      id: 'gui.extension.pictureai.face',
      "default": 'face',
      description: '脸'
    }
  }
};
var TOPIC_X = {
  X: "X",
  Y: "Y"
};

var ExtensionBaiduAi = /*#__PURE__*/function () {
  function ExtensionBaiduAi(runtime, extensionId) {
    (0, _classCallCheck2["default"])(this, ExtensionBaiduAi);
    this.runtime = runtime; // 实时模式的执行方法

    this.onlineFuncs = new _onlineFunc["default"](runtime, extensionId);
  }

  (0, _createClass2["default"])(ExtensionBaiduAi, [{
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
          "default": "AI",
          id: "gui.extensionName.aiImageIdentification"
        }),
        blockIconURI: _block["default"],
        menuIconURI: _menu["default"],
        color1: "#8B92E8",
        color2: "#6E78E6",
        color3: "#3E46A7",
        blocks: [{
          opcode: 'AITutorial',
          blockType: _blockType["default"].BUTTON,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.button.accessTutorials',
            description: 'The button to access the user guide',
            "default": 'Access the User Guide'
          }),
          func: "BUTTON_AI_TUTORIAL"
        }, {
          opcode: 'pictureaiInitUserToken',
          blockType: _blockType["default"].COMMAND,
          againstEnter: true,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.pictureai.initUserToken',
            description: 'block msg for initial',
            "default": 'switch to a separate account[MODAL]'
          }),
          arguments: {
            MODAL: {
              type: _argumentType["default"].FORMSETTING,
              inputParams: {
                color: "#8B92E8",
                formItems: [{
                  label: 'API Key',
                  name: 'key1',
                  type: 'inputText',
                  defaultValue: ''
                }, {
                  label: 'Secret Key',
                  name: 'key2',
                  type: 'inputText',
                  defaultValue: ''
                }],
                formOption: {
                  helpUrl: 'https://mindplus.dfrobot.com.cn/ai'
                }
              }
            }
          }
        }, {
          opcode: 'pictureaiVideoContainer',
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.pictureai.videoContainer',
            "default": 'use [CON] show camera screen',
            description: 'Controls display of the video preview layer'
          }),
          arguments: {
            CON: {
              type: _blockType["default"].STRING,
              menu: 'videoContainer',
              defaultValue: VideoContainer.popup
            }
          }
        }, {
          opcode: 'videoToggle',
          text: (0, _translation.formatMessage)({
            id: 'videoSensing.videoToggle',
            "default": 'turn video [VIDEO_STATE]',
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
          opcode: 'cameraToggle',
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.pictureai.cameraToggle',
            "default": 'toggle camera [CAMERA_LIST]',
            description: 'toggle camera'
          }),
          arguments: {
            CAMERA_LIST: {
              type: _argumentType["default"].CAMERALIST,
              inputParams: {
                "color1": "#8b92e8",
                "color2": "#8b92e8",
                "color3": "#889ce8"
              }
            }
          }
        }, this.runtime.platform !== 'web' ? {
          opcode: 'exportImage',
          againstEnter: true,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.pictureai.exportImage',
            "default": '[SWITCH] svae camera shortcut in local[TEXT]',
            description: 'Export image'
          }),
          arguments: {
            SWITCH: {
              type: _argumentType["default"].STRING,
              menu: 'TOPIC_SAVE',
              defaultValue: VideoState.OFF
            },
            TEXT: {
              type: _argumentType["default"].DIRSETTINGS,
              inputParams: {
                "color1": "#8b92e8",
                "color2": "#8b92e8",
                "color3": "#889ce8"
              }
            }
          }
        } : {
          opcode: 'exportImage',
          againstEnter: true,
          text: '[SWITCH] 保存摄像头截图到本地(图片)',
          arguments: {
            SWITCH: {
              type: _argumentType["default"].STRING,
              menu: 'TOPIC_SAVE',
              defaultValue: VideoState.OFF
            }
          }
        }, '---', {
          opcode: 'getVideoImage',
          blockType: _blockType["default"].REPORTER,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.pictureai.getVideoImage',
            "default": 'get vedio image',
            description: 'get vedio image'
          })
        }, {
          opcode: 'pictureaiFile',
          blockType: _blockType["default"].REPORTER,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.pictureai.fileChoose',
            description: 'block msg for initial',
            "default": 'select picture[IMAGE]'
          }),
          arguments: {
            IMAGE: {
              type: _argumentType["default"].IMGSETTINGS
            }
          }
        }, {
          opcode: 'pictureaiWebPicture',
          blockType: _blockType["default"].REPORTER,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.pictureai.webPicture',
            description: 'block msg for initial',
            "default": 'get picture from website[TEXT]'
          }),
          arguments: {
            TEXT: {
              type: _argumentType["default"].ONLINEIMGSETTING
            }
          }
        }, '---', {
          opcode: 'pictureaiFace',
          blockType: _blockType["default"].COMMAND,
          isEdgeActivated: false,
          shouldRestartExistingThreads: false,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.pictureai.face',
            description: 'block msg for initial',
            "default": 'select picture[TEXT] contain face'
          }),
          arguments: {
            TEXT: {
              type: _argumentType["default"].STRING
            }
          }
        }, {
          opcode: 'pictureaiFaceSuccess',
          blockType: _blockType["default"].BOOLEAN,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.pictureai.pictureaiFaceSuccess',
            description: 'pictureaiFaceSuccess',
            "default": 'identify face result'
          })
        }, {
          opcode: 'pictureaiFaceInfo',
          blockType: _blockType["default"].REPORTER,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.pictureai.pictureaiFaceInfo',
            description: 'pictureaiFaceInfo',
            "default": 'get [TYPE] results'
          }),
          arguments: {
            TYPE: {
              type: _argumentType["default"].STRING,
              menu: 'topic_face',
              defaultValue: TOPIC_FACE.age
            }
          }
        }, {
          opcode: 'pictureaiFaceContrast',
          blockType: _blockType["default"].REPORTER,
          isEdgeActivated: false,
          shouldRestartExistingThreads: false,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.pictureai.faceContrast',
            description: 'block msg for initial',
            "default": 'select picture[TEXT] [TEXT2] contain face to compare'
          }),
          arguments: {
            TEXT: {
              type: _argumentType["default"].STRING // onlyField: true

            },
            TEXT2: {
              type: _argumentType["default"].STRING // onlyField: true

            }
          }
        }, {
          opcode: 'pictureaiCreateFaceClass',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.pictureai.createFaceClass',
            description: 'block msg for mqttDisconnect',
            "default": 'cretae face class [NAME]'
          }),
          arguments: {
            NAME: {
              type: _argumentType["default"].STRING,
              defaultValue: "FaceGroup1"
            }
          }
        }, {
          opcode: 'pictureaiAddFaceToClass',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.pictureai.pictureaiAddFaceToClass',
            description: 'block msg for mqttDisconnect',
            "default": 'named recognition result [RES] and added to the face group [CLASSNAME]'
          }),
          arguments: {
            RES: {
              type: _argumentType["default"].STRING,
              defaultValue: "name"
            },
            CLASSNAME: {
              type: _argumentType["default"].STRING,
              defaultValue: "FaceGroup1"
            }
          }
        }, {
          opcode: 'pictureaiSelectResultsFromClass',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.pictureai.pictureaiSelectResultsFromClass',
            description: 'block msg for mqttDisconnect',
            "default": 'search recognition results in the face library [CLASSNAME] where reliability >= [NUMBER]'
          }),
          arguments: {
            CLASSNAME: {
              type: _argumentType["default"].STRING,
              defaultValue: "FaceGroup1"
            },
            NUMBER: {
              type: _argumentType["default"].SLIDER,
              inputParams: {
                rangeMax: 100,
                rangeMin: 0
              },
              defaultValue: 90
            }
          }
        }, {
          opcode: 'pictureaiWhenSearchName',
          blockType: _blockType["default"].HAT,
          // isEdgeActivated: true,
          isEdgeActivated: false,
          shouldRestartExistingThreads: false,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.pictureai.pictureaiWhenSearchName',
            description: 'block msg for mqttDisconnect',
            "default": 'when search name [NAME]'
          }),
          arguments: {
            NAME: {
              type: _argumentType["default"].STRING,
              defaultValue: "name"
            }
          }
        }, {
          opcode: 'pictureaiSearchedName',
          blockType: _blockType["default"].REPORTER,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.pictureai.pictureaiSearchedName',
            description: 'block msg for mqttDisconnect',
            "default": 'search name'
          }),
          checkboxInFlyout: true
        }, {
          opcode: 'pictureaiSelectResultReliability',
          blockType: _blockType["default"].REPORTER,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.pictureai.pictureaiSelectResultReliability',
            description: 'block msg for mqttDisconnect',
            "default": 'Reliability of search results'
          }),
          checkboxInFlyout: true,
          arguments: {
            BODY: {
              type: _argumentType["default"].STRING,
              menu: 'topic_body',
              defaultValue: TOPIC_BODY.left_ear
            }
          }
        }, '---', {
          opcode: 'pictureaiPicture',
          blockType: _blockType["default"].REPORTER,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.pictureai.picture',
            description: 'block msg for mqttConnect',
            "default": 'select picture[TEXT] contain items[SELECT]'
          }),
          arguments: {
            TEXT: {
              type: _argumentType["default"].STRING // onlyField: true

            },
            SELECT: {
              type: _argumentType["default"].STRING,
              menu: 'topic_p',
              defaultValue: TOPIC_P.A0
            }
          }
        }, {
          opcode: 'pictureaiWord',
          blockType: _blockType["default"].REPORTER,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.pictureai.word',
            description: 'block msg for pictureaiWord',
            "default": 'select picture[TEXT] contain words[SELECT]'
          }),
          arguments: {
            TEXT: {
              type: _argumentType["default"].STRING
            },
            SELECT: {
              type: _argumentType["default"].STRING,
              menu: 'topic_w',
              defaultValue: TOPIC_W.A
            }
          }
        }, {
          opcode: 'pictureaiGesture',
          blockType: _blockType["default"].REPORTER,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.pictureai.gesture',
            description: 'block msg for mqttDisconnect',
            "default": 'select picture[TEXT] contain gesture'
          }),
          arguments: {
            TEXT: {
              type: _argumentType["default"].STRING // onlyField: true

            }
          }
        }, {
          opcode: 'pictureaiGestureList',
          blockType: _blockType["default"].REPORTER,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.pictureai.gestureList',
            description: 'block msg for mqttDisconnect',
            "default": 'gesture[TEXT]'
          }),
          arguments: {
            TEXT: {
              type: _argumentType["default"].NUMBER,
              menu: "GESTURE_ARR",
              defaultValue: 'One'
            }
          }
        }, '---', {
          opcode: 'pictureaiBodyPoint',
          blockType: _blockType["default"].COMMAND,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.pictureai.bodyPoint',
            description: 'block msg for mqttDisconnect',
            "default": 'select picture[TEXT] contain body'
          }),
          arguments: {
            TEXT: {
              type: _argumentType["default"].STRING // onlyField: true

            }
          }
        }, {
          opcode: 'pictureaibodyPointSuccess',
          blockType: _blockType["default"].BOOLEAN,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.pictureai.bodyPointSuccess',
            description: 'block msg for mqttDisconnect',
            "default": 'identify gesture result'
          })
        }, {
          opcode: 'pictureaiBodyPointInfo',
          blockType: _blockType["default"].REPORTER,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.pictureai.bodyPointInfo',
            description: 'block msg for mqttDisconnect',
            "default": 'get BodyPoint [BODY] [XY]coordinate'
          }),
          arguments: {
            BODY: {
              type: _argumentType["default"].NUMBER,
              menu: 'topic_body',
              defaultValue: TOPIC_BODY.left_ear
            },
            XY: {
              type: _argumentType["default"].STRING,
              menu: 'topic_x',
              defaultValue: TOPIC_X.X
            }
          }
        }],
        menus: {
          videoContainer: this.video_container(),
          videoState: this.video_state_info(),
          TOPIC_SAVE: this.initSelect_Save(),
          topic_face: this.initSelect_face(),
          topic_body: this.initSelect_body(),
          GESTURE_ARR: {
            acceptReporters: true,
            items: this.initSelect_gesture()
          },
          topic_p: this.initSelect_pictureType(),
          topic_w: this.initSelect_word(),
          topic_x: ['X', 'Y']
        }
      };
    }
  }, {
    key: "initSelect_word",
    value: function initSelect_word() {
      return Object.keys(TOPIC_W).map(function (key) {
        return {
          text: (0, _translation.formatMessage)({
            id: "gui.blocklyText.pictureai.TOPIC_W_" + key,
            description: 'Label for the blocklyText of the ' + key,
            "default": TOPIC_W[key]
          }),
          value: TOPIC_W[key]
        };
      });
    }
  }, {
    key: "initSelect_body",
    value: function initSelect_body() {
      var arr = [];

      for (var i in TOPIC_BODY) {
        arr.push({
          text: (0, _translation.formatMessage)({
            id: "gui.blocklyText.pictureai.TOPIC_BODY_" + i,
            description: 'Label for the blocklyText of the pressed',
            "default": i
          }),
          value: i
        });
      }

      return arr;
    }
  }, {
    key: "initSelect_face",
    value: function initSelect_face() {
      var arr = [];

      for (var i in TOPIC_FACE) {
        arr.push({
          text: (0, _translation.formatMessage)({
            id: "gui.blocklyText.pictureai.TOPIC_FACE_" + i,
            description: 'Label for the blocklyText of the pressed',
            "default": i
          }),
          value: i
        });
      }

      return arr;
    }
  }, {
    key: "video_state_info",
    value: function video_state_info() {
      return [{
        text: (0, _translation.formatMessage)({
          id: 'videoSensing.off',
          "default": 'off',
          description: 'Option for the "turn video [STATE]" block'
        }),
        value: VideoState.OFF
      }, {
        text: (0, _translation.formatMessage)({
          id: 'videoSensing.on',
          "default": 'on',
          description: 'Option for the "turn video [STATE]" block'
        }),
        value: VideoState.ON
      }, {
        text: (0, _translation.formatMessage)({
          id: 'videoSensing.onFlipped',
          "default": 'on flipped',
          description: 'Option for the "turn video [STATE]" block that causes the video to be flipped' + ' horizontally (reversed as in a mirror)'
        }),
        value: VideoState.ON_FLIPPED
      }];
    }
  }, {
    key: "video_container",
    value: function video_container() {
      var arr = [];

      for (var i in VideoContainer) {
        arr.push({
          text: (0, _translation.formatMessage)({
            id: "gui.blocklyText.pictureai.TOPIC_" + i,
            description: 'Label for the blocklyText of the pressed',
            "default": i
          }),
          value: i
        });
      }

      return arr;
    }
  }, {
    key: "initSelect_Save",
    value: function initSelect_Save() {
      return [{
        text: (0, _translation.formatMessage)({
          id: 'videoSensing.off',
          "default": 'off',
          description: 'Option for the "turn video [STATE]" block'
        }),
        value: VideoState.OFF
      }, {
        text: (0, _translation.formatMessage)({
          id: 'videoSensing.on',
          "default": 'on',
          description: 'Option for the "turn video [STATE]" block'
        }),
        value: VideoState.ON
      }];
    }
  }, {
    key: "initSelect_pictureType",
    value: function initSelect_pictureType() {
      return Object.keys(TOPIC_P).map(function (key) {
        return {
          text: (0, _translation.formatMessage)({
            id: "gui.blocklyText.pictureai.TOPIC_P_" + key,
            description: 'Label for the blocklyText of the pressed',
            "default": TOPIC_P[key]
          }),
          value: TOPIC_P[key]
        };
      });
    }
  }, {
    key: "initSelect_gesture",
    value: function initSelect_gesture() {
      var arr = [];

      for (var i in TOPIC_GESTURE) {
        var item = {
          text: i + "(" + TOPIC_GESTURE[i].text + ")",
          num: TOPIC_GESTURE[i].num,
          value: i
        };

        if ((0, _typeof2["default"])(TOPIC_GESTURE[i].text) == "object") {
          item.text = i + "(" + (0, _translation.formatMessage)(TOPIC_GESTURE[i].text) + ")";

          if (item.num !== undefined) {
            item.text = i + "(" + (0, _translation.formatMessage)(TOPIC_GESTURE[i].text) + item.num + ")";
          }
        }

        arr.push(item);
      }

      return arr;
    }
  }, {
    key: "dispose",
    value: function dispose() {
      this.onlineFuncs.dispose();
    }
  }]);
  return ExtensionBaiduAi;
}();

var _default = ExtensionBaiduAi;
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

var _customDialog = _interopRequireDefault(__webpack_require__(/*! ./util/custom-dialog */ "./src/util/custom-dialog.js"));

var _buffer = __webpack_require__(/*! buffer/ */ "./node_modules/buffer/index.js");

function _createForOfIteratorHelper(o, allowArrayLike) { var it; if (typeof Symbol === "undefined" || o[Symbol.iterator] == null) { if (Array.isArray(o) || (it = _unsupportedIterableToArray(o)) || allowArrayLike && o && typeof o.length === "number") { if (it) o = it; var i = 0; var F = function F() {}; return { s: F, n: function n() { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }, e: function e(_e) { throw _e; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var normalCompletion = true, didErr = false, err; return { s: function s() { it = o[Symbol.iterator](); }, n: function n() { var step = it.next(); normalCompletion = step.done; return step; }, e: function e(_e2) { didErr = true; err = _e2; }, f: function f() { try { if (!normalCompletion && it["return"] != null) it["return"](); } finally { if (didErr) throw err; } } }; }

function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }

function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) { arr2[i] = arr[i]; } return arr2; }

var TOPIC_GESTURE = {
  One: "数字1",
  Two: "数字2",
  Three: "数字3",
  Four: "数字4",
  Five: "数字5",
  Six: "数字6",
  Seven: "数字7",
  Eight: "数字8",
  Nine: "数字9",
  Fist: "拳头",
  OK: "OK",
  Prayer: "祈祷",
  Congratulation: "作揖",
  Honour: "作别",
  Heart_single: "单手比心",
  Thumb_up: "点赞",
  Thumb_down: "Diss",
  ILY: "我爱你 ",
  Palm_up: "掌心向上",
  Heart_1: "双手比心1",
  Heart_2: "双手比心2",
  Heart_3: "双手比心3",
  Rock: "Rock",
  Insult: "竖中指",
  Face: "脸"
};
var VideoContainer = {
  stage: "stage",
  popup: "popup"
};
/**
 * States the video sensing activity can be set to.
 * @readonly
 * @enum {string}
 */

var VideoState = {
  OFF: 'off',
  ON: 'on',
  ON_FLIPPED: 'on-flipped'
};
var TOPIC_FACE = {
  age: "age",
  gender: "gender",
  beauty: "beauty",
  type: "type",
  glasses: "glasses",
  expression: "expression",
  human: "human",
  X: "X",
  Y: "Y",
  width: "width",
  height: "height",
  emotion: "emotion",
  mask: "mask",
  left_eye: "left_eye",
  right_eye: "right_eye"
};
var TOPIC_BODY = {
  top_head: "top_head",
  left_ankle: "left_ankle",
  left_ear: "left_ear",
  left_elbow: "left_elbow",
  left_eye: "left_eye",
  left_hip: "left_hip",
  left_knee: "left_knee",
  left_mouth_corner: "left_mouth_corner",
  left_shoulder: "left_shoulder",
  left_wrist: "left_wrist",
  neck: "neck",
  nose: "nose",
  right_ankle: "right_ankle",
  right_ear: "right_ear",
  right_elbow: "right_elbow",
  right_eye: "right_eye",
  right_hip: "right_hip",
  right_knee: "right_knee",
  right_mouth_corner: "right_mouth_corner",
  right_shoulder: "right_shoulder",
  right_wrist: "right_wrist"
};
var TOPIC_P = {
  'A0': 'maininfo',
  'A1': 'global',
  'A': 'plant',
  'B': 'animal',
  'E': 'currency'
};
var TOPIC_W = {
  'A': 'words',
  'B': 'number',
  'C': 'carnumber',
  'D': 'handwriting'
};
var TOPIC_X = {
  X: "X",
  Y: "Y"
};
var BaiduTokenServer = "https://aip.baidubce.com/oauth/2.0/token"; //获取百度tokenID

var baseURL = "https://aip.baidubce.com/rest/2.0";
var serverURL = {};

var OnlineFunc = /*#__PURE__*/function () {
  function OnlineFunc(runtime, extensionId) {
    (0, _classCallCheck2["default"])(this, OnlineFunc);
    this.runtime = runtime;
    this.extensionId = extensionId;
    this.videoContainerType = 'popup'; //默认为弹窗显示视频

    this.drawVideoTime = 25; //绘制视频的间隔时间

    this.cameraAutoConnect = 0; //查找摄像头失败时重试次数，最多10次

    this.autoRequest = 0; //请求token失败时的重新请求次数，最多5次

    this.tokenType = 0; //判断是用户token还是公用账户token，默认公用, 0

    this.forDrawResultCanvas = document.createElement('canvas');
    this.globalVideoState = "off";
    this.BodyPointImgScale = 1;
    this.initRequest();
    this.fromServerGetAccount();
  }

  (0, _createClass2["default"])(OnlineFunc, [{
    key: "initRequest",
    value: function initRequest() {
      if (this.runtime.platform === 'web') {
        BaiduTokenServer = "https://statistic.dfrobot.top/online/getServerTokenid";
        baseURL = "https://statistic.dfrobot.top/online";
      }

      serverURL = {
        word: baseURL + "/ocr/v1/general_basic",
        qrcode: baseURL + "/ocr/v1/qrcode",
        carnumber: baseURL + "/ocr/v1/license_plate",
        handwriting: baseURL + "/ocr/v1/handwriting",
        number: baseURL + "/ocr/v1/numbers",
        face: baseURL + "/face/v3/detect",
        faceContrast: baseURL + "/face/v3/match",
        faceMerge: baseURL + "/face/v1/merge",
        global: baseURL + "/image-classify/v2/advanced_general",
        maininfo: baseURL + "/image-classify/v2/advanced_general",
        // maininfo: baseURL+"/image-classify/v1/object_detect",
        picture: baseURL + "/face/v3/detect",
        animal: baseURL + "/image-classify/v1/animal",
        plant: baseURL + "/image-classify/v1/plant",
        flower: baseURL + "/image-classify/v1/flower",
        currency: baseURL + "/image-classify/v2/advanced_general",
        // currency: baseURL + "/image-classify/v1/currency",
        body: baseURL + "/image-classify/v1/body_analysis",
        body_seg: baseURL + "/image-classify/v1/body_seg",
        gesture: baseURL + "/image-classify/v1/gesture",
        // 人脸组
        faceclass: baseURL + "/face/v3/faceset/group/add",
        addFace: baseURL + "/face/v3/faceset/user/add",
        searchFace: baseURL + "/face/v3/search",
        // 网络图片
        webImage: baseURL + "/api/getImage"
      };
    }
  }, {
    key: "fromServerGetAccount",
    value: function fromServerGetAccount() {
      // 先通过服务器获取最新的应用信息
      if (this.runtime.AIInterface && this.runtime.AIInterface.server) {
        this.getServerTokenid('', this.runtime.AIInterface.server);
      } else {
        this.getServerTokenid();
      }
    }
  }, {
    key: "NetworkError",
    value: function NetworkError(block, status) {
      // console.log(status);
      this.runtime.dfrobotAlert((0, _translation.formatMessage)({
        id: "gui.dialog.error",
        "default": "Error"
      }), (0, _translation.formatMessage)({
        id: "gui.blocklyText.pictureai.networkError",
        description: 'text for gesture menu of TiltForward',
        "default": 'networkError'
      }), {
        mode: 1,
        timeout: 4000
      });
    }
  }, {
    key: "getServerTokenid",
    value: function getServerTokenid(SERVER, userConfig) {
      var _this = this;

      console.log("getServerTokenid", SERVER);
      console.log("getServerTokenid---userConfig==", userConfig);
      var NumID = {
        ID: "17191268",
        key1: "hBKru236Qg2VYm3qTwcNz4br",
        key2: "4W4Zu4CeM7tyABihf5BBN8otzfM3edTS"
      };
      var key1 = (userConfig ? userConfig.key1 : '') || NumID.key1;
      var key2 = (userConfig ? userConfig.key2 : '') || NumID.key2;

      if (!this.runtime.AIInterface) {
        this.runtime.AIInterface = {};
      }

      if (!this.runtime.AIInterface.http) {
        this.runtime.AIInterface.http = {};
      }

      var fetchUrl = this.runtime.platform === 'web' ? BaiduTokenServer + '?grant_type=client_credentials&key1=' + key1 + '&key2=' + key2 : BaiduTokenServer + '?grant_type=client_credentials&client_id=' + key1 + '&client_secret=' + key2;

      if (userConfig) {
        fetch(fetchUrl).then(function (res) {
          return res.json();
        }).then(function (data) {
          console.log("data========", data);

          if (data.access_token) {
            _this.runtime.AIInterface.http.almost = data.access_token;
            _this.runtime.AIInterface.http.face = data.access_token;
            _this.tokenType = SERVER; //切换用户token成功
          } else {
            if (data.error === 'invalid_client') {
              _this.runtime.dfrobotAlert((0, _translation.formatMessage)({
                id: "gui.dialog.prompt",
                "default": "Note"
              }), '切换独立账户失败，该id不存在，请检查后重试', {
                mode: 1,
                timeout: 4000
              });
            } else {
              _this.runtime.dfrobotAlert((0, _translation.formatMessage)({
                id: "gui.dialog.prompt",
                "default": "Note"
              }), '切换独立账户失败,' + (0, _translation.formatMessage)({
                id: 'gui.dialog.pictureAIInitServerError',
                "default": 'Error initializing the server, please check the account number and secret key'
              }), {
                mode: 1,
                timeout: 4000
              });
            }
          }
        })["catch"](function (error) {
          console.log(error);

          _this.NetworkError('', error);
        });
      } else {
        if (!this.runtime.AIInterface.http.almost) {
          fetch(fetchUrl).then(function (res) {
            return res.json();
          }).then(function (data) {
            _this.runtime.AIInterface.http.almost = data.access_token;
            _this.runtime.AIInterface.http.face = data.access_token;
            _this.tokenType = SERVER; //使用公用token
          })["catch"](function (error) {
            if (_this.autoRequest > 5) {
              return;
            }

            _this.NetworkError('', error);

            console.log(error);
            setTimeout(function () {
              _this.fromServerGetAccount();
            }, 2000);
            _this.autoRequest++;
          });
        }
      }
    }
  }, {
    key: "pictureaiInitUserToken",
    value: function pictureaiInitUserToken(args, util) {
      var serverChoose = 1;
      var MODAL = args.MODAL;

      var _JSON$parse = JSON.parse(MODAL),
          key1 = _JSON$parse.key1,
          key2 = _JSON$parse.key2;

      if (!key1) {
        this.runtime.dfrobotAlert((0, _translation.formatMessage)(_customDialog["default"].prompt), (0, _translation.formatMessage)({
          "default": "pictureai",
          description: "Name for the 'pictureai' extension",
          id: "gui.extension.pictureai.name"
        }) + ": " + 'API Key ' + (0, _translation.formatMessage)({
          id: 'gui.dialog.pictureAINotNull',
          "default": 'cannot be null,a'
        }), {
          mode: 1,
          timeout: 3000
        });
        return;
      }

      if (!key2) {
        this.runtime.dfrobotAlert((0, _translation.formatMessage)(_customDialog["default"].prompt), (0, _translation.formatMessage)({
          "default": "pictureai",
          description: "Name for the 'pictureai' extension",
          id: "gui.extension.pictureai.name"
        }) + ": " + 'Secret Key ' + (0, _translation.formatMessage)({
          id: 'gui.dialog.pictureAINotNull',
          "default": 'cannot be null,a'
        }), {
          mode: 1,
          timeout: 3000
        });
        return;
      }

      this.getServerTokenid(serverChoose, {
        key1: key1,
        key2: key2
      });
    }
  }, {
    key: "pictureaiVideoContainer",
    value: function pictureaiVideoContainer(args, util) {
      var _this2 = this;

      var that = this;
      this.toggleCntainer && clearTimeout(this.toggleCntainer);
      var lastStatus = this.globalVideoState;

      if (this.videoContainerType != args.CON && this.globalVideoState && this.globalVideoState != VideoState.OFF) {
        this.videoToggle({
          VIDEO_STATE: VideoState.OFF
        });
        this.toggleCntainer = setTimeout(function () {
          _this2.videoToggle({
            VIDEO_STATE: lastStatus
          });
        }, 1500);
      }

      this.videoContainerType = args.CON;
    }
  }, {
    key: "videoToggle",
    value: function videoToggle(args, util) {
      var _this3 = this;

      var state = args.VIDEO_STATE;
      var that = this;
      this.videoContainerType !== 'popup' && this.runtime.pictureAIComponent.comHide();

      if (this.runtime.pictureAIComponent) {
        this.runtime.pictureAIComponent.on("close", this.setVideoInstance);
      }

      var cameraid = args.chooseCameraId;

      if (this.runtime.pictureAIComponent && this.videoContainerType === 'popup' && state === this.runtime.pictureAIComponent.getVideoState() && cameraid && cameraid == this.chooseCameraId) {
        return;
      }

      cameraid = cameraid || this.chooseCameraId; // this.runtime.pictureAIComponent.comShow();

      return new Promise(function (resolve, reject) {
        if (state === VideoState.OFF) {
          _this3.runtime.ioDevices.video.disableVideo(function () {
            _this3.globalVideoState = state;
            resolve();
          });

          _this3.runtime.pictureAIComponent.popupVideo(state).then(function () {
            _this3.globalVideoState = state;
            resolve();
          });

          _this3.runtime.ioDevices && _this3.runtime.ioDevices.video && _this3.runtime.ioDevices.video.stopScanCamera(); // this.getVideoImage=null;
        } else {
          if (_this3.videoContainerType === 'popup') {
            _this3.runtime.ioDevices.video.disableVideo(function () {
              _this3.runtime.ioDevices && _this3.runtime.ioDevices.video && _this3.runtime.ioDevices.video.startScanCamera();
            });

            _this3.runtime.pictureAIComponent.setTitleText("图像识别");

            _this3.runtime.pictureAIComponent.popupVideo(state, cameraid).then(function () {
              _this3.globalVideoState = state;
              _this3.chooseCameraId = cameraid;
              _this3.videoInstance = _this3.runtime.pictureAIComponent.getVideoInstance();
              resolve();
            })["catch"](function (error) {
              console.log('popup video fail');
              reject();
            });

            return;
          } else {
            //如果是舞台，则先关闭弹窗
            _this3.runtime.pictureAIComponent.popupVideo('off').then(function () {});
          } // 开启舞台摄像头


          _this3.runtime.ioDevices && _this3.runtime.ioDevices.video && _this3.runtime.ioDevices.video.startScanCamera();
          _this3.globalVideoState = state;
          _this3.chooseCameraId = cameraid;

          _this3.runtime.ioDevices.video.enableVideo(_this3.chooseCameraId).then(function () {
            setTimeout(function () {
              resolve(); // 改变视频流，否则追踪无效

              _this3.videoInstance = _this3.runtime.ioDevices.video.provider.video ? _this3.runtime.ioDevices.video.provider.video : null;

              if (_this3.videoInstance) {
                _this3.videoInstance.width = _this3.runtime.renderer.canvas.width;
                _this3.videoInstance.height = _this3.runtime.renderer.canvas.height;
              } else {
                console.log("未获取到舞台视频流");
              }
            }, 2000);
          })["catch"](function (error) {
            console.log('stage video fail');
            reject();
          });

          _this3.runtime.ioDevices.video.mirror = state === VideoState.ON;
        }
      });
    } // 切换多个摄像头

  }, {
    key: "cameraToggle",
    value: function cameraToggle(args, util) {
      var _this4 = this;

      var chooseCameraId = args.CAMERA_LIST == 'notfound' ? this.chooseCameraId : args.CAMERA_LIST;

      if (this.chooseCameraId && this.chooseCameraId == chooseCameraId && this.globalVideoState == VideoState.OFF) {
        return;
      } // 重启摄像头


      if (this.videoContainerType !== 'popup') {
        var cam_status = this.globalVideoState;
        this.videoToggle({
          VIDEO_STATE: VideoState.OFF
        });
        setTimeout(function () {
          _this4.globalVideoState && _this4.videoToggle({
            VIDEO_STATE: cam_status,
            chooseCameraId: chooseCameraId
          });
        }, 20);
      } else {
        this.globalVideoState && this.videoToggle({
          VIDEO_STATE: this.globalVideoState,
          chooseCameraId: chooseCameraId
        });
      }
    }
  }, {
    key: "exportImage",
    value: function exportImage(args) {
      var _this5 = this;

      this.saveImgSure = args.SWITCH === 'on' ? true : false;

      if (this.runtime.platform !== 'web') {
        this.savePath = args.TEXT ? args.TEXT.imgAddr || args.TEXT : "";
      } else {
        this.savePath = this.runtime.getPathWithHomedir("/Pictures");
      }

      this.runtime.fs.exists(this.savePath).then(function (exist) {
        if (!exist) {
          _this5.runtime.dfrobotAlert("错误", "\u8BE5\u8DEF\u5F84\u4E0D\u5B58\u5728,\u8BF7\u68C0\u67E5\u8DEF\u5F84\u662F\u5426\u6B63\u786E", {
            mode: 1,
            timeout: 3000,
            noCloseBtn: true
          });

          return;
        } else {
          console.log("保存路径存在！！");
        }
      });
    }
  }, {
    key: "getVideoImage",
    value: function () {
      var _getVideoImage = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee(arg) {
        var that, anima, img, stateWorkspace, getVideoCanvas;
        return _regenerator["default"].wrap(function _callee$(_context) {
          while (1) {
            switch (_context.prev = _context.next) {
              case 0:
                that = this;
                anima = arg == 'no' ? false : true;
                this.videoInstance = this.runtime.pictureAIComponent.getVideoInstance() || this.videoInstance;
                this.runtime.pictureAIComponent.setTitleText("图像识别");

                if (!(!this.globalVideoState || this.globalVideoState == 'off')) {
                  _context.next = 9;
                  break;
                }

                _context.next = 7;
                return this.videoToggle({
                  VIDEO_STATE: 'on'
                });

              case 7:
                _context.next = 11;
                break;

              case 9:
                _context.next = 11;
                return this.videoToggle({
                  VIDEO_STATE: this.globalVideoState
                });

              case 11:
                img = '';
                stateWorkspace = this.runtime.ioDevices.video.provider._workspace;

                if (this.globalVideoState !== 'off') {
                  if (this.videoContainerType === 'popup') {
                    img = this.runtime.pictureAIComponent.getVideoImageData();
                  } else if (this.videoContainerType !== 'popup' && stateWorkspace[0]) {
                    getVideoCanvas = stateWorkspace[1] ? this.runtime.ioDevices.video.mirror == stateWorkspace[1].mirror ? stateWorkspace[1].canvas : stateWorkspace[0].canvas : stateWorkspace[0].canvas;
                    img = getVideoCanvas.toDataURL('image/png').split(',')[1];
                  }
                }

                if (anima) this.runtime.pictureAIComponent.storageImageAnimation();
                this.runtime.pictureAIComponent.comPreShow(this.videoContainerType);
                this.runtime.pictureAIComponent.comChangeHtml("data:image/png;base64," + img, null);
                return _context.abrupt("return", img);

              case 18:
              case "end":
                return _context.stop();
            }
          }
        }, _callee, this);
      }));

      function getVideoImage(_x) {
        return _getVideoImage.apply(this, arguments);
      }

      return getVideoImage;
    }()
  }, {
    key: "transformBase64ToImagData",
    value: function transformBase64ToImagData(base64) {
      var thisField = this;
      var canvas = this.forDrawResultCanvas,
          ctx = canvas.getContext('2d'),
          img = new Image();
      img.src = base64;
      img.crossOrigin = 'Anonymous';
      return new Promise(function (resolve, reject) {
        img.onload = function () {
          var width = 600 || false;
          var height = width * Number(img.height) / Number(img.width);
          canvas.height = height;
          canvas.width = width;
          ctx.drawImage(img, 0, 0, width, height);
          var imageData = canvas.toDataURL('png');
          resolve(imageData.split(',')[1]);
        };

        img.onerror = function (e) {
          thisField.runtime.dfrobotAlert("错误", "\u8BE5\u8DEF\u5F84\u4E0B\u4E0D\u5B58\u5728\u6587\u4EF6,\u8BF7\u68C0\u67E5\u8DEF\u5F84\u662F\u5426\u6B63\u786E", {
            mode: 1,
            timeout: 3000
          });
          reject();
        };
      });
    }
  }, {
    key: "pictureaiFile",
    value: function pictureaiFile(args) {
      if (!args.IMAGE) {
        return "请先填写图片地址";
      }

      if (args.IMAGE.indexOf('{') == -1) {
        if (!args.IMAGE.match(':/|:\\\\') && args.IMAGE.length > 300) {
          return "图片地址格式错误";
        }

        return this.transformBase64ToImagData(args.IMAGE);
      } else {
        return JSON.parse(args.IMAGE).imgSrc ? JSON.parse(args.IMAGE).imgSrc.split(',')[1] : "请先填写图片地址";
      }
    }
  }, {
    key: "pictureaiWebPicture",
    value: function pictureaiWebPicture(args) {
      if (!args.TEXT) {
        return "请先填写图片地址";
      }

      if (this.runtime.platform === 'web') {
        var imgUrl = "";

        if (args.TEXT.indexOf('{') == -1) {
          if (!args.IMAGE.match(':/|:\\\\') && args.IMAGE.length > 500) {
            return "图片地址格式错误";
          }

          imgUrl = args.TEXT;
        } else {
          imgUrl = JSON.parse(args.TEXT).web_imgAddr;
        }

        if (imgUrl.match(/^data:image/gi)) {
          return imgUrl.split(",")[1];
        }

        if (imgUrl.match(/\?/)) {
          return this.transformBase64ToImagData("".concat(serverURL.webImage, "?u=").concat(imgUrl, "?v=").concat(Math.random() * Math.pow(10, 16) + new Date().getTime()), true);
        } else {
          return this.transformBase64ToImagData("".concat(serverURL.webImage, "?u=").concat(imgUrl, "&v=").concat(Math.random() * Math.pow(10, 16) + new Date().getTime()), true);
        }
      }

      if (this.runtime.platform !== 'web') {
        if (args.TEXT.indexOf('{') == -1) {
          if (!args.TEXT.match(':/|:\\\\') && args.IMAGE.length > 500) {
            return "图片地址格式错误";
          }

          return this.transformBase64ToImagData(args.TEXT);
        } else {
          return this.transformBase64ToImagData(JSON.parse(args.TEXT).web_imgAddr);
        }
      }
    }
  }, {
    key: "pictureaiFace",
    value: function pictureaiFace(args, util, rel_block) {
      var _this6 = this;

      if (!this.detectState()) return;
      var that = this;
      var runtime = this.runtime;
      var fileImg = args.TEXT;
      var canvas_inner_img = '';

      if (!fileImg) {
        return (0, _translation.formatMessage)({
          id: "gui.blocklyText.pictureai.noPicture",
          description: 'text for gesture menu of TiltForward',
          "default": 'please choose picture first'
        });
      }

      if (this.saveImgSure) this.storageImage(fileImg, '人脸识别'); // if (this.saveImgSure && this.judgePictureSource(util, rel_block)) this.storageImage(fileImg, '人脸识别');

      var alertObj = {
        mode: 1,
        timeout: 5000,
        zIndex: 6666
      };
      return new Promise(function (resolve, reject) {
        fetch(serverURL.face + '?access_token=' + runtime.AIInterface.http.face, {
          headers: {
            'Content-Type': 'application/json'
          },
          method: 'POST',
          body: JSON.stringify({
            image_type: 'BASE64',
            image: fileImg,
            face_field: "age,beauty,expression,face_shape,gender,glasses,landmark,landmark150,race,quality,eye_status,emotion,face_type"
          })
        }).then(function (res) {
          return res.json();
        }).then(function (data) {
          var msg = '';

          if (data.error_code == 0 && data.result) {
            msg = '图中主要人物为';
            that.faceResults = data.result;

            var _iterator = _createForOfIteratorHelper(data.result.face_list),
                _step;

            try {
              for (_iterator.s(); !(_step = _iterator.n()).done;) {
                var i = _step.value;
                msg += '1个' + (i.gender.type === 'male' ? '男生' : '女生') + '，大约' + i.age + '岁' + (i.expression.type === 'smile' ? '，在微笑' : '') + (i.glasses.type === 'none' ? '' : '，还戴着眼镜');
              } // 绘制人脸范围框

            } catch (err) {
              _iterator.e(err);
            } finally {
              _iterator.f();
            }

            var canvas_inner = _this6.forDrawResultCanvas;
            var canvas_image = new Image();
            canvas_image.src = "data:image/png;base64," + fileImg;

            canvas_image.onload = function () {
              canvas_inner.width = this.width;
              canvas_inner.height = this.height;
              var canvas_inner_context = canvas_inner.getContext('2d');
              canvas_inner_context.drawImage(this, 0, 0);
              canvas_inner_context.lineWidth = 3;
              canvas_inner_context.strokeStyle = '#ff0000';
              canvas_inner_context.strokeRect(data.result.face_list[0].location.left, data.result.face_list[0].location.top, data.result.face_list[0].location.width, data.result.face_list[0].location.height);
              canvas_inner_img = canvas_inner.toDataURL('image/png');
              that.runtime.pictureAIComponent.comPreShow(that.videoContainerType);
              that.runtime.pictureAIComponent.comChangeHtml(canvas_inner_img || "data:image/png;base64," + fileImg, msg);
            };

            resolve();
          } else if (data.error_code == 222202) {
            msg = '图片中没有人脸，换一张再试试';
            that.faceResults = null;
            that.runtime.pictureAIComponent.comPreShow(that.videoContainerType);
            that.runtime.pictureAIComponent.comChangeHtml(canvas_inner_img || "data:image/png;base64," + fileImg, msg);
            resolve();
          } else if (data.error_code == 6) {
            msg = "应用鉴权失败，请至控制台检查是否开放人脸识别功能";
            that.faceResults = null;

            _this6.runtime.dfrobotAlert((0, _translation.formatMessage)(_customDialog["default"].error), msg, alertObj);

            resolve();
          } else if (data.error_code == 222203 || data.error_code === 216201) {
            msg = (0, _translation.formatMessage)({
              id: "gui.blocklyText.pictureai.pictureError",
              description: 'text for gesture menu of TiltForward',
              "default": 'the picture is not in the correct format'
            });
            that.faceResults = null;

            _this6.runtime.dfrobotAlert((0, _translation.formatMessage)(_customDialog["default"].error), msg, alertObj);

            resolve();
          } else if (data.error_code) {
            // msg = "应用使用次数超出额度，请至控制台检查，" + data.error_msg;
            msg = (0, _translation.formatMessage)({
              id: 'gui.extension.pictureai.app_usage_exceeded',
              "default": 'App usage has exceeded the quota, please check in the console.',
              description: '应用使用次数超出额度，请至控制台检查'
            });
            that.faceResults = null;

            _this6.runtime.dfrobotAlert((0, _translation.formatMessage)(_customDialog["default"].error), (0, _translation.formatMessage)({
              "default": "pictureai",
              description: "Name for the 'pictureai' extension",
              id: "gui.extension.pictureai.name"
            }) + ": " + msg, alertObj);

            resolve();
          }
        })["catch"](function (error) {
          reject(error);

          _this6.NetworkError(rel_block, error);

          console.log(error);
          that.faceResults = null;
        });
      });
    }
  }, {
    key: "pictureaiFaceSuccess",
    value: function pictureaiFaceSuccess() {
      return this.faceResults ? true : false;
    } // 返回人脸信息

  }, {
    key: "pictureaiFaceInfo",
    value: function pictureaiFaceInfo(args, util) {
      // console.log(args);
      var res = '';
      var val;
      /**
       * 是否为小数
       * @param {number|string} num 
       * @returns boolean
       */

      var isDecimal = function isDecimal(num) {
        // 使用正则表达式检测是否为小数（包括负数）
        var decimalPattern = /^-?\d+\.\d+$/;
        return decimalPattern.test(num);
      };
      /**
       * 保留小数后两位
       * 
       * @param {number|string} num 
       * @returns number
       */


      var roundToTwoDecimal = function roundToTwoDecimal(num) {
        // 检测是否为负数并存标识位
        var isNegative = false;
        num = num.toString();
        if (num[0] === "-") isNegative = true; // 获取绝对值

        var absNum = Math.abs(num); // 保留后两位，并四舍五入

        var roundedNum = Math.round(absNum * 100) / 100;
        return isNegative ? -roundedNum : roundedNum;
      };

      if (this.faceResults) {
        switch (args.TYPE) {
          case "gender":
            res = this.faceResults.face_list[0].gender.type == 'male' ? (0, _translation.formatMessage)({
              id: 'gui.extension.pictureai.male',
              "default": 'male',
              description: '男生'
            }) : (0, _translation.formatMessage)({
              id: 'gui.extension.pictureai.female',
              "default": 'female',
              description: '女生'
            });
            break;

          case "type":
            res = this.faceResults.face_list[0].face_shape.type == "square" ? (0, _translation.formatMessage)({
              id: 'gui.extension.pictureai.square_face',
              "default": 'square face',
              description: '方脸'
            }) : this.faceResults.face_list[0].face_shape.type == "triangle" ? (0, _translation.formatMessage)({
              id: 'gui.extension.pictureai.cone_face',
              "default": 'cone face',
              description: '锥子脸'
            }) : this.faceResults.face_list[0].face_shape.type == "oval" ? (0, _translation.formatMessage)({
              id: 'gui.extension.pictureai.oval_face',
              "default": 'oval face',
              description: '鹅蛋脸'
            }) : this.faceResults.face_list[0].face_shape.type == "heart" ? (0, _translation.formatMessage)({
              id: 'gui.extension.pictureai.heart_face',
              "default": 'heart face',
              description: '心形脸'
            }) : this.faceResults.face_list[0].face_shape.type == "round" ? (0, _translation.formatMessage)({
              id: 'gui.extension.pictureai.round_face',
              "default": 'round face',
              description: '圆脸'
            }) : (0, _translation.formatMessage)({
              id: 'gui.extension.pictureai.unknown_face',
              "default": 'unknown face',
              description: '未知脸'
            });
            break;

          case "width":
            res = this.faceResults.face_list[0].location[args.TYPE];
            break;

          case "height":
            res = this.faceResults.face_list[0].location[args.TYPE];
            break;

          case "top":
            res = this.faceResults.face_list[0].location[args.TYPE];
            break;

          case "left":
            res = this.faceResults.face_list[0].location[args.TYPE];
            break;

          case "X":
            res = this.faceResults.face_list[0].location["left"] * 1 - 240;
            break;

          case "Y":
            res = 180 - this.faceResults.face_list[0].location["top"] * 1;
            break;

          case "width":
            res = this.faceResults.face_list[0].location["width"];
            break;

          case "height":
            res = this.faceResults.face_list[0].location["height"];
            break;

          case "glasses":
            res = this.faceResults.face_list[0].glasses.type == "none" ? false : this.faceResults.face_list[0].glasses.type == "common" ? (0, _translation.formatMessage)({
              id: 'gui.extension.pictureai.glasses',
              "default": 'glasses',
              description: '眼镜'
            }) : (0, _translation.formatMessage)({
              id: 'gui.extension.pictureai.sunglasses',
              "default": 'sunglasses',
              description: '墨镜'
            });
            break;

          case "occlusion":
            res = this.faceResults.face_list[0].occlusion;
            break;

          case "blur":
            res = this.faceResults.face_list[0].quality.blur;
            break;

          case "landmark":
            res = this.faceResults.face_list[0].landmark ? JSON.stringify(this.faceResults.face_list[0].landmark) : null;
            break;

          case "expression":
            res = this.faceResults.face_list[0].expression.type == "smile" ? (0, _translation.formatMessage)({
              id: 'gui.extension.pictureai.smile',
              "default": 'smile',
              description: '微笑'
            }) : (0, _translation.formatMessage)({
              id: 'gui.extension.pictureai.normal',
              "default": 'normal',
              description: '正常'
            });
            break;

          case "completeness":
            res = this.faceResults.face_list[0].quality.completeness;
            break;

          case "human":
            res = this.faceResults.face_list[0].face_type.type == "human" ? this.faceResults.face_list[0].face_type.probability : 1 - this.faceResults.face_list[0].face_type.probability * 1;
            break;

          case "cartoon":
            res = this.faceResults.face_list[0].face_type.type == "cartoon" ? this.faceResults.face_list[0].face_type.probability : 1 - this.faceResults.face_list[0].face_type.probability * 1;
            break;

          case "emotion":
            // angry:愤怒 disgust:厌恶 fear:恐惧 happy:高兴 sad:伤心 surprise:惊讶 neutral:无表情 pouty: 撅嘴 grimace:鬼脸
            val = this.faceResults.face_list[0].emotion.type;

            var handleEmotionVal = function handleEmotionVal(t) {
              switch (t) {
                case 'angry':
                  return (0, _translation.formatMessage)({
                    id: 'gui.extension.pictureai.angry',
                    "default": 'angry',
                    description: '愤怒'
                  });

                case 'disgust':
                  return (0, _translation.formatMessage)({
                    id: 'gui.extension.pictureai.disgust',
                    "default": 'disgust',
                    description: '厌恶'
                  });

                case 'fear':
                  return (0, _translation.formatMessage)({
                    id: 'gui.extension.pictureai.fear',
                    "default": 'fear',
                    description: '恐惧'
                  });

                case 'happy':
                  return (0, _translation.formatMessage)({
                    id: 'gui.extension.pictureai.happy',
                    "default": 'happy',
                    description: '高兴'
                  });

                case 'sad':
                  return (0, _translation.formatMessage)({
                    id: 'gui.extension.pictureai.sad',
                    "default": 'sad',
                    description: '悲伤'
                  });

                case 'surprise':
                  return (0, _translation.formatMessage)({
                    id: 'gui.extension.pictureai.surprised',
                    "default": 'surprised',
                    description: '惊讶'
                  });

                case 'neutral':
                  return (0, _translation.formatMessage)({
                    id: 'gui.extension.pictureai.expressionless',
                    "default": 'expressionless',
                    description: '无表情'
                  });

                case 'pouty':
                  return (0, _translation.formatMessage)({
                    id: 'gui.extension.pictureai.pouting',
                    "default": 'pouting',
                    description: '撅嘴'
                  });

                case 'grimace':
                  return (0, _translation.formatMessage)({
                    id: 'gui.extension.pictureai.making_faces',
                    "default": 'making faces',
                    description: '鬼脸'
                  });

                default:
                  return (0, _translation.formatMessage)({
                    id: 'gui.extension.pictureai.unknown_face',
                    "default": 'unknown face',
                    description: '未知脸'
                  });
              }
            };

            res = handleEmotionVal(val);
            break;

          case "mask":
            // 0代表没戴口罩 1 代表戴口罩
            val = this.faceResults.face_list[0].mask.type;
            res = val === 0 ? (0, _translation.formatMessage)({
              id: 'gui.extension.pictureai.no_mask',
              "default": 'no mask',
              description: '没戴口罩'
            }) : (0, _translation.formatMessage)({
              id: 'gui.extension.pictureai.wearing_mask',
              "default": 'wearing mask',
              description: '戴口罩'
            });
            break;

          case "left_eye":
            res = this.faceResults.face_list[0].eye_status.left_eye;
            break;

          case "right_eye":
            res = this.faceResults.face_list[0].eye_status.right_eye;
            break;

          default:
            res = this.faceResults[args.TYPE] || this.faceResults.face_list[0][args.TYPE];
        }

        if (isDecimal(res)) res = roundToTwoDecimal(res);
        return res;
      } else {
        return (0, _translation.formatMessage)({
          id: 'gui.extension.pictureai.please_do_face_recognition_first',
          "default": 'please do face recognition first',
          description: '请先进行人脸信息识别'
        });
      }
    } // 人脸对比

  }, {
    key: "pictureaiFaceContrast",
    value: function pictureaiFaceContrast(args, util, rel_block) {
      var _this7 = this;

      if (!this.detectState()) return;
      var fileImg = args.TEXT;
      var fileImg2 = args.TEXT2;
      var runtime = this.runtime; // if (this.saveImgSure && this.judgePictureSource(util, rel_block)) this.storageImage(fileImg, '人脸对比'), this.storageImage(fileImg2, '人脸对比');

      if (this.saveImgSure) this.storageImage(fileImg, '人脸对比'), this.storageImage(fileImg2, '人脸对比');
      return new Promise(function (resolve, reject) {
        fetch(serverURL.faceContrast + '?access_token=' + runtime.AIInterface.http.almost, {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
          },
          method: 'POST',
          body: JSON.stringify([{
            image_type: 'BASE64',
            image: fileImg
          }, {
            image_type: 'BASE64',
            image: fileImg2
          }])
        }).then(function (res) {
          return res.json();
        }).then(function (data) {
          var msg = '';
          var msgShow = '';

          if (data.result && data.result.face_list.length) {
            if (data.result.face_list[0].face_token === data.result.face_list[1].face_token) {
              msg = "100%";
              msgShow = "两张图中人脸相似度为" + msg;
            } else {
              msg = data.result.score ? (data.result.score * 1).toFixed(2) + "%" : 0 + "%";
              msgShow = "两张图中人脸相似度为" + msg;
            }
          } else if (data.error_code === 222202) {
            msgShow = '请确定两张图片中都包含人脸';
          } else if (data.error_code == 222203 || data.error_code === 216201) {
            msgShow = (0, _translation.formatMessage)({
              id: "gui.blocklyText.pictureai.pictureError",
              description: 'text for gesture menu of TiltForward',
              "default": 'the picture is not in the correct format'
            });
          } else {
            msgShow = '请检查图片';
          }

          resolve(msg);

          _this7.runtime.pictureAIComponent.comPreShow(_this7.videoContainerType);

          _this7.runtime.pictureAIComponent.comChangeHtml("data:image/png;base64," + fileImg, msgShow || msg);
        })["catch"](function (error) {
          reject(error);

          _this7.NetworkError(rel_block, error);

          console.log(error);
        });
      });
    }
  }, {
    key: "pictureaiCreateFaceClass",
    value: function pictureaiCreateFaceClass(args) {
      var _this8 = this;

      if (this.tokenType != 1) {
        return (0, _translation.formatMessage)({
          id: "gui.blocklyText.pictureai.pleaseUseSelefAccount",
          description: 'text for gesture menu of TiltForward',
          "default": 'to protect your privacy, please use your personal account'
        });
      }

      var that = this;
      var runtime = this.runtime;
      var group_id = args.NAME;

      if (!group_id) {
        return false;
      }

      return new Promise(function (resolve, reject) {
        fetch(serverURL.faceclass + '?access_token=' + runtime.AIInterface.http.face, {
          headers: {
            'Content-Type': 'application/json'
          },
          method: 'POST',
          body: JSON.stringify({
            group_id: group_id
          })
        }).then(function (res) {
          return res.json();
        }).then(function (data) {
          if (data.error_code) {
            var tipsMessage = (0, _translation.formatMessage)({
              id: "gui.blocklyText.pictureai.addfaceclasserror",
              description: 'add face class error',
              "default": 'add face class error'
            });

            if (data.error_code == 222006) {
              tipsMessage += "," + (0, _translation.formatMessage)({
                id: "gui.blocklyText.pictureai.faceclassnameerror",
                description: 'face class name error',
                "default": 'face class name error'
              });
            } else if (data.error_code == 223101) {
              resolve();
              return;
            }

            reject();

            _this8.runtime.dfrobotAlert((0, _translation.formatMessage)(_customDialog["default"].error), tipsMessage, {
              mode: 1,
              timeout: 3000
            });
          } else {
            resolve("success");
          }
        })["catch"](function (error) {
          reject(error);

          _this8.NetworkError("", error);

          console.log(error);
        });
      });
    }
  }, {
    key: "pictureaiAddFaceToClass",
    value: function pictureaiAddFaceToClass(args, util) {
      var _this9 = this;

      var user_name = args.RES; //命名

      var group_id = args.CLASSNAME; //人脸组

      if (this.tokenType != 1) {
        return (0, _translation.formatMessage)({
          id: "gui.blocklyText.pictureai.pleaseUseSelefAccount",
          description: 'text for gesture menu of TiltForward',
          "default": 'to protect your privacy, please use your personal account'
        });
      }

      var that = this;
      var runtime = this.runtime;
      var face_token = that.faceResults ? that.faceResults.face_list[0].face_token : "";

      if (!face_token) {
        this.runtime.dfrobotAlert((0, _translation.formatMessage)(_customDialog["default"].error), "请先进行人脸信息识别", {
          mode: 1,
          timeout: 3000
        });
        return "请先进行人脸信息识别";
      }

      if (!user_name || !group_id) {
        return false;
      }

      return new Promise(function (resolve, reject) {
        fetch(serverURL.addFace + '?access_token=' + runtime.AIInterface.http.face, {
          headers: {
            'Content-Type': 'application/json'
          },
          method: 'POST',
          body: JSON.stringify({
            image_type: 'FACE_TOKEN',
            // image_type: 'BASE64',
            image: face_token,
            group_id: group_id,
            user_id: user_name
          })
        }).then(function (res) {
          return res.json();
        }).then(function (data) {
          if (!data.error_code) {
            resolve();
          } else {
            var tipsMessage = (0, _translation.formatMessage)({
              id: "gui.blocklyText.pictureai.addfaceerror",
              description: 'select face class error',
              "default": 'add face error'
            });

            if (data.error_code == 222006) {
              tipsMessage += "," + (0, _translation.formatMessage)({
                id: "gui.blocklyText.pictureai.faceclassnameerror",
                description: 'face class name error',
                "default": 'face class name error'
              });
            }

            if (data.error_code == 223105) {
              resolve();
              return;
            }

            if (data.error_code == 222018) {
              tipsMessage += "," + (0, _translation.formatMessage)({
                id: "gui.blocklyText.pictureai.facenameerror",
                description: 'face name is error',
                "default": 'face name is error'
              });
            }

            _this9.runtime.dfrobotAlert((0, _translation.formatMessage)(_customDialog["default"].error), tipsMessage, {
              mode: 1,
              timeout: 3000
            });

            reject();
          }
        })["catch"](function (error) {
          reject(error);

          _this9.NetworkError("", error);

          console.log(error);
        });
      });
    } // 在人脸组中搜索识别结果

  }, {
    key: "pictureaiSelectResultsFromClass",
    value: function pictureaiSelectResultsFromClass(args, util) {
      var _this10 = this;

      var that = this;
      var runtime = this.runtime;

      if (this.tokenType != 1) {
        return (0, _translation.formatMessage)({
          id: "gui.blocklyText.pictureai.pleaseUseSelefAccount",
          description: 'text for gesture menu of TiltForward',
          "default": 'to protect your privacy, please use your personal account'
        });
      }

      var classname = args.CLASSNAME;
      var judge_number = args.NUMBER ? args.NUMBER * 1 : "";
      var face_token = that.faceResults ? that.faceResults.face_list[0].face_token : "";

      if (!face_token) {
        this.runtime.dfrobotAlert((0, _translation.formatMessage)(_customDialog["default"].error), "请先进行人脸信息识别", {
          mode: 1,
          timeout: 3000
        });
        return "请先进行人脸信息识别";
      }

      if (!classname) {
        return false;
      }

      return new Promise(function (resolve, reject) {
        fetch(serverURL.searchFace + '?access_token=' + runtime.AIInterface.http.face, {
          headers: {
            'Content-Type': 'application/json'
          },
          method: 'POST',
          body: JSON.stringify({
            image_type: 'FACE_TOKEN',
            image: face_token,
            group_id_list: classname,
            face_field: "age,beauty,expression,face_shape,gender,glasses,landmark,landmark150,race,quality,eye_status,emotion,face_type"
          })
        }).then(function (res) {
          return res.json();
        }).then(function (data) {
          if (!data.error_code) {
            if (data.result.user_list) {
              var data_arr = [];

              for (var i in data.result.user_list) {
                if (data.result.user_list[i].score >= judge_number) {
                  data_arr.push(data.result.user_list[i]);
                }
              }

              resolve();
              that.seachFace = data_arr; // 触发事件头

              _this10.runtime.extensionStartHats("".concat(_this10.extensionId, "_pictureaiWhenSearchName"), {
                TEXT: data_arr[0] ? data_arr[0].user_id : ""
              });
            } else {
              that.seachFace = null;
              resolve(false);
            }
          } else {
            that.seachFace = null;
            var tipsMessage = (0, _translation.formatMessage)({
              id: "gui.blocklyText.pictureai.selectfaceclasserror",
              description: 'select face class error',
              "default": 'select face class error'
            });

            if (data.error_code == 222005) {
              tipsMessage += "," + (0, _translation.formatMessage)({
                id: "gui.blocklyText.pictureai.faceclassnameerror",
                description: 'face class name error',
                "default": 'face class name error'
              });
            }

            if (data.error_code == 222207) {
              tipsMessage += "," + (0, _translation.formatMessage)({
                id: "gui.blocklyText.pictureai.notfoundmatch",
                description: 'match user is not found',
                "default": 'match user is not found'
              });
              resolve();
              return;
            }

            _this10.runtime.dfrobotAlert((0, _translation.formatMessage)(_customDialog["default"].error), tipsMessage, {
              mode: 1,
              timeout: 3000
            });

            reject();
          }
        })["catch"](function (error) {
          reject(error);

          _this10.NetworkError('', error);

          console.log(error);
          that.seachFace = null;
        });
      });
    }
  }, {
    key: "detectState",
    value: function detectState() {
      if (!this.runtime.AIInterface || !this.runtime.AIInterface.http) {
        this.fromServerGetAccount();
      }

      if (this.getVideoImageTimer) clearInterval(this.getVideoImageTimer);
      return true;
    } // 当搜索到名字

  }, {
    key: "pictureaiWhenSearchName",
    value: function pictureaiWhenSearchName(args, util) {
      if (this.tokenType != 1) {
        return (0, _translation.formatMessage)({
          id: "gui.blocklyText.pictureai.pleaseUseSelefAccount",
          description: 'text for gesture menu of TiltForward',
          "default": 'to protect your privacy, please use your personal account'
        });
      }

      var value = args.NAME;

      if (this.seachFace && this.seachFace[0] && this.seachFace[0].user_id == value) {
        return true;
      }

      return false;
    } // 搜索结果名称

  }, {
    key: "pictureaiSearchedName",
    value: function pictureaiSearchedName(args, util) {
      if (this.tokenType != 1) {
        return (0, _translation.formatMessage)({
          id: "gui.blocklyText.pictureai.pleaseUseSelefAccount",
          description: 'text for gesture menu of TiltForward',
          "default": 'to protect your privacy, please use your personal account'
        });
      }

      var that = this;
      var runtime = this.runtime;

      if (that.seachFace && this.seachFace.length) {
        return that.seachFace[0].user_id;
      } else {
        return "";
      }
    } // 搜索结果可信度

  }, {
    key: "pictureaiSelectResultReliability",
    value: function pictureaiSelectResultReliability(args, util) {
      if (this.tokenType != 1) {
        return (0, _translation.formatMessage)({
          id: "gui.blocklyText.pictureai.pleaseUseSelefAccount",
          description: 'text for gesture menu of TiltForward',
          "default": 'to protect your privacy, please use your personal account'
        });
      }

      var that = this;
      var runtime = this.runtime;

      if (that.seachFace && this.seachFace.length) {
        return that.seachFace[0].score * 1;
      } else {
        return 0;
      }
    }
  }, {
    key: "paramsURL",
    value: function paramsURL(json) {
      return Object.keys(json).map(function (key) {
        // body...
        return encodeURIComponent(key) + "=" + encodeURIComponent(json[key]);
      }).join("&");
    } // 文字识别

  }, {
    key: "pictureaiWord",
    value: function pictureaiWord(args, util, rel_block) {
      var _this11 = this;

      var runtime = this.runtime;
      if (!this.detectState()) return;
      var fileImg = args.TEXT;

      if (!fileImg) {
        return (0, _translation.formatMessage)({
          id: "gui.blocklyText.pictureai.noPicture",
          description: 'text for gesture menu of TiltForward',
          "default": 'please choose picture first'
        });
      }

      if (this.saveImgSure) this.storageImage(fileImg, '文字识别'); // if (this.saveImgSure && this.judgePictureSource(util, rel_block)) this.storageImage(fileImg, '文字识别');

      var selected = args.SELECT;
      var urlType = selected === "手写字" || selected === "handwriting" ? 'handwriting' : selected === "车牌号" || selected === "carnumber" ? 'carnumber' : 'word';

      if (selected === "数字" || selected === "number") {
        urlType = "number";
      }

      return new Promise(function (resolve, reject) {
        fetch(serverURL[urlType] + '?access_token=' + runtime.AIInterface.http.almost, {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
          },
          method: 'POST',
          body: _this11.paramsURL({
            image_type: 'BASE64',
            image: fileImg,
            face_field: "age,beauty,expression,face_shape,gender,glasses,landmark,landmark150,race,quality,eye_status,emotion,face_type"
          })
        }).then(function (res) {
          return res.json();
        }).then(function (data) {
          var msg = '';

          if (data.words_result && (data.words_result.length || data.words_result.number)) {
            if (data.words_result.number) {
              msg = data.words_result.number;
            } else {
              for (var i in data.words_result) {
                if (i != data.words_result.length - 1) {
                  msg += data.words_result[i].words + '\\';
                } else {
                  msg += data.words_result[i].words;
                }
              }
            }
          } else if (data.error_code == 222203 || data.error_code === 216201) {
            msg = (0, _translation.formatMessage)({
              id: "gui.blocklyText.pictureai.pictureError",
              description: 'text for gesture menu of TiltForward',
              "default": 'the picture is not in the correct format'
            });
          } else {
            msg = '图片中不包含文字';
          }

          resolve(msg);

          _this11.runtime.pictureAIComponent.comPreShow(_this11.videoContainerType);

          _this11.runtime.pictureAIComponent.comChangeHtml("data:image/png;base64," + fileImg, msg);
        })["catch"](function (error) {
          reject(error);

          _this11.NetworkError(rel_block, error);

          console.log(error);
        });
      });
    } // 图像识别

  }, {
    key: "pictureaiPicture",
    value: function pictureaiPicture(args, util, rel_block) {
      var _this12 = this;

      var runtime = this.runtime;
      if (!this.detectState()) return;
      var fileImg = args.TEXT;

      if (!fileImg) {
        // return '还未选择图片';
        return (0, _translation.formatMessage)({
          id: "gui.blocklyText.pictureai.noPicture",
          description: 'text for gesture menu of TiltForward',
          "default": 'please choose picture first'
        });
      }

      if (this.saveImgSure) this.storageImage(fileImg, '图像识别'); // if (this.saveImgSure && this.judgePictureSource(util, rel_block)) this.storageImage(fileImg, '图像识别');

      var urlType = args.SELECT;
      return new Promise(function (resolve, reject) {
        fetch(serverURL[urlType] + '?access_token=' + runtime.AIInterface.http.almost, {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
          },
          method: 'POST',
          body: _this12.paramsURL({
            image: fileImg
          })
        }).then(function (res) {
          return res.json();
        }).then(function (data) {
          if (data.error_code == 222203 || data.error_code === 216201) {
            msg = (0, _translation.formatMessage)({
              id: "gui.blocklyText.pictureai.pictureError",
              description: 'text for gesture menu of TiltForward',
              "default": 'the picture is not in the correct format'
            });
            return resolve(msg);
          } else if (data.error_code) {
            return resolve(data.error_msg);
          }

          var msg = ''; // if (urlType === "currency") {
          //   if (data.result.currencyName) {
          //     msg = data.result.currencyName + (data.result.hasdetail ? (",生产于" + data.result.year + ",面值为" + data.result.currencyDenomination) : '');
          //   } else {
          //     msg = '图中可能是非货币';
          //   }
          // } else {

          msg = '图中可能是';

          for (var i in data.result) {
            if (i != data.result.length - 1) {
              msg += (data.result[i].name || data.result[i].keyword) + '、';
            } else {
              msg += data.result[i].name || data.result[i].keyword;
            }
          } // }


          _this12.runtime.pictureAIComponent.comPreShow(_this12.videoContainerType);

          _this12.runtime.pictureAIComponent.comChangeHtml("data:image/png;base64," + fileImg, msg);

          resolve(msg);
        })["catch"](function (error) {
          reject(error);

          _this12.NetworkError(rel_block, error);

          console.log(error);
        });
      });
    } // 手势识别

  }, {
    key: "pictureaiGesture",
    value: function pictureaiGesture(args, util, rel_block) {
      var _this13 = this;

      // console.log(args, util);
      var runtime = this.runtime;
      if (!this.detectState()) return;
      var fileImg = args.TEXT;

      if (!fileImg) {
        return (0, _translation.formatMessage)({
          id: "gui.blocklyText.pictureai.noPicture",
          description: 'text for gesture menu of TiltForward',
          "default": 'please choose picture first'
        });
      }

      if (this.saveImgSure) this.storageImage(fileImg, '手势识别'); // if (this.saveImgSure && this.judgePictureSource(util, rel_block)) this.storageImage(fileImg, '手势识别');

      return new Promise(function (resolve, reject) {
        fetch(serverURL.gesture + '?access_token=' + runtime.AIInterface.http.almost, {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
          },
          method: 'POST',
          body: _this13.paramsURL({
            image: fileImg
          })
        }).then(function (res) {
          return res.json();
        }).then(function (data) {
          var msg = '';

          if (data.result_num && data.result.length) {
            switch (data.result[0].classname) {
              case 'Thumb_up':
                msg = '图片里有人为你点赞';
                break;

              case 'Heart_single':
                msg = '图片里有人为你单手比心';
                break;

              case 'Thumb_down':
                msg = '图片里有人喝倒彩，要加油了';
                break;

              case 'Congratulation':
                msg = '图片里有人说恭喜';
                break;

              case 'Ok':
                msg = '图片里有人说OK';
                break;

              case 'Prayer':
                msg = '图片里有人祈祷';
                break;

              case 'Heart_1':
              case 'Heart_2':
              case 'Heart_3':
                msg = '图片里有人为你双手比心';
                break;

              case 'Honour':
                msg = '图片里有人对你说在下告辞';
                break;

              case 'ILY':
                msg = '我爱你';
                break;

              case 'Palm_up':
                msg = '掌心向上';
                break;

              case 'Fist':
                msg = '图片里有一个拳头';
                break;

              case 'One':
                msg = 1;
                break;

              case 'Two':
                msg = 2;
                break;

              case 'Three':
                msg = 3;
                break;

              case 'Four':
                msg = 4;
                break;

              case 'Five':
                msg = 5;
                break;

              case 'Six':
                msg = 6;
                break;

              case 'Seven':
                msg = 7;
                break;

              case 'Eight':
                msg = 8;
                break;

              case 'Nine':
                msg = 9;
                break;

              case 'Rock':
                msg = '摇滚起来';
                break;

              case 'Insult':
                msg = '图里有人鄙视你！';
                break;

              case 'other':
                msg = '看不懂图片里的手势，换一张试试';
                break;

              case 'Face':
                msg = '图里是人脸，没有手势';
                break;

              default:
                msg = '看不懂图片里的手势，换一张试试';
                break;
            }

            msg = "(" + data.result[0].classname + ":" + TOPIC_GESTURE[data.result[0].classname] + "):" + msg;
            resolve(data.result[0].classname);
          } else if (data.error_code == 222203 || data.error_code === 216201) {
            msg = (0, _translation.formatMessage)({
              id: "gui.blocklyText.pictureai.pictureError",
              description: 'text for gesture menu of TiltForward',
              "default": 'the picture is not in the correct format'
            });
            resolve(msg);
          } else {
            msg = '识别失败';
            resolve(msg);
          }

          _this13.runtime.pictureAIComponent.comPreShow(_this13.videoContainerType);

          _this13.runtime.pictureAIComponent.comChangeHtml("data:image/png;base64," + fileImg, msg);
        })["catch"](function (error) {
          reject(error);

          _this13.NetworkError(rel_block, error);

          console.log(error);
        });
      });
    } // 手势列表

  }, {
    key: "pictureaiGestureList",
    value: function pictureaiGestureList(args, util) {
      return args.TEXT;
    } // 人体关键点识别

  }, {
    key: "pictureaiBodyPoint",
    value: function pictureaiBodyPoint(args, util, rel_block) {
      var _this14 = this;

      var runtime = this.runtime;
      var that = this;
      if (!this.detectState()) return;
      var fileImg = args.TEXT;

      if (!fileImg) {
        return (0, _translation.formatMessage)({
          id: "gui.blocklyText.pictureai.noPicture",
          description: 'text for gesture menu of TiltForward',
          "default": 'please choose picture first'
        });
      }

      if (this.saveImgSure) this.storageImage(fileImg, '人体关键点识别'); // if (this.saveImgSure && this.judgePictureSource(util, rel_block)) this.storageImage(fileImg, '人体关键点识别');

      return new Promise(function (resolve, reject) {
        fetch(serverURL.body + '?access_token=' + runtime.AIInterface.http.almost, {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
          },
          method: 'POST',
          body: _this14.paramsURL({
            image: fileImg
          })
        }).then(function (res) {
          return res.json();
        }).then(function (data) {
          var msg = '';

          if (data.person_info && data.person_info.length) {
            var newImg = new Image();
            var canvas = that.forDrawResultCanvas;
            var con = canvas.getContext('2d');
            newImg.src = "data:image/png;base64," + fileImg;

            newImg.onload = function (e) {
              // console.log(e);
              // 将返回的信息绘制在canvas上
              canvas.width = newImg.width;
              canvas.height = newImg.height;
              con.drawImage(newImg, 0, 0);
              var pass = 0;
              var hight_score = 0;

              for (var i in data.person_info) {
                var here = data.person_info[i].body_parts;

                if (data.person_info[i].location.score < 0.4) {
                  pass++;
                  continue;
                }

                that.bodyPointJudge = true;

                if (data.person_info[i].location.score > hight_score) {
                  that.bodyPointResults = data.person_info[i].body_parts;
                  that.BodyPointImgScale = 480 / newImg.width;
                  hight_score = data.person_info[i].location.score;
                }

                for (var _i in here) {
                  con.beginPath();
                  con.arc(here[_i].x, here[_i].y, 4, 0 * Math.PI, 2 * Math.PI, true);
                  con.closePath();
                  con.fillStyle = 'blue';
                  con.strokeStyle = 'white';
                  con.lineWidth = 5;
                  con.stroke();
                  con.fill();
                }
              }

              if (pass === data.person_info.length) {
                that.bodyPointJudge = false;
                msg = '请检查图片，图中没有找到有效人体，换一张再试试';
                that.runtime.pictureAIComponent.comPreShow(that.videoContainerType);
                that.runtime.pictureAIComponent.comChangeHtml("data:image/png;base64," + fileImg, msg);
              } else {
                that.runtime.pictureAIComponent.comPreShow(that.videoContainerType);
                msg = '结果如图';
                setTimeout(function () {
                  that.runtime.pictureAIComponent.comChangeHtml(canvas.toDataURL('image/png'), msg);
                }, 1000);
              }

              resolve();
            };
          } else if (data.error_code === 222203 || data.error_code === 216201) {
            _this14.bodyPointJudge = false;
            msg = (0, _translation.formatMessage)({
              id: "gui.blocklyText.pictureai.pictureError",
              description: 'text for gesture menu of TiltForward',
              "default": 'the picture is not in the correct format'
            });
            resolve(msg);
          } else {
            _this14.bodyPointJudge = false;
            msg = '请检查图片，图中没有找到有效人体，换一张再试试';
            resolve(msg);
          }
        })["catch"](function (error) {
          _this14.bodyPointJudge = false;
          reject(error);

          _this14.NetworkError(rel_block, error);

          console.log(error);
        });
      });
    } // 人体识别是否成功

  }, {
    key: "pictureaibodyPointSuccess",
    value: function pictureaibodyPointSuccess(args, util) {
      return !!this.bodyPointJudge;
    } // 返回人体坐标点

  }, {
    key: "pictureaiBodyPointInfo",
    value: function pictureaiBodyPointInfo(args, util) {
      if (this.bodyPointJudge && this.bodyPointResults) {
        if (this.bodyPointResults[args.BODY]) {
          if (args.XY.toLowerCase() === 'x') {
            return this.bodyPointResults[args.BODY][args.XY.toLowerCase()] * this.BodyPointImgScale - 240;
          } else {
            return 180 - this.bodyPointResults[args.BODY][args.XY.toLowerCase()] * this.BodyPointImgScale;
          }
        } else {
          return 'null';
        }
      } else {
        return "请先进行人体关键点分析";
      }
    } // 保存照片

  }, {
    key: "storageImage",
    value: function () {
      var _storageImage = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee5(imgData, name) {
        var _this15 = this;

        var that, path, verExists, saveImageFun, mkdirs;
        return _regenerator["default"].wrap(function _callee5$(_context5) {
          while (1) {
            switch (_context5.prev = _context5.next) {
              case 0:
                if (!(!imgData || imgData instanceof Promise)) {
                  _context5.next = 2;
                  break;
                }

                return _context5.abrupt("return");

              case 2:
                that = this;
                path = this.savePath;
                document.getElementById('videoPreview') && (document.getElementById('videoPreview').className = "");

                verExists = /*#__PURE__*/function () {
                  var _ref = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee2(name, nextFun) {
                    var exists;
                    return _regenerator["default"].wrap(function _callee2$(_context2) {
                      while (1) {
                        switch (_context2.prev = _context2.next) {
                          case 0:
                            _context2.next = 2;
                            return _this15.runtime.fs.exists(name);

                          case 2:
                            exists = _context2.sent;

                            if (exists) {
                              nextFun();
                            } else {
                              that.runtime.dfrobotAlert((0, _translation.formatMessage)(_customDialog["default"].error), '路径' + name + '不存在，请检查后重试', {
                                mode: 1,
                                timeout: 5000
                              });
                            }

                          case 4:
                          case "end":
                            return _context2.stop();
                        }
                      }
                    }, _callee2);
                  }));

                  return function verExists(_x4, _x5) {
                    return _ref.apply(this, arguments);
                  };
                }();

                saveImageFun = /*#__PURE__*/function () {
                  var _ref2 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee3() {
                    var fileName, base64Data, dataBuffer;
                    return _regenerator["default"].wrap(function _callee3$(_context3) {
                      while (1) {
                        switch (_context3.prev = _context3.next) {
                          case 0:
                            _context3.prev = 0;
                            fileName = path + '/mindplus_img_' + new Date().getTime() + Math.random().toString(36).substr(2) + ".png";
                            base64Data = imgData.replace(/^data:image\/\w+;base64,/, "");
                            dataBuffer = _buffer.Buffer.from(base64Data, 'base64');
                            _context3.next = 6;
                            return _this15.runtime.fs.writeFile(fileName, dataBuffer);

                          case 6:
                            _context3.next = 14;
                            break;

                          case 8:
                            _context3.prev = 8;
                            _context3.t0 = _context3["catch"](0);
                            _context3.next = 12;
                            return _this15.runtime.fs.mkdir(_this15.runtime.path.resolve(_this15.runtime.getPathWithHomedir('/pictures/mindplusImg/pictureai'), name), {
                              recursive: true
                            });

                          case 12:
                            _context3.next = 14;
                            return verExists(path, saveImageFun);

                          case 14:
                            return _context3.abrupt("return", "success");

                          case 15:
                          case "end":
                            return _context3.stop();
                        }
                      }
                    }, _callee3, null, [[0, 8]]);
                  }));

                  return function saveImageFun() {
                    return _ref2.apply(this, arguments);
                  };
                }();

                if (!path) {
                  _context5.next = 11;
                  break;
                }

                _context5.next = 10;
                return this.runtime.path.resolve(path, 'mindplusImg/pictureai', name);

              case 10:
                path = _context5.sent;

              case 11:
                mkdirs = /*#__PURE__*/function () {
                  var _ref3 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee4(dirname, callback) {
                    var exist;
                    return _regenerator["default"].wrap(function _callee4$(_context4) {
                      while (1) {
                        switch (_context4.prev = _context4.next) {
                          case 0:
                            _context4.next = 2;
                            return _this15.runtime.fs.exists(dirname);

                          case 2:
                            exist = _context4.sent;

                            if (!exist) {
                              _context4.next = 10;
                              break;
                            }

                            _context4.t0 = callback;

                            if (!_context4.t0) {
                              _context4.next = 8;
                              break;
                            }

                            _context4.next = 8;
                            return callback();

                          case 8:
                            _context4.next = 16;
                            break;

                          case 10:
                            _context4.next = 12;
                            return that.runtime.fs.mkdir(dirname, {
                              recursive: true
                            });

                          case 12:
                            _context4.t1 = callback;

                            if (!_context4.t1) {
                              _context4.next = 16;
                              break;
                            }

                            _context4.next = 16;
                            return callback();

                          case 16:
                          case "end":
                            return _context4.stop();
                        }
                      }
                    }, _callee4);
                  }));

                  return function mkdirs(_x6, _x7) {
                    return _ref3.apply(this, arguments);
                  };
                }();

                mkdirs(path, saveImageFun);

              case 13:
              case "end":
                return _context5.stop();
            }
          }
        }, _callee5, this);
      }));

      function storageImage(_x2, _x3) {
        return _storageImage.apply(this, arguments);
      }

      return storageImage;
    }()
  }, {
    key: "dispose",
    value: function dispose() {
      console.log('=dispose=');
      this.runtime.pictureAIComponent && this.runtime.pictureAIComponent.resetAll && this.runtime.pictureAIComponent.resetAll();
      if (this.runtime.AIInterface) this.runtime.AIInterface = null; // 关闭舞台摄像头

      this.runtime.ioDevices && this.runtime.ioDevices.video && this.runtime.ioDevices.video.disableVideo();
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
  "ab": {
    "videoSensing.videoToggle": "авидео [VIDEO_STATE] аргьежьра",
    "videoSensing.off": "иаҿыхтәуп",
    "videoSensing.on": "иаҿактәуп",
    "videoSensing.onFlipped": "горизонталла анырԥшраан"
  },
  "ar": {
    "videoSensing.videoToggle": "تحويل الفيديو [VIDEO_STATE]",
    "videoSensing.off": "يتوقف",
    "videoSensing.on": "يعمل",
    "videoSensing.onFlipped": "عند النقر"
  },
  "am": {
    "videoSensing.videoToggle": "ቪድዮ ወደ [VIDEO_STATE] ቀይር",
    "videoSensing.off": "የጠፋ",
    "videoSensing.on": "እየሰራ ያለ",
    "videoSensing.onFlipped": "ሲገለብጥ"
  },
  "az": {
    "videoSensing.videoToggle": "videonu [VIDEO_STATE] çevir",
    "videoSensing.off": "söndür",
    "videoSensing.on": "on",
    "videoSensing.onFlipped": "çevrilmiş"
  },
  "id": {
    "videoSensing.videoToggle": "nyalakan video [VIDEO_STATE]",
    "videoSensing.off": "mati",
    "videoSensing.on": "hidup",
    "videoSensing.onFlipped": "nyala dibalik"
  },
  "bg": {
    "videoSensing.videoToggle": "[VIDEO_STATE] видео",
    "videoSensing.off": "изключено",
    "videoSensing.on": "включено",
    "videoSensing.onFlipped": "on flipped"
  },
  "ca": {
    "gui.extension.pictureai.name": "AI Image recognition"
  },
  "cs": {
    "gui.extensionName.aiImageIdentification": "Rozpoznávání obrázků pomocí AI",
    "gui.blocklyText.pictureai.TOPIC_stage": "scéna",
    "gui.blocklyText.pictureai.TOPIC_popup": "vyskakovací okno",
    "gui.blocklyText.pictureai.TOPIC_FACE_age": "věk",
    "gui.blocklyText.pictureai.TOPIC_FACE_gender": "pohlaví",
    "gui.blocklyText.pictureai.TOPIC_FACE_beauty": "krása",
    "gui.blocklyText.pictureai.TOPIC_FACE_type": "typ obličeje",
    "gui.blocklyText.pictureai.TOPIC_FACE_glasses": "brýle",
    "gui.blocklyText.pictureai.TOPIC_FACE_expression": "výraz",
    "gui.blocklyText.pictureai.TOPIC_FACE_human": "člověk",
    "gui.blocklyText.pictureai.TOPIC_FACE_width": "šířka",
    "gui.blocklyText.pictureai.TOPIC_FACE_height": "výška",
    "gui.blocklyText.pictureai.TOPIC_FACE_emotion": "Emoce",
    "gui.blocklyText.pictureai.TOPIC_FACE_mask": "Má masku",
    "gui.blocklyText.pictureai.TOPIC_FACE_left_eye": "Otevřenost levého oka",
    "gui.blocklyText.pictureai.TOPIC_FACE_right_eye": "Otevřenost pravého oka",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_eye": "pravé oko",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_hip": "pravý bok",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_knee": "pravé koleno",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_mouth_corner": "pravý koutek úst",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_shoulder": "pravé rameno",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_wrist": "pravé zápěstí",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_wrist": "levé zápěstí",
    "gui.blocklyText.pictureai.TOPIC_BODY_neck": "krk",
    "gui.blocklyText.pictureai.TOPIC_BODY_nose": "nos",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_ankle": "pravý kotník",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_ear": "pravé ucho",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_elbow": "pravý loket",
    "gui.blocklyText.pictureai.TOPIC_BODY_top_head": "vršek hlavy",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_ankle": "levý kotník",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_ear": "levé ucho",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_elbow": "levý loket",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_eye": "levé oko",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_hip": "levý bok",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_knee": "levé koleno",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_mouth_corner": "levý koutek úst",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_shoulder": "levé rameno",
    "gui.blocklyText.pictureai.TOPIC_P_A0": "hlavní objekt obrázku",
    "gui.blocklyText.pictureai.TOPIC_P_A1": "Obecné objekty a scény",
    "gui.blocklyText.pictureai.TOPIC_P_A": "rostlina",
    "gui.blocklyText.pictureai.TOPIC_P_B": "zvíře",
    "gui.blocklyText.pictureai.TOPIC_P_E": "Měna",
    "gui.blocklyText.pictureai.TOPIC_W_A": "slova",
    "gui.blocklyText.pictureai.TOPIC_W_B": "číslo",
    "gui.blocklyText.pictureai.TOPIC_W_C": "SPZ",
    "gui.blocklyText.pictureai.TOPIC_W_D": "ruční písmo",
    "gui.blocklyText.pictureai.initUserToken": "přepnout na samostatný účet[MODAL]",
    "gui.blocklyText.pictureai.videoContainer": "použít [CON] zobrazit scénu kamery",
    "videoSensing.videoToggle": "[VIDEO_STATE] video",
    "gui.blocklyText.pictureai.cameraToggle": "přepnout na kameru [CAMERA_LIST]",
    "gui.blocklyText.pictureai.exportImage": "[SWITCH] uložit snímek videa lokálně [TEXT]",
    "gui.blocklyText.pictureai.getVideoImage": "zachytit snímek z videa",
    "gui.blocklyText.pictureai.fileChoose": "získat obrázek z lokálního souboru[IMAGE]",
    "gui.blocklyText.pictureai.webPicture": "získat obrázek z webové adresy[TEXT]",
    "gui.blocklyText.pictureai.face": "rozpoznat obličej v obrázku [TEXT]",
    "gui.blocklyText.pictureai.pictureaiFaceSuccess": "Úspěšné rozpoznání obličeje?",
    "gui.blocklyText.pictureai.pictureaiFaceInfo": "výsledky rozpoznání obličeje [TYPE]",
    "gui.blocklyText.pictureai.faceContrast": "porovnat obličej v obrázku [TEXT] s obrázkem [TEXT2]",
    "gui.blocklyText.pictureai.createFaceClass": "vytvořit databázi obličejů [NAME]",
    "gui.blocklyText.pictureai.pictureaiSelectResultsFromClass": "vyhledat výsledky rozpoznání v databázi obličejů [CLASSNAME] kde spolehlivost >= [NUMBER]",
    "gui.blocklyText.pictureai.pictureaiWhenSearchName": "Když výsledky hledání jsou [NAME]",
    "gui.blocklyText.pictureai.pictureaiSearchedName": "jméno výsledku hledání",
    "gui.blocklyText.pictureai.pictureaiSelectResultReliability": "spolehlivost výsledku hledání",
    "gui.blocklyText.pictureai.picture": "rozpoznat obrázek[TEXT] obsahující [SELECT]",
    "gui.blocklyText.pictureai.word": "rozpoznat obrázek[TEXT] obsahující [SELECT]",
    "gui.blocklyText.pictureai.gesture": "rozpoznat gesto v obrázku[TEXT]",
    "gui.blocklyText.pictureai.gestureList": "gesto[TEXT]",
    "gui.blocklyText.pictureai.bodyPoint": "rozpoznat klíčové body těla v obrázku[TEXT]",
    "gui.blocklyText.pictureai.bodyPointSuccess": "Úspěšná identifikace klíčových bodů těla?",
    "gui.blocklyText.pictureai.bodyPointInfo": "získat souřadnici [XY] bodu [BODY]",
    "videoSensing.off": "vypnuto",
    "videoSensing.on": "zapnuto",
    "videoSensing.onFlipped": "na převrácené straně",
    "gui.extension.pictureai.number": "číslo",
    "gui.extension.pictureai.fist": "pěst",
    "gui.extension.pictureai.pray": "modlitba",
    "gui.extension.pictureai.bow": "úklona",
    "gui.extension.pictureai.farewell": "rozloučení",
    "gui.extension.pictureai.one_heart": "srdce jednou rukou",
    "gui.extension.pictureai.thumbs_up": "palec nahoru",
    "gui.extension.pictureai.love_you": "miluji tě",
    "gui.extension.pictureai.palm_up": "dlaň nahoru",
    "gui.extension.pictureai.two_hearts": "srdce oběma rukama",
    "gui.extension.pictureai.middle_finger": "prostředníček",
    "gui.extension.pictureai.face": "obličej",
    "gui.blocklyText.pictureai.networkError": "Chyba sítě, zkontrolujte připojení k síti.",
    "gui.blocklyText.pictureai.noPicture": "Nejprve vyberte obrázek.",
    "gui.blocklyText.pictureai.pictureError": "Obrázek nemá správný formát.",
    "gui.blocklyText.pictureai.pleaseUseSelefAccount": "Pro funkci databáze obličejů přepněte na samostatný účet.",
    "gui.blocklyText.pictureai.addfaceclasserror": "Chyba při vytváření databáze obličejů.",
    "gui.blocklyText.pictureai.faceclassnameerror": "Název databáze obličejů se skládá z čísel, písmen a podtržítek.",
    "gui.blocklyText.pictureai.addfaceerror": "Chyba při přidávání obličeje.",
    "gui.blocklyText.pictureai.facenameerror": "Jméno obličeje se skládá z čísel, písmen a podtržítek.",
    "gui.blocklyText.pictureai.selectfaceclasserror": "Chyba při vyhledávání v databázi obličejů.",
    "gui.blocklyText.pictureai.notfoundmatch": "Odpovídající uživatel nenalezen.",
    "gui.blocklyText.pictureai.pictureaiAddFaceToClass": "pojmenovat výsledek rozpoznání [RES] a přidat do databáze obličejů [CLASSNAME]",
    "gui.dialog.error": "Chyba",
    "gui.dialog.prompt": "Poznámka",
    "gui.dialog.pictureAIInitServerError": "Chyba při inicializaci serveru, zkontrolujte číslo účtu a tajný klíč.",
    "gui.dialog.pictureAINotNull": "nemůže být prázdné",
    "gui.extension.pictureai.app_usage_exceeded": "Využití aplikace překročilo limit, zkontrolujte to v konzoli.",
    "gui.extension.pictureai.name": "Rozpoznávání obrázků pomocí AI",
    "gui.extension.pictureai.male": "muž",
    "gui.extension.pictureai.female": "žena",
    "gui.extension.pictureai.square_face": "hranatý obličej",
    "gui.extension.pictureai.cone_face": "Obličej ve tvaru V",
    "gui.extension.pictureai.oval_face": "oválný obličej",
    "gui.extension.pictureai.heart_face": "srdcovitý obličej",
    "gui.extension.pictureai.round_face": "kulatý obličej",
    "gui.extension.pictureai.unknown_face": "neznámý obličej",
    "gui.extension.pictureai.glasses": "brýle",
    "gui.extension.pictureai.sunglasses": "sluneční brýle",
    "gui.extension.pictureai.smile": "úsměv",
    "gui.extension.pictureai.normal": "normální",
    "gui.extension.pictureai.angry": "rozzlobený",
    "gui.extension.pictureai.disgust": "znechucení",
    "gui.extension.pictureai.fear": "strach",
    "gui.extension.pictureai.happy": "šťastný",
    "gui.extension.pictureai.sad": "smutný",
    "gui.extension.pictureai.surprised": "překvapený",
    "gui.extension.pictureai.expressionless": "bezvýrazný",
    "gui.extension.pictureai.pouting": "našpulený",
    "gui.extension.pictureai.making_faces": "dělání grimas",
    "gui.extension.pictureai.no_mask": "bez roušky",
    "gui.extension.pictureai.wearing_mask": "s rouškou",
    "gui.extension.pictureai.please_do_face_recognition_first": "prosím, proveďte rozpoznání obličeje",
    "gui.blocklyText.button.accessTutorials": "Otevřít uživatelskou příručku"
  },
  "cy": {
    "videoSensing.videoToggle": "troi fideo [VIDEO_STATE]",
    "videoSensing.off": "i ffwrdd",
    "videoSensing.on": "ymlaen",
    "videoSensing.onFlipped": "wrth ei fflipio"
  },
  "da": {
    "videoSensing.videoToggle": "video [VIDEO_STATE]",
    "videoSensing.off": "slukket",
    "videoSensing.on": "tændt",
    "videoSensing.onFlipped": "spejlvendt"
  },
  "de": {
    "gui.blocklyText.pictureai.TOPIC_stage": "Bühne",
    "gui.blocklyText.pictureai.TOPIC_popup": "Popup",
    "gui.blocklyText.pictureai.TOPIC_FACE_age": "Alter",
    "gui.blocklyText.pictureai.TOPIC_FACE_gender": "Geschlecht",
    "gui.blocklyText.pictureai.TOPIC_FACE_beauty": "Schönheit",
    "gui.blocklyText.pictureai.TOPIC_FACE_type": "Typ",
    "gui.blocklyText.pictureai.TOPIC_FACE_glasses": "Brille",
    "gui.blocklyText.pictureai.TOPIC_FACE_expression": "Ausdruck",
    "gui.blocklyText.pictureai.TOPIC_FACE_human": "Mensch",
    "gui.blocklyText.pictureai.TOPIC_FACE_width": "Breite",
    "gui.blocklyText.pictureai.TOPIC_FACE_height": "Höhe",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_eye": "rechtes Auge",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_hip": "rechte Hüfte",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_knee": "rechtes Knie",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_mouth_corner": "rechter Mundwinkel",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_shoulder": "rechte Schulter",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_wrist": "rechtes Handgelenk",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_wrist": "linkes Handgelenk",
    "gui.blocklyText.pictureai.TOPIC_BODY_neck": "Hals",
    "gui.blocklyText.pictureai.TOPIC_BODY_nose": "Nase",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_ankle": "rechter Knöchel",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_ear": "rechtes Ohr",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_elbow": "rechter Ellenbogen",
    "gui.blocklyText.pictureai.TOPIC_BODY_top_head": "oberer Kopf",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_ankle": "linker Knöchel",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_ear": "linkes Ohr",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_elbow": "linker Ellenbogen",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_eye": "linkes Auge",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_hip": "linke Hüfte",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_knee": "linkes Knie",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_mouth_corner": "linker Mundwinkel",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_shoulder": "linke Schulter",
    "gui.blocklyText.pictureai.TOPIC_P_A0": "Bildkörper",
    "gui.blocklyText.pictureai.TOPIC_P_A1": "Objekte und Szenen für allgemeine Zwecke",
    "gui.blocklyText.pictureai.TOPIC_P_A": "Pflanze",
    "gui.blocklyText.pictureai.TOPIC_P_B": "Tier",
    "gui.blocklyText.pictureai.TOPIC_W_A": "Wörter",
    "gui.blocklyText.pictureai.TOPIC_W_B": "Nummer",
    "gui.blocklyText.pictureai.TOPIC_W_C": "Autonummer",
    "gui.blocklyText.pictureai.TOPIC_W_D": "Handschrift",
    "gui.blocklyText.pictureai.initUserToken": "zu einem separaten Konto wechseln[MODAL]",
    "gui.blocklyText.pictureai.videoContainer": "verwende [CON] show camera sceen",
    "videoSensing.videoToggle": "schalte Video [VIDEO_STATE]",
    "gui.blocklyText.pictureai.cameraToggle": "Umschalten auf Kamera [CAMERA_LIST]",
    "gui.blocklyText.pictureai.exportImage": "[SWITCH]Kamera-Verknüpfung in lokaler Datei speichern[TEXT]",
    "gui.blocklyText.pictureai.getVideoImage": "Bild aus Video erhalten",
    "gui.blocklyText.pictureai.fileChoose": "Bild aus lokaler Datei holen[IMAGE]",
    "gui.blocklyText.pictureai.webPicture": "Bild von Website holen[TEXT]",
    "gui.blocklyText.pictureai.face": "identifiziere Bild[TEXT] enthält Gesicht",
    "gui.blocklyText.pictureai.pictureaiFaceSuccess": "Erfolgreiche Gesichtserkennung?",
    "gui.blocklyText.pictureai.pictureaiFaceInfo": "Gesichtserkennungsergebnisse [TYPE]",
    "gui.blocklyText.pictureai.faceContrast": "Gesicht in Bild [TEXT] mit Bild [TEXT2] kontrastieren",
    "gui.blocklyText.pictureai.createFaceClass": "Gesichtsklasse [NAME] erstellt",
    "gui.blocklyText.pictureai.pictureaiSelectResultsFromClass": "Erkennungsergebnisse in der Gesichtsbibliothek [CLASSNAME] gesucht, wobei die Zuverlässigkeit >= [NUMBER]",
    "gui.blocklyText.pictureai.pictureaiWhenSearchName": "Wenn die Suchergebnisse [NAME]",
    "gui.blocklyText.pictureai.pictureaiSearchedName": "Name der Suchergebnisse",
    "gui.blocklyText.pictureai.pictureaiSelectResultReliability": "Zuverlässigkeit der Suchergebnisse",
    "gui.blocklyText.pictureai.picture": "identifiziere Bild[TEXT] enthält[SELECT]",
    "gui.blocklyText.pictureai.word": "identifiziere Bild[TEXT] enthält [SELECT]",
    "gui.blocklyText.pictureai.gesture": "Bild identifizieren[TEXT] enthält Gestik",
    "gui.blocklyText.pictureai.gestureList": "Geste[TEXT]",
    "gui.blocklyText.pictureai.bodyPoint": "Bild identifizieren[TEXT] enthält Körperpunkt",
    "gui.blocklyText.pictureai.bodyPointSuccess": "Erfolgreiche Identifikation von Schlüsselpunkten im menschlichen Körper?",
    "gui.blocklyText.pictureai.bodyPointInfo": "bekomme BodyPoint [BODY] [XY]-Koordinate",
    "videoSensing.off": "aus",
    "videoSensing.on": "an",
    "videoSensing.onFlipped": "auf gespiegelt",
    "gui.blocklyText.pictureai.networkError": "Netzwerkfehler, bitte überprüfe die Netzwerkverbindung",
    "gui.blocklyText.pictureai.noPicture": "bitte Wähle zuerst das Bild aus",
    "gui.blocklyText.pictureai.pictureError": "das Bild ist nicht im richtigen Format",
    "gui.blocklyText.pictureai.pleaseUseSelefAccount": "Gesichtsklassenfunktion auf separates Konto umschalten",
    "gui.blocklyText.pictureai.addfaceclasserror": "Fehler beim Erstellen der Gesichtsklasse",
    "gui.blocklyText.pictureai.faceclassnameerror": "der Name der Gesichtsklasse ist aus Zahlen, Buchstaben und Unterstrichen zusammengesetzt",
    "gui.blocklyText.pictureai.addfaceerror": "Fehler beim Hinzufügen von Gesichtern",
    "gui.blocklyText.pictureai.facenameerror": "Der Name des Gesichts setzt sich aus Zahlen, Buchstaben und Unterstrichen zusammen",
    "gui.blocklyText.pictureai.selectfaceclasserror": "Fehler beim Suchen der Gesichtsklasse ",
    "gui.blocklyText.pictureai.notfoundmatch": "passender Benutzer wird nicht gefunden",
    "gui.blocklyText.pictureai.pictureaiAddFaceToClass": "benanntes Erkennungsergebnis [RES] und zur Gesichtsklasse [CLASSNAME] hinzugefügt",
    "gui.dialog.error": "Fehler",
    "gui.dialog.prompt": "Hinweis",
    "gui.dialog.pictureAIInitServerError": "Fehler beim Initialisieren des Servers. Bitte prüfe die Kontonummer und den geheimen Schlüssel.",
    "gui.dialog.pictureAINotNull": "kann nicht null sein",
    "gui.extension.pictureai.name": "KI-Bilderkennung"
  },
  "et": {
    "videoSensing.videoToggle": "lülita video [VIDEO_STATE]",
    "videoSensing.off": "välja",
    "videoSensing.on": "sisse",
    "videoSensing.onFlipped": "peegeldatuna"
  },
  "el": {
    "gui.blocklyText.pictureai.TOPIC_stage": "stage",
    "gui.blocklyText.pictureai.TOPIC_popup": "popup",
    "gui.blocklyText.pictureai.TOPIC_FACE_age": "age",
    "gui.blocklyText.pictureai.TOPIC_FACE_gender": "gender",
    "gui.blocklyText.pictureai.TOPIC_FACE_beauty": "beauty",
    "gui.blocklyText.pictureai.TOPIC_FACE_type": "type",
    "gui.blocklyText.pictureai.TOPIC_FACE_glasses": "glasses",
    "gui.blocklyText.pictureai.TOPIC_FACE_expression": "expression",
    "gui.blocklyText.pictureai.TOPIC_FACE_human": "human",
    "gui.blocklyText.pictureai.TOPIC_FACE_width": "width",
    "gui.blocklyText.pictureai.TOPIC_FACE_height": "height",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_eye": "right_eye",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_hip": "right_hip",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_knee": "right_knee",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_mouth_corner": "right_mouth_corner",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_shoulder": "right_shoulder",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_wrist": "right_wrist",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_wrist": "left_wrist",
    "gui.blocklyText.pictureai.TOPIC_BODY_neck": "neck",
    "gui.blocklyText.pictureai.TOPIC_BODY_nose": "nose",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_ankle": "right_ankle",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_ear": "right_ear",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_elbow": "right_elbow",
    "gui.blocklyText.pictureai.TOPIC_BODY_top_head": "top_head",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_ankle": "left_ankle",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_ear": "left_ear",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_elbow": "left_elbow",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_eye": "left_eye",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_hip": "left_hip",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_knee": "left_knee",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_mouth_corner": "left_mouth_corner",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_shoulder": "left_shoulder",
    "gui.blocklyText.pictureai.TOPIC_P_A0": "image body",
    "gui.blocklyText.pictureai.TOPIC_P_A1": "general purpose objects and scenes",
    "gui.blocklyText.pictureai.TOPIC_P_A": "plant",
    "gui.blocklyText.pictureai.TOPIC_P_B": "animal",
    "gui.blocklyText.pictureai.TOPIC_W_A": "words",
    "gui.blocklyText.pictureai.TOPIC_W_B": "number",
    "gui.blocklyText.pictureai.TOPIC_W_C": "car number",
    "gui.blocklyText.pictureai.TOPIC_W_D": "handwriting",
    "gui.blocklyText.pictureai.initUserToken": "switch to a separate account[MODAL]",
    "gui.blocklyText.pictureai.videoContainer": "use [CON] show camera sceen",
    "videoSensing.videoToggle": "βίντεο [VIDEO_STATE]",
    "gui.blocklyText.pictureai.exportImage": "[SWITCH]save camera shortcut to local[TEXT]",
    "gui.blocklyText.pictureai.getVideoImage": "get picture video shortcut",
    "gui.blocklyText.pictureai.fileChoose": "get picture from local file[IMAGE]",
    "gui.blocklyText.pictureai.webPicture": "get picture from website[TEXT]",
    "gui.blocklyText.pictureai.face": "identify picture[TEXT] contain face",
    "gui.blocklyText.pictureai.pictureaiFaceSuccess": "Successful face recognition?",
    "gui.blocklyText.pictureai.pictureaiFaceInfo": "face recognition results [TYPE]",
    "gui.blocklyText.pictureai.faceContrast": "contrast face in picture [TEXT] with picture [TEXT2]",
    "gui.blocklyText.pictureai.picture": "identify picture[TEXT] contain[SELECT]",
    "gui.blocklyText.pictureai.word": "identify picture[TEXT] contain [SELECT]",
    "gui.blocklyText.pictureai.gesture": "identify picture[TEXT] contain gestture",
    "gui.blocklyText.pictureai.gestureList": "gesture[TEXT]",
    "gui.blocklyText.pictureai.bodyPoint": "identify picture[TEXT] contain body point",
    "gui.blocklyText.pictureai.bodyPointSuccess": "Successful identification of key points in the human body?",
    "gui.blocklyText.pictureai.bodyPointInfo": "get BodyPoint [BODY] [XY]coordinate",
    "videoSensing.off": "απενεργοποιημένο",
    "videoSensing.on": "ενεργοποιημένο",
    "videoSensing.onFlipped": "αναστραμμένο",
    "gui.blocklyText.pictureai.networkError": "Network error, please check the network connection",
    "gui.blocklyText.pictureai.noPicture": "please select picture first",
    "gui.blocklyText.pictureai.pictureError": "the picture is not in the correct format",
    "gui.dialog.error": "Λάθος",
    "gui.dialog.prompt": "Σημειώσεις",
    "gui.dialog.pictureAIInitServerError": "Error initializing the server, please check the account number and secret key",
    "gui.dialog.pictureAINotNull": "δεν μπορεί να είναι κενό"
  },
  "en": {
    "gui.extensionName.aiImageIdentification": "AI Image Recognition",
    "gui.blocklyText.pictureai.TOPIC_stage": "stage",
    "gui.blocklyText.pictureai.TOPIC_popup": "popup",
    "gui.blocklyText.pictureai.TOPIC_FACE_age": "age",
    "gui.blocklyText.pictureai.TOPIC_FACE_gender": "gender",
    "gui.blocklyText.pictureai.TOPIC_FACE_beauty": "beauty",
    "gui.blocklyText.pictureai.TOPIC_FACE_type": "type",
    "gui.blocklyText.pictureai.TOPIC_FACE_glasses": "glasses",
    "gui.blocklyText.pictureai.TOPIC_FACE_expression": "expression",
    "gui.blocklyText.pictureai.TOPIC_FACE_human": "human",
    "gui.blocklyText.pictureai.TOPIC_FACE_width": "width",
    "gui.blocklyText.pictureai.TOPIC_FACE_height": "height",
    "gui.blocklyText.pictureai.TOPIC_FACE_emotion": "Emotion",
    "gui.blocklyText.pictureai.TOPIC_FACE_mask": "Wearing Mask",
    "gui.blocklyText.pictureai.TOPIC_FACE_left_eye": "Left Eye Openness",
    "gui.blocklyText.pictureai.TOPIC_FACE_right_eye": "Right Eye Openness",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_eye": "right eye",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_hip": "right hip",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_knee": "right knee",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_mouth_corner": "right mouth corner",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_shoulder": "right shoulder",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_wrist": "right wrist",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_wrist": "left wrist",
    "gui.blocklyText.pictureai.TOPIC_BODY_neck": "neck",
    "gui.blocklyText.pictureai.TOPIC_BODY_nose": "nose",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_ankle": "right ankle",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_ear": "right ear",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_elbow": "right elbow",
    "gui.blocklyText.pictureai.TOPIC_BODY_top_head": "top head",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_ankle": "left ankle",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_ear": "left ear",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_elbow": "left elbow",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_eye": "left eye",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_hip": "left hip",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_knee": "left knee",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_mouth_corner": "left mouth corner",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_shoulder": "left shoulder",
    "gui.blocklyText.pictureai.TOPIC_P_A0": "image body",
    "gui.blocklyText.pictureai.TOPIC_P_A1": "general purpose objects and scenes",
    "gui.blocklyText.pictureai.TOPIC_P_A": "plant",
    "gui.blocklyText.pictureai.TOPIC_P_B": "animal",
    "gui.blocklyText.pictureai.TOPIC_P_E": "Currency",
    "gui.blocklyText.pictureai.TOPIC_W_A": "words",
    "gui.blocklyText.pictureai.TOPIC_W_B": "number",
    "gui.blocklyText.pictureai.TOPIC_W_C": "car number",
    "gui.blocklyText.pictureai.TOPIC_W_D": "handwriting",
    "gui.blocklyText.pictureai.initUserToken": "switch to a separate account[MODAL]",
    "gui.blocklyText.pictureai.videoContainer": "use [CON] show camera sceen",
    "videoSensing.videoToggle": "turn video [VIDEO_STATE]",
    "gui.blocklyText.pictureai.cameraToggle": "switch to camera [CAMERA_LIST]",
    "gui.blocklyText.pictureai.exportImage": "[SWITCH] Save Video Snapshot Locally [TEXT]",
    "gui.blocklyText.pictureai.getVideoImage": "get picture video shortcut",
    "gui.blocklyText.pictureai.fileChoose": "get picture from local file[IMAGE]",
    "gui.blocklyText.pictureai.webPicture": "get picture from website[TEXT]",
    "gui.blocklyText.pictureai.face": "identify picture[TEXT] contain face",
    "gui.blocklyText.pictureai.pictureaiFaceSuccess": "Successful face recognition?",
    "gui.blocklyText.pictureai.pictureaiFaceInfo": "face recognition results [TYPE]",
    "gui.blocklyText.pictureai.faceContrast": "contrast face in picture [TEXT] with picture [TEXT2]",
    "gui.blocklyText.pictureai.createFaceClass": "cretae face class [NAME]",
    "gui.blocklyText.pictureai.pictureaiSelectResultsFromClass": "search recognition results in the face library [CLASSNAME] where reliability >= [NUMBER]",
    "gui.blocklyText.pictureai.pictureaiWhenSearchName": "When the search results were [NAME]",
    "gui.blocklyText.pictureai.pictureaiSearchedName": "name of search results",
    "gui.blocklyText.pictureai.pictureaiSelectResultReliability": "reliability of search results",
    "gui.blocklyText.pictureai.picture": "identify picture[TEXT] contain[SELECT]",
    "gui.blocklyText.pictureai.word": "identify picture[TEXT] contain [SELECT]",
    "gui.blocklyText.pictureai.gesture": "identify picture[TEXT] contain gestture",
    "gui.blocklyText.pictureai.gestureList": "gesture[TEXT]",
    "gui.blocklyText.pictureai.bodyPoint": "identify picture[TEXT] contain body point",
    "gui.blocklyText.pictureai.bodyPointSuccess": "Successful identification of key points in the human body?",
    "gui.blocklyText.pictureai.bodyPointInfo": "get BodyPoint [BODY] [XY]coordinate",
    "videoSensing.off": "close",
    "videoSensing.on": "open",
    "videoSensing.onFlipped": "mirroring open",
    "gui.extension.pictureai.number": "number",
    "gui.extension.pictureai.fist": "fist",
    "gui.extension.pictureai.pray": "pray",
    "gui.extension.pictureai.bow": "bow",
    "gui.extension.pictureai.farewell": "farewell",
    "gui.extension.pictureai.one_heart": "one-Hand Heart",
    "gui.extension.pictureai.thumbs_up": "thumbs up",
    "gui.extension.pictureai.love_you": "love you",
    "gui.extension.pictureai.palm_up": "palm up",
    "gui.extension.pictureai.two_hearts": "two-Hand Heart",
    "gui.extension.pictureai.middle_finger": "middle finger",
    "gui.extension.pictureai.face": "face",
    "gui.blocklyText.pictureai.networkError": "Network error, please check the network connection",
    "gui.blocklyText.pictureai.noPicture": "please select picture first",
    "gui.blocklyText.pictureai.pictureError": "the picture is not in the correct format",
    "gui.blocklyText.pictureai.pleaseUseSelefAccount": "face class function switch to separate account",
    "gui.blocklyText.pictureai.addfaceclasserror": "Error creating face class",
    "gui.blocklyText.pictureai.faceclassnameerror": "the name of the face class is composed of Numbers, letters and underscores",
    "gui.blocklyText.pictureai.addfaceerror": "Error adding face",
    "gui.blocklyText.pictureai.facenameerror": "The face name is composed of numbers, letters, and underscores",
    "gui.blocklyText.pictureai.selectfaceclasserror": "Error search face class",
    "gui.blocklyText.pictureai.notfoundmatch": "match user is not found",
    "gui.blocklyText.pictureai.pictureaiAddFaceToClass": "named recognition result [RES] and added to the face class [CLASSNAME]",
    "gui.dialog.error": "Error",
    "gui.dialog.prompt": "Note",
    "gui.dialog.pictureAIInitServerError": "Error initializing the server, please check the account number and secret key",
    "gui.dialog.pictureAINotNull": "cannot be null",
    "gui.extension.pictureai.app_usage_exceeded": "App usage has exceeded the quota, please check in the console.",
    "gui.extension.pictureai.name": "AI Image recognition",
    "gui.extension.pictureai.male": "male",
    "gui.extension.pictureai.female": "female",
    "gui.extension.pictureai.square_face": "square face",
    "gui.extension.pictureai.cone_face": "V-shaped face",
    "gui.extension.pictureai.oval_face": "oval face",
    "gui.extension.pictureai.heart_face": "heart face",
    "gui.extension.pictureai.round_face": "round face",
    "gui.extension.pictureai.unknown_face": "unknown face",
    "gui.extension.pictureai.glasses": "glasses",
    "gui.extension.pictureai.sunglasses": "sunglasses",
    "gui.extension.pictureai.smile": "smile",
    "gui.extension.pictureai.normal": "normal",
    "gui.extension.pictureai.angry": "angry",
    "gui.extension.pictureai.disgust": "disgust",
    "gui.extension.pictureai.fear": "fear",
    "gui.extension.pictureai.happy": "happy",
    "gui.extension.pictureai.sad": "sad",
    "gui.extension.pictureai.surprised": "surprised",
    "gui.extension.pictureai.expressionless": "expressionless",
    "gui.extension.pictureai.pouting": "pouting",
    "gui.extension.pictureai.making_faces": "making faces",
    "gui.extension.pictureai.no_mask": "no mask",
    "gui.extension.pictureai.wearing_mask": "wearing mask",
    "gui.extension.pictureai.please_do_face_recognition_first": "please do face recognition first",
    "gui.blocklyText.button.accessTutorials": "Access the User Guide"
  },
  "es": {
    "videoSensing.videoToggle": "[VIDEO_STATE] vídeo",
    "videoSensing.off": "apagar",
    "videoSensing.on": "encender",
    "videoSensing.onFlipped": "invertir"
  },
  "es-419": {
    "videoSensing.videoToggle": "[VIDEO_STATE] video",
    "videoSensing.off": "desactivar",
    "videoSensing.on": "activar",
    "videoSensing.onFlipped": "invertir",
    "gui.dialog.error": "Error",
    "gui.dialog.prompt": "Nota",
    "gui.dialog.pictureAIInitServerError": "Error initializing the server, please check the account number and secret key",
    "gui.dialog.pictureAINotNull": "cannot be null"
  },
  "eu": {
    "videoSensing.videoToggle": " [VIDEO_STATE] bideoa",
    "videoSensing.off": "itzali",
    "videoSensing.on": "piztu",
    "videoSensing.onFlipped": "piztu alderantziz"
  },
  "fa": {
    "videoSensing.videoToggle": "تبدیل ویدئو [VIDEO_STATE]",
    "videoSensing.off": "خاموش",
    "videoSensing.on": "روشن",
    "videoSensing.onFlipped": "در حال تبدیل سریع "
  },
  "fr": {
    "gui.blocklyText.pictureai.TOPIC_stage": "stage",
    "gui.blocklyText.pictureai.TOPIC_popup": "apparaitre",
    "gui.blocklyText.pictureai.TOPIC_FACE_age": "âge",
    "gui.blocklyText.pictureai.TOPIC_FACE_gender": "Le sexe HOMME ou FEMME",
    "gui.blocklyText.pictureai.TOPIC_FACE_beauty": "beauté",
    "gui.blocklyText.pictureai.TOPIC_FACE_type": "type",
    "gui.blocklyText.pictureai.TOPIC_FACE_glasses": "glasses",
    "gui.blocklyText.pictureai.TOPIC_FACE_expression": "expression",
    "gui.blocklyText.pictureai.TOPIC_FACE_human": "Humain",
    "gui.blocklyText.pictureai.TOPIC_FACE_width": "width",
    "gui.blocklyText.pictureai.TOPIC_FACE_height": "la taille",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_eye": "l'œil droit",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_hip": "hanche droite",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_knee": "genou droit",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_mouth_corner": "coin de la bouche droite",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_shoulder": "épaule droite",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_wrist": "poignet droit",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_wrist": "poignet gauche",
    "gui.blocklyText.pictureai.TOPIC_BODY_neck": "neck",
    "gui.blocklyText.pictureai.TOPIC_BODY_nose": "nose",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_ankle": "cheville droite",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_ear": "oreille droite",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_elbow": "coude droit",
    "gui.blocklyText.pictureai.TOPIC_BODY_top_head": "tête supérieure",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_ankle": "Gauche",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_ear": "oreille gauche",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_elbow": "coude gauche",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_eye": "oeil gauche",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_hip": "hanche gauche",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_knee": "genou gauche",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_mouth_corner": "coin de la bouche gauche",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_shoulder": "épaule gauche",
    "gui.blocklyText.pictureai.TOPIC_P_A0": "corps de l'image",
    "gui.blocklyText.pictureai.TOPIC_P_A1": "objets et scènes d'usage général",
    "gui.blocklyText.pictureai.TOPIC_P_A": "plant",
    "gui.blocklyText.pictureai.TOPIC_P_B": "animal",
    "gui.blocklyText.pictureai.TOPIC_W_A": "mots",
    "gui.blocklyText.pictureai.TOPIC_W_B": "number",
    "gui.blocklyText.pictureai.TOPIC_W_C": "numéro d'immatriculation",
    "gui.blocklyText.pictureai.TOPIC_W_D": "écriture",
    "gui.blocklyText.pictureai.initUserToken": "basculer vers un compte séparé [MODAL]",
    "gui.blocklyText.pictureai.videoContainer": "utiliser [CON] afficher l'écran de la caméra",
    "videoSensing.videoToggle": "turn video [VIDEO_STATE]",
    "gui.blocklyText.pictureai.exportImage": "[SWITCH] enregistrer le raccourci de l'appareil photo en local [TEXT]",
    "gui.blocklyText.pictureai.getVideoImage": "obtenir un raccourci vidéo",
    "gui.blocklyText.pictureai.fileChoose": "obtenir une image d'un fichier local [IMAGE]",
    "gui.blocklyText.pictureai.webPicture": "obtenir une image du site web [TEXT]",
    "gui.blocklyText.pictureai.face": "identifier l'image [TEXT] contient le visage",
    "gui.blocklyText.pictureai.pictureaiFaceSuccess": "Reconnaissance faciale réussie?",
    "gui.blocklyText.pictureai.pictureaiFaceInfo": "résultats de reconnaissance faciale [TYPE]",
    "gui.blocklyText.pictureai.faceContrast": "contraste de visage dans l'image [TEXT] avec l'image [TEXT2]",
    "gui.blocklyText.pictureai.picture": "identifier l'image [TEXT] contient [SELECT]",
    "gui.blocklyText.pictureai.word": "identifier l'image [TEXT] contient [SELECT]",
    "gui.blocklyText.pictureai.gesture": "identifier l'image [TEXT] contient le geste",
    "gui.blocklyText.pictureai.gestureList": "geste [TEXT]",
    "gui.blocklyText.pictureai.bodyPoint": "identifier l'image [TEXT] contient le point du corps",
    "gui.blocklyText.pictureai.bodyPointSuccess": "Identification réussie des points clés du corps humain?",
    "gui.blocklyText.pictureai.bodyPointInfo": "obtenir les coordonnées BodyPoint [BODY] [XY]",
    "videoSensing.off": "off",
    "videoSensing.on": "on",
    "videoSensing.onFlipped": "on flipped",
    "gui.blocklyText.pictureai.networkError": "Erreur réseau, veuillez vérifier la connexion réseau",
    "gui.blocklyText.pictureai.noPicture": "s'il vous plaît sélectionnez d'abord l'image",
    "gui.blocklyText.pictureai.pictureError": "l'image n'est pas au bon format",
    "gui.dialog.error": "Erreur",
    "gui.dialog.prompt": "Prompt",
    "gui.dialog.pictureAIInitServerError": "Error initializing the server, please check the account number and secret key",
    "gui.dialog.pictureAINotNull": "cannot be null",
    "gui.extension.pictureai.name": "Reconnaissance d'images AI"
  },
  "ga": {
    "videoSensing.videoToggle": "cas an físeán [VIDEO_STATE]",
    "videoSensing.off": "as",
    "videoSensing.on": "ann",
    "videoSensing.onFlipped": "ann-smeachta"
  },
  "gd": {
    "videoSensing.videoToggle": "cuir a’ video [VIDEO_STATE]",
    "videoSensing.off": "dheth",
    "videoSensing.on": "air",
    "videoSensing.onFlipped": "air, le flip"
  },
  "gl": {
    "videoSensing.videoToggle": "vídeo [VIDEO_STATE]",
    "videoSensing.off": "apagado",
    "videoSensing.on": "aceso",
    "videoSensing.onFlipped": "ao voltear"
  },
  "ko": {
    "videoSensing.videoToggle": " [VIDEO_STATE] 카메라",
    "videoSensing.off": "끄기",
    "videoSensing.on": "작동하기",
    "videoSensing.onFlipped": "거울 작동시키기",
    "gui.dialog.error": "오류",
    "gui.dialog.prompt": "공지사항",
    "gui.dialog.pictureAIInitServerError": "Error initializing the server, please check the account number and secret key",
    "gui.dialog.pictureAINotNull": "cannot be null"
  },
  "he": {
    "videoSensing.videoToggle": "[VIDEO_STATE] את המצלמה",
    "videoSensing.off": "כבה",
    "videoSensing.on": "הפעל",
    "videoSensing.onFlipped": "הפעל כתמונת ראי"
  },
  "hr": {
    "videoSensing.videoToggle": "postavi video [VIDEO_STATE]",
    "videoSensing.off": "isključeno",
    "videoSensing.on": "uključeno",
    "videoSensing.onFlipped": "uključeno zrcaljenje"
  },
  "zu": {
    "videoSensing.videoToggle": "phendula ividiyo [VIDEO_STATE]",
    "videoSensing.off": "cisha",
    "videoSensing.on": "ivulekile",
    "videoSensing.onFlipped": "kuphenyiwe "
  },
  "is": {
    "videoSensing.videoToggle": "breyta vídeó [VIDEO_STATE]",
    "videoSensing.off": "af",
    "videoSensing.on": "á",
    "videoSensing.onFlipped": "á flippi"
  },
  "it": {
    "videoSensing.videoToggle": "[VIDEO_STATE] il video della webcam",
    "videoSensing.off": "spegni",
    "videoSensing.on": "accendi",
    "videoSensing.onFlipped": "accendi e inverti orizzontalmente"
  },
  "ckb": {
    "videoSensing.videoToggle": "ڤیدیۆ بکە بە [VIDEO_STATE]",
    "videoSensing.off": "ناکارا",
    "videoSensing.on": "کارا",
    "videoSensing.onFlipped": "لە هەڵگەڕانەوە"
  },
  "lv": {
    "videoSensing.videoToggle": "[VIDEO_STATE]video",
    "videoSensing.off": "izslēgt",
    "videoSensing.on": "ieslēgt",
    "videoSensing.onFlipped": "ieslēgt apgrieztu"
  },
  "lt": {
    "videoSensing.videoToggle": "perjungti video į [VIDEO_STATE]",
    "videoSensing.off": "Išjungti",
    "videoSensing.on": "Įjungti",
    "videoSensing.onFlipped": "on flipped"
  },
  "hu": {
    "gui.blocklyText.pictureai.TOPIC_stage": "stage",
    "gui.blocklyText.pictureai.TOPIC_popup": "popup",
    "gui.blocklyText.pictureai.TOPIC_FACE_age": "age",
    "gui.blocklyText.pictureai.TOPIC_FACE_gender": "gender",
    "gui.blocklyText.pictureai.TOPIC_FACE_beauty": "beauty",
    "gui.blocklyText.pictureai.TOPIC_FACE_type": "type",
    "gui.blocklyText.pictureai.TOPIC_FACE_glasses": "glasses",
    "gui.blocklyText.pictureai.TOPIC_FACE_expression": "expression",
    "gui.blocklyText.pictureai.TOPIC_FACE_human": "human",
    "gui.blocklyText.pictureai.TOPIC_FACE_width": "width",
    "gui.blocklyText.pictureai.TOPIC_FACE_height": "height",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_eye": "right eye",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_hip": "right hip",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_knee": "right knee",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_mouth_corner": "right mouth corner",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_shoulder": "right shoulder",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_wrist": "right wrist",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_wrist": "left wrist",
    "gui.blocklyText.pictureai.TOPIC_BODY_neck": "neck",
    "gui.blocklyText.pictureai.TOPIC_BODY_nose": "nose",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_ankle": "right ankle",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_ear": "right ear",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_elbow": "right elbow",
    "gui.blocklyText.pictureai.TOPIC_BODY_top_head": "top head",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_ankle": "left ankle",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_ear": "left ear",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_elbow": "left elbow",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_eye": "left eye",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_hip": "left hip",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_knee": "left knee",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_mouth_corner": "left mouth corner",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_shoulder": "left shoulder",
    "gui.blocklyText.pictureai.TOPIC_P_A0": "image body",
    "gui.blocklyText.pictureai.TOPIC_P_A1": "general purpose objects and scenes",
    "gui.blocklyText.pictureai.TOPIC_P_A": "plant",
    "gui.blocklyText.pictureai.TOPIC_P_B": "animal",
    "gui.blocklyText.pictureai.TOPIC_W_A": "words",
    "gui.blocklyText.pictureai.TOPIC_W_B": "number",
    "gui.blocklyText.pictureai.TOPIC_W_C": "car number",
    "gui.blocklyText.pictureai.TOPIC_W_D": "handwriting",
    "gui.blocklyText.pictureai.initUserToken": "switch to a separate account[MODAL]",
    "gui.blocklyText.pictureai.videoContainer": "use [CON] show camera sceen",
    "videoSensing.videoToggle": "videó kapcsolása [VIDEO_STATE]",
    "gui.blocklyText.pictureai.cameraToggle": "switch to camera [CAMERA_LIST]",
    "gui.blocklyText.pictureai.exportImage": "[SWITCH]save camera shortcut to local[TEXT]",
    "gui.blocklyText.pictureai.getVideoImage": "get picture video shortcut",
    "gui.blocklyText.pictureai.fileChoose": "get picture from local file[IMAGE]",
    "gui.blocklyText.pictureai.webPicture": "get picture from website[TEXT]",
    "gui.blocklyText.pictureai.face": "identify picture[TEXT] contain face",
    "gui.blocklyText.pictureai.pictureaiFaceSuccess": "Successful face recognition?",
    "gui.blocklyText.pictureai.pictureaiFaceInfo": "face recognition results [TYPE]",
    "gui.blocklyText.pictureai.faceContrast": "contrast face in picture [TEXT] with picture [TEXT2]",
    "gui.blocklyText.pictureai.createFaceClass": "cretae face class [NAME]",
    "gui.blocklyText.pictureai.pictureaiSelectResultsFromClass": "search recognition results in the face library [CLASSNAME] where reliability >= [NUMBER]",
    "gui.blocklyText.pictureai.pictureaiWhenSearchName": "When the search results were [NAME]",
    "gui.blocklyText.pictureai.pictureaiSearchedName": "name of search results",
    "gui.blocklyText.pictureai.pictureaiSelectResultReliability": "reliability of search results",
    "gui.blocklyText.pictureai.picture": "identify picture[TEXT] contain[SELECT]",
    "gui.blocklyText.pictureai.word": "identify picture[TEXT] contain [SELECT]",
    "gui.blocklyText.pictureai.gesture": "identify picture[TEXT] contain gestture",
    "gui.blocklyText.pictureai.gestureList": "gesture[TEXT]",
    "gui.blocklyText.pictureai.bodyPoint": "identify picture[TEXT] contain body point",
    "gui.blocklyText.pictureai.bodyPointSuccess": "Successful identification of key points in the human body?",
    "gui.blocklyText.pictureai.bodyPointInfo": "get BodyPoint [BODY] [XY]coordinate",
    "videoSensing.off": "ki",
    "videoSensing.on": "be",
    "videoSensing.onFlipped": "felpattintott",
    "gui.blocklyText.pictureai.networkError": "Network error, please check the network connection",
    "gui.blocklyText.pictureai.noPicture": "please select picture first",
    "gui.blocklyText.pictureai.pictureError": "the picture is not in the correct format",
    "gui.blocklyText.pictureai.pleaseUseSelefAccount": "face class function switch to separate account",
    "gui.blocklyText.pictureai.addfaceclasserror": "Error creating face class",
    "gui.blocklyText.pictureai.faceclassnameerror": "the name of the face class is composed of Numbers, letters and underscores",
    "gui.blocklyText.pictureai.addfaceerror": "Error adding face",
    "gui.blocklyText.pictureai.selectfaceclasserror": "Error search face class ",
    "gui.blocklyText.pictureai.notfoundmatch": "match user is not found",
    "gui.blocklyText.pictureai.pictureaiAddFaceToClass": "named recognition result [RES] and added to the face class [CLASSNAME]",
    "gui.dialog.error": "Hiba",
    "gui.dialog.prompt": "Jegyzet",
    "gui.dialog.pictureAIInitServerError": "Error initializing the server, please check the account number and secret key",
    "gui.dialog.pictureAINotNull": "Nem lehet null"
  },
  "mi": {
    "videoSensing.videoToggle": "hurihia te ataata kia [VIDEO_STATE]",
    "videoSensing.off": "weto",
    "videoSensing.on": "kā",
    "videoSensing.onFlipped": "ina whakawhitia"
  },
  "nl": {
    "videoSensing.videoToggle": "zet video [VIDEO_STATE]",
    "videoSensing.off": "uit",
    "videoSensing.on": "aan",
    "videoSensing.onFlipped": "aan gespiegeld"
  },
  "ja": {
    "gui.blocklyText.pictureai.TOPIC_stage": "ステージ",
    "gui.blocklyText.pictureai.TOPIC_popup": "ポップアップ",
    "gui.blocklyText.pictureai.TOPIC_FACE_age": "age",
    "gui.blocklyText.pictureai.TOPIC_FACE_gender": "gender",
    "gui.blocklyText.pictureai.TOPIC_FACE_beauty": "beauty",
    "gui.blocklyText.pictureai.TOPIC_FACE_type": "type",
    "gui.blocklyText.pictureai.TOPIC_FACE_glasses": "glasses",
    "gui.blocklyText.pictureai.TOPIC_FACE_expression": "expression",
    "gui.blocklyText.pictureai.TOPIC_FACE_human": "human",
    "gui.blocklyText.pictureai.TOPIC_FACE_width": "width",
    "gui.blocklyText.pictureai.TOPIC_FACE_height": "height",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_eye": "right eye",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_hip": "right hip",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_knee": "right knee",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_mouth_corner": "right mouth corner",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_shoulder": "right shoulder",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_wrist": "right wrist",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_wrist": "left wrist",
    "gui.blocklyText.pictureai.TOPIC_BODY_neck": "neck",
    "gui.blocklyText.pictureai.TOPIC_BODY_nose": "nose",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_ankle": "right ankle",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_ear": "right ear",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_elbow": "right elbow",
    "gui.blocklyText.pictureai.TOPIC_BODY_top_head": "top head",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_ankle": "left ankle",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_ear": "left ear",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_elbow": "left elbow",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_eye": "left eye",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_hip": "left hip",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_knee": "left knee",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_mouth_corner": "left mouth corner",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_shoulder": "left shoulder",
    "gui.blocklyText.pictureai.TOPIC_P_A0": "image body",
    "gui.blocklyText.pictureai.TOPIC_P_A1": "general purpose objects and scenes",
    "gui.blocklyText.pictureai.TOPIC_P_A": "plant",
    "gui.blocklyText.pictureai.TOPIC_P_B": "animal",
    "gui.blocklyText.pictureai.TOPIC_W_A": "words",
    "gui.blocklyText.pictureai.TOPIC_W_B": "number",
    "gui.blocklyText.pictureai.TOPIC_W_C": "car number",
    "gui.blocklyText.pictureai.TOPIC_W_D": "handwriting",
    "gui.blocklyText.pictureai.initUserToken": "switch to a separate account[MODAL]",
    "gui.blocklyText.pictureai.videoContainer": "use [CON] show camera sceen",
    "videoSensing.videoToggle": "ビデオを[VIDEO_STATE]にする",
    "gui.blocklyText.pictureai.cameraToggle": "switch to camera [CAMERA_LIST]",
    "gui.blocklyText.pictureai.exportImage": "[SWITCH]save camera shortcut to local[TEXT]",
    "gui.blocklyText.pictureai.getVideoImage": "get picture video shortcut",
    "gui.blocklyText.pictureai.fileChoose": "get picture from local file[IMAGE]",
    "gui.blocklyText.pictureai.webPicture": "get picture from website[TEXT]",
    "gui.blocklyText.pictureai.face": "identify picture[TEXT] contain face",
    "gui.blocklyText.pictureai.pictureaiFaceSuccess": "Successful face recognition?",
    "gui.blocklyText.pictureai.pictureaiFaceInfo": "face recognition results [TYPE]",
    "gui.blocklyText.pictureai.faceContrast": "contrast face in picture [TEXT] with picture [TEXT2]",
    "gui.blocklyText.pictureai.createFaceClass": "cretae face class [NAME]",
    "gui.blocklyText.pictureai.pictureaiSelectResultsFromClass": "search recognition results in the face library [CLASSNAME] where reliability >= [NUMBER]",
    "gui.blocklyText.pictureai.pictureaiWhenSearchName": "When the search results were [NAME]",
    "gui.blocklyText.pictureai.pictureaiSearchedName": "name of search results",
    "gui.blocklyText.pictureai.pictureaiSelectResultReliability": "reliability of search results",
    "gui.blocklyText.pictureai.picture": "identify picture[TEXT] contain[SELECT]",
    "gui.blocklyText.pictureai.word": "identify picture[TEXT] contain [SELECT]",
    "gui.blocklyText.pictureai.gesture": "identify picture[TEXT] contain gestture",
    "gui.blocklyText.pictureai.gestureList": "gesture[TEXT]",
    "gui.blocklyText.pictureai.bodyPoint": "identify picture[TEXT] contain body point",
    "gui.blocklyText.pictureai.bodyPointSuccess": "Successful identification of key points in the human body?",
    "gui.blocklyText.pictureai.bodyPointInfo": "get BodyPoint [BODY] [XY]coordinate",
    "videoSensing.off": "切",
    "videoSensing.on": "入",
    "videoSensing.onFlipped": "左右反転",
    "gui.blocklyText.pictureai.networkError": "Network error, please check the network connection",
    "gui.blocklyText.pictureai.noPicture": "please select picture first",
    "gui.blocklyText.pictureai.pictureError": "the picture is not in the correct format",
    "gui.blocklyText.pictureai.pleaseUseSelefAccount": "face class function switch to separate account",
    "gui.blocklyText.pictureai.addfaceclasserror": "Error creating face class",
    "gui.blocklyText.pictureai.faceclassnameerror": "the name of the face class is composed of Numbers, letters and underscores",
    "gui.blocklyText.pictureai.addfaceerror": "Error adding face",
    "gui.blocklyText.pictureai.selectfaceclasserror": "Error search face class ",
    "gui.blocklyText.pictureai.notfoundmatch": "match user is not found",
    "gui.blocklyText.pictureai.pictureaiAddFaceToClass": "named recognition result [RES] and added to the face class [CLASSNAME]",
    "gui.dialog.error": "エラー",
    "gui.dialog.prompt": "ノート",
    "gui.dialog.pictureAIInitServerError": "サーバーの初期化中にエラーが発生しました。アカ​​ウントナンバーとシークレットキーを確認してください",
    "gui.dialog.pictureAINotNull": "nullにすることはできません",
    "gui.extension.pictureai.name": "AI Image recognition"
  },
  "ja-Hira": {
    "videoSensing.videoToggle": "ビデオを[VIDEO_STATE]にする",
    "videoSensing.off": "きり",
    "videoSensing.on": "いり",
    "videoSensing.onFlipped": "さゆうはんてん"
  },
  "nb": {
    "videoSensing.videoToggle": "sett video [VIDEO_STATE]",
    "videoSensing.off": "av",
    "videoSensing.on": "på",
    "videoSensing.onFlipped": "på speilvendt"
  },
  "nn": {
    "videoSensing.videoToggle": "set video [VIDEO_STATE]",
    "videoSensing.off": "av",
    "videoSensing.on": "på",
    "videoSensing.onFlipped": "spegelvend"
  },
  "th": {
    "videoSensing.videoToggle": "[VIDEO_STATE] วิดีโอ",
    "videoSensing.off": "ปิด",
    "videoSensing.on": "เปิด",
    "videoSensing.onFlipped": "พลิก",
    "gui.dialog.error": "ผิดพลาด",
    "gui.dialog.prompt": "หมายเหตุ",
    "gui.dialog.pictureAIInitServerError": "Error initializing the server, please check the account number and secret key",
    "gui.dialog.pictureAINotNull": "cannot be null"
  },
  "pl": {
    "videoSensing.videoToggle": " [VIDEO_STATE] nagranie wideo ",
    "videoSensing.off": "wyłączony",
    "videoSensing.on": "włączony",
    "videoSensing.onFlipped": "on flipped"
  },
  "pt": {
    "gui.blocklyText.pictureai.TOPIC_stage": "Palco",
    "gui.blocklyText.pictureai.TOPIC_popup": "popup",
    "gui.blocklyText.pictureai.TOPIC_FACE_age": "idade",
    "gui.blocklyText.pictureai.TOPIC_FACE_gender": "género",
    "gui.blocklyText.pictureai.TOPIC_FACE_beauty": "beleza",
    "gui.blocklyText.pictureai.TOPIC_FACE_type": "tipo",
    "gui.blocklyText.pictureai.TOPIC_FACE_glasses": "óculos",
    "gui.blocklyText.pictureai.TOPIC_FACE_expression": "expressão",
    "gui.blocklyText.pictureai.TOPIC_FACE_human": "humano",
    "gui.blocklyText.pictureai.TOPIC_FACE_width": "largura",
    "gui.blocklyText.pictureai.TOPIC_FACE_height": "altura",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_eye": "olho_direito",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_hip": "quadril_direito",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_knee": "joelho_direito",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_mouth_corner": "canto_da_boca_direito",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_shoulder": "ombro_direito",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_wrist": "punho_direito",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_wrist": "pulso_esquerdo",
    "gui.blocklyText.pictureai.TOPIC_BODY_neck": "pescoço",
    "gui.blocklyText.pictureai.TOPIC_BODY_nose": "nariz",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_ankle": "tornozelo_direito",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_ear": "orelha_direita",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_elbow": "cotovelo_direito",
    "gui.blocklyText.pictureai.TOPIC_BODY_top_head": "topo_da_cabeça",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_ankle": "tornozelo_esquerdo",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_ear": "orelha_esquerda",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_elbow": "cotovelo_esquerdo",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_eye": "olho_esquerdo",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_hip": "quadril_esquerdo",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_knee": "joelho_esquerdo",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_mouth_corner": "canto_da_boca_esquerdo",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_shoulder": "ombro_esquerdo",
    "gui.blocklyText.pictureai.TOPIC_P_A0": "Corpo da imagem",
    "gui.blocklyText.pictureai.TOPIC_P_A1": "Objetos e cenas de uso geral ",
    "gui.blocklyText.pictureai.TOPIC_P_A": "plantar",
    "gui.blocklyText.pictureai.TOPIC_P_B": "animal",
    "gui.blocklyText.pictureai.TOPIC_W_A": "palavras",
    "gui.blocklyText.pictureai.TOPIC_W_B": "números",
    "gui.blocklyText.pictureai.TOPIC_W_C": "número de carro",
    "gui.blocklyText.pictureai.TOPIC_W_D": "escrita manual",
    "gui.blocklyText.pictureai.initUserToken": "mudar para uma conta separada[MODAL]",
    "gui.blocklyText.pictureai.videoContainer": "usar [CON] morstrar ecrã de câmera",
    "videoSensing.videoToggle": "altera o estado do vídeo para [VIDEO_STATE]",
    "gui.blocklyText.pictureai.exportImage": "[SWITCH]save camera shortcut to local[TEXT]",
    "gui.blocklyText.pictureai.getVideoImage": "Tire uma foto do ecrã da câmera",
    "gui.blocklyText.pictureai.fileChoose": "Obtenha fotos de arquivos locais [IMAGE] ",
    "gui.blocklyText.pictureai.webPicture": "Obter imagem de URL [TEXT]",
    "gui.blocklyText.pictureai.face": "Reconhecer as informações do rosto de [TEXT] na imagem",
    "gui.blocklyText.pictureai.pictureaiFaceSuccess": "Reconhecimento de faces bem sucedido?",
    "gui.blocklyText.pictureai.pictureaiFaceInfo": "Resultados do reconhecimento de faces  [TYPE]",
    "gui.blocklyText.pictureai.faceContrast": "Compare os rostos na imagem [TEXT] e na imagem [TEXT2]",
    "gui.blocklyText.pictureai.picture": "Identifique [SELECT] contido em [TEXT] na figura",
    "gui.blocklyText.pictureai.word": "Identifique [SELECT] contido em [TEXT] na figura",
    "gui.blocklyText.pictureai.gesture": "Reconhecer os gestos contidos em [TEXT] na imagem",
    "gui.blocklyText.pictureai.gestureList": "gesto[TEXT]",
    "gui.blocklyText.pictureai.bodyPoint": "Identifique os pontos principais do corpo humano em [TEXT]",
    "gui.blocklyText.pictureai.bodyPointSuccess": "Reconhecimento bem sucedido de pontos-chave do corpo humano?",
    "gui.blocklyText.pictureai.bodyPointInfo": "[XY] coordena o resultado da obtenção dos pontos-chave do corpo humano [BODY]",
    "videoSensing.off": "desligado",
    "videoSensing.on": "ligado",
    "videoSensing.onFlipped": "ligado e espelhado",
    "gui.blocklyText.pictureai.networkError": "Erro de rede, verifique a ligação de rede ",
    "gui.blocklyText.pictureai.noPicture": "Selecionar fotografia primeiro ",
    "gui.blocklyText.pictureai.pictureError": "O formato da imagem está incorreto",
    "gui.dialog.error": "Erro",
    "gui.dialog.prompt": "Aviso",
    "gui.dialog.pictureAIInitServerError": "Erro ao inicilaizar o servidor, verifique o número de conta e a chave secreta",
    "gui.dialog.pictureAINotNull": "cannot be null",
    "gui.extension.pictureai.name": "AI reconhecimento de imagem"
  },
  "pt-br": {
    "gui.blocklyText.pictureai.TOPIC_stage": "Palco",
    "gui.blocklyText.pictureai.TOPIC_popup": "Popup",
    "gui.blocklyText.pictureai.TOPIC_FACE_age": "Idade",
    "gui.blocklyText.pictureai.TOPIC_FACE_gender": "Gênero",
    "gui.blocklyText.pictureai.TOPIC_FACE_beauty": "Beleza",
    "gui.blocklyText.pictureai.TOPIC_FACE_type": "Tipo",
    "gui.blocklyText.pictureai.TOPIC_FACE_glasses": "Óculos",
    "gui.blocklyText.pictureai.TOPIC_FACE_expression": "Expressão",
    "gui.blocklyText.pictureai.TOPIC_FACE_human": "Humano",
    "gui.blocklyText.pictureai.TOPIC_FACE_width": "Largura",
    "gui.blocklyText.pictureai.TOPIC_FACE_height": "Altura",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_eye": "Olho direito",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_hip": "Quadril direito",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_knee": "Joelho direito",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_mouth_corner": "Canto da boca direita",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_shoulder": "Ombro direito",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_wrist": "Pulso direito",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_wrist": "Pulso esquerdo",
    "gui.blocklyText.pictureai.TOPIC_BODY_neck": "Pescoço",
    "gui.blocklyText.pictureai.TOPIC_BODY_nose": "Nariz",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_ankle": "Tornozelo direito",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_ear": "Orelha direita",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_elbow": "Cotovelo direito",
    "gui.blocklyText.pictureai.TOPIC_BODY_top_head": "Topo da cabeça",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_ankle": "Tornozelo esquerdo",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_ear": "Orelha esquerda",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_elbow": "Cotovelo esquerdo",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_eye": "Olho esquerdo",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_hip": "Quadril esquerdo",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_knee": "Joelho esquerdo",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_mouth_corner": "Canto da boca esquerda",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_shoulder": "Ombro esquerdo",
    "gui.blocklyText.pictureai.TOPIC_P_A0": "Corpo de imagem",
    "gui.blocklyText.pictureai.TOPIC_P_A1": "Objetos e cenas de propósito geral",
    "gui.blocklyText.pictureai.TOPIC_P_A": "Planta",
    "gui.blocklyText.pictureai.TOPIC_P_B": "Animal",
    "gui.blocklyText.pictureai.TOPIC_W_A": "Palavras",
    "gui.blocklyText.pictureai.TOPIC_W_B": "Número",
    "gui.blocklyText.pictureai.TOPIC_W_C": "Número do carro",
    "gui.blocklyText.pictureai.TOPIC_W_D": "Caligrafia",
    "gui.blocklyText.pictureai.initUserToken": "Alternar para uma conta separada [MODAL]",
    "gui.blocklyText.pictureai.videoContainer": "Use [CON] mostrar cena da câmera",
    "videoSensing.videoToggle": "mude vídeo [VIDEO_STATE]",
    "gui.blocklyText.pictureai.cameraToggle": "Alternar para a câmera [CAMERA_LIST]",
    "gui.blocklyText.pictureai.exportImage": "[SWITCH] salvar atalho de câmera local [TEXT]",
    "gui.blocklyText.pictureai.getVideoImage": "Atalho de vídeo da imagem",
    "gui.blocklyText.pictureai.fileChoose": "Obter imagem do arquivo local [IMAGE]",
    "gui.blocklyText.pictureai.webPicture": "Obter imagem do site [TEXT]",
    "gui.blocklyText.pictureai.face": "Identificar imagem [TEXT] que contém rosto",
    "gui.blocklyText.pictureai.pictureaiFaceSuccess": "Reconhecimento facial bem-sucedido?",
    "gui.blocklyText.pictureai.pictureaiFaceInfo": "Resultados de reconhecimento facial [TYPE]",
    "gui.blocklyText.pictureai.faceContrast": "Contrastar rosto na imagem [TEXT] com imagem [TEXT2]",
    "gui.blocklyText.pictureai.createFaceClass": "criar classe de rosto [NAME]",
    "gui.blocklyText.pictureai.pictureaiSelectResultsFromClass": "pesquisar resultados de reconhecimento na biblioteca de rostos [CLASSNAME] onde a confiabilidade >= [NUMBER]",
    "gui.blocklyText.pictureai.pictureaiWhenSearchName": "Quando os resultados da pesquisa foram [NAME]",
    "gui.blocklyText.pictureai.pictureaiSearchedName": "nome dos resultados da pesquisa",
    "gui.blocklyText.pictureai.pictureaiSelectResultReliability": "confiabilidade dos resultados da pesquisa",
    "gui.blocklyText.pictureai.picture": "Identificar imagem [TEXT] que contém [SELECT]",
    "gui.blocklyText.pictureai.word": "Identificar imagem [TEXT] que contém [SELECT]",
    "gui.blocklyText.pictureai.gesture": "Identificar imagem [TEXT] que contém gesto",
    "gui.blocklyText.pictureai.gestureList": "Gestos [TEXT]",
    "gui.blocklyText.pictureai.bodyPoint": "Identificar imagem [TEXT] que contém ponto do corpo",
    "gui.blocklyText.pictureai.bodyPointSuccess": "Identificação bem-sucedida de pontos-chave no corpo humano?",
    "gui.blocklyText.pictureai.bodyPointInfo": "Obter coordenada XY do ponto do corpo [BODY] [XY]",
    "videoSensing.off": "desligado",
    "videoSensing.on": "ligado",
    "videoSensing.onFlipped": "inverter",
    "gui.blocklyText.pictureai.pictureaiAddFaceToClass": "resultado de reconhecimento nomeado [RES] e adicionado à classe de rosto [CLASSNAME]",
    "gui.dialog.error": "Erro",
    "gui.blocklyText.pictureai.networkError": "Erro de rede, por favor, verifique a conexão de rede",
    "gui.dialog.prompt": "Aviso",
    "gui.dialog.pictureAIInitServerError": "Erro ao inicializar o servidor, por favor, verifique o número da conta e a chave secreta",
    "gui.dialog.pictureAINotNull": "não pode ser nulo",
    "gui.blocklyText.pictureai.noPicture": "Por favor, selecione a imagem primeiro",
    "gui.blocklyText.pictureai.pictureError": "A imagem não está no formato correto",
    "gui.blocklyText.pictureai.pleaseUseSelefAccount": "interruptor de função da classe de rosto para conta separada",
    "gui.blocklyText.pictureai.addfaceclasserror": "Erro ao criar classe de face",
    "gui.blocklyText.pictureai.faceclassnameerror": "O nome da classe de face é composto por números, letras e sublinhados",
    "gui.blocklyText.pictureai.addfaceerror": "Erro ao adicionar face",
    "gui.blocklyText.pictureai.facenameerror": "O nome da face é composto por números, letras e sublinhados",
    "gui.blocklyText.pictureai.selectfaceclasserror": "Erro ao pesquisar classe de face",
    "gui.blocklyText.pictureai.notfoundmatch": "Usuário correspondente não encontrado",
    "gui.extension.pictureai.name": "Reconhecimento de Imagens de IA"
  },
  "ro": {
    "gui.extensionName.aiImageIdentification": "Recunoaștere AI a imaginii",
    "gui.blocklyText.pictureai.TOPIC_stage": "scenă",
    "gui.blocklyText.pictureai.TOPIC_popup": "pop-up",
    "gui.blocklyText.pictureai.TOPIC_FACE_age": "vârstă",
    "gui.blocklyText.pictureai.TOPIC_FACE_gender": "gen",
    "gui.blocklyText.pictureai.TOPIC_FACE_beauty": "frumusețe",
    "gui.blocklyText.pictureai.TOPIC_FACE_type": "tip",
    "gui.blocklyText.pictureai.TOPIC_FACE_glasses": "ochelari",
    "gui.blocklyText.pictureai.TOPIC_FACE_expression": "expresie",
    "gui.blocklyText.pictureai.TOPIC_FACE_human": "uman",
    "gui.blocklyText.pictureai.TOPIC_FACE_width": "lățime",
    "gui.blocklyText.pictureai.TOPIC_FACE_height": "înălțime",
    "gui.blocklyText.pictureai.TOPIC_FACE_emotion": "emoție",
    "gui.blocklyText.pictureai.TOPIC_FACE_mask": "mască",
    "gui.blocklyText.pictureai.TOPIC_FACE_left_eye": "deschiderea ochiului stâng",
    "gui.blocklyText.pictureai.TOPIC_FACE_right_eye": "deschiderea ochiului drept",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_eye": "ochiul drept",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_hip": "șoldul drept",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_knee": "genunchiul drept",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_mouth_corner": "colțul drept al gurii",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_shoulder": "umărul drept",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_wrist": "încheietura dreaptă",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_wrist": "încheietura stângă",
    "gui.blocklyText.pictureai.TOPIC_BODY_neck": "gât",
    "gui.blocklyText.pictureai.TOPIC_BODY_nose": "nas",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_ankle": "glezna dreaptă",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_ear": "urechea dreaptă",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_elbow": "cotul drept",
    "gui.blocklyText.pictureai.TOPIC_BODY_top_head": "partea superioară a capului",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_ankle": "glezna stângă",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_ear": "urechea stângă",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_elbow": "cotul stâng",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_eye": "ochiul stâng",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_hip": "șoldul stâng",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_knee": "genunchiul stâng",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_mouth_corner": "colțul stâng al gurii",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_shoulder": "umărul stâng",
    "gui.blocklyText.pictureai.TOPIC_P_A0": "subiectul imaginii",
    "gui.blocklyText.pictureai.TOPIC_P_A1": "obiecte și scene generale",
    "gui.blocklyText.pictureai.TOPIC_P_A": "plantă",
    "gui.blocklyText.pictureai.TOPIC_P_B": "animal",
    "gui.blocklyText.pictureai.TOPIC_P_E": "valută",
    "gui.blocklyText.pictureai.TOPIC_W_A": "cuvinte",
    "gui.blocklyText.pictureai.TOPIC_W_B": "număr",
    "gui.blocklyText.pictureai.TOPIC_W_C": "număr de mașină",
    "gui.blocklyText.pictureai.TOPIC_W_D": "scris de mână",
    "gui.blocklyText.pictureai.initUserToken": "comutați la un cont separat[MODAL]",
    "gui.blocklyText.pictureai.videoContainer": "folosiți [CON] pentru a afișa imaginea camerei",
    "videoSensing.videoToggle": "setează video ca [VIDEO_STATE]",
    "gui.blocklyText.pictureai.cameraToggle": "comutați la camera [CAMERA_LIST]",
    "gui.blocklyText.pictureai.exportImage": "[SWITCH] Salvați captura video local [TEXT]",
    "gui.blocklyText.pictureai.getVideoImage": "capturați imagine din camera video",
    "gui.blocklyText.pictureai.fileChoose": "obțineți imagine din fișier local[IMAGE]",
    "gui.blocklyText.pictureai.webPicture": "obțineți imagine de pe site-ul web[TEXT]",
    "gui.blocklyText.pictureai.face": "identificați fața din imaginea[TEXT]",
    "gui.blocklyText.pictureai.pictureaiFaceSuccess": "Recunoaștere facială reușită?",
    "gui.blocklyText.pictureai.pictureaiFaceInfo": "rezultatele recunoașterii faciale [TYPE]",
    "gui.blocklyText.pictureai.faceContrast": "comparați fața din imaginea [TEXT] cu imaginea [TEXT2]",
    "gui.blocklyText.pictureai.createFaceClass": "creați clasa de fețe [NAME]",
    "gui.blocklyText.pictureai.pictureaiSelectResultsFromClass": "căutați rezultatele recunoașterii în biblioteca de fețe [CLASSNAME] unde fiabilitatea >= [NUMBER]",
    "gui.blocklyText.pictureai.pictureaiWhenSearchName": "Când rezultatele căutării au fost [NAME]",
    "gui.blocklyText.pictureai.pictureaiSearchedName": "numele rezultatelor căutării",
    "gui.blocklyText.pictureai.pictureaiSelectResultReliability": "fiabilitatea rezultatelor căutării",
    "gui.blocklyText.pictureai.picture": "identificați imaginea[TEXT] care conține[SELECT]",
    "gui.blocklyText.pictureai.word": "identificați imaginea[TEXT] conținând [SELECT]",
    "gui.blocklyText.pictureai.gesture": "identificați gestul din imaginea[TEXT]",
    "gui.blocklyText.pictureai.gestureList": "gest[TEXT]",
    "gui.blocklyText.pictureai.bodyPoint": "identificați punctele cheie ale corpului din imaginea[TEXT]",
    "gui.blocklyText.pictureai.bodyPointSuccess": "Identificarea punctelor cheie ale corpului a reușit?",
    "gui.blocklyText.pictureai.bodyPointInfo": "obțineți coordonata [XY] a punctului corporal [BODY]",
    "videoSensing.off": "oprit",
    "videoSensing.on": "pornit",
    "videoSensing.onFlipped": "pornit în oglindă",
    "gui.extension.pictureai.number": "număr",
    "gui.extension.pictureai.fist": "pumn",
    "gui.extension.pictureai.pray": "rugăciune",
    "gui.extension.pictureai.bow": "plecăciune",
    "gui.extension.pictureai.farewell": "la revedere",
    "gui.extension.pictureai.one_heart": "inimă cu o mână",
    "gui.extension.pictureai.thumbs_up": "degetul mare în sus",
    "gui.extension.pictureai.love_you": "te iubesc",
    "gui.extension.pictureai.palm_up": "palma în sus",
    "gui.extension.pictureai.two_hearts": "inimă cu două mâini",
    "gui.extension.pictureai.middle_finger": "degetul mijlociu",
    "gui.extension.pictureai.face": "față",
    "gui.blocklyText.pictureai.networkError": "Eroare de rețea, verificați conexiunea la rețea",
    "gui.blocklyText.pictureai.noPicture": "selectați mai întâi o imagine",
    "gui.blocklyText.pictureai.pictureError": "imaginea nu are formatul corect",
    "gui.blocklyText.pictureai.pleaseUseSelefAccount": "comutați la un cont separat pentru funcția de clasă de fețe",
    "gui.blocklyText.pictureai.addfaceclasserror": "Eroare la crearea clasei de fețe",
    "gui.blocklyText.pictureai.faceclassnameerror": "numele clasei de fețe este compus din numere, litere și sublinieri",
    "gui.blocklyText.pictureai.addfaceerror": "Eroare la adăugarea feței",
    "gui.blocklyText.pictureai.facenameerror": "Numele feței este compus din numere, litere și sublinieri",
    "gui.blocklyText.pictureai.selectfaceclasserror": "Eroare la căutarea clasei de fețe",
    "gui.blocklyText.pictureai.notfoundmatch": "Nu s-a găsit o față corespunzătoare",
    "gui.blocklyText.pictureai.pictureaiAddFaceToClass": "rezultatul recunoașterii numit [RES] și adăugat la clasa de fețe [CLASSNAME]",
    "gui.dialog.error": "Eroare",
    "gui.dialog.prompt": "Notă",
    "gui.dialog.pictureAIInitServerError": "Eroare la inițializarea serverului, verificați numărul de cont și cheia secretă",
    "gui.dialog.pictureAINotNull": "nu poate fi nul",
    "gui.extension.pictureai.app_usage_exceeded": "Utilizarea aplicației a depășit cota, verificați în consolă.",
    "gui.extension.pictureai.name": "Recunoaștere AI a imaginii",
    "gui.extension.pictureai.male": "masculin",
    "gui.extension.pictureai.female": "feminin",
    "gui.extension.pictureai.square_face": "față pătrată",
    "gui.extension.pictureai.cone_face": "Față în formă de V",
    "gui.extension.pictureai.oval_face": "față ovală",
    "gui.extension.pictureai.heart_face": "față în formă de inimă",
    "gui.extension.pictureai.round_face": "față rotundă",
    "gui.extension.pictureai.unknown_face": "față necunoscută",
    "gui.extension.pictureai.glasses": "ochelari",
    "gui.extension.pictureai.sunglasses": "ochelari de soare",
    "gui.extension.pictureai.smile": "zâmbet",
    "gui.extension.pictureai.normal": "normal",
    "gui.extension.pictureai.angry": "furios",
    "gui.extension.pictureai.disgust": "dezgust",
    "gui.extension.pictureai.fear": "frică",
    "gui.extension.pictureai.happy": "fericit",
    "gui.extension.pictureai.sad": "trist",
    "gui.extension.pictureai.surprised": "surprins",
    "gui.extension.pictureai.expressionless": "inexpresiv",
    "gui.extension.pictureai.pouting": "bosumfat",
    "gui.extension.pictureai.making_faces": "strâmbături",
    "gui.extension.pictureai.no_mask": "fără mască",
    "gui.extension.pictureai.wearing_mask": "cu mască",
    "gui.extension.pictureai.please_do_face_recognition_first": "vă rugăm să efectuați mai întâi recunoașterea facială",
    "gui.blocklyText.button.accessTutorials": "Accesați ghidul utilizatorului"
  },
  "ru": {
    "videoSensing.videoToggle": "переключить видео на [VIDEO_STATE]",
    "videoSensing.off": "выключить",
    "videoSensing.on": "включить",
    "videoSensing.onFlipped": "зеркальное отображение включено",
    "gui.blocklyText.pictureai.initUserToken": "переключиться на отдельный аккаунт[MODAL]",
    "gui.blocklyText.pictureai.videoContainer": "использовать [CON] для показа экрана камеры",
    "gui.blocklyText.pictureai.cameraToggle": "Переключиться на камеру [CAMERA_LIST]",
    "gui.blocklyText.pictureai.exportImage": "[SWITCH] сохранить ярлык камеры на локальный [TEXT]",
    "gui.blocklyText.pictureai.getVideoImage": "Получить изображение видео с помощью ярлыка",
    "gui.blocklyText.pictureai.fileChoose": "Получить изображение из локального файла [IMAGE]",
    "gui.blocklyText.pictureai.webPicture": "Получить изображение с веб-сайта [TEXT]",
    "gui.blocklyText.pictureai.face": "Определить изображение [TEXT] с лицом",
    "gui.blocklyText.pictureai.pictureaiFaceSuccess": "Успешное распознавание лица?",
    "gui.blocklyText.pictureai.pictureaiFaceInfo": "результаты распознавания лиц [TYPE]",
    "gui.blocklyText.pictureai.faceContrast": "контрастировать лицо на изображении [TEXT] с изображением [TEXT2]",
    "gui.blocklyText.pictureai.createFaceClass": "создать класс лица [NAME]",
    "gui.blocklyText.pictureai.pictureaiAddFaceToClass": "результат распознавания с именем [RES] добавлен в класс лица [CLASSNAME]",
    "gui.blocklyText.pictureai.pictureaiSelectResultsFromClass": "искать результаты распознавания в библиотеке лиц [CLASSNAME], где надежность >= [NUMBER]",
    "gui.blocklyText.pictureai.pictureaiWhenSearchName": "Когда результаты поиска были [NAME]",
    "gui.blocklyText.pictureai.pictureaiSearchedName": "имя результатов поиска",
    "gui.blocklyText.pictureai.pictureaiSelectResultReliability": "надежность результатов поиска",
    "gui.blocklyText.pictureai.picture": "Определить изображение [TEXT] с [SELECT]",
    "gui.blocklyText.pictureai.word": "Определить изображение [TEXT] с [SELECT]",
    "gui.blocklyText.pictureai.gesture": "Определить, содержит ли изображение [TEXT] жест",
    "gui.blocklyText.pictureai.gestureList": "жест [TEXT]",
    "gui.blocklyText.pictureai.bodyPoint": "определить, содержит ли изображение[TEXT] точку тела",
    "gui.blocklyText.pictureai.bodyPointSuccess": "Успешная идентификация ключевых точек на теле человека?",
    "gui.blocklyText.pictureai.bodyPointInfo": "получить координату BodyPoint [BODY] [XY]",
    "gui.dialog.error": "Ошибка",
    "gui.blocklyText.pictureai.networkError": "Ошибка сети, пожалуйста, проверьте подключение к сети",
    "gui.dialog.prompt": "Заметка",
    "gui.dialog.pictureAIInitServerError": "Ошибка инициализации сервера, пожалуйста, проверьте номер учетной записи и секретный ключ",
    "gui.extension.pictureai.name": "AI Распознавание изображений",
    "gui.dialog.pictureAINotNull": "Не может быть пустым",
    "gui.blocklyText.pictureai.noPicture": "пожалуйста, сначала выберите изображение",
    "gui.blocklyText.pictureai.pictureError": "изображение не в правильном формате",
    "gui.extension.pictureai.app_usage_exceeded": "Использование приложения превысило квоту, проверьте в консоли.",
    "gui.extension.pictureai.male": "мужской",
    "gui.extension.pictureai.female": "женский",
    "gui.extension.pictureai.square_face": "квадратное лицо",
    "gui.extension.pictureai.cone_face": "коническое лицо",
    "gui.extension.pictureai.oval_face": "овальное лицо",
    "gui.extension.pictureai.heart_face": "сердцевидное лицо",
    "gui.extension.pictureai.round_face": "круглое лицо",
    "gui.extension.pictureai.unknown_face": "неизвестное лицо",
    "gui.extension.pictureai.glasses": "очки",
    "gui.extension.pictureai.sunglasses": "солнечные очки",
    "gui.extension.pictureai.smile": "улыбка",
    "gui.extension.pictureai.normal": "нормальный",
    "gui.extension.pictureai.angry": "сердитый",
    "gui.extension.pictureai.disgust": "отвращение",
    "gui.extension.pictureai.fear": "страх",
    "gui.extension.pictureai.happy": "счастливый",
    "gui.extension.pictureai.sad": "грустный",
    "gui.extension.pictureai.surprised": "удивленный",
    "gui.extension.pictureai.expressionless": "без выражения",
    "gui.extension.pictureai.pouting": "надувшийся",
    "gui.extension.pictureai.making_faces": "делает гримасы",
    "gui.extension.pictureai.no_mask": "без маски",
    "gui.extension.pictureai.wearing_mask": "в маске",
    "gui.extension.pictureai.please_do_face_recognition_first": "сначала выполните распознавание лиц",
    "gui.blocklyText.pictureai.pleaseUseSelefAccount": "функция класса лица переключается на отдельный аккаунт",
    "gui.blocklyText.pictureai.addfaceclasserror": "Ошибка при создании класса лица",
    "gui.blocklyText.pictureai.faceclassnameerror": "имя класса лица состоит из цифр, букв и символов подчеркивания",
    "gui.blocklyText.pictureai.addfaceerror": "Ошибка при добавлении лица",
    "gui.blocklyText.pictureai.facenameerror": "имя лица состоит из цифр, букв и символов подчеркивания",
    "gui.blocklyText.pictureai.selectfaceclasserror": "Ошибка при поиске класса лица",
    "gui.blocklyText.pictureai.notfoundmatch": "не найдено соответствие пользователя"
  },
  "sr": {
    "videoSensing.videoToggle": "нека видео буде [VIDEO_STATE]",
    "videoSensing.off": "искључено",
    "videoSensing.on": "укључено",
    "videoSensing.onFlipped": "измени укљученост"
  },
  "sk": {
    "videoSensing.videoToggle": "[VIDEO_STATE] snímanie",
    "videoSensing.off": "vypni",
    "videoSensing.on": "zapni",
    "videoSensing.onFlipped": "prepni"
  },
  "sl": {
    "videoSensing.videoToggle": "nastavi video [VIDEO_STATE]",
    "videoSensing.off": "izključi",
    "videoSensing.on": "vključi",
    "videoSensing.onFlipped": "vključeno zrcaljenje"
  },
  "fi": {
    "videoSensing.videoToggle": "kytke video [VIDEO_STATE]",
    "videoSensing.off": "pois",
    "videoSensing.on": "päälle",
    "videoSensing.onFlipped": "käännettäessä"
  },
  "sv": {
    "videoSensing.videoToggle": "sätt video till [VIDEO_STATE]",
    "videoSensing.off": "av",
    "videoSensing.on": "på",
    "videoSensing.onFlipped": "vid förändring"
  },
  "vi": {
    "videoSensing.videoToggle": "mở video [VIDEO_STATE]",
    "videoSensing.off": "tắt",
    "videoSensing.on": "bật",
    "videoSensing.onFlipped": "khi lật"
  },
  "tr": {
    "videoSensing.videoToggle": "videoyu aç [VIDEO_STATE]",
    "videoSensing.off": "kapat",
    "videoSensing.on": "aç",
    "videoSensing.onFlipped": "ters çevrilmiş",
    "gui.dialog.error": "Hata",
    "gui.dialog.prompt": "İleti",
    "gui.dialog.pictureAIInitServerError": "Error initializing the server, please check the account number and secret key",
    "gui.dialog.pictureAINotNull": "cannot be null"
  },
  "uk": {
    "gui.extensionName.aiImageIdentification": "Розпізнавання зображень AI",
    "gui.blocklyText.pictureai.TOPIC_stage": "сцена",
    "gui.blocklyText.pictureai.TOPIC_popup": "спливаюче вікно",
    "gui.blocklyText.pictureai.TOPIC_FACE_age": "вік",
    "gui.blocklyText.pictureai.TOPIC_FACE_gender": "стать",
    "gui.blocklyText.pictureai.TOPIC_FACE_beauty": "краса",
    "gui.blocklyText.pictureai.TOPIC_FACE_type": "тип обличчя",
    "gui.blocklyText.pictureai.TOPIC_FACE_glasses": "окуляри",
    "gui.blocklyText.pictureai.TOPIC_FACE_expression": "вираз обличчя",
    "gui.blocklyText.pictureai.TOPIC_FACE_human": "людина",
    "gui.blocklyText.pictureai.TOPIC_FACE_width": "ширина",
    "gui.blocklyText.pictureai.TOPIC_FACE_height": "висота",
    "gui.blocklyText.pictureai.TOPIC_FACE_emotion": "емоція",
    "gui.blocklyText.pictureai.TOPIC_FACE_mask": "наявність маски",
    "gui.blocklyText.pictureai.TOPIC_FACE_left_eye": "відкритість лівого ока",
    "gui.blocklyText.pictureai.TOPIC_FACE_right_eye": "відкритість правого ока",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_eye": "праве око",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_hip": "праве стегно",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_knee": "праве коліно",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_mouth_corner": "правий кут рота",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_shoulder": "праве плече",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_wrist": "праве зап'ястя",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_wrist": "ліве зап'ястя",
    "gui.blocklyText.pictureai.TOPIC_BODY_neck": "шия",
    "gui.blocklyText.pictureai.TOPIC_BODY_nose": "ніс",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_ankle": "права щиколотка",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_ear": "праве вухо",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_elbow": "правий лікоть",
    "gui.blocklyText.pictureai.TOPIC_BODY_top_head": "верхівка голови",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_ankle": "ліва щиколотка",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_ear": "ліве вухо",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_elbow": "лівий лікоть",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_eye": "ліве око",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_hip": "ліве стегно",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_knee": "ліве коліно",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_mouth_corner": "лівий кут рота",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_shoulder": "ліве плече",
    "gui.blocklyText.pictureai.TOPIC_P_A0": "основний об'єкт зображення",
    "gui.blocklyText.pictureai.TOPIC_P_A1": "загальні об'єкти та сцени",
    "gui.blocklyText.pictureai.TOPIC_P_A": "рослина",
    "gui.blocklyText.pictureai.TOPIC_P_B": "тварина",
    "gui.blocklyText.pictureai.TOPIC_P_E": "валюта",
    "gui.blocklyText.pictureai.TOPIC_W_A": "текст",
    "gui.blocklyText.pictureai.TOPIC_W_B": "число",
    "gui.blocklyText.pictureai.TOPIC_W_C": "номерний знак",
    "gui.blocklyText.pictureai.TOPIC_W_D": "рукописний текст",
    "gui.blocklyText.pictureai.initUserToken": "перемкнутися на окремий обліковий запис[MODAL]",
    "gui.blocklyText.pictureai.videoContainer": "використовувати [CON] для показу камери",
    "videoSensing.videoToggle": "перемкнути відео [VIDEO_STATE]",
    "gui.blocklyText.pictureai.cameraToggle": "перемкнутися на камеру [CAMERA_LIST]",
    "gui.blocklyText.pictureai.exportImage": "[SWITCH] Зберегти знімок відео локально [TEXT]",
    "gui.blocklyText.pictureai.getVideoImage": "отримати знімок з камери",
    "gui.blocklyText.pictureai.fileChoose": "отримати зображення з локального файлу[IMAGE]",
    "gui.blocklyText.pictureai.webPicture": "отримати зображення з веб-сайту[TEXT]",
    "gui.blocklyText.pictureai.face": "розпізнати обличчя на зображенні [TEXT]",
    "gui.blocklyText.pictureai.pictureaiFaceSuccess": "розпізнавання обличчя успішне?",
    "gui.blocklyText.pictureai.pictureaiFaceInfo": "результати розпізнавання обличчя [TYPE]",
    "gui.blocklyText.pictureai.faceContrast": "порівняти обличчя на зображенні [TEXT] з зображенням [TEXT2]",
    "gui.blocklyText.pictureai.createFaceClass": "створити колекцію облич [NAME]",
    "gui.blocklyText.pictureai.pictureaiSelectResultsFromClass": "шукати результати розпізнавання в бібліотеці облич [CLASSNAME] з надійністю >= [NUMBER]",
    "gui.blocklyText.pictureai.pictureaiWhenSearchName": "коли результати пошуку - [NAME]",
    "gui.blocklyText.pictureai.pictureaiSearchedName": "ім'я результату пошуку",
    "gui.blocklyText.pictureai.pictureaiSelectResultReliability": "надійність результату пошуку",
    "gui.blocklyText.pictureai.picture": "розпізнати [SELECT] на зображенні [TEXT]",
    "gui.blocklyText.pictureai.word": "розпізнати [SELECT] на зображенні [TEXT]",
    "gui.blocklyText.pictureai.gesture": "розпізнати жест на зображенні [TEXT]",
    "gui.blocklyText.pictureai.gestureList": "жест[TEXT]",
    "gui.blocklyText.pictureai.bodyPoint": "розпізнати ключові точки тіла на зображенні [TEXT]",
    "gui.blocklyText.pictureai.bodyPointSuccess": "чи успішне розпізнавання ключових точок тіла?",
    "gui.blocklyText.pictureai.bodyPointInfo": "отримати координату [XY] ключової точки [BODY]",
    "videoSensing.off": "Вимк",
    "videoSensing.on": "Увімкн",
    "videoSensing.onFlipped": "перевернуто",
    "gui.extension.pictureai.number": "число",
    "gui.extension.pictureai.fist": "кулак",
    "gui.extension.pictureai.pray": "молитва",
    "gui.extension.pictureai.bow": "поклін",
    "gui.extension.pictureai.farewell": "прощання",
    "gui.extension.pictureai.one_heart": "cерце однією рукою",
    "gui.extension.pictureai.thumbs_up": "піднятий великий палець",
    "gui.extension.pictureai.love_you": "люблю тебе",
    "gui.extension.pictureai.palm_up": "долоня вгору",
    "gui.extension.pictureai.two_hearts": "cерце двома руками",
    "gui.extension.pictureai.middle_finger": "середній палець",
    "gui.extension.pictureai.face": "обличчя",
    "gui.blocklyText.pictureai.networkError": "Помилка мережі, перевірте підключення до мережі",
    "gui.blocklyText.pictureai.noPicture": "спочатку виберіть зображення",
    "gui.blocklyText.pictureai.pictureError": "зображення має неправильний формат",
    "gui.blocklyText.pictureai.pleaseUseSelefAccount": "функція бібліотеки облич вимагає перемикання на окремий обліковий запис",
    "gui.blocklyText.pictureai.addfaceclasserror": "помилка створення колекції облич",
    "gui.blocklyText.pictureai.faceclassnameerror": "назва колекції облич складається з цифр, літер та підкреслень",
    "gui.blocklyText.pictureai.addfaceerror": "помилка додавання обличчя",
    "gui.blocklyText.pictureai.facenameerror": "назва обличчя складається з цифр, літер та підкреслень",
    "gui.blocklyText.pictureai.selectfaceclasserror": "помилка пошуку в колекції облич",
    "gui.blocklyText.pictureai.notfoundmatch": "відповідного користувача не знайдено",
    "gui.blocklyText.pictureai.pictureaiAddFaceToClass": "назвати результат розпізнавання [RES] та додати до колекції облич [CLASSNAME]",
    "gui.dialog.error": "Помилка",
    "gui.dialog.prompt": "Примітка",
    "gui.dialog.pictureAIInitServerError": "помилка ініціалізації сервера, перевірте номер облікового запису та секретний ключ",
    "gui.dialog.pictureAINotNull": "не може бути порожнім",
    "gui.extension.pictureai.app_usage_exceeded": "Використання додатку перевищило квоту, перевірте в консолі.",
    "gui.extension.pictureai.name": "Розпізнавання зображень AI",
    "gui.extension.pictureai.male": "чоловік",
    "gui.extension.pictureai.female": "жінка",
    "gui.extension.pictureai.square_face": "квадратне обличчя",
    "gui.extension.pictureai.cone_face": "V-подібне обличчя",
    "gui.extension.pictureai.oval_face": "овальне обличчя",
    "gui.extension.pictureai.heart_face": "серцеподібне обличчя",
    "gui.extension.pictureai.round_face": "кругле обличчя",
    "gui.extension.pictureai.unknown_face": "невідоме обличчя",
    "gui.extension.pictureai.glasses": "окуляри",
    "gui.extension.pictureai.sunglasses": "сонцезахисні окуляри",
    "gui.extension.pictureai.smile": "усмішка",
    "gui.extension.pictureai.normal": "нормальний",
    "gui.extension.pictureai.angry": "злий",
    "gui.extension.pictureai.disgust": "відраза",
    "gui.extension.pictureai.fear": "страх",
    "gui.extension.pictureai.happy": "щасливий",
    "gui.extension.pictureai.sad": "сумний",
    "gui.extension.pictureai.surprised": "здивований",
    "gui.extension.pictureai.expressionless": "безвиразний",
    "gui.extension.pictureai.pouting": "надутий",
    "gui.extension.pictureai.making_faces": "кривляння",
    "gui.extension.pictureai.no_mask": "без маски",
    "gui.extension.pictureai.wearing_mask": "у масці",
    "gui.extension.pictureai.please_do_face_recognition_first": "спочатку виконайте розпізнавання обличчя",
    "gui.blocklyText.button.accessTutorials": "Перейти до посібника користувача"
  },
  "zh-cn": {
    "gui.extensionName.aiImageIdentification": "AI图像识别",
    "gui.blocklyText.pictureai.TOPIC_stage": "舞台",
    "gui.blocklyText.pictureai.TOPIC_popup": "弹窗",
    "gui.blocklyText.pictureai.TOPIC_FACE_age": "年龄",
    "gui.blocklyText.pictureai.TOPIC_FACE_gender": "性别",
    "gui.blocklyText.pictureai.TOPIC_FACE_beauty": "颜值",
    "gui.blocklyText.pictureai.TOPIC_FACE_type": "脸型",
    "gui.blocklyText.pictureai.TOPIC_FACE_glasses": "眼镜",
    "gui.blocklyText.pictureai.TOPIC_FACE_expression": "表情",
    "gui.blocklyText.pictureai.TOPIC_FACE_human": "真人",
    "gui.blocklyText.pictureai.TOPIC_FACE_width": "宽度",
    "gui.blocklyText.pictureai.TOPIC_FACE_height": "高度",
    "gui.blocklyText.pictureai.TOPIC_FACE_emotion": "情绪",
    "gui.blocklyText.pictureai.TOPIC_FACE_mask": "戴口罩",
    "gui.blocklyText.pictureai.TOPIC_FACE_left_eye": "左眼张开度",
    "gui.blocklyText.pictureai.TOPIC_FACE_right_eye": "右眼张开度",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_eye": "右眼",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_hip": "右臀",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_knee": "右膝",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_mouth_corner": "右嘴角",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_shoulder": "右肩",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_wrist": "右手腕",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_wrist": "左手腕",
    "gui.blocklyText.pictureai.TOPIC_BODY_neck": "脖子",
    "gui.blocklyText.pictureai.TOPIC_BODY_nose": "鼻子",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_ankle": "右脚踝",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_ear": "右耳",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_elbow": "右手肘",
    "gui.blocklyText.pictureai.TOPIC_BODY_top_head": "头部",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_ankle": "左脚踝",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_ear": "左耳",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_elbow": "左手肘",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_eye": "左眼",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_hip": "左臀",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_knee": "左膝",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_mouth_corner": "左嘴角",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_shoulder": "左肩",
    "gui.blocklyText.pictureai.TOPIC_P_A0": "图像主体",
    "gui.blocklyText.pictureai.TOPIC_P_A1": "通用物体和场景",
    "gui.blocklyText.pictureai.TOPIC_P_A": "植物",
    "gui.blocklyText.pictureai.TOPIC_P_B": "动物",
    "gui.blocklyText.pictureai.TOPIC_P_E": "货币",
    "gui.blocklyText.pictureai.TOPIC_W_A": "文字",
    "gui.blocklyText.pictureai.TOPIC_W_B": "数字",
    "gui.blocklyText.pictureai.TOPIC_W_C": "车牌号",
    "gui.blocklyText.pictureai.TOPIC_W_D": "手写字",
    "gui.blocklyText.pictureai.initUserToken": "切换至独立账户[MODAL]",
    "gui.blocklyText.pictureai.videoContainer": "使用[CON]显示摄像头画面",
    "videoSensing.videoToggle": "[VIDEO_STATE]摄像头",
    "gui.blocklyText.pictureai.cameraToggle": "切换至摄像头[CAMERA_LIST]",
    "gui.blocklyText.pictureai.exportImage": "[SWITCH]保存视频截图到本地[TEXT]",
    "gui.blocklyText.pictureai.getVideoImage": "从摄像头画面截取图片",
    "gui.blocklyText.pictureai.fileChoose": "从本地文件获取图片[IMAGE]",
    "gui.blocklyText.pictureai.webPicture": "从网址获取图片[TEXT]",
    "gui.blocklyText.pictureai.face": "识别图中[TEXT]的人脸信息",
    "gui.blocklyText.pictureai.pictureaiFaceSuccess": "人脸识别成功？",
    "gui.blocklyText.pictureai.pictureaiFaceInfo": "人脸识别获取结果[TYPE]",
    "gui.blocklyText.pictureai.faceContrast": "对比图片[TEXT]与图片[TEXT2]中的人脸",
    "gui.blocklyText.pictureai.createFaceClass": "创建人脸库 [NAME]",
    "gui.blocklyText.pictureai.pictureaiSelectResultsFromClass": "在人脸库[CLASSNAME]中搜索识别结果可信度>=[NUMBER]",
    "gui.blocklyText.pictureai.pictureaiWhenSearchName": "当搜索到名字[NAME]时",
    "gui.blocklyText.pictureai.pictureaiSearchedName": "搜索结果名字",
    "gui.blocklyText.pictureai.pictureaiSelectResultReliability": "搜索结果可信度",
    "gui.blocklyText.pictureai.picture": "识别图中[TEXT]包含的[SELECT]",
    "gui.blocklyText.pictureai.word": "识别图中[TEXT]包含的[SELECT]",
    "gui.blocklyText.pictureai.gesture": "识别图中[TEXT]包含的手势",
    "gui.blocklyText.pictureai.gestureList": "手势[TEXT]",
    "gui.blocklyText.pictureai.bodyPoint": "识别图中[TEXT]的人体关键点",
    "gui.blocklyText.pictureai.bodyPointSuccess": "人体关键点识别成功？",
    "gui.blocklyText.pictureai.bodyPointInfo": "人体关键点获取结果 [BODY]的[XY]坐标",
    "videoSensing.off": "关闭",
    "videoSensing.on": "开启",
    "videoSensing.onFlipped": "镜像开启",
    "gui.extension.pictureai.number": "数字",
    "gui.extension.pictureai.fist": "拳头",
    "gui.extension.pictureai.pray": "祈祷",
    "gui.extension.pictureai.bow": "作揖",
    "gui.extension.pictureai.farewell": "作别",
    "gui.extension.pictureai.one_heart": "单手比心",
    "gui.extension.pictureai.thumbs_up": "点赞",
    "gui.extension.pictureai.love_you": "我爱你",
    "gui.extension.pictureai.palm_up": "掌心向上",
    "gui.extension.pictureai.two_hearts": "双手比心",
    "gui.extension.pictureai.middle_finger": "竖中指",
    "gui.extension.pictureai.face": "脸",
    "gui.blocklyText.pictureai.networkError": "网络出错，请检查网络连接",
    "gui.blocklyText.pictureai.noPicture": "请先选择图片",
    "gui.blocklyText.pictureai.pictureError": "图片格式不正确",
    "gui.blocklyText.pictureai.pleaseUseSelefAccount": "人脸库功能须切换至独立账户",
    "gui.blocklyText.pictureai.addfaceclasserror": "新建人脸库出错",
    "gui.blocklyText.pictureai.faceclassnameerror": "人脸库名称由数字、字母、下划线组成",
    "gui.blocklyText.pictureai.addfaceerror": "添加人脸出错",
    "gui.blocklyText.pictureai.facenameerror": "人脸名称由数字、字母、下划线组成",
    "gui.blocklyText.pictureai.selectfaceclasserror": "人脸库搜索出错",
    "gui.blocklyText.pictureai.notfoundmatch": "未找到匹配的人脸",
    "gui.blocklyText.pictureai.pictureaiAddFaceToClass": "命名识别结果为[RES]并添加至人脸库 [CLASSNAME]",
    "gui.dialog.error": "错误",
    "gui.dialog.prompt": "提示",
    "gui.dialog.pictureAIInitServerError": "初始化服务器出错，请检查账号及秘钥",
    "gui.dialog.pictureAINotNull": "不能为空",
    "gui.extension.pictureai.app_usage_exceeded": "应用使用次数超出额度，请至控制台检查",
    "gui.extension.pictureai.name": "AI图像识别",
    "gui.extension.pictureai.male": "男生",
    "gui.extension.pictureai.female": "女生",
    "gui.extension.pictureai.square_face": "方脸",
    "gui.extension.pictureai.cone_face": "锥子脸",
    "gui.extension.pictureai.oval_face": "鹅蛋脸",
    "gui.extension.pictureai.heart_face": "心形脸",
    "gui.extension.pictureai.round_face": "圆脸",
    "gui.extension.pictureai.unknown_face": "未知脸",
    "gui.extension.pictureai.glasses": "眼镜",
    "gui.extension.pictureai.sunglasses": "墨镜",
    "gui.extension.pictureai.smile": "微笑",
    "gui.extension.pictureai.normal": "正常",
    "gui.extension.pictureai.angry": "愤怒",
    "gui.extension.pictureai.disgust": "厌恶",
    "gui.extension.pictureai.fear": "恐惧",
    "gui.extension.pictureai.happy": "高兴",
    "gui.extension.pictureai.sad": "悲伤",
    "gui.extension.pictureai.surprised": "惊讶",
    "gui.extension.pictureai.expressionless": "无表情",
    "gui.extension.pictureai.pouting": "撅嘴",
    "gui.extension.pictureai.making_faces": "鬼脸",
    "gui.extension.pictureai.no_mask": "没戴口罩",
    "gui.extension.pictureai.wearing_mask": "戴口罩",
    "gui.extension.pictureai.please_do_face_recognition_first": "请先进行人脸信息识别",
    "gui.blocklyText.button.accessTutorials": "访问使用教程"
  },
  "zh-tw": {
    "gui.blocklyText.pictureai.TOPIC_stage": "舞台",
    "gui.blocklyText.pictureai.TOPIC_popup": "彈窗",
    "gui.blocklyText.pictureai.TOPIC_FACE_age": "年齡",
    "gui.blocklyText.pictureai.TOPIC_FACE_gender": "性別",
    "gui.blocklyText.pictureai.TOPIC_FACE_beauty": "顏值",
    "gui.blocklyText.pictureai.TOPIC_FACE_type": "臉型",
    "gui.blocklyText.pictureai.TOPIC_FACE_glasses": "眼鏡",
    "gui.blocklyText.pictureai.TOPIC_FACE_expression": "表情",
    "gui.blocklyText.pictureai.TOPIC_FACE_human": "真人",
    "gui.blocklyText.pictureai.TOPIC_FACE_width": "寬度",
    "gui.blocklyText.pictureai.TOPIC_FACE_height": "高度",
    "gui.blocklyText.pictureai.TOPIC_FACE_emotion": "情緒",
    "gui.blocklyText.pictureai.TOPIC_FACE_mask": "戴口罩",
    "gui.blocklyText.pictureai.TOPIC_FACE_left_eye": "左眼張開度",
    "gui.blocklyText.pictureai.TOPIC_FACE_right_eye": "右眼張開度",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_eye": "右眼",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_hip": "右臀",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_knee": "右膝",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_mouth_corner": "右嘴角",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_shoulder": "右肩",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_wrist": "右手腕",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_wrist": "左手腕",
    "gui.blocklyText.pictureai.TOPIC_BODY_neck": "脖子",
    "gui.blocklyText.pictureai.TOPIC_BODY_nose": "鼻子",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_ankle": "右腳踝",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_ear": "右耳",
    "gui.blocklyText.pictureai.TOPIC_BODY_right_elbow": "右手肘",
    "gui.blocklyText.pictureai.TOPIC_BODY_top_head": "頭部",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_ankle": "左腳踝",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_ear": "左耳",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_elbow": "左手肘",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_eye": "左眼",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_hip": "左臀",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_knee": "左膝",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_mouth_corner": "左嘴角",
    "gui.blocklyText.pictureai.TOPIC_BODY_left_shoulder": "左肩",
    "gui.blocklyText.pictureai.TOPIC_P_A0": "圖像主體",
    "gui.blocklyText.pictureai.TOPIC_P_A1": "通用物體和場景",
    "gui.blocklyText.pictureai.TOPIC_P_A": "植物",
    "gui.blocklyText.pictureai.TOPIC_P_B": "動物",
    "gui.blocklyText.pictureai.TOPIC_P_E": "货币",
    "gui.blocklyText.pictureai.TOPIC_W_A": "文字",
    "gui.blocklyText.pictureai.TOPIC_W_B": "數字",
    "gui.blocklyText.pictureai.TOPIC_W_C": "車牌號",
    "gui.blocklyText.pictureai.TOPIC_W_D": "手寫字",
    "gui.blocklyText.pictureai.initUserToken": "切換至獨立賬戶[MODAL]",
    "gui.blocklyText.pictureai.videoContainer": "使用[CON]顯示攝像頭畫面",
    "videoSensing.videoToggle": "視訊設為 [VIDEO_STATE]",
    "gui.blocklyText.pictureai.cameraToggle": "切换至摄像头[CAMERA_LIST]",
    "gui.blocklyText.pictureai.exportImage": "[SWITCH]保存視頻截圖到本地[TEXT]",
    "gui.blocklyText.pictureai.getVideoImage": "從攝像頭畫面截取圖片",
    "gui.blocklyText.pictureai.fileChoose": "從本地文件獲取圖片[IMAGE]",
    "gui.blocklyText.pictureai.webPicture": "從網址獲取圖片[TEXT]",
    "gui.blocklyText.pictureai.face": "識別圖中[TEXT]的人臉信息",
    "gui.blocklyText.pictureai.pictureaiFaceSuccess": "人臉識別成功？",
    "gui.blocklyText.pictureai.pictureaiFaceInfo": "人臉識別獲取結果[TYPE]",
    "gui.blocklyText.pictureai.faceContrast": "對比圖片[TEXT]與圖片[TEXT2]中的人臉",
    "gui.blocklyText.pictureai.createFaceClass": "创建人脸库 [NAME]",
    "gui.blocklyText.pictureai.pictureaiSelectResultsFromClass": "在人脸库[CLASSNAME]中搜索识别结果可信度>=[NUMBER]",
    "gui.blocklyText.pictureai.pictureaiWhenSearchName": "当搜索到名字[NAME]时",
    "gui.blocklyText.pictureai.pictureaiSearchedName": "搜索结果名字",
    "gui.blocklyText.pictureai.pictureaiSelectResultReliability": "搜索结果可信度",
    "gui.blocklyText.pictureai.picture": "識別圖中[TEXT]包含的[SELECT]",
    "gui.blocklyText.pictureai.word": "識別圖中[TEXT]包含的[SELECT]",
    "gui.blocklyText.pictureai.gesture": "識別圖中[TEXT]包含的手勢",
    "gui.blocklyText.pictureai.gestureList": "手勢[TEXT]",
    "gui.blocklyText.pictureai.bodyPoint": "識別圖中[TEXT]的人體關鍵點",
    "gui.blocklyText.pictureai.bodyPointSuccess": "人體關鍵點識別成功？",
    "gui.blocklyText.pictureai.bodyPointInfo": "人體關鍵點獲取結果 [BODY]的[XY]坐標",
    "videoSensing.off": "關閉",
    "videoSensing.on": "開啟",
    "videoSensing.onFlipped": "翻轉",
    "gui.extension.pictureai.number": "数字",
    "gui.extension.pictureai.fist": "拳头",
    "gui.extension.pictureai.pray": "祈祷",
    "gui.extension.pictureai.bow": "作揖",
    "gui.extension.pictureai.farewell": "作别",
    "gui.extension.pictureai.one_heart": "单手比心",
    "gui.extension.pictureai.thumbs_up": "点赞",
    "gui.extension.pictureai.love_you": "我爱你",
    "gui.extension.pictureai.palm_up": "掌心向上",
    "gui.extension.pictureai.two_hearts": "双手比心",
    "gui.extension.pictureai.middle_finger": "竖中指",
    "gui.extension.pictureai.face": "脸",
    "gui.blocklyText.pictureai.networkError": "網絡出錯，請檢查網絡連接",
    "gui.blocklyText.pictureai.noPicture": "請先選擇圖片",
    "gui.blocklyText.pictureai.pictureError": "圖片格式不正確",
    "gui.blocklyText.pictureai.pictureaiAddFaceToClass": "命名识别结果为[RES]并添加至人脸库 [CLASSNAME]",
    "gui.dialog.error": "錯誤",
    "gui.dialog.prompt": "提示",
    "gui.dialog.pictureAIInitServerError": "初始化服務器出錯，請檢查賬號及秘鑰",
    "gui.dialog.pictureAINotNull": "不能為空",
    "gui.extension.pictureai.app_usage_exceeded": "应用使用次数超出额度，请至控制台检查",
    "gui.blocklyText.pictureai.pleaseUseSelefAccount": "人脸库功能须切换至独立账户",
    "gui.blocklyText.pictureai.addfaceclasserror": "新建人脸库出错",
    "gui.blocklyText.pictureai.faceclassnameerror": "人脸库名称由数字、字母、下划线组成",
    "gui.blocklyText.pictureai.addfaceerror": "添加人脸出错",
    "gui.blocklyText.pictureai.facenameerror": "人脸名称由数字、字母、下划线组成",
    "gui.blocklyText.pictureai.selectfaceclasserror": "人脸库搜索出错",
    "gui.blocklyText.pictureai.notfoundmatch": "未找到匹配的人脸",
    "gui.extension.pictureai.name": "AI圖像識別",
    "gui.extension.pictureai.male": "男生",
    "gui.extension.pictureai.female": "女生",
    "gui.extension.pictureai.square_face": "方脸",
    "gui.extension.pictureai.cone_face": "锥子脸",
    "gui.extension.pictureai.oval_face": "鹅蛋脸",
    "gui.extension.pictureai.heart_face": "心形脸",
    "gui.extension.pictureai.round_face": "圆脸",
    "gui.extension.pictureai.unknown_face": "未知脸",
    "gui.extension.pictureai.glasses": "眼镜",
    "gui.extension.pictureai.sunglasses": "墨镜",
    "gui.extension.pictureai.smile": "微笑",
    "gui.extension.pictureai.normal": "正常",
    "gui.extension.pictureai.angry": "愤怒",
    "gui.extension.pictureai.disgust": "厌恶",
    "gui.extension.pictureai.fear": "恐惧",
    "gui.extension.pictureai.happy": "高兴",
    "gui.extension.pictureai.sad": "悲伤",
    "gui.extension.pictureai.surprised": "惊讶",
    "gui.extension.pictureai.expressionless": "无表情",
    "gui.extension.pictureai.pouting": "撅嘴",
    "gui.extension.pictureai.making_faces": "鬼脸",
    "gui.extension.pictureai.no_mask": "没戴口罩",
    "gui.extension.pictureai.wearing_mask": "戴口罩",
    "gui.extension.pictureai.please_do_face_recognition_first": "请先进行人脸信息识别"
  }
};
exports["default"] = _default;

//# sourceURL=webpack:///./src/translation/locales/index.js?
},"./src/util/custom-dialog.js":
/*!***********************************!*\
  !*** ./src/util/custom-dialog.js ***!
  \***********************************/
/*! no static exports found */function(module,exports,__webpack_require__){"use strict";

var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ "./node_modules/@babel/runtime/helpers/interopRequireDefault.js");

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;

var _defineProperty2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/defineProperty */ "./node_modules/@babel/runtime/helpers/defineProperty.js"));

var _messages;

var messages = (_messages = {
  notConnectDevice: {
    id: "gui.dialog.notConnectDevice",
    "default": "not Connect Device"
  },
  notSelectDevice: {
    id: "gui.dialog.notSelectDevice",
    "default": "No device is selected, please click on 'Extension' in the lower left corner of the software,</br>click to select the device you want to connect to"
  },
  prompt: {
    id: "gui.dialog.prompt",
    "default": "Note"
  },
  openPort: {
    id: "gui.dialog.openPort",
    "default": "Open Port"
  },
  error: {
    id: "gui.dialog.error",
    "default": "Error"
  },
  connectDeviceError1: {
    id: "gui.dialog.connectDeviceError1",
    "default": "Connect device("
  },
  connectDeviceError2: {
    id: "gui.dialog.connectDeviceError2",
    "default": ")failed, Please check the following:</br> *Replace the usb port and re-plug the usb cable</br> *Check if it is connected"
  },
  connectDeviceError3: {
    id: "gui.dialog.connectDeviceError3",
    "default": "Main Control Panel</br> * Join Official Communications Group (671877416) Feedback Questions"
  },
  calibration1: {
    id: "gui.dialog.calibration1",
    "default": "</br> *Please turn"
  },
  calibration2: {
    id: "gui.dialog.calibration2",
    "default": "Main control board for calibration</br>"
  },
  runAsManager: {
    id: "gui.dialog.runAsManager",
    "default": "Please close Mind+ and right click on the software icon and select \"Run as administrator\". After starting, select this function again."
  },
  runErrorForVortex: {
    id: "gui.dialog.runErrorForVortex",
    "default": "The system is not operating properly, exit Vortex handshaking"
  },
  runError: {
    id: "gui.dialog.runError",
    "default": "The system is not operating normally"
  },
  close: {
    id: "gui.dialog.close",
    "default": "close"
  },
  feedbackCannotEmpty: {
    id: 'gui.dialog.feedbackCannotEmpty',
    "default": 'Please fill in the feedback.'
  },
  variableNameSpecialCharacters: {
    id: 'gui.dialog.variableNameSpecialCharacters',
    "default": 'variable name %1 cannot contain special characters:[\`~!@#$%^&*()+<>?:"{},.\/;\'[]\\]'
  },
  funcNameSpecialCharacters: {
    id: 'gui.dialog.funcNameSpecialCharacters',
    "default": 'function name %1 cannot contain special characters:[\`~!@#$%^&*()+<>?:"{},.\/;\'[]\\]'
  },
  funcArgsSpecialCharacters: {
    id: 'gui.dialog.funcArgsSpecialCharacters',
    "default": 'function arguments %1 cannot contain special characters:[\`~!@#$%^&*()+<>?:"{},.\/;\'[]\\]'
  },
  and: {
    id: 'gui.dialog.and',
    "default": 'and'
  },
  yes: {
    id: 'gui.dialog.yes',
    "default": 'Yes'
  },
  no: {
    id: 'gui.dialog.no',
    "default": 'No'
  },
  "continue": {
    id: 'gui.dialog.continue',
    "default": 'Continue'
  },
  maxReset: {
    id: 'gui.dialog.maxReset',
    "default": 'Whether to delete the editing area code and load the factory setting code'
  },
  noInstallCompiler: {
    id: 'gui.dialog.noInstallCompiler',
    "default": 'Not installed compiler'
  },
  install: {
    id: 'gui.dialog.install',
    "default": 'install online'
  },
  cancle: {
    id: 'gui.dialog.cancle',
    "default": 'cancle'
  },
  installingCompiler: {
    id: 'gui.dialog.installingCompiler',
    "default": 'installing compiler'
  },
  uploading: {
    id: 'gui.dialog.uploading',
    "default": 'uploading'
  },
  changeLanuage: {
    id: 'gui.dialog.changeLanuage',
    "default": 'Switching the language will clear the current program, will it continue?'
  },
  boardNotSupportMpy: {
    id: 'gui.dialog.boardNotSupportMpy',
    "default": 'current board: %1 not support micopython'
  },
  loadBlankItem: {
    id: 'gui.dialog.loadBlankItem',
    "default": 'Unsupported item</br> is reloading a blank item'
  },
  switchBaudError: {
    id: 'gui.dialog.switchBaudError',
    "default": 'error in switching baud rate</br>'
  },
  turnMicrobitCompass: {
    id: 'gui.dialog.turnMicrobitCompass',
    "default": 'Need to calibrate the electronic compass, please adjust the attitude of mciro: bit to move the blinking LED lights until all LED lights are on'
  },
  turnCalliopeCompass: {
    id: 'gui.dialog.turnCalliopeCompass',
    "default": 'Need to calibrate the electronic compass, please adjust the attitude of calliope to move the blinking LED lights until all LED lights are on'
  },
  operationShow: {
    id: 'gui.dialog.operationShow',
    "default": 'Operational demonstration'
  },
  mpython: {
    id: 'gui.dialog.mpython',
    "default": 'mpython'
  },
  computer: {
    id: 'gui.dialog.computer',
    "default": 'computer'
  },
  "delete": {
    id: 'gui.dialog.delete',
    "default": 'delete'
  },
  sureDeleteFile: {
    id: 'gui.dialog.sureDeleteFile',
    "default": 'Are you sure you want to delete the file \"%2\" on %1?'
  },
  sureDeleteFolder: {
    id: 'gui.dialog.sureDeleteFolder',
    "default": 'Are you sure you want to delete the folder \"%2\" on %1?'
  },
  uncorrectPath: {
    id: 'gui.dialog.uncorrectPath',
    "default": 'did not choose the correct path'
  },
  laterDownLoad: {
    id: 'gui.dialog.laterDownLoad',
    "default": 'Download Later'
  },
  downLoadUpdate: {
    id: 'gui.dialog.downLoadUpdate',
    "default": 'Download Update'
  },
  downLoading: {
    id: 'gui.dialog.downLoading',
    "default": 'DownLoading...'
  },
  dwnLoadWebsite: {
    id: 'gui.dialog.dwnLoadWebsite',
    "default": 'Download Website'
  },
  laterUpdate: {
    id: 'gui.dialog.laterUpdate',
    "default": 'Install Later'
  },
  update: {
    id: 'gui.dialog.update',
    "default": 'Install'
  },
  getUpdateMsgError: {
    id: 'gui.dialog.getUpdateMsgError',
    "default": 'Error getting updated message'
  },
  ok: {
    id: 'gui.dialog.ok',
    "default": 'Ok'
  },
  closeCodeBoxes: {
    id: 'gui.dialog.closeCodeBoxes',
    "default": 'Are you sure you want to close %1 code boxes?'
  },
  emailError: {
    id: 'gui.dialog.emailError',
    "default": 'E-mail format is incorrect!'
  },
  emailEmpty: {
    id: 'gui.dialog.emailEmpty',
    "default": 'E-mail can not be empty!'
  },
  bigFilePrompt: {
    id: 'gui.dialog.bigFilePrompt',
    "default": 'The file is a bit big, please be patient, thank you'
  },
  successFeedbackPrompt1: {
    id: 'gui.dialog.successFeedbackPrompt1',
    "default": 'Thank you for your feedback, the page will reload after 3 seconds.'
  },
  successFeedbackPrompt2: {
    id: 'gui.dialog.successFeedbackPrompt2',
    "default": 'Your feedback has been submitted. Please submit it in a few seconds.'
  },
  failedFeedbackPrompt: {
    id: 'gui.dialog.failedFeedbackPrompt',
    "default": 'We are very sorry to submit the feedback, we are very sorry for the inconvenience caused, you can also add the official QQ exchange group for feedback, thank you'
  },
  successFeedbackPrompt3: {
    id: 'gui.dialog.successFeedbackPrompt3',
    "default": 'thank you for your feedback'
  },
  forcedCloseSoftWare: {
    id: 'gui.dialog.forcedCloseSoftWare',
    "default": 'An error occurred in saving the file. Force close the software?'
  },
  saveSuccess: {
    id: 'gui.dialog.saveSuccess',
    "default": 'The project is saved'
  },
  noSelectTruePath: {
    id: 'gui.dialog.noSelectTruePath',
    "default": 'did not select the correct path'
  },
  newItemContent: {
    id: 'gui.dialog.newItemContent',
    "default": 'You will create a blank project to overwrite the current project, are you sure to create it?'
  },
  deleteBlocksError: {
    id: 'gui.dialog.deleteBlocksError',
    "default": 'Failed to delete %1 block, please delete it manually'
  },
  netIsConnect: {
    id: 'gui.dialog.netIsConnect',
    "default": 'Please check if the network is connected'
  },
  needToUpdate: {
    id: 'gui.dialog.needToUpdate',
    "default": 'Do I need to update the compiler to the latest version: 1%'
  },
  cantUseMpythonInArduinoC: {
    id: 'gui.dialog.cantUseMpythonInArduinoC',
    "default": 'No compiler installed, you can\'t use mpython under Arduino C.If the computer does not have a network, you can download the "Compiler offline plug-in package" on the official website.'
  },
  runHardware: {
    id: 'gui.dialog.runHardware',
    "default": 'Connect the device first to manipulate the hardware'
  },
  sureDelete: {
    id: 'gui.dialog.sureDelete',
    "default": 'Are you sure you want to delete this?'
  },
  notSupportWebGL: {
    id: 'gui.dialog.notSupportWebGL',
    "default": 'There is an error loading the stage, it may not support WebGL,</br> The following is a detailed error message: </br> %1 </br>QQ group contact us: 671877416'
  },
  boardIsnotMPython: {
    id: 'gui.dialog.boardIsnotMPython',
    "default": 'The current connection main control board is not mPython, please connect to mPython'
  },
  swdMicrobitUpload: {
    id: 'gui.dialog.swdMicrobitUpload',
    "default": 'Your computer must use the SWD to burn micro:bit, please run Mind+ with administrator privileges.'
  },
  openPortError: {
    id: 'gui.dialog.openPortError',
    "default": 'open port %1 error: %2'
  },
  pressedA: {
    id: 'gui.dialog.pressedA',
    "default": 'Please press and hold button A, do not release'
  },
  unpressedA: {
    id: 'gui.dialog.unpressedA',
    "default": 'Please unpressed A'
  },
  unsupportProject: {
    id: 'gui.dialog.unsupportProject',
    "default": 'Unsupported item</br> is reloading a blank item'
  },
  openProjectError: {
    id: 'gui.dialog.openProjectError',
    "default": 'Projects in Scratch mode must be opened in scratch mode</br> Please check if the current interface is in scratch mode or arduino mode'
  },
  installCompilerError1: {
    id: 'gui.dialog.installCompilerError1',
    "default": 'The compiler failed to download, you can download the offline installer or try to download again'
  },
  installCompilerOffline: {
    id: 'gui.dialog.installCompilerOffline',
    "default": 'Install Compiler offline'
  },
  installCompilerError2: {
    id: 'gui.dialog.installCompilerError2',
    "default": 'Verification error, you can download the offline installer or try to download again'
  },
  installCompilerError3: {
    id: 'gui.dialog.installCompilerError3',
    "default": 'Installation error, you can download the offline installer or try to download again'
  },
  installCompilerSuccess: {
    id: 'gui.dialog.installCompilerSuccess',
    "default": 'The compiler has been installed, you can use Esp32 under ArduinoC'
  },
  sureAdapter: {
    id: 'gui.dialog.sureAdapter',
    "default": 'The adapter was not found, please confirm whether the adapter is connected'
  },
  checkPort: {
    id: 'gui.dialog.checkPort',
    "default": 'Failed to open the serial port, please check if the serial port is occupied.'
  },
  isSaveProject: {
    id: 'gui.dialog.isSaveProject',
    "default": 'Whether to save the current project'
  },
  save: {
    id: 'gui.dialog.save',
    "default": 'Save'
  },
  notSave: {
    id: 'gui.dialog.notSave',
    "default": 'Not Save'
  },
  cancelSave: {
    id: 'gui.dialog.cancelSave',
    "default": 'Cancel Save'
  },
  saveMPProjectToSb3: {
    id: 'gui.dialog.saveMPProjectToSb3',
    "default": 'The currently selected format is .sb3, only some basic building blocks in real-time mode are saved, do you want to continue saving?'
  },
  changeBoard: {
    id: 'gui.dialog.changeBoard',
    "default": 'Switching board will clear the current program and continue'
  },
  variableIsNull: {
    id: 'gui.dialog.variableIsNull',
    "default": 'Variable name cannot be empty'
  },
  listNameIsNull: {
    id: 'gui.dialog.listNameIsNull',
    "default": 'list name cannot be empty'
  },
  variableIsRepeat: {
    id: 'gui.dialog.variableIsRepeat',
    "default": 'variable names cannot be repeated, please modify'
  },
  pictureAINotNull: {
    id: 'gui.dialog.pictureAINotNull',
    "default": 'cannot be null,a'
  },
  pictureAIInitServer: {
    id: 'gui.dialog.pictureAIInitServer',
    "default": 'please initialize the server first'
  },
  pictureAIInitServerError: {
    id: 'gui.dialog.pictureAIInitServerError',
    "default": 'Error initializing the server, please check the account number and secret key'
  },
  versionPrompt: {
    id: 'gui.dialog.versionPrompt',
    "default": 'current sb3 file version「%1」'
  },
  versionGreater: {
    id: 'gui.dialog.versionGreater',
    "default": 'Sb3 file version is higher than current software version, sb3 file version「%1」'
  },
  enterMpyMode: {
    id: 'gui.dialog.enterMpyMode',
    "default": 'enter micropython mode'
  },
  noModulePrompt: {
    id: 'gui.dialog.noModulePrompt',
    "default": 'There are no small modules under the current classification. See help for details.'
  },
  firstSelectBoard: {
    id: 'gui.dialog.firstSelectBoard',
    "default": 'Please select "Board" or "Kit" first.'
  },
  downloadFileError: {
    id: 'gui.dialog.downloadFileError',
    "default": 'Download file error'
  },
  noSearchModules: {
    id: 'gui.dialog.noSearchModules',
    "default": 'No related modules found, please check the search path'
  },
  networkError: {
    id: 'gui.dialog.networkError',
    "default": 'Network error'
  },
  saveThirdModulesError: {
    id: 'gui.dialog.saveThirdModulesError',
    "default": 'Error saving user library'
  },
  coverUseExForLoadProject: {
    id: 'gui.dialog.coverUseExForLoadProject',
    "default": 'A library with the same name exists in the user library, which has been replaced by the user library in the project'
  },
  isContinueUpdateThirdModule: {
    id: 'gui.dialog.isContinueUpdateThirdModule',
    "default": 'There are currently the same user extension libraries. Continue to update will overwrite the current user library. Do you want to continue?'
  },
  alterFieldsAndCancelRefresh: {
    id: 'gui.dialog.thirdex.alterFieldsAndCancelRefresh',
    "default": 'Modified the field 「%2」 of %1, which needs to be manually import in the extension library. This refresh is canceled'
  },
  parseErrorAndNotRefresh: {
    id: 'gui.dialog.thirdex.parseErrorAndNotRefresh',
    "default": 'Error parsing %1, this refresh will continue, but the content in 「%2」 will not be updated'
  },
  blockAlterAndCancleRefresh: {
    id: 'gui.dialog.thirdex.blockAlterAndCancleRefresh',
    "default": 'The shape of the building block or the type of the input box is modified. Please manually delete the highlighted building block in the programming area, and then refresh it. This refresh is cancelled.'
  },
  blockAlterAndCancleRefresh1: {
    id: 'gui.dialog.thirdex.blockAlterAndCancleRefresh1',
    "default": 'To modify the shape of the block or the input box type, please manually delete the highlighted block in the programming area and check the sprite「%1」before refreshing.'
  },
  blockAlterAndCancleRefresh2: {
    id: 'gui.dialog.thirdex.blockAlterAndCancleRefresh2',
    "default": 'The shape of the block or the type of the input box is modified. Please check the sprite「%1」and refresh it again. This refresh is canceled.'
  },
  filesEmpty: {
    id: 'gui.dialog.thirdex.filesEmpty',
    "default": 'The files field cannot be empty, which may cause related files to be lost. Please check the imported user library files!'
  },
  blockAlterAndCancleLoad: {
    id: 'gui.dialog.thirdex.blockAlterAndCancleLoad',
    "default": 'Modification of the shape of the building block or the type of the input box, please manually delete the highlighted building block in the programming area before loading, and the loading is canceled.'
  },
  blockAlterAndCancleLoad1: {
    id: 'gui.dialog.thirdex.blockAlterAndCancleLoad1',
    "default": 'To modify the shape of the block or the type of the input box, please manually delete the highlighted block in the programming area and check the sprite「%1」before loading, the loading is canceled this time.'
  },
  blockAlterAndCancleLoad2: {
    id: 'gui.dialog.thirdex.blockAlterAndCancleLoad2',
    "default": 'The shape of the block or the input box type is modified. Please check the sprite「%1」and load it again. This loading is canceled.'
  },
  refreshing: {
    id: 'gui.dialog.thirdex.refreshing',
    "default": 'refreshing...'
  },
  refreshSuccess: {
    id: 'gui.dialog.thirdex.refreshSuccess',
    "default": 'refresh success'
  },
  isSaving: {
    id: 'gui.dialog.isSaving',
    "default": 'Saving...'
  },
  mpySb3Prompt: {
    id: 'gui.dialog.mpySb3Prompt',
    "default": '「%1」has updated the micropython mode. If there is any error in the content of the project, you need to manually modify it'
  },
  isExporting: {
    id: 'gui.dialog.isExporting',
    "default": 'Exporting...'
  },
  fieldError: {
    id: 'gui.dialog.translate.fieldError',
    "default": 'The following error fields may cause errors in the display of building blocks'
  },
  startReadFile: {
    id: 'gui.dialog.translate.startReadFile',
    "default": 'Start reading files, please be patient...'
  },
  fileFormatError: {
    id: 'gui.dialog.translate.fileFormatError',
    "default": 'There is no relevant translation file content, the file content format does not match'
  },
  serialDriverInstalling: "gui.dialog.serialDriverInstalling",
  resetDeviceSuccess: "gui.dialog.resetDeviceSuccess",
  resetDeviceFailed: "gui.dialog.resetDeviceFailed",
  exportSuccess: "gui.dialog.exportSuccess",
  exportFailed: "gui.dialog.exportFailed",
  exportCostume: "gui.dialog.exportCostume",
  knownError: "gui.dialog.knownError",
  //已知问题：
  unknownError: "gui.dialog.unknownError",
  //未知问题：
  cancelInstall: "gui.dialog.cancelInstall",
  //取消安装
  cannotFindDriver: "gui.dialog.cannotFindDriver",
  // 没有找到驱动文件，请检查路径:
  programError: "gui.dialog.programError",
  // 程序出错
  pleaseHandleInstall: "gui.dialog.pleaseHandleInstall",
  // 请手动安装工具：
  installSerialDriverError: "gui.dialog.installSerialDriverError",
  // 安装串口驱动出错
  installSerialDriverSuccess: "gui.dialog.installSerialDriverSuccess",
  // 串口驱动安装完成
  hadInstall: "gui.dialog.hadInstall",
  // 已安装
  loadProjectError: "gui.dialog.loadProjectError",
  //加载项目出错
  readFileError: "gui.dialog.readFileError",
  //读取文件出错
  projectIsNotExist: "gui.dialog.projectIsNotExist",
  //打开项目失败，文件不存在
  projectIsDeleted: "gui.dialog.projectIsDeleted",
  //项目已经被删除  
  checkNetwork: "gui.dialog.checkNetwork",
  //当前网络不通，请检查电脑是否能上网
  checkIotNetworkAndParameter: "gui.dialog.checkIotNetworkAndParameter",
  //物联网连接失败，请检查参数是否填写正确
  sameAsCacheDeleteBlock: "gui.dialog.cache.sameAsCacheDeleteBlock",
  //缓存界面有相同的用户库，将会删除相关的积木块，是否继续
  saveAs: "gui.dialog.cache.saveAs",
  //另存为
  exportExtError: "gui.dialog.cache.exportExtError",
  // 导出扩展出错：
  exportExtSuccess: "gui.dialog.cache.exportExtSuccess",
  // 导出扩展成功
  lostVersionKeyWithThird: "gui.dialog.thirdExt.lostVersionKeyWithThird",
  //`缺少version字段，请检查version字段，应该与id字段同级`
  notFoundRelatedFile: "gui.dialog.thirdExt.notFoundRelatedFile",
  //没有找到相关的文件
  requestFileError: "gui.dialog.thirdExt.requestFileError",
  //请求文件出错
  unzipLibrariesFailed: "gui.dialog.thirdExt.unzipLibrariesFailed",
  //解压libraries.zip失败
  pipreqsLostAndFillConfig: "gui.dialog.thirdExt.pipreqsLostAndFillConfig",
  //pipreqs 库未正确安装，自动导出依赖包清单出错。为方便用户使用，请手动在config.json中配置依赖库信息
  exportExtToFolderSuccess: "gui.dialog.thirdExt.exportExtToFolderSuccess",
  //成功导出扩展到目录
  configJsonKeyLost: "gui.dialog.thirdExt.configJsonKeyLost",
  //'config.json中的[KEY]字段不能为空！'
  configJsonKeyLost_ID: "gui.dialog.thirdExt.configJsonKeyLost_ID",
  //config.json中的id是该模块的标识，不能为空！
  configJsonKeyLost_platform: "gui.dialog.thirdExt.configJsonKeyLost_platform",
  //platform定义支持的平台，至少支持一个平台（win,mac,web）！目前只支持win（windowns）平台
  configJsonKeyLost_asset: "gui.dialog.thirdExt.configJsonKeyLost_asset",
  //config.json中的asset定义支持的语言模式，不能为空！
  configJsonError_asset: "gui.dialog.thirdExt.configJsonError_asset",
  //config.json中的asset内容定义错误，至少支持一个语言模式
  configJsonLost_version: "gui.dialog.thirdExt.configJsonLost_version",
  //缺少version字段，请检查version字段，应该与id字段同级
  configJsonLost_asset_mode: "gui.dialog.thirdExt.configJsonLost_asset_mode",
  //config.json中的asset语言模式[MODE]的字段main不能为空！
  configJsonError_mode_board: "gui.dialog.thirdExt.configJsonError_mode_board",
  //语言模式[MODE]的字段board定义支持的主板情况，至少支持一个主板
  microphoneLost: "gui.dialog.stage.microphoneLost",
  //没有听到任何声音，请检查麦克风是否插好哦
  closeMl5Modal: "gui.dialog.ml5.closeMl5Modal",
  //关闭窗口会丢失训练中的数据，请及时保存，是否继续关闭
  restartMl5Train: "gui.dialog.ml5.restartMl5Train",
  //该操作会删除所有分类，确认继续吗?
  ml5DefaultLabel: "gui.dialog.ml5.ml5DefaultLabel",
  //分类1
  getCloudListError: "gui.dialog.account.getCloudListError",
  //获取文件列表出错，是否重新加载
  requestCloudList: "gui.dialog.account.requestCloudList",
  //重新加载
  getPIPListForUpdateError: "gui.dialog.python.getPIPListForUpdateError",
  //获取PIP更新数据出错
  pipHasNoUpdate: "gui.dialog.python.pipHasNoUpdate",
  // 无可用更新
  pipUpdateSucess: "gui.dialog.python.pipUpdateSucess",
  // 成功升级[SUCCESS]个，[FAILED]个失败，分别为[INFO]
  pipUpdateAllSucess: "gui.dialog.python.pipUpdateAllSucess",
  // 升级成功，共[SUCCESS]个
  pipUpdateError: "gui.dialog.python.pipUpdateError",
  // 升级[NAME]失败，详情可在PIP模式页面查看    
  pipInstallError: "gui.dialog.python.pipInstallError",
  // 安装 [NAME] [VERSION]失败，详情可在PIP模式页面查看
  pipUninstallSucess: "gui.dialog.python.pipUninstallSucess",
  // 成功卸载[SUCCESS]个，[FAILED]个失败，分别为[INFO]
  pipUninstallAllSucess: "gui.dialog.python.pipUninstallAllSucess",
  // 卸载成功，共[COUNT]个
  pipUninstallError: "gui.dialog.python.pipUninstallError",
  // 卸载[NAME]失败，详情可在PIP模式页面查看
  rebootSoftForVsEditor: "gui.dialog.python.rebootSoftForVsEditor",
  // 代码编辑器相关功能的翻译需重启后生效
  procedureNameIsRepeated: "gui.dialog.procedure.procedureNameIsRepeated",
  // 函数「[NAME]」已定义，请重新命名`
  procedureNameIsEmpty: "gui.dialog.procedure.procedureNameIsEmpty",
  //函数名称不能为空,
  saveProjectCheck: "gui.dialog.project.saveProjectCheck",
  //二次校验
  trySaveProjectAgain: "gui.dialog.project.trySaveProjectAgain",
  //抱歉，保存的文件解析出错了，请尝试重新保存
  secondInstanceTips: "gui.dialog.software.secondInstanceTips",
  //当前软件设置为不允许多开，如需修改请到 [设置-显示-软件多开] 更新设置
  saveFailed: "gui.dialog.project.saveFailed"
}, (0, _defineProperty2["default"])(_messages, "saveMPProjectToSb3", "gui.dialog.pythonRemote.saveMPProjectToSb3"), (0, _defineProperty2["default"])(_messages, "downloadNow", "gui.dialog.thirdExt.downloadNow"), (0, _defineProperty2["default"])(_messages, "downloadingLib", "gui.dialog.thirdExt.downloadingLib"), (0, _defineProperty2["default"])(_messages, "downloadFailed", "gui.dialog.thirdExt.downloadFailed"), (0, _defineProperty2["default"])(_messages, "detectThirdExtLibrariesInfo", "gui.dialog.thirdExt.detectThirdExtLibrariesInfo"), (0, _defineProperty2["default"])(_messages, "downloadFinishFailed", "gui.dialog.thirdExt.downloadFinishFailed"), (0, _defineProperty2["default"])(_messages, "downloadFinishSuccess", "gui.dialog.thirdExt.downloadFinishSuccess"), (0, _defineProperty2["default"])(_messages, "detectingRemoteLibraries", "gui.dialog.pythonRemote.detectingRemoteLibraries"), (0, _defineProperty2["default"])(_messages, "detectRemoteLibrariesFinish", "gui.dialog.pythonRemote.detectRemoteLibrariesFinish"), (0, _defineProperty2["default"])(_messages, "detectRemoteLibrariesInfo", "gui.dialog.pythonRemote.detectRemoteLibrariesInfo"), (0, _defineProperty2["default"])(_messages, "detectRemotePipError", "gui.dialog.pythonRemote.detectRemotePipError"), (0, _defineProperty2["default"])(_messages, "supportedModesAndMotherboards", "gui.dialog.thirdExt.supportedModesAndMotherboards"), (0, _defineProperty2["default"])(_messages, "offlineArduinoC", "gui.dialog.thirdExt.offlineArduinoC"), (0, _defineProperty2["default"])(_messages, "offlineMicroPython", "gui.dialog.thirdExt.offlineMicroPython"), (0, _defineProperty2["default"])(_messages, "online", "gui.dialog.thirdExt.online"), (0, _defineProperty2["default"])(_messages, "python", "gui.dialog.thirdExt.python"), (0, _defineProperty2["default"])(_messages, "currentModeAndMotherboard", "gui.dialog.thirdExt.currentModeAndMotherboard"), (0, _defineProperty2["default"])(_messages, "currentMode", "gui.dialog.thirdExt.currentMode"), (0, _defineProperty2["default"])(_messages, "loadBlockError", "gui.dialog.loadBlockError"), (0, _defineProperty2["default"])(_messages, "loadBoardError", "gui.dialog.loadBoardError"), _messages);
var _default = messages;
exports["default"] = _default;

//# sourceURL=webpack:///./src/util/custom-dialog.js?
}});
const value=module.exports;Ctor=value.default||value;if(typeof Ctor!=='function')throw new Error('WEB_PACKAGE_EXPORT_NOT_CONSTRUCTOR');loaded=true;}
return new Ctor(runtime,instanceId);},dispose(){disposed=true;Ctor=undefined;}};}
