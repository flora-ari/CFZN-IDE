// Fixed source 0432c57dbb3094bb5b9615b3f8f7c7942dfff40f20de4a20e257e1bd1552cb2c; bootstrap is explicit, never module-import work.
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
},"./node_modules/diff-match-patch/index.js":
/*!************************************************!*\
  !*** ./node_modules/diff-match-patch/index.js ***!
  \************************************************/
/*! no static exports found */function(module,exports){/**
 * Diff Match and Patch
 * Copyright 2018 The diff-match-patch Authors.
 * https://github.com/google/diff-match-patch
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

/**
 * @fileoverview Computes the difference between two texts to create a patch.
 * Applies the patch onto another text, allowing for errors.
 * @author fraser@google.com (Neil Fraser)
 */

/**
 * Class containing the diff, match and patch methods.
 * @constructor
 */
var diff_match_patch = function() {

  // Defaults.
  // Redefine these in your program to override the defaults.

  // Number of seconds to map a diff before giving up (0 for infinity).
  this.Diff_Timeout = 1.0;
  // Cost of an empty edit operation in terms of edit characters.
  this.Diff_EditCost = 4;
  // At what point is no match declared (0.0 = perfection, 1.0 = very loose).
  this.Match_Threshold = 0.5;
  // How far to search for a match (0 = exact location, 1000+ = broad match).
  // A match this many characters away from the expected location will add
  // 1.0 to the score (0.0 is a perfect match).
  this.Match_Distance = 1000;
  // When deleting a large block of text (over ~64 characters), how close do
  // the contents have to be to match the expected contents. (0.0 = perfection,
  // 1.0 = very loose).  Note that Match_Threshold controls how closely the
  // end points of a delete need to match.
  this.Patch_DeleteThreshold = 0.5;
  // Chunk size for context length.
  this.Patch_Margin = 4;

  // The number of bits in an int.
  this.Match_MaxBits = 32;
};


//  DIFF FUNCTIONS


/**
 * The data structure representing a diff is an array of tuples:
 * [[DIFF_DELETE, 'Hello'], [DIFF_INSERT, 'Goodbye'], [DIFF_EQUAL, ' world.']]
 * which means: delete 'Hello', add 'Goodbye' and keep ' world.'
 */
var DIFF_DELETE = -1;
var DIFF_INSERT = 1;
var DIFF_EQUAL = 0;

/**
 * Class representing one diff tuple.
 * ~Attempts to look like a two-element array (which is what this used to be).~
 * Constructor returns an actual two-element array, to allow destructing @JackuB
 * See https://github.com/JackuB/diff-match-patch/issues/14 for details
 * @param {number} op Operation, one of: DIFF_DELETE, DIFF_INSERT, DIFF_EQUAL.
 * @param {string} text Text to be deleted, inserted, or retained.
 * @constructor
 */
diff_match_patch.Diff = function(op, text) {
  return [op, text];
};

/**
 * Find the differences between two texts.  Simplifies the problem by stripping
 * any common prefix or suffix off the texts before diffing.
 * @param {string} text1 Old string to be diffed.
 * @param {string} text2 New string to be diffed.
 * @param {boolean=} opt_checklines Optional speedup flag. If present and false,
 *     then don't run a line-level diff first to identify the changed areas.
 *     Defaults to true, which does a faster, slightly less optimal diff.
 * @param {number=} opt_deadline Optional time when the diff should be complete
 *     by.  Used internally for recursive calls.  Users should set DiffTimeout
 *     instead.
 * @return {!Array.<!diff_match_patch.Diff>} Array of diff tuples.
 */
diff_match_patch.prototype.diff_main = function(text1, text2, opt_checklines,
    opt_deadline) {
  // Set a deadline by which time the diff must be complete.
  if (typeof opt_deadline == 'undefined') {
    if (this.Diff_Timeout <= 0) {
      opt_deadline = Number.MAX_VALUE;
    } else {
      opt_deadline = (new Date).getTime() + this.Diff_Timeout * 1000;
    }
  }
  var deadline = opt_deadline;

  // Check for null inputs.
  if (text1 == null || text2 == null) {
    throw new Error('Null input. (diff_main)');
  }

  // Check for equality (speedup).
  if (text1 == text2) {
    if (text1) {
      return [new diff_match_patch.Diff(DIFF_EQUAL, text1)];
    }
    return [];
  }

  if (typeof opt_checklines == 'undefined') {
    opt_checklines = true;
  }
  var checklines = opt_checklines;

  // Trim off common prefix (speedup).
  var commonlength = this.diff_commonPrefix(text1, text2);
  var commonprefix = text1.substring(0, commonlength);
  text1 = text1.substring(commonlength);
  text2 = text2.substring(commonlength);

  // Trim off common suffix (speedup).
  commonlength = this.diff_commonSuffix(text1, text2);
  var commonsuffix = text1.substring(text1.length - commonlength);
  text1 = text1.substring(0, text1.length - commonlength);
  text2 = text2.substring(0, text2.length - commonlength);

  // Compute the diff on the middle block.
  var diffs = this.diff_compute_(text1, text2, checklines, deadline);

  // Restore the prefix and suffix.
  if (commonprefix) {
    diffs.unshift(new diff_match_patch.Diff(DIFF_EQUAL, commonprefix));
  }
  if (commonsuffix) {
    diffs.push(new diff_match_patch.Diff(DIFF_EQUAL, commonsuffix));
  }
  this.diff_cleanupMerge(diffs);
  return diffs;
};


/**
 * Find the differences between two texts.  Assumes that the texts do not
 * have any common prefix or suffix.
 * @param {string} text1 Old string to be diffed.
 * @param {string} text2 New string to be diffed.
 * @param {boolean} checklines Speedup flag.  If false, then don't run a
 *     line-level diff first to identify the changed areas.
 *     If true, then run a faster, slightly less optimal diff.
 * @param {number} deadline Time when the diff should be complete by.
 * @return {!Array.<!diff_match_patch.Diff>} Array of diff tuples.
 * @private
 */
diff_match_patch.prototype.diff_compute_ = function(text1, text2, checklines,
    deadline) {
  var diffs;

  if (!text1) {
    // Just add some text (speedup).
    return [new diff_match_patch.Diff(DIFF_INSERT, text2)];
  }

  if (!text2) {
    // Just delete some text (speedup).
    return [new diff_match_patch.Diff(DIFF_DELETE, text1)];
  }

  var longtext = text1.length > text2.length ? text1 : text2;
  var shorttext = text1.length > text2.length ? text2 : text1;
  var i = longtext.indexOf(shorttext);
  if (i != -1) {
    // Shorter text is inside the longer text (speedup).
    diffs = [new diff_match_patch.Diff(DIFF_INSERT, longtext.substring(0, i)),
             new diff_match_patch.Diff(DIFF_EQUAL, shorttext),
             new diff_match_patch.Diff(DIFF_INSERT,
                 longtext.substring(i + shorttext.length))];
    // Swap insertions for deletions if diff is reversed.
    if (text1.length > text2.length) {
      diffs[0][0] = diffs[2][0] = DIFF_DELETE;
    }
    return diffs;
  }

  if (shorttext.length == 1) {
    // Single character string.
    // After the previous speedup, the character can't be an equality.
    return [new diff_match_patch.Diff(DIFF_DELETE, text1),
            new diff_match_patch.Diff(DIFF_INSERT, text2)];
  }

  // Check to see if the problem can be split in two.
  var hm = this.diff_halfMatch_(text1, text2);
  if (hm) {
    // A half-match was found, sort out the return data.
    var text1_a = hm[0];
    var text1_b = hm[1];
    var text2_a = hm[2];
    var text2_b = hm[3];
    var mid_common = hm[4];
    // Send both pairs off for separate processing.
    var diffs_a = this.diff_main(text1_a, text2_a, checklines, deadline);
    var diffs_b = this.diff_main(text1_b, text2_b, checklines, deadline);
    // Merge the results.
    return diffs_a.concat([new diff_match_patch.Diff(DIFF_EQUAL, mid_common)],
                          diffs_b);
  }

  if (checklines && text1.length > 100 && text2.length > 100) {
    return this.diff_lineMode_(text1, text2, deadline);
  }

  return this.diff_bisect_(text1, text2, deadline);
};


/**
 * Do a quick line-level diff on both strings, then rediff the parts for
 * greater accuracy.
 * This speedup can produce non-minimal diffs.
 * @param {string} text1 Old string to be diffed.
 * @param {string} text2 New string to be diffed.
 * @param {number} deadline Time when the diff should be complete by.
 * @return {!Array.<!diff_match_patch.Diff>} Array of diff tuples.
 * @private
 */
diff_match_patch.prototype.diff_lineMode_ = function(text1, text2, deadline) {
  // Scan the text on a line-by-line basis first.
  var a = this.diff_linesToChars_(text1, text2);
  text1 = a.chars1;
  text2 = a.chars2;
  var linearray = a.lineArray;

  var diffs = this.diff_main(text1, text2, false, deadline);

  // Convert the diff back to original text.
  this.diff_charsToLines_(diffs, linearray);
  // Eliminate freak matches (e.g. blank lines)
  this.diff_cleanupSemantic(diffs);

  // Rediff any replacement blocks, this time character-by-character.
  // Add a dummy entry at the end.
  diffs.push(new diff_match_patch.Diff(DIFF_EQUAL, ''));
  var pointer = 0;
  var count_delete = 0;
  var count_insert = 0;
  var text_delete = '';
  var text_insert = '';
  while (pointer < diffs.length) {
    switch (diffs[pointer][0]) {
      case DIFF_INSERT:
        count_insert++;
        text_insert += diffs[pointer][1];
        break;
      case DIFF_DELETE:
        count_delete++;
        text_delete += diffs[pointer][1];
        break;
      case DIFF_EQUAL:
        // Upon reaching an equality, check for prior redundancies.
        if (count_delete >= 1 && count_insert >= 1) {
          // Delete the offending records and add the merged ones.
          diffs.splice(pointer - count_delete - count_insert,
                       count_delete + count_insert);
          pointer = pointer - count_delete - count_insert;
          var subDiff =
              this.diff_main(text_delete, text_insert, false, deadline);
          for (var j = subDiff.length - 1; j >= 0; j--) {
            diffs.splice(pointer, 0, subDiff[j]);
          }
          pointer = pointer + subDiff.length;
        }
        count_insert = 0;
        count_delete = 0;
        text_delete = '';
        text_insert = '';
        break;
    }
    pointer++;
  }
  diffs.pop();  // Remove the dummy entry at the end.

  return diffs;
};


/**
 * Find the 'middle snake' of a diff, split the problem in two
 * and return the recursively constructed diff.
 * See Myers 1986 paper: An O(ND) Difference Algorithm and Its Variations.
 * @param {string} text1 Old string to be diffed.
 * @param {string} text2 New string to be diffed.
 * @param {number} deadline Time at which to bail if not yet complete.
 * @return {!Array.<!diff_match_patch.Diff>} Array of diff tuples.
 * @private
 */
diff_match_patch.prototype.diff_bisect_ = function(text1, text2, deadline) {
  // Cache the text lengths to prevent multiple calls.
  var text1_length = text1.length;
  var text2_length = text2.length;
  var max_d = Math.ceil((text1_length + text2_length) / 2);
  var v_offset = max_d;
  var v_length = 2 * max_d;
  var v1 = new Array(v_length);
  var v2 = new Array(v_length);
  // Setting all elements to -1 is faster in Chrome & Firefox than mixing
  // integers and undefined.
  for (var x = 0; x < v_length; x++) {
    v1[x] = -1;
    v2[x] = -1;
  }
  v1[v_offset + 1] = 0;
  v2[v_offset + 1] = 0;
  var delta = text1_length - text2_length;
  // If the total number of characters is odd, then the front path will collide
  // with the reverse path.
  var front = (delta % 2 != 0);
  // Offsets for start and end of k loop.
  // Prevents mapping of space beyond the grid.
  var k1start = 0;
  var k1end = 0;
  var k2start = 0;
  var k2end = 0;
  for (var d = 0; d < max_d; d++) {
    // Bail out if deadline is reached.
    if ((new Date()).getTime() > deadline) {
      break;
    }

    // Walk the front path one step.
    for (var k1 = -d + k1start; k1 <= d - k1end; k1 += 2) {
      var k1_offset = v_offset + k1;
      var x1;
      if (k1 == -d || (k1 != d && v1[k1_offset - 1] < v1[k1_offset + 1])) {
        x1 = v1[k1_offset + 1];
      } else {
        x1 = v1[k1_offset - 1] + 1;
      }
      var y1 = x1 - k1;
      while (x1 < text1_length && y1 < text2_length &&
             text1.charAt(x1) == text2.charAt(y1)) {
        x1++;
        y1++;
      }
      v1[k1_offset] = x1;
      if (x1 > text1_length) {
        // Ran off the right of the graph.
        k1end += 2;
      } else if (y1 > text2_length) {
        // Ran off the bottom of the graph.
        k1start += 2;
      } else if (front) {
        var k2_offset = v_offset + delta - k1;
        if (k2_offset >= 0 && k2_offset < v_length && v2[k2_offset] != -1) {
          // Mirror x2 onto top-left coordinate system.
          var x2 = text1_length - v2[k2_offset];
          if (x1 >= x2) {
            // Overlap detected.
            return this.diff_bisectSplit_(text1, text2, x1, y1, deadline);
          }
        }
      }
    }

    // Walk the reverse path one step.
    for (var k2 = -d + k2start; k2 <= d - k2end; k2 += 2) {
      var k2_offset = v_offset + k2;
      var x2;
      if (k2 == -d || (k2 != d && v2[k2_offset - 1] < v2[k2_offset + 1])) {
        x2 = v2[k2_offset + 1];
      } else {
        x2 = v2[k2_offset - 1] + 1;
      }
      var y2 = x2 - k2;
      while (x2 < text1_length && y2 < text2_length &&
             text1.charAt(text1_length - x2 - 1) ==
             text2.charAt(text2_length - y2 - 1)) {
        x2++;
        y2++;
      }
      v2[k2_offset] = x2;
      if (x2 > text1_length) {
        // Ran off the left of the graph.
        k2end += 2;
      } else if (y2 > text2_length) {
        // Ran off the top of the graph.
        k2start += 2;
      } else if (!front) {
        var k1_offset = v_offset + delta - k2;
        if (k1_offset >= 0 && k1_offset < v_length && v1[k1_offset] != -1) {
          var x1 = v1[k1_offset];
          var y1 = v_offset + x1 - k1_offset;
          // Mirror x2 onto top-left coordinate system.
          x2 = text1_length - x2;
          if (x1 >= x2) {
            // Overlap detected.
            return this.diff_bisectSplit_(text1, text2, x1, y1, deadline);
          }
        }
      }
    }
  }
  // Diff took too long and hit the deadline or
  // number of diffs equals number of characters, no commonality at all.
  return [new diff_match_patch.Diff(DIFF_DELETE, text1),
          new diff_match_patch.Diff(DIFF_INSERT, text2)];
};


/**
 * Given the location of the 'middle snake', split the diff in two parts
 * and recurse.
 * @param {string} text1 Old string to be diffed.
 * @param {string} text2 New string to be diffed.
 * @param {number} x Index of split point in text1.
 * @param {number} y Index of split point in text2.
 * @param {number} deadline Time at which to bail if not yet complete.
 * @return {!Array.<!diff_match_patch.Diff>} Array of diff tuples.
 * @private
 */
diff_match_patch.prototype.diff_bisectSplit_ = function(text1, text2, x, y,
    deadline) {
  var text1a = text1.substring(0, x);
  var text2a = text2.substring(0, y);
  var text1b = text1.substring(x);
  var text2b = text2.substring(y);

  // Compute both diffs serially.
  var diffs = this.diff_main(text1a, text2a, false, deadline);
  var diffsb = this.diff_main(text1b, text2b, false, deadline);

  return diffs.concat(diffsb);
};


/**
 * Split two texts into an array of strings.  Reduce the texts to a string of
 * hashes where each Unicode character represents one line.
 * @param {string} text1 First string.
 * @param {string} text2 Second string.
 * @return {{chars1: string, chars2: string, lineArray: !Array.<string>}}
 *     An object containing the encoded text1, the encoded text2 and
 *     the array of unique strings.
 *     The zeroth element of the array of unique strings is intentionally blank.
 * @private
 */
diff_match_patch.prototype.diff_linesToChars_ = function(text1, text2) {
  var lineArray = [];  // e.g. lineArray[4] == 'Hello\n'
  var lineHash = {};   // e.g. lineHash['Hello\n'] == 4

  // '\x00' is a valid character, but various debuggers don't like it.
  // So we'll insert a junk entry to avoid generating a null character.
  lineArray[0] = '';

  /**
   * Split a text into an array of strings.  Reduce the texts to a string of
   * hashes where each Unicode character represents one line.
   * Modifies linearray and linehash through being a closure.
   * @param {string} text String to encode.
   * @return {string} Encoded string.
   * @private
   */
  function diff_linesToCharsMunge_(text) {
    var chars = '';
    // Walk the text, pulling out a substring for each line.
    // text.split('\n') would would temporarily double our memory footprint.
    // Modifying text would create many large strings to garbage collect.
    var lineStart = 0;
    var lineEnd = -1;
    // Keeping our own length variable is faster than looking it up.
    var lineArrayLength = lineArray.length;
    while (lineEnd < text.length - 1) {
      lineEnd = text.indexOf('\n', lineStart);
      if (lineEnd == -1) {
        lineEnd = text.length - 1;
      }
      var line = text.substring(lineStart, lineEnd + 1);

      if (lineHash.hasOwnProperty ? lineHash.hasOwnProperty(line) :
          (lineHash[line] !== undefined)) {
        chars += String.fromCharCode(lineHash[line]);
      } else {
        if (lineArrayLength == maxLines) {
          // Bail out at 65535 because
          // String.fromCharCode(65536) == String.fromCharCode(0)
          line = text.substring(lineStart);
          lineEnd = text.length;
        }
        chars += String.fromCharCode(lineArrayLength);
        lineHash[line] = lineArrayLength;
        lineArray[lineArrayLength++] = line;
      }
      lineStart = lineEnd + 1;
    }
    return chars;
  }
  // Allocate 2/3rds of the space for text1, the rest for text2.
  var maxLines = 40000;
  var chars1 = diff_linesToCharsMunge_(text1);
  maxLines = 65535;
  var chars2 = diff_linesToCharsMunge_(text2);
  return {chars1: chars1, chars2: chars2, lineArray: lineArray};
};


/**
 * Rehydrate the text in a diff from a string of line hashes to real lines of
 * text.
 * @param {!Array.<!diff_match_patch.Diff>} diffs Array of diff tuples.
 * @param {!Array.<string>} lineArray Array of unique strings.
 * @private
 */
diff_match_patch.prototype.diff_charsToLines_ = function(diffs, lineArray) {
  for (var i = 0; i < diffs.length; i++) {
    var chars = diffs[i][1];
    var text = [];
    for (var j = 0; j < chars.length; j++) {
      text[j] = lineArray[chars.charCodeAt(j)];
    }
    diffs[i][1] = text.join('');
  }
};


/**
 * Determine the common prefix of two strings.
 * @param {string} text1 First string.
 * @param {string} text2 Second string.
 * @return {number} The number of characters common to the start of each
 *     string.
 */
diff_match_patch.prototype.diff_commonPrefix = function(text1, text2) {
  // Quick check for common null cases.
  if (!text1 || !text2 || text1.charAt(0) != text2.charAt(0)) {
    return 0;
  }
  // Binary search.
  // Performance analysis: https://neil.fraser.name/news/2007/10/09/
  var pointermin = 0;
  var pointermax = Math.min(text1.length, text2.length);
  var pointermid = pointermax;
  var pointerstart = 0;
  while (pointermin < pointermid) {
    if (text1.substring(pointerstart, pointermid) ==
        text2.substring(pointerstart, pointermid)) {
      pointermin = pointermid;
      pointerstart = pointermin;
    } else {
      pointermax = pointermid;
    }
    pointermid = Math.floor((pointermax - pointermin) / 2 + pointermin);
  }
  return pointermid;
};


/**
 * Determine the common suffix of two strings.
 * @param {string} text1 First string.
 * @param {string} text2 Second string.
 * @return {number} The number of characters common to the end of each string.
 */
diff_match_patch.prototype.diff_commonSuffix = function(text1, text2) {
  // Quick check for common null cases.
  if (!text1 || !text2 ||
      text1.charAt(text1.length - 1) != text2.charAt(text2.length - 1)) {
    return 0;
  }
  // Binary search.
  // Performance analysis: https://neil.fraser.name/news/2007/10/09/
  var pointermin = 0;
  var pointermax = Math.min(text1.length, text2.length);
  var pointermid = pointermax;
  var pointerend = 0;
  while (pointermin < pointermid) {
    if (text1.substring(text1.length - pointermid, text1.length - pointerend) ==
        text2.substring(text2.length - pointermid, text2.length - pointerend)) {
      pointermin = pointermid;
      pointerend = pointermin;
    } else {
      pointermax = pointermid;
    }
    pointermid = Math.floor((pointermax - pointermin) / 2 + pointermin);
  }
  return pointermid;
};


/**
 * Determine if the suffix of one string is the prefix of another.
 * @param {string} text1 First string.
 * @param {string} text2 Second string.
 * @return {number} The number of characters common to the end of the first
 *     string and the start of the second string.
 * @private
 */
diff_match_patch.prototype.diff_commonOverlap_ = function(text1, text2) {
  // Cache the text lengths to prevent multiple calls.
  var text1_length = text1.length;
  var text2_length = text2.length;
  // Eliminate the null case.
  if (text1_length == 0 || text2_length == 0) {
    return 0;
  }
  // Truncate the longer string.
  if (text1_length > text2_length) {
    text1 = text1.substring(text1_length - text2_length);
  } else if (text1_length < text2_length) {
    text2 = text2.substring(0, text1_length);
  }
  var text_length = Math.min(text1_length, text2_length);
  // Quick check for the worst case.
  if (text1 == text2) {
    return text_length;
  }

  // Start by looking for a single character match
  // and increase length until no match is found.
  // Performance analysis: https://neil.fraser.name/news/2010/11/04/
  var best = 0;
  var length = 1;
  while (true) {
    var pattern = text1.substring(text_length - length);
    var found = text2.indexOf(pattern);
    if (found == -1) {
      return best;
    }
    length += found;
    if (found == 0 || text1.substring(text_length - length) ==
        text2.substring(0, length)) {
      best = length;
      length++;
    }
  }
};


/**
 * Do the two texts share a substring which is at least half the length of the
 * longer text?
 * This speedup can produce non-minimal diffs.
 * @param {string} text1 First string.
 * @param {string} text2 Second string.
 * @return {Array.<string>} Five element Array, containing the prefix of
 *     text1, the suffix of text1, the prefix of text2, the suffix of
 *     text2 and the common middle.  Or null if there was no match.
 * @private
 */
diff_match_patch.prototype.diff_halfMatch_ = function(text1, text2) {
  if (this.Diff_Timeout <= 0) {
    // Don't risk returning a non-optimal diff if we have unlimited time.
    return null;
  }
  var longtext = text1.length > text2.length ? text1 : text2;
  var shorttext = text1.length > text2.length ? text2 : text1;
  if (longtext.length < 4 || shorttext.length * 2 < longtext.length) {
    return null;  // Pointless.
  }
  var dmp = this;  // 'this' becomes 'window' in a closure.

  /**
   * Does a substring of shorttext exist within longtext such that the substring
   * is at least half the length of longtext?
   * Closure, but does not reference any external variables.
   * @param {string} longtext Longer string.
   * @param {string} shorttext Shorter string.
   * @param {number} i Start index of quarter length substring within longtext.
   * @return {Array.<string>} Five element Array, containing the prefix of
   *     longtext, the suffix of longtext, the prefix of shorttext, the suffix
   *     of shorttext and the common middle.  Or null if there was no match.
   * @private
   */
  function diff_halfMatchI_(longtext, shorttext, i) {
    // Start with a 1/4 length substring at position i as a seed.
    var seed = longtext.substring(i, i + Math.floor(longtext.length / 4));
    var j = -1;
    var best_common = '';
    var best_longtext_a, best_longtext_b, best_shorttext_a, best_shorttext_b;
    while ((j = shorttext.indexOf(seed, j + 1)) != -1) {
      var prefixLength = dmp.diff_commonPrefix(longtext.substring(i),
                                               shorttext.substring(j));
      var suffixLength = dmp.diff_commonSuffix(longtext.substring(0, i),
                                               shorttext.substring(0, j));
      if (best_common.length < suffixLength + prefixLength) {
        best_common = shorttext.substring(j - suffixLength, j) +
            shorttext.substring(j, j + prefixLength);
        best_longtext_a = longtext.substring(0, i - suffixLength);
        best_longtext_b = longtext.substring(i + prefixLength);
        best_shorttext_a = shorttext.substring(0, j - suffixLength);
        best_shorttext_b = shorttext.substring(j + prefixLength);
      }
    }
    if (best_common.length * 2 >= longtext.length) {
      return [best_longtext_a, best_longtext_b,
              best_shorttext_a, best_shorttext_b, best_common];
    } else {
      return null;
    }
  }

  // First check if the second quarter is the seed for a half-match.
  var hm1 = diff_halfMatchI_(longtext, shorttext,
                             Math.ceil(longtext.length / 4));
  // Check again based on the third quarter.
  var hm2 = diff_halfMatchI_(longtext, shorttext,
                             Math.ceil(longtext.length / 2));
  var hm;
  if (!hm1 && !hm2) {
    return null;
  } else if (!hm2) {
    hm = hm1;
  } else if (!hm1) {
    hm = hm2;
  } else {
    // Both matched.  Select the longest.
    hm = hm1[4].length > hm2[4].length ? hm1 : hm2;
  }

  // A half-match was found, sort out the return data.
  var text1_a, text1_b, text2_a, text2_b;
  if (text1.length > text2.length) {
    text1_a = hm[0];
    text1_b = hm[1];
    text2_a = hm[2];
    text2_b = hm[3];
  } else {
    text2_a = hm[0];
    text2_b = hm[1];
    text1_a = hm[2];
    text1_b = hm[3];
  }
  var mid_common = hm[4];
  return [text1_a, text1_b, text2_a, text2_b, mid_common];
};


/**
 * Reduce the number of edits by eliminating semantically trivial equalities.
 * @param {!Array.<!diff_match_patch.Diff>} diffs Array of diff tuples.
 */
diff_match_patch.prototype.diff_cleanupSemantic = function(diffs) {
  var changes = false;
  var equalities = [];  // Stack of indices where equalities are found.
  var equalitiesLength = 0;  // Keeping our own length var is faster in JS.
  /** @type {?string} */
  var lastEquality = null;
  // Always equal to diffs[equalities[equalitiesLength - 1]][1]
  var pointer = 0;  // Index of current position.
  // Number of characters that changed prior to the equality.
  var length_insertions1 = 0;
  var length_deletions1 = 0;
  // Number of characters that changed after the equality.
  var length_insertions2 = 0;
  var length_deletions2 = 0;
  while (pointer < diffs.length) {
    if (diffs[pointer][0] == DIFF_EQUAL) {  // Equality found.
      equalities[equalitiesLength++] = pointer;
      length_insertions1 = length_insertions2;
      length_deletions1 = length_deletions2;
      length_insertions2 = 0;
      length_deletions2 = 0;
      lastEquality = diffs[pointer][1];
    } else {  // An insertion or deletion.
      if (diffs[pointer][0] == DIFF_INSERT) {
        length_insertions2 += diffs[pointer][1].length;
      } else {
        length_deletions2 += diffs[pointer][1].length;
      }
      // Eliminate an equality that is smaller or equal to the edits on both
      // sides of it.
      if (lastEquality && (lastEquality.length <=
          Math.max(length_insertions1, length_deletions1)) &&
          (lastEquality.length <= Math.max(length_insertions2,
                                           length_deletions2))) {
        // Duplicate record.
        diffs.splice(equalities[equalitiesLength - 1], 0,
                     new diff_match_patch.Diff(DIFF_DELETE, lastEquality));
        // Change second copy to insert.
        diffs[equalities[equalitiesLength - 1] + 1][0] = DIFF_INSERT;
        // Throw away the equality we just deleted.
        equalitiesLength--;
        // Throw away the previous equality (it needs to be reevaluated).
        equalitiesLength--;
        pointer = equalitiesLength > 0 ? equalities[equalitiesLength - 1] : -1;
        length_insertions1 = 0;  // Reset the counters.
        length_deletions1 = 0;
        length_insertions2 = 0;
        length_deletions2 = 0;
        lastEquality = null;
        changes = true;
      }
    }
    pointer++;
  }

  // Normalize the diff.
  if (changes) {
    this.diff_cleanupMerge(diffs);
  }
  this.diff_cleanupSemanticLossless(diffs);

  // Find any overlaps between deletions and insertions.
  // e.g: <del>abcxxx</del><ins>xxxdef</ins>
  //   -> <del>abc</del>xxx<ins>def</ins>
  // e.g: <del>xxxabc</del><ins>defxxx</ins>
  //   -> <ins>def</ins>xxx<del>abc</del>
  // Only extract an overlap if it is as big as the edit ahead or behind it.
  pointer = 1;
  while (pointer < diffs.length) {
    if (diffs[pointer - 1][0] == DIFF_DELETE &&
        diffs[pointer][0] == DIFF_INSERT) {
      var deletion = diffs[pointer - 1][1];
      var insertion = diffs[pointer][1];
      var overlap_length1 = this.diff_commonOverlap_(deletion, insertion);
      var overlap_length2 = this.diff_commonOverlap_(insertion, deletion);
      if (overlap_length1 >= overlap_length2) {
        if (overlap_length1 >= deletion.length / 2 ||
            overlap_length1 >= insertion.length / 2) {
          // Overlap found.  Insert an equality and trim the surrounding edits.
          diffs.splice(pointer, 0, new diff_match_patch.Diff(DIFF_EQUAL,
              insertion.substring(0, overlap_length1)));
          diffs[pointer - 1][1] =
              deletion.substring(0, deletion.length - overlap_length1);
          diffs[pointer + 1][1] = insertion.substring(overlap_length1);
          pointer++;
        }
      } else {
        if (overlap_length2 >= deletion.length / 2 ||
            overlap_length2 >= insertion.length / 2) {
          // Reverse overlap found.
          // Insert an equality and swap and trim the surrounding edits.
          diffs.splice(pointer, 0, new diff_match_patch.Diff(DIFF_EQUAL,
              deletion.substring(0, overlap_length2)));
          diffs[pointer - 1][0] = DIFF_INSERT;
          diffs[pointer - 1][1] =
              insertion.substring(0, insertion.length - overlap_length2);
          diffs[pointer + 1][0] = DIFF_DELETE;
          diffs[pointer + 1][1] =
              deletion.substring(overlap_length2);
          pointer++;
        }
      }
      pointer++;
    }
    pointer++;
  }
};


/**
 * Look for single edits surrounded on both sides by equalities
 * which can be shifted sideways to align the edit to a word boundary.
 * e.g: The c<ins>at c</ins>ame. -> The <ins>cat </ins>came.
 * @param {!Array.<!diff_match_patch.Diff>} diffs Array of diff tuples.
 */
diff_match_patch.prototype.diff_cleanupSemanticLossless = function(diffs) {
  /**
   * Given two strings, compute a score representing whether the internal
   * boundary falls on logical boundaries.
   * Scores range from 6 (best) to 0 (worst).
   * Closure, but does not reference any external variables.
   * @param {string} one First string.
   * @param {string} two Second string.
   * @return {number} The score.
   * @private
   */
  function diff_cleanupSemanticScore_(one, two) {
    if (!one || !two) {
      // Edges are the best.
      return 6;
    }

    // Each port of this function behaves slightly differently due to
    // subtle differences in each language's definition of things like
    // 'whitespace'.  Since this function's purpose is largely cosmetic,
    // the choice has been made to use each language's native features
    // rather than force total conformity.
    var char1 = one.charAt(one.length - 1);
    var char2 = two.charAt(0);
    var nonAlphaNumeric1 = char1.match(diff_match_patch.nonAlphaNumericRegex_);
    var nonAlphaNumeric2 = char2.match(diff_match_patch.nonAlphaNumericRegex_);
    var whitespace1 = nonAlphaNumeric1 &&
        char1.match(diff_match_patch.whitespaceRegex_);
    var whitespace2 = nonAlphaNumeric2 &&
        char2.match(diff_match_patch.whitespaceRegex_);
    var lineBreak1 = whitespace1 &&
        char1.match(diff_match_patch.linebreakRegex_);
    var lineBreak2 = whitespace2 &&
        char2.match(diff_match_patch.linebreakRegex_);
    var blankLine1 = lineBreak1 &&
        one.match(diff_match_patch.blanklineEndRegex_);
    var blankLine2 = lineBreak2 &&
        two.match(diff_match_patch.blanklineStartRegex_);

    if (blankLine1 || blankLine2) {
      // Five points for blank lines.
      return 5;
    } else if (lineBreak1 || lineBreak2) {
      // Four points for line breaks.
      return 4;
    } else if (nonAlphaNumeric1 && !whitespace1 && whitespace2) {
      // Three points for end of sentences.
      return 3;
    } else if (whitespace1 || whitespace2) {
      // Two points for whitespace.
      return 2;
    } else if (nonAlphaNumeric1 || nonAlphaNumeric2) {
      // One point for non-alphanumeric.
      return 1;
    }
    return 0;
  }

  var pointer = 1;
  // Intentionally ignore the first and last element (don't need checking).
  while (pointer < diffs.length - 1) {
    if (diffs[pointer - 1][0] == DIFF_EQUAL &&
        diffs[pointer + 1][0] == DIFF_EQUAL) {
      // This is a single edit surrounded by equalities.
      var equality1 = diffs[pointer - 1][1];
      var edit = diffs[pointer][1];
      var equality2 = diffs[pointer + 1][1];

      // First, shift the edit as far left as possible.
      var commonOffset = this.diff_commonSuffix(equality1, edit);
      if (commonOffset) {
        var commonString = edit.substring(edit.length - commonOffset);
        equality1 = equality1.substring(0, equality1.length - commonOffset);
        edit = commonString + edit.substring(0, edit.length - commonOffset);
        equality2 = commonString + equality2;
      }

      // Second, step character by character right, looking for the best fit.
      var bestEquality1 = equality1;
      var bestEdit = edit;
      var bestEquality2 = equality2;
      var bestScore = diff_cleanupSemanticScore_(equality1, edit) +
          diff_cleanupSemanticScore_(edit, equality2);
      while (edit.charAt(0) === equality2.charAt(0)) {
        equality1 += edit.charAt(0);
        edit = edit.substring(1) + equality2.charAt(0);
        equality2 = equality2.substring(1);
        var score = diff_cleanupSemanticScore_(equality1, edit) +
            diff_cleanupSemanticScore_(edit, equality2);
        // The >= encourages trailing rather than leading whitespace on edits.
        if (score >= bestScore) {
          bestScore = score;
          bestEquality1 = equality1;
          bestEdit = edit;
          bestEquality2 = equality2;
        }
      }

      if (diffs[pointer - 1][1] != bestEquality1) {
        // We have an improvement, save it back to the diff.
        if (bestEquality1) {
          diffs[pointer - 1][1] = bestEquality1;
        } else {
          diffs.splice(pointer - 1, 1);
          pointer--;
        }
        diffs[pointer][1] = bestEdit;
        if (bestEquality2) {
          diffs[pointer + 1][1] = bestEquality2;
        } else {
          diffs.splice(pointer + 1, 1);
          pointer--;
        }
      }
    }
    pointer++;
  }
};

// Define some regex patterns for matching boundaries.
diff_match_patch.nonAlphaNumericRegex_ = /[^a-zA-Z0-9]/;
diff_match_patch.whitespaceRegex_ = /\s/;
diff_match_patch.linebreakRegex_ = /[\r\n]/;
diff_match_patch.blanklineEndRegex_ = /\n\r?\n$/;
diff_match_patch.blanklineStartRegex_ = /^\r?\n\r?\n/;

/**
 * Reduce the number of edits by eliminating operationally trivial equalities.
 * @param {!Array.<!diff_match_patch.Diff>} diffs Array of diff tuples.
 */
diff_match_patch.prototype.diff_cleanupEfficiency = function(diffs) {
  var changes = false;
  var equalities = [];  // Stack of indices where equalities are found.
  var equalitiesLength = 0;  // Keeping our own length var is faster in JS.
  /** @type {?string} */
  var lastEquality = null;
  // Always equal to diffs[equalities[equalitiesLength - 1]][1]
  var pointer = 0;  // Index of current position.
  // Is there an insertion operation before the last equality.
  var pre_ins = false;
  // Is there a deletion operation before the last equality.
  var pre_del = false;
  // Is there an insertion operation after the last equality.
  var post_ins = false;
  // Is there a deletion operation after the last equality.
  var post_del = false;
  while (pointer < diffs.length) {
    if (diffs[pointer][0] == DIFF_EQUAL) {  // Equality found.
      if (diffs[pointer][1].length < this.Diff_EditCost &&
          (post_ins || post_del)) {
        // Candidate found.
        equalities[equalitiesLength++] = pointer;
        pre_ins = post_ins;
        pre_del = post_del;
        lastEquality = diffs[pointer][1];
      } else {
        // Not a candidate, and can never become one.
        equalitiesLength = 0;
        lastEquality = null;
      }
      post_ins = post_del = false;
    } else {  // An insertion or deletion.
      if (diffs[pointer][0] == DIFF_DELETE) {
        post_del = true;
      } else {
        post_ins = true;
      }
      /*
       * Five types to be split:
       * <ins>A</ins><del>B</del>XY<ins>C</ins><del>D</del>
       * <ins>A</ins>X<ins>C</ins><del>D</del>
       * <ins>A</ins><del>B</del>X<ins>C</ins>
       * <ins>A</del>X<ins>C</ins><del>D</del>
       * <ins>A</ins><del>B</del>X<del>C</del>
       */
      if (lastEquality && ((pre_ins && pre_del && post_ins && post_del) ||
                           ((lastEquality.length < this.Diff_EditCost / 2) &&
                            (pre_ins + pre_del + post_ins + post_del) == 3))) {
        // Duplicate record.
        diffs.splice(equalities[equalitiesLength - 1], 0,
                     new diff_match_patch.Diff(DIFF_DELETE, lastEquality));
        // Change second copy to insert.
        diffs[equalities[equalitiesLength - 1] + 1][0] = DIFF_INSERT;
        equalitiesLength--;  // Throw away the equality we just deleted;
        lastEquality = null;
        if (pre_ins && pre_del) {
          // No changes made which could affect previous entry, keep going.
          post_ins = post_del = true;
          equalitiesLength = 0;
        } else {
          equalitiesLength--;  // Throw away the previous equality.
          pointer = equalitiesLength > 0 ?
              equalities[equalitiesLength - 1] : -1;
          post_ins = post_del = false;
        }
        changes = true;
      }
    }
    pointer++;
  }

  if (changes) {
    this.diff_cleanupMerge(diffs);
  }
};


/**
 * Reorder and merge like edit sections.  Merge equalities.
 * Any edit section can move as long as it doesn't cross an equality.
 * @param {!Array.<!diff_match_patch.Diff>} diffs Array of diff tuples.
 */
diff_match_patch.prototype.diff_cleanupMerge = function(diffs) {
  // Add a dummy entry at the end.
  diffs.push(new diff_match_patch.Diff(DIFF_EQUAL, ''));
  var pointer = 0;
  var count_delete = 0;
  var count_insert = 0;
  var text_delete = '';
  var text_insert = '';
  var commonlength;
  while (pointer < diffs.length) {
    switch (diffs[pointer][0]) {
      case DIFF_INSERT:
        count_insert++;
        text_insert += diffs[pointer][1];
        pointer++;
        break;
      case DIFF_DELETE:
        count_delete++;
        text_delete += diffs[pointer][1];
        pointer++;
        break;
      case DIFF_EQUAL:
        // Upon reaching an equality, check for prior redundancies.
        if (count_delete + count_insert > 1) {
          if (count_delete !== 0 && count_insert !== 0) {
            // Factor out any common prefixies.
            commonlength = this.diff_commonPrefix(text_insert, text_delete);
            if (commonlength !== 0) {
              if ((pointer - count_delete - count_insert) > 0 &&
                  diffs[pointer - count_delete - count_insert - 1][0] ==
                  DIFF_EQUAL) {
                diffs[pointer - count_delete - count_insert - 1][1] +=
                    text_insert.substring(0, commonlength);
              } else {
                diffs.splice(0, 0, new diff_match_patch.Diff(DIFF_EQUAL,
                    text_insert.substring(0, commonlength)));
                pointer++;
              }
              text_insert = text_insert.substring(commonlength);
              text_delete = text_delete.substring(commonlength);
            }
            // Factor out any common suffixies.
            commonlength = this.diff_commonSuffix(text_insert, text_delete);
            if (commonlength !== 0) {
              diffs[pointer][1] = text_insert.substring(text_insert.length -
                  commonlength) + diffs[pointer][1];
              text_insert = text_insert.substring(0, text_insert.length -
                  commonlength);
              text_delete = text_delete.substring(0, text_delete.length -
                  commonlength);
            }
          }
          // Delete the offending records and add the merged ones.
          pointer -= count_delete + count_insert;
          diffs.splice(pointer, count_delete + count_insert);
          if (text_delete.length) {
            diffs.splice(pointer, 0,
                new diff_match_patch.Diff(DIFF_DELETE, text_delete));
            pointer++;
          }
          if (text_insert.length) {
            diffs.splice(pointer, 0,
                new diff_match_patch.Diff(DIFF_INSERT, text_insert));
            pointer++;
          }
          pointer++;
        } else if (pointer !== 0 && diffs[pointer - 1][0] == DIFF_EQUAL) {
          // Merge this equality with the previous one.
          diffs[pointer - 1][1] += diffs[pointer][1];
          diffs.splice(pointer, 1);
        } else {
          pointer++;
        }
        count_insert = 0;
        count_delete = 0;
        text_delete = '';
        text_insert = '';
        break;
    }
  }
  if (diffs[diffs.length - 1][1] === '') {
    diffs.pop();  // Remove the dummy entry at the end.
  }

  // Second pass: look for single edits surrounded on both sides by equalities
  // which can be shifted sideways to eliminate an equality.
  // e.g: A<ins>BA</ins>C -> <ins>AB</ins>AC
  var changes = false;
  pointer = 1;
  // Intentionally ignore the first and last element (don't need checking).
  while (pointer < diffs.length - 1) {
    if (diffs[pointer - 1][0] == DIFF_EQUAL &&
        diffs[pointer + 1][0] == DIFF_EQUAL) {
      // This is a single edit surrounded by equalities.
      if (diffs[pointer][1].substring(diffs[pointer][1].length -
          diffs[pointer - 1][1].length) == diffs[pointer - 1][1]) {
        // Shift the edit over the previous equality.
        diffs[pointer][1] = diffs[pointer - 1][1] +
            diffs[pointer][1].substring(0, diffs[pointer][1].length -
                                        diffs[pointer - 1][1].length);
        diffs[pointer + 1][1] = diffs[pointer - 1][1] + diffs[pointer + 1][1];
        diffs.splice(pointer - 1, 1);
        changes = true;
      } else if (diffs[pointer][1].substring(0, diffs[pointer + 1][1].length) ==
          diffs[pointer + 1][1]) {
        // Shift the edit over the next equality.
        diffs[pointer - 1][1] += diffs[pointer + 1][1];
        diffs[pointer][1] =
            diffs[pointer][1].substring(diffs[pointer + 1][1].length) +
            diffs[pointer + 1][1];
        diffs.splice(pointer + 1, 1);
        changes = true;
      }
    }
    pointer++;
  }
  // If shifts were made, the diff needs reordering and another shift sweep.
  if (changes) {
    this.diff_cleanupMerge(diffs);
  }
};


/**
 * loc is a location in text1, compute and return the equivalent location in
 * text2.
 * e.g. 'The cat' vs 'The big cat', 1->1, 5->8
 * @param {!Array.<!diff_match_patch.Diff>} diffs Array of diff tuples.
 * @param {number} loc Location within text1.
 * @return {number} Location within text2.
 */
diff_match_patch.prototype.diff_xIndex = function(diffs, loc) {
  var chars1 = 0;
  var chars2 = 0;
  var last_chars1 = 0;
  var last_chars2 = 0;
  var x;
  for (x = 0; x < diffs.length; x++) {
    if (diffs[x][0] !== DIFF_INSERT) {  // Equality or deletion.
      chars1 += diffs[x][1].length;
    }
    if (diffs[x][0] !== DIFF_DELETE) {  // Equality or insertion.
      chars2 += diffs[x][1].length;
    }
    if (chars1 > loc) {  // Overshot the location.
      break;
    }
    last_chars1 = chars1;
    last_chars2 = chars2;
  }
  // Was the location was deleted?
  if (diffs.length != x && diffs[x][0] === DIFF_DELETE) {
    return last_chars2;
  }
  // Add the remaining character length.
  return last_chars2 + (loc - last_chars1);
};


/**
 * Convert a diff array into a pretty HTML report.
 * @param {!Array.<!diff_match_patch.Diff>} diffs Array of diff tuples.
 * @return {string} HTML representation.
 */
diff_match_patch.prototype.diff_prettyHtml = function(diffs) {
  var html = [];
  var pattern_amp = /&/g;
  var pattern_lt = /</g;
  var pattern_gt = />/g;
  var pattern_para = /\n/g;
  for (var x = 0; x < diffs.length; x++) {
    var op = diffs[x][0];    // Operation (insert, delete, equal)
    var data = diffs[x][1];  // Text of change.
    var text = data.replace(pattern_amp, '&amp;').replace(pattern_lt, '&lt;')
        .replace(pattern_gt, '&gt;').replace(pattern_para, '&para;<br>');
    switch (op) {
      case DIFF_INSERT:
        html[x] = '<ins style="background:#e6ffe6;">' + text + '</ins>';
        break;
      case DIFF_DELETE:
        html[x] = '<del style="background:#ffe6e6;">' + text + '</del>';
        break;
      case DIFF_EQUAL:
        html[x] = '<span>' + text + '</span>';
        break;
    }
  }
  return html.join('');
};


/**
 * Compute and return the source text (all equalities and deletions).
 * @param {!Array.<!diff_match_patch.Diff>} diffs Array of diff tuples.
 * @return {string} Source text.
 */
diff_match_patch.prototype.diff_text1 = function(diffs) {
  var text = [];
  for (var x = 0; x < diffs.length; x++) {
    if (diffs[x][0] !== DIFF_INSERT) {
      text[x] = diffs[x][1];
    }
  }
  return text.join('');
};


/**
 * Compute and return the destination text (all equalities and insertions).
 * @param {!Array.<!diff_match_patch.Diff>} diffs Array of diff tuples.
 * @return {string} Destination text.
 */
diff_match_patch.prototype.diff_text2 = function(diffs) {
  var text = [];
  for (var x = 0; x < diffs.length; x++) {
    if (diffs[x][0] !== DIFF_DELETE) {
      text[x] = diffs[x][1];
    }
  }
  return text.join('');
};


/**
 * Compute the Levenshtein distance; the number of inserted, deleted or
 * substituted characters.
 * @param {!Array.<!diff_match_patch.Diff>} diffs Array of diff tuples.
 * @return {number} Number of changes.
 */
diff_match_patch.prototype.diff_levenshtein = function(diffs) {
  var levenshtein = 0;
  var insertions = 0;
  var deletions = 0;
  for (var x = 0; x < diffs.length; x++) {
    var op = diffs[x][0];
    var data = diffs[x][1];
    switch (op) {
      case DIFF_INSERT:
        insertions += data.length;
        break;
      case DIFF_DELETE:
        deletions += data.length;
        break;
      case DIFF_EQUAL:
        // A deletion and an insertion is one substitution.
        levenshtein += Math.max(insertions, deletions);
        insertions = 0;
        deletions = 0;
        break;
    }
  }
  levenshtein += Math.max(insertions, deletions);
  return levenshtein;
};


/**
 * Crush the diff into an encoded string which describes the operations
 * required to transform text1 into text2.
 * E.g. =3\t-2\t+ing  -> Keep 3 chars, delete 2 chars, insert 'ing'.
 * Operations are tab-separated.  Inserted text is escaped using %xx notation.
 * @param {!Array.<!diff_match_patch.Diff>} diffs Array of diff tuples.
 * @return {string} Delta text.
 */
diff_match_patch.prototype.diff_toDelta = function(diffs) {
  var text = [];
  for (var x = 0; x < diffs.length; x++) {
    switch (diffs[x][0]) {
      case DIFF_INSERT:
        text[x] = '+' + encodeURI(diffs[x][1]);
        break;
      case DIFF_DELETE:
        text[x] = '-' + diffs[x][1].length;
        break;
      case DIFF_EQUAL:
        text[x] = '=' + diffs[x][1].length;
        break;
    }
  }
  return text.join('\t').replace(/%20/g, ' ');
};


/**
 * Given the original text1, and an encoded string which describes the
 * operations required to transform text1 into text2, compute the full diff.
 * @param {string} text1 Source string for the diff.
 * @param {string} delta Delta text.
 * @return {!Array.<!diff_match_patch.Diff>} Array of diff tuples.
 * @throws {!Error} If invalid input.
 */
diff_match_patch.prototype.diff_fromDelta = function(text1, delta) {
  var diffs = [];
  var diffsLength = 0;  // Keeping our own length var is faster in JS.
  var pointer = 0;  // Cursor in text1
  var tokens = delta.split(/\t/g);
  for (var x = 0; x < tokens.length; x++) {
    // Each token begins with a one character parameter which specifies the
    // operation of this token (delete, insert, equality).
    var param = tokens[x].substring(1);
    switch (tokens[x].charAt(0)) {
      case '+':
        try {
          diffs[diffsLength++] =
              new diff_match_patch.Diff(DIFF_INSERT, decodeURI(param));
        } catch (ex) {
          // Malformed URI sequence.
          throw new Error('Illegal escape in diff_fromDelta: ' + param);
        }
        break;
      case '-':
        // Fall through.
      case '=':
        var n = parseInt(param, 10);
        if (isNaN(n) || n < 0) {
          throw new Error('Invalid number in diff_fromDelta: ' + param);
        }
        var text = text1.substring(pointer, pointer += n);
        if (tokens[x].charAt(0) == '=') {
          diffs[diffsLength++] = new diff_match_patch.Diff(DIFF_EQUAL, text);
        } else {
          diffs[diffsLength++] = new diff_match_patch.Diff(DIFF_DELETE, text);
        }
        break;
      default:
        // Blank tokens are ok (from a trailing \t).
        // Anything else is an error.
        if (tokens[x]) {
          throw new Error('Invalid diff operation in diff_fromDelta: ' +
                          tokens[x]);
        }
    }
  }
  if (pointer != text1.length) {
    throw new Error('Delta length (' + pointer +
        ') does not equal source text length (' + text1.length + ').');
  }
  return diffs;
};


//  MATCH FUNCTIONS


/**
 * Locate the best instance of 'pattern' in 'text' near 'loc'.
 * @param {string} text The text to search.
 * @param {string} pattern The pattern to search for.
 * @param {number} loc The location to search around.
 * @return {number} Best match index or -1.
 */
diff_match_patch.prototype.match_main = function(text, pattern, loc) {
  // Check for null inputs.
  if (text == null || pattern == null || loc == null) {
    throw new Error('Null input. (match_main)');
  }

  loc = Math.max(0, Math.min(loc, text.length));
  if (text == pattern) {
    // Shortcut (potentially not guaranteed by the algorithm)
    return 0;
  } else if (!text.length) {
    // Nothing to match.
    return -1;
  } else if (text.substring(loc, loc + pattern.length) == pattern) {
    // Perfect match at the perfect spot!  (Includes case of null pattern)
    return loc;
  } else {
    // Do a fuzzy compare.
    return this.match_bitap_(text, pattern, loc);
  }
};


/**
 * Locate the best instance of 'pattern' in 'text' near 'loc' using the
 * Bitap algorithm.
 * @param {string} text The text to search.
 * @param {string} pattern The pattern to search for.
 * @param {number} loc The location to search around.
 * @return {number} Best match index or -1.
 * @private
 */
diff_match_patch.prototype.match_bitap_ = function(text, pattern, loc) {
  if (pattern.length > this.Match_MaxBits) {
    throw new Error('Pattern too long for this browser.');
  }

  // Initialise the alphabet.
  var s = this.match_alphabet_(pattern);

  var dmp = this;  // 'this' becomes 'window' in a closure.

  /**
   * Compute and return the score for a match with e errors and x location.
   * Accesses loc and pattern through being a closure.
   * @param {number} e Number of errors in match.
   * @param {number} x Location of match.
   * @return {number} Overall score for match (0.0 = good, 1.0 = bad).
   * @private
   */
  function match_bitapScore_(e, x) {
    var accuracy = e / pattern.length;
    var proximity = Math.abs(loc - x);
    if (!dmp.Match_Distance) {
      // Dodge divide by zero error.
      return proximity ? 1.0 : accuracy;
    }
    return accuracy + (proximity / dmp.Match_Distance);
  }

  // Highest score beyond which we give up.
  var score_threshold = this.Match_Threshold;
  // Is there a nearby exact match? (speedup)
  var best_loc = text.indexOf(pattern, loc);
  if (best_loc != -1) {
    score_threshold = Math.min(match_bitapScore_(0, best_loc), score_threshold);
    // What about in the other direction? (speedup)
    best_loc = text.lastIndexOf(pattern, loc + pattern.length);
    if (best_loc != -1) {
      score_threshold =
          Math.min(match_bitapScore_(0, best_loc), score_threshold);
    }
  }

  // Initialise the bit arrays.
  var matchmask = 1 << (pattern.length - 1);
  best_loc = -1;

  var bin_min, bin_mid;
  var bin_max = pattern.length + text.length;
  var last_rd;
  for (var d = 0; d < pattern.length; d++) {
    // Scan for the best match; each iteration allows for one more error.
    // Run a binary search to determine how far from 'loc' we can stray at this
    // error level.
    bin_min = 0;
    bin_mid = bin_max;
    while (bin_min < bin_mid) {
      if (match_bitapScore_(d, loc + bin_mid) <= score_threshold) {
        bin_min = bin_mid;
      } else {
        bin_max = bin_mid;
      }
      bin_mid = Math.floor((bin_max - bin_min) / 2 + bin_min);
    }
    // Use the result from this iteration as the maximum for the next.
    bin_max = bin_mid;
    var start = Math.max(1, loc - bin_mid + 1);
    var finish = Math.min(loc + bin_mid, text.length) + pattern.length;

    var rd = Array(finish + 2);
    rd[finish + 1] = (1 << d) - 1;
    for (var j = finish; j >= start; j--) {
      // The alphabet (s) is a sparse hash, so the following line generates
      // warnings.
      var charMatch = s[text.charAt(j - 1)];
      if (d === 0) {  // First pass: exact match.
        rd[j] = ((rd[j + 1] << 1) | 1) & charMatch;
      } else {  // Subsequent passes: fuzzy match.
        rd[j] = (((rd[j + 1] << 1) | 1) & charMatch) |
                (((last_rd[j + 1] | last_rd[j]) << 1) | 1) |
                last_rd[j + 1];
      }
      if (rd[j] & matchmask) {
        var score = match_bitapScore_(d, j - 1);
        // This match will almost certainly be better than any existing match.
        // But check anyway.
        if (score <= score_threshold) {
          // Told you so.
          score_threshold = score;
          best_loc = j - 1;
          if (best_loc > loc) {
            // When passing loc, don't exceed our current distance from loc.
            start = Math.max(1, 2 * loc - best_loc);
          } else {
            // Already passed loc, downhill from here on in.
            break;
          }
        }
      }
    }
    // No hope for a (better) match at greater error levels.
    if (match_bitapScore_(d + 1, loc) > score_threshold) {
      break;
    }
    last_rd = rd;
  }
  return best_loc;
};


/**
 * Initialise the alphabet for the Bitap algorithm.
 * @param {string} pattern The text to encode.
 * @return {!Object} Hash of character locations.
 * @private
 */
diff_match_patch.prototype.match_alphabet_ = function(pattern) {
  var s = {};
  for (var i = 0; i < pattern.length; i++) {
    s[pattern.charAt(i)] = 0;
  }
  for (var i = 0; i < pattern.length; i++) {
    s[pattern.charAt(i)] |= 1 << (pattern.length - i - 1);
  }
  return s;
};


//  PATCH FUNCTIONS


/**
 * Increase the context until it is unique,
 * but don't let the pattern expand beyond Match_MaxBits.
 * @param {!diff_match_patch.patch_obj} patch The patch to grow.
 * @param {string} text Source text.
 * @private
 */
diff_match_patch.prototype.patch_addContext_ = function(patch, text) {
  if (text.length == 0) {
    return;
  }
  if (patch.start2 === null) {
    throw Error('patch not initialized');
  }
  var pattern = text.substring(patch.start2, patch.start2 + patch.length1);
  var padding = 0;

  // Look for the first and last matches of pattern in text.  If two different
  // matches are found, increase the pattern length.
  while (text.indexOf(pattern) != text.lastIndexOf(pattern) &&
         pattern.length < this.Match_MaxBits - this.Patch_Margin -
         this.Patch_Margin) {
    padding += this.Patch_Margin;
    pattern = text.substring(patch.start2 - padding,
                             patch.start2 + patch.length1 + padding);
  }
  // Add one chunk for good luck.
  padding += this.Patch_Margin;

  // Add the prefix.
  var prefix = text.substring(patch.start2 - padding, patch.start2);
  if (prefix) {
    patch.diffs.unshift(new diff_match_patch.Diff(DIFF_EQUAL, prefix));
  }
  // Add the suffix.
  var suffix = text.substring(patch.start2 + patch.length1,
                              patch.start2 + patch.length1 + padding);
  if (suffix) {
    patch.diffs.push(new diff_match_patch.Diff(DIFF_EQUAL, suffix));
  }

  // Roll back the start points.
  patch.start1 -= prefix.length;
  patch.start2 -= prefix.length;
  // Extend the lengths.
  patch.length1 += prefix.length + suffix.length;
  patch.length2 += prefix.length + suffix.length;
};


/**
 * Compute a list of patches to turn text1 into text2.
 * Use diffs if provided, otherwise compute it ourselves.
 * There are four ways to call this function, depending on what data is
 * available to the caller:
 * Method 1:
 * a = text1, b = text2
 * Method 2:
 * a = diffs
 * Method 3 (optimal):
 * a = text1, b = diffs
 * Method 4 (deprecated, use method 3):
 * a = text1, b = text2, c = diffs
 *
 * @param {string|!Array.<!diff_match_patch.Diff>} a text1 (methods 1,3,4) or
 * Array of diff tuples for text1 to text2 (method 2).
 * @param {string|!Array.<!diff_match_patch.Diff>=} opt_b text2 (methods 1,4) or
 * Array of diff tuples for text1 to text2 (method 3) or undefined (method 2).
 * @param {string|!Array.<!diff_match_patch.Diff>=} opt_c Array of diff tuples
 * for text1 to text2 (method 4) or undefined (methods 1,2,3).
 * @return {!Array.<!diff_match_patch.patch_obj>} Array of Patch objects.
 */
diff_match_patch.prototype.patch_make = function(a, opt_b, opt_c) {
  var text1, diffs;
  if (typeof a == 'string' && typeof opt_b == 'string' &&
      typeof opt_c == 'undefined') {
    // Method 1: text1, text2
    // Compute diffs from text1 and text2.
    text1 = /** @type {string} */(a);
    diffs = this.diff_main(text1, /** @type {string} */(opt_b), true);
    if (diffs.length > 2) {
      this.diff_cleanupSemantic(diffs);
      this.diff_cleanupEfficiency(diffs);
    }
  } else if (a && typeof a == 'object' && typeof opt_b == 'undefined' &&
      typeof opt_c == 'undefined') {
    // Method 2: diffs
    // Compute text1 from diffs.
    diffs = /** @type {!Array.<!diff_match_patch.Diff>} */(a);
    text1 = this.diff_text1(diffs);
  } else if (typeof a == 'string' && opt_b && typeof opt_b == 'object' &&
      typeof opt_c == 'undefined') {
    // Method 3: text1, diffs
    text1 = /** @type {string} */(a);
    diffs = /** @type {!Array.<!diff_match_patch.Diff>} */(opt_b);
  } else if (typeof a == 'string' && typeof opt_b == 'string' &&
      opt_c && typeof opt_c == 'object') {
    // Method 4: text1, text2, diffs
    // text2 is not used.
    text1 = /** @type {string} */(a);
    diffs = /** @type {!Array.<!diff_match_patch.Diff>} */(opt_c);
  } else {
    throw new Error('Unknown call format to patch_make.');
  }

  if (diffs.length === 0) {
    return [];  // Get rid of the null case.
  }
  var patches = [];
  var patch = new diff_match_patch.patch_obj();
  var patchDiffLength = 0;  // Keeping our own length var is faster in JS.
  var char_count1 = 0;  // Number of characters into the text1 string.
  var char_count2 = 0;  // Number of characters into the text2 string.
  // Start with text1 (prepatch_text) and apply the diffs until we arrive at
  // text2 (postpatch_text).  We recreate the patches one by one to determine
  // context info.
  var prepatch_text = text1;
  var postpatch_text = text1;
  for (var x = 0; x < diffs.length; x++) {
    var diff_type = diffs[x][0];
    var diff_text = diffs[x][1];

    if (!patchDiffLength && diff_type !== DIFF_EQUAL) {
      // A new patch starts here.
      patch.start1 = char_count1;
      patch.start2 = char_count2;
    }

    switch (diff_type) {
      case DIFF_INSERT:
        patch.diffs[patchDiffLength++] = diffs[x];
        patch.length2 += diff_text.length;
        postpatch_text = postpatch_text.substring(0, char_count2) + diff_text +
                         postpatch_text.substring(char_count2);
        break;
      case DIFF_DELETE:
        patch.length1 += diff_text.length;
        patch.diffs[patchDiffLength++] = diffs[x];
        postpatch_text = postpatch_text.substring(0, char_count2) +
                         postpatch_text.substring(char_count2 +
                             diff_text.length);
        break;
      case DIFF_EQUAL:
        if (diff_text.length <= 2 * this.Patch_Margin &&
            patchDiffLength && diffs.length != x + 1) {
          // Small equality inside a patch.
          patch.diffs[patchDiffLength++] = diffs[x];
          patch.length1 += diff_text.length;
          patch.length2 += diff_text.length;
        } else if (diff_text.length >= 2 * this.Patch_Margin) {
          // Time for a new patch.
          if (patchDiffLength) {
            this.patch_addContext_(patch, prepatch_text);
            patches.push(patch);
            patch = new diff_match_patch.patch_obj();
            patchDiffLength = 0;
            // Unlike Unidiff, our patch lists have a rolling context.
            // https://github.com/google/diff-match-patch/wiki/Unidiff
            // Update prepatch text & pos to reflect the application of the
            // just completed patch.
            prepatch_text = postpatch_text;
            char_count1 = char_count2;
          }
        }
        break;
    }

    // Update the current character count.
    if (diff_type !== DIFF_INSERT) {
      char_count1 += diff_text.length;
    }
    if (diff_type !== DIFF_DELETE) {
      char_count2 += diff_text.length;
    }
  }
  // Pick up the leftover patch if not empty.
  if (patchDiffLength) {
    this.patch_addContext_(patch, prepatch_text);
    patches.push(patch);
  }

  return patches;
};


/**
 * Given an array of patches, return another array that is identical.
 * @param {!Array.<!diff_match_patch.patch_obj>} patches Array of Patch objects.
 * @return {!Array.<!diff_match_patch.patch_obj>} Array of Patch objects.
 */
diff_match_patch.prototype.patch_deepCopy = function(patches) {
  // Making deep copies is hard in JavaScript.
  var patchesCopy = [];
  for (var x = 0; x < patches.length; x++) {
    var patch = patches[x];
    var patchCopy = new diff_match_patch.patch_obj();
    patchCopy.diffs = [];
    for (var y = 0; y < patch.diffs.length; y++) {
      patchCopy.diffs[y] =
          new diff_match_patch.Diff(patch.diffs[y][0], patch.diffs[y][1]);
    }
    patchCopy.start1 = patch.start1;
    patchCopy.start2 = patch.start2;
    patchCopy.length1 = patch.length1;
    patchCopy.length2 = patch.length2;
    patchesCopy[x] = patchCopy;
  }
  return patchesCopy;
};


/**
 * Merge a set of patches onto the text.  Return a patched text, as well
 * as a list of true/false values indicating which patches were applied.
 * @param {!Array.<!diff_match_patch.patch_obj>} patches Array of Patch objects.
 * @param {string} text Old text.
 * @return {!Array.<string|!Array.<boolean>>} Two element Array, containing the
 *      new text and an array of boolean values.
 */
diff_match_patch.prototype.patch_apply = function(patches, text) {
  if (patches.length == 0) {
    return [text, []];
  }

  // Deep copy the patches so that no changes are made to originals.
  patches = this.patch_deepCopy(patches);

  var nullPadding = this.patch_addPadding(patches);
  text = nullPadding + text + nullPadding;

  this.patch_splitMax(patches);
  // delta keeps track of the offset between the expected and actual location
  // of the previous patch.  If there are patches expected at positions 10 and
  // 20, but the first patch was found at 12, delta is 2 and the second patch
  // has an effective expected position of 22.
  var delta = 0;
  var results = [];
  for (var x = 0; x < patches.length; x++) {
    var expected_loc = patches[x].start2 + delta;
    var text1 = this.diff_text1(patches[x].diffs);
    var start_loc;
    var end_loc = -1;
    if (text1.length > this.Match_MaxBits) {
      // patch_splitMax will only provide an oversized pattern in the case of
      // a monster delete.
      start_loc = this.match_main(text, text1.substring(0, this.Match_MaxBits),
                                  expected_loc);
      if (start_loc != -1) {
        end_loc = this.match_main(text,
            text1.substring(text1.length - this.Match_MaxBits),
            expected_loc + text1.length - this.Match_MaxBits);
        if (end_loc == -1 || start_loc >= end_loc) {
          // Can't find valid trailing context.  Drop this patch.
          start_loc = -1;
        }
      }
    } else {
      start_loc = this.match_main(text, text1, expected_loc);
    }
    if (start_loc == -1) {
      // No match found.  :(
      results[x] = false;
      // Subtract the delta for this failed patch from subsequent patches.
      delta -= patches[x].length2 - patches[x].length1;
    } else {
      // Found a match.  :)
      results[x] = true;
      delta = start_loc - expected_loc;
      var text2;
      if (end_loc == -1) {
        text2 = text.substring(start_loc, start_loc + text1.length);
      } else {
        text2 = text.substring(start_loc, end_loc + this.Match_MaxBits);
      }
      if (text1 == text2) {
        // Perfect match, just shove the replacement text in.
        text = text.substring(0, start_loc) +
               this.diff_text2(patches[x].diffs) +
               text.substring(start_loc + text1.length);
      } else {
        // Imperfect match.  Run a diff to get a framework of equivalent
        // indices.
        var diffs = this.diff_main(text1, text2, false);
        if (text1.length > this.Match_MaxBits &&
            this.diff_levenshtein(diffs) / text1.length >
            this.Patch_DeleteThreshold) {
          // The end points match, but the content is unacceptably bad.
          results[x] = false;
        } else {
          this.diff_cleanupSemanticLossless(diffs);
          var index1 = 0;
          var index2;
          for (var y = 0; y < patches[x].diffs.length; y++) {
            var mod = patches[x].diffs[y];
            if (mod[0] !== DIFF_EQUAL) {
              index2 = this.diff_xIndex(diffs, index1);
            }
            if (mod[0] === DIFF_INSERT) {  // Insertion
              text = text.substring(0, start_loc + index2) + mod[1] +
                     text.substring(start_loc + index2);
            } else if (mod[0] === DIFF_DELETE) {  // Deletion
              text = text.substring(0, start_loc + index2) +
                     text.substring(start_loc + this.diff_xIndex(diffs,
                         index1 + mod[1].length));
            }
            if (mod[0] !== DIFF_DELETE) {
              index1 += mod[1].length;
            }
          }
        }
      }
    }
  }
  // Strip the padding off.
  text = text.substring(nullPadding.length, text.length - nullPadding.length);
  return [text, results];
};


/**
 * Add some padding on text start and end so that edges can match something.
 * Intended to be called only from within patch_apply.
 * @param {!Array.<!diff_match_patch.patch_obj>} patches Array of Patch objects.
 * @return {string} The padding string added to each side.
 */
diff_match_patch.prototype.patch_addPadding = function(patches) {
  var paddingLength = this.Patch_Margin;
  var nullPadding = '';
  for (var x = 1; x <= paddingLength; x++) {
    nullPadding += String.fromCharCode(x);
  }

  // Bump all the patches forward.
  for (var x = 0; x < patches.length; x++) {
    patches[x].start1 += paddingLength;
    patches[x].start2 += paddingLength;
  }

  // Add some padding on start of first diff.
  var patch = patches[0];
  var diffs = patch.diffs;
  if (diffs.length == 0 || diffs[0][0] != DIFF_EQUAL) {
    // Add nullPadding equality.
    diffs.unshift(new diff_match_patch.Diff(DIFF_EQUAL, nullPadding));
    patch.start1 -= paddingLength;  // Should be 0.
    patch.start2 -= paddingLength;  // Should be 0.
    patch.length1 += paddingLength;
    patch.length2 += paddingLength;
  } else if (paddingLength > diffs[0][1].length) {
    // Grow first equality.
    var extraLength = paddingLength - diffs[0][1].length;
    diffs[0][1] = nullPadding.substring(diffs[0][1].length) + diffs[0][1];
    patch.start1 -= extraLength;
    patch.start2 -= extraLength;
    patch.length1 += extraLength;
    patch.length2 += extraLength;
  }

  // Add some padding on end of last diff.
  patch = patches[patches.length - 1];
  diffs = patch.diffs;
  if (diffs.length == 0 || diffs[diffs.length - 1][0] != DIFF_EQUAL) {
    // Add nullPadding equality.
    diffs.push(new diff_match_patch.Diff(DIFF_EQUAL, nullPadding));
    patch.length1 += paddingLength;
    patch.length2 += paddingLength;
  } else if (paddingLength > diffs[diffs.length - 1][1].length) {
    // Grow last equality.
    var extraLength = paddingLength - diffs[diffs.length - 1][1].length;
    diffs[diffs.length - 1][1] += nullPadding.substring(0, extraLength);
    patch.length1 += extraLength;
    patch.length2 += extraLength;
  }

  return nullPadding;
};


/**
 * Look through the patches and break up any which are longer than the maximum
 * limit of the match algorithm.
 * Intended to be called only from within patch_apply.
 * @param {!Array.<!diff_match_patch.patch_obj>} patches Array of Patch objects.
 */
diff_match_patch.prototype.patch_splitMax = function(patches) {
  var patch_size = this.Match_MaxBits;
  for (var x = 0; x < patches.length; x++) {
    if (patches[x].length1 <= patch_size) {
      continue;
    }
    var bigpatch = patches[x];
    // Remove the big old patch.
    patches.splice(x--, 1);
    var start1 = bigpatch.start1;
    var start2 = bigpatch.start2;
    var precontext = '';
    while (bigpatch.diffs.length !== 0) {
      // Create one of several smaller patches.
      var patch = new diff_match_patch.patch_obj();
      var empty = true;
      patch.start1 = start1 - precontext.length;
      patch.start2 = start2 - precontext.length;
      if (precontext !== '') {
        patch.length1 = patch.length2 = precontext.length;
        patch.diffs.push(new diff_match_patch.Diff(DIFF_EQUAL, precontext));
      }
      while (bigpatch.diffs.length !== 0 &&
             patch.length1 < patch_size - this.Patch_Margin) {
        var diff_type = bigpatch.diffs[0][0];
        var diff_text = bigpatch.diffs[0][1];
        if (diff_type === DIFF_INSERT) {
          // Insertions are harmless.
          patch.length2 += diff_text.length;
          start2 += diff_text.length;
          patch.diffs.push(bigpatch.diffs.shift());
          empty = false;
        } else if (diff_type === DIFF_DELETE && patch.diffs.length == 1 &&
                   patch.diffs[0][0] == DIFF_EQUAL &&
                   diff_text.length > 2 * patch_size) {
          // This is a large deletion.  Let it pass in one chunk.
          patch.length1 += diff_text.length;
          start1 += diff_text.length;
          empty = false;
          patch.diffs.push(new diff_match_patch.Diff(diff_type, diff_text));
          bigpatch.diffs.shift();
        } else {
          // Deletion or equality.  Only take as much as we can stomach.
          diff_text = diff_text.substring(0,
              patch_size - patch.length1 - this.Patch_Margin);
          patch.length1 += diff_text.length;
          start1 += diff_text.length;
          if (diff_type === DIFF_EQUAL) {
            patch.length2 += diff_text.length;
            start2 += diff_text.length;
          } else {
            empty = false;
          }
          patch.diffs.push(new diff_match_patch.Diff(diff_type, diff_text));
          if (diff_text == bigpatch.diffs[0][1]) {
            bigpatch.diffs.shift();
          } else {
            bigpatch.diffs[0][1] =
                bigpatch.diffs[0][1].substring(diff_text.length);
          }
        }
      }
      // Compute the head context for the next patch.
      precontext = this.diff_text2(patch.diffs);
      precontext =
          precontext.substring(precontext.length - this.Patch_Margin);
      // Append the end context for this patch.
      var postcontext = this.diff_text1(bigpatch.diffs)
                            .substring(0, this.Patch_Margin);
      if (postcontext !== '') {
        patch.length1 += postcontext.length;
        patch.length2 += postcontext.length;
        if (patch.diffs.length !== 0 &&
            patch.diffs[patch.diffs.length - 1][0] === DIFF_EQUAL) {
          patch.diffs[patch.diffs.length - 1][1] += postcontext;
        } else {
          patch.diffs.push(new diff_match_patch.Diff(DIFF_EQUAL, postcontext));
        }
      }
      if (!empty) {
        patches.splice(++x, 0, patch);
      }
    }
  }
};


/**
 * Take a list of patches and return a textual representation.
 * @param {!Array.<!diff_match_patch.patch_obj>} patches Array of Patch objects.
 * @return {string} Text representation of patches.
 */
diff_match_patch.prototype.patch_toText = function(patches) {
  var text = [];
  for (var x = 0; x < patches.length; x++) {
    text[x] = patches[x];
  }
  return text.join('');
};


/**
 * Parse a textual representation of patches and return a list of Patch objects.
 * @param {string} textline Text representation of patches.
 * @return {!Array.<!diff_match_patch.patch_obj>} Array of Patch objects.
 * @throws {!Error} If invalid input.
 */
diff_match_patch.prototype.patch_fromText = function(textline) {
  var patches = [];
  if (!textline) {
    return patches;
  }
  var text = textline.split('\n');
  var textPointer = 0;
  var patchHeader = /^@@ -(\d+),?(\d*) \+(\d+),?(\d*) @@$/;
  while (textPointer < text.length) {
    var m = text[textPointer].match(patchHeader);
    if (!m) {
      throw new Error('Invalid patch string: ' + text[textPointer]);
    }
    var patch = new diff_match_patch.patch_obj();
    patches.push(patch);
    patch.start1 = parseInt(m[1], 10);
    if (m[2] === '') {
      patch.start1--;
      patch.length1 = 1;
    } else if (m[2] == '0') {
      patch.length1 = 0;
    } else {
      patch.start1--;
      patch.length1 = parseInt(m[2], 10);
    }

    patch.start2 = parseInt(m[3], 10);
    if (m[4] === '') {
      patch.start2--;
      patch.length2 = 1;
    } else if (m[4] == '0') {
      patch.length2 = 0;
    } else {
      patch.start2--;
      patch.length2 = parseInt(m[4], 10);
    }
    textPointer++;

    while (textPointer < text.length) {
      var sign = text[textPointer].charAt(0);
      try {
        var line = decodeURI(text[textPointer].substring(1));
      } catch (ex) {
        // Malformed URI sequence.
        throw new Error('Illegal escape in patch_fromText: ' + line);
      }
      if (sign == '-') {
        // Deletion.
        patch.diffs.push(new diff_match_patch.Diff(DIFF_DELETE, line));
      } else if (sign == '+') {
        // Insertion.
        patch.diffs.push(new diff_match_patch.Diff(DIFF_INSERT, line));
      } else if (sign == ' ') {
        // Minor equality.
        patch.diffs.push(new diff_match_patch.Diff(DIFF_EQUAL, line));
      } else if (sign == '@') {
        // Start of next patch.
        break;
      } else if (sign === '') {
        // Blank line?  Whatever.
      } else {
        // WTF?
        throw new Error('Invalid patch mode "' + sign + '" in: ' + line);
      }
      textPointer++;
    }
  }
  return patches;
};


/**
 * Class representing one patch operation.
 * @constructor
 */
diff_match_patch.patch_obj = function() {
  /** @type {!Array.<!diff_match_patch.Diff>} */
  this.diffs = [];
  /** @type {?number} */
  this.start1 = null;
  /** @type {?number} */
  this.start2 = null;
  /** @type {number} */
  this.length1 = 0;
  /** @type {number} */
  this.length2 = 0;
};


/**
 * Emulate GNU diff's format.
 * Header: @@ -382,8 +481,9 @@
 * Indices are printed as 1-based, not 0-based.
 * @return {string} The GNU diff string.
 */
diff_match_patch.patch_obj.prototype.toString = function() {
  var coords1, coords2;
  if (this.length1 === 0) {
    coords1 = this.start1 + ',0';
  } else if (this.length1 == 1) {
    coords1 = this.start1 + 1;
  } else {
    coords1 = (this.start1 + 1) + ',' + this.length1;
  }
  if (this.length2 === 0) {
    coords2 = this.start2 + ',0';
  } else if (this.length2 == 1) {
    coords2 = this.start2 + 1;
  } else {
    coords2 = (this.start2 + 1) + ',' + this.length2;
  }
  var text = ['@@ -' + coords1 + ' +' + coords2 + ' @@\n'];
  var op;
  // Escape the body of the patch with %xx notation.
  for (var x = 0; x < this.diffs.length; x++) {
    switch (this.diffs[x][0]) {
      case DIFF_INSERT:
        op = '+';
        break;
      case DIFF_DELETE:
        op = '-';
        break;
      case DIFF_EQUAL:
        op = ' ';
        break;
    }
    text[x + 1] = op + encodeURI(this.diffs[x][1]) + '\n';
  }
  return text.join('').replace(/%20/g, ' ');
};


// The following export code was added by @ForbesLindesay
module.exports = diff_match_patch;
module.exports['diff_match_patch'] = diff_match_patch;
module.exports['DIFF_DELETE'] = DIFF_DELETE;
module.exports['DIFF_INSERT'] = DIFF_INSERT;
module.exports['DIFF_EQUAL'] = DIFF_EQUAL;

//# sourceURL=webpack:///./node_modules/diff-match-patch/index.js?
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
/* harmony default export */ __webpack_exports__["default"] = ("data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBzdGFuZGFsb25lPSJubyI/Pg0KPCFET0NUWVBFIHN2ZyBQVUJMSUMgIi0vL1czQy8vRFREIFNWRyAxLjEvL0VOIiAiaHR0cDovL3d3dy53My5vcmcvR3JhcGhpY3MvU1ZHLzEuMS9EVEQvc3ZnMTEuZHRkIj48c3ZnIHQ9IjE3MTg4NDc1NDc1NjkiDQogIGNsYXNzPSJpY29uIiB2aWV3Qm94PSIwIDAgMTAyNCAxMDI0IiB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgcC1pZD0iMTEwNCINCiAgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj4NCiAgPHBhdGgNCiAgICBkPSJNODc3LjQ2Mzc3MSA3My42MDczMTRDODI5Ljk5OTU0MyAyNi4xNDMwODYgNzY2Ljg5MzcxNCAwIDY5OS44MjE3MTQgMGMtNjcuMTA2NzQzIDAtMTMwLjE3NzgyOSAyNi4xNDMwODYtMTc3LjYwNzMxNCA3My42MDczMTQtNTMuMTc4NTE0IDUzLjE0MTk0My03OS4yODUwMjkgMTI2LjQ2NC03Mi40OTkyIDIwMC40NjQ0NTdMNDEuNjc4NjI5IDc1Ni40NjM1NDNjLTEwLjMyMjI4NiAxMC4yODU3MTQtMTYuMDM2NTcxIDIzLjk2MzQyOS0xNi4wMzY1NzEgMzguNTAwNTcxLTAuMDM2NTcxIDE0LjU3MTg4NiA1LjY0Mjk3MSAyOC4yODYxNzEgMTUuOTYzNDI5IDM4LjYwNjYyOWwyNS4wMDAyMjkgMjUuMDAwMjI5LTEyLjA3MjIyOSAxMi4wNzIyMjljLTM1LjAzNTQyOSAzNS4wMzU0MjktMzUuMDM1NDI5IDkyLjA3MjIyOSAwIDEyNy4xNDI0IDE3LjUzNiAxNy40NjQ2ODYgNDAuNTM1NzcxIDI2LjE3NzgyOSA2My41MDA4IDI2LjE3NzgyOSAyMi45OTk3NzEgMCA0NS45OTk1NDMtOC43NDk3MTQgNjMuNTAwOC0yNi4yMTQ0bC0yNS44NTc4MjktMjUuODU3ODI5Yy0yMC43MTQwNTcgMjAuNzE0MDU3LTU0LjUwMDU3MSAyMC43MTQwNTctNzUuMjg1OTQzIDAtMjAuNzg1MzcxLTIwLjc4NTM3MS0yMC43ODUzNzEtNTQuNjA2NjI5IDAtNzUuMzkybDEyLjA3MjIyOS0xMi4wNzIyMjkgMjUuMDAwMjI5IDI1LjAwMDIyOWMxMC4yODU3MTQgMTAuMzIyMjg2IDI0IDE1Ljk2MzQyOSAzOC41MzUzMTQgMTUuOTYzNDI5IDE0LjYwNjYyOSAwIDI4LjMyMDkxNC01LjcxNDI4NiAzNi4yMTQ4NTctMTMuODkzNDg2TDY3Ni45OTkzMTQgNTAxLjM1NzcxNGM3LjYwNjg1NyAwLjY3ODQgMTUuMjg1MDI5IDEuMDM0OTcxIDIyLjg5MzcxNCAxLjAzNDk3MSA2Ny4wNzIgMCAxMzAuMTQzMDg2LTI2LjE0MzA4NiAxNzcuNTcwNzQzLTczLjU3MDc0M0M5NzUuMzIxNiAzMzAuODkyOCA5NzUuMzIxNiAxNzEuNTM2NDU3IDg3Ny40NjM3NzEgNzMuNjA3MzE0ek0xNTcuMDcwNjI5IDg0NS42MDY0bC01MS41NzEyLTUxLjU3MTIgNDUuNTcxNjU3LTUzLjg5MzQ4NiA1OS44NTY0NTcgNTkuODU2NDU3TDE1Ny4wNzA2MjkgODQ1LjYwNjR6TTIzOC45Mjg0NTcgNzc2LjI4NTI1N2wtNjQuMTQyNjI5LTY0LjE0MjYyOSAzMTIuMjg1MjU3LTM2OC45NjM2NTcgNTguNDY0OTE0IDU4LjQ2NDkxNCA2Mi4zNTc5NDMgNjIuMzU3OTQzTDIzOC45Mjg0NTcgNzc2LjI4NTI1N3pNODI1Ljc0OTk0MyAzNzcuMTA2Mjg2Yy0zOS42NDM0MjkgMzkuNjQzNDI5LTk2LjIxMzk0MyA1Ny44OTI1NzEtMTUxLjM1NjM0MyA0OS45NjM4ODZsLTE1MC4zOTI2ODYtMTUwLjM5MjY4NmMtOC4wMzY1NzEtNTUuNTM1NTQzIDEwLjAzNTItMTExLjQ2NDIyOSA0OS45MjkxNDMtMTUxLjM1NjM0M0M2MDcuNTcyMTE0IDkxLjY3OTA4NiA2NTIuMjQ5NiA3My4xNDI4NTcgNjk5LjgyMTcxNCA3My4xNDI4NTdjNDcuNTM1NTQzIDAgOTIuMjg2MTcxIDE4LjUzNjIyOSAxMjUuOTI4MjI5IDUyLjE3ODI4NkM4OTUuMTA3NjU3IDE5NC43NTAxNzEgODk1LjEwNzY1NyAzMDcuNjc5MDg2IDgyNS43NDk5NDMgMzc3LjEwNjI4NnoiDQogICAgZmlsbD0iI2ZmZmZmZiIgcC1pZD0iMTEwNSI+PC9wYXRoPg0KPC9zdmc+DQo=");

//# sourceURL=webpack:///./src/image/block.svg?
},"./src/image/menu.svg":
/*!****************************!*\
  !*** ./src/image/menu.svg ***!
  \****************************/
/*! exports provided: default */function(module,__webpack_exports__,__webpack_require__){"use strict";__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBzdGFuZGFsb25lPSJubyI/Pg0KPCFET0NUWVBFIHN2ZyBQVUJMSUMgIi0vL1czQy8vRFREIFNWRyAxLjEvL0VOIiAiaHR0cDovL3d3dy53My5vcmcvR3JhcGhpY3MvU1ZHLzEuMS9EVEQvc3ZnMTEuZHRkIj48c3ZnIHQ9IjE3MTg4NDc1NDc1NjkiDQogIGNsYXNzPSJpY29uIiB2aWV3Qm94PSIwIDAgMTAyNCAxMDI0IiB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgcC1pZD0iMTEwNCINCiAgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj4NCiAgPHBhdGgNCiAgICBkPSJNODc3LjQ2Mzc3MSA3My42MDczMTRDODI5Ljk5OTU0MyAyNi4xNDMwODYgNzY2Ljg5MzcxNCAwIDY5OS44MjE3MTQgMGMtNjcuMTA2NzQzIDAtMTMwLjE3NzgyOSAyNi4xNDMwODYtMTc3LjYwNzMxNCA3My42MDczMTQtNTMuMTc4NTE0IDUzLjE0MTk0My03OS4yODUwMjkgMTI2LjQ2NC03Mi40OTkyIDIwMC40NjQ0NTdMNDEuNjc4NjI5IDc1Ni40NjM1NDNjLTEwLjMyMjI4NiAxMC4yODU3MTQtMTYuMDM2NTcxIDIzLjk2MzQyOS0xNi4wMzY1NzEgMzguNTAwNTcxLTAuMDM2NTcxIDE0LjU3MTg4NiA1LjY0Mjk3MSAyOC4yODYxNzEgMTUuOTYzNDI5IDM4LjYwNjYyOWwyNS4wMDAyMjkgMjUuMDAwMjI5LTEyLjA3MjIyOSAxMi4wNzIyMjljLTM1LjAzNTQyOSAzNS4wMzU0MjktMzUuMDM1NDI5IDkyLjA3MjIyOSAwIDEyNy4xNDI0IDE3LjUzNiAxNy40NjQ2ODYgNDAuNTM1NzcxIDI2LjE3NzgyOSA2My41MDA4IDI2LjE3NzgyOSAyMi45OTk3NzEgMCA0NS45OTk1NDMtOC43NDk3MTQgNjMuNTAwOC0yNi4yMTQ0bC0yNS44NTc4MjktMjUuODU3ODI5Yy0yMC43MTQwNTcgMjAuNzE0MDU3LTU0LjUwMDU3MSAyMC43MTQwNTctNzUuMjg1OTQzIDAtMjAuNzg1MzcxLTIwLjc4NTM3MS0yMC43ODUzNzEtNTQuNjA2NjI5IDAtNzUuMzkybDEyLjA3MjIyOS0xMi4wNzIyMjkgMjUuMDAwMjI5IDI1LjAwMDIyOWMxMC4yODU3MTQgMTAuMzIyMjg2IDI0IDE1Ljk2MzQyOSAzOC41MzUzMTQgMTUuOTYzNDI5IDE0LjYwNjYyOSAwIDI4LjMyMDkxNC01LjcxNDI4NiAzNi4yMTQ4NTctMTMuODkzNDg2TDY3Ni45OTkzMTQgNTAxLjM1NzcxNGM3LjYwNjg1NyAwLjY3ODQgMTUuMjg1MDI5IDEuMDM0OTcxIDIyLjg5MzcxNCAxLjAzNDk3MSA2Ny4wNzIgMCAxMzAuMTQzMDg2LTI2LjE0MzA4NiAxNzcuNTcwNzQzLTczLjU3MDc0M0M5NzUuMzIxNiAzMzAuODkyOCA5NzUuMzIxNiAxNzEuNTM2NDU3IDg3Ny40NjM3NzEgNzMuNjA3MzE0ek0xNTcuMDcwNjI5IDg0NS42MDY0bC01MS41NzEyLTUxLjU3MTIgNDUuNTcxNjU3LTUzLjg5MzQ4NiA1OS44NTY0NTcgNTkuODU2NDU3TDE1Ny4wNzA2MjkgODQ1LjYwNjR6TTIzOC45Mjg0NTcgNzc2LjI4NTI1N2wtNjQuMTQyNjI5LTY0LjE0MjYyOSAzMTIuMjg1MjU3LTM2OC45NjM2NTcgNTguNDY0OTE0IDU4LjQ2NDkxNCA2Mi4zNTc5NDMgNjIuMzU3OTQzTDIzOC45Mjg0NTcgNzc2LjI4NTI1N3pNODI1Ljc0OTk0MyAzNzcuMTA2Mjg2Yy0zOS42NDM0MjkgMzkuNjQzNDI5LTk2LjIxMzk0MyA1Ny44OTI1NzEtMTUxLjM1NjM0MyA0OS45NjM4ODZsLTE1MC4zOTI2ODYtMTUwLjM5MjY4NmMtOC4wMzY1NzEtNTUuNTM1NTQzIDEwLjAzNTItMTExLjQ2NDIyOSA0OS45MjkxNDMtMTUxLjM1NjM0M0M2MDcuNTcyMTE0IDkxLjY3OTA4NiA2NTIuMjQ5NiA3My4xNDI4NTcgNjk5LjgyMTcxNCA3My4xNDI4NTdjNDcuNTM1NTQzIDAgOTIuMjg2MTcxIDE4LjUzNjIyOSAxMjUuOTI4MjI5IDUyLjE3ODI4NkM4OTUuMTA3NjU3IDE5NC43NTAxNzEgODk1LjEwNzY1NyAzMDcuNjc5MDg2IDgyNS43NDk5NDMgMzc3LjEwNjI4NnoiDQogICAgZmlsbD0iIzhCOTJFOCIgcC1pZD0iMTEwNSI+PC9wYXRoPg0KPC9zdmc+DQo=");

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

var CONTROL = {
  A: 'show',
  B: 'hide'
};
var SERVER = {
  A: 'server1',
  B: 'server2'
};

var Scratch3TinyWebDbBlocks = /*#__PURE__*/function () {
  function Scratch3TinyWebDbBlocks(runtime, extensionId) {
    (0, _classCallCheck2["default"])(this, Scratch3TinyWebDbBlocks);
    this.runtime = runtime; // 实时模式的执行方法

    this.onlineFuncs = new _onlineFunc["default"](runtime, extensionId);
  }

  (0, _createClass2["default"])(Scratch3TinyWebDbBlocks, [{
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
          id: "gui.extensionName.speechRecognition",
          "default": "ASR"
        }),
        blockIconURI: _block["default"],
        showStatusButton: false,
        menuIconURI: _menu["default"],
        color1: "#8B92E8",
        color2: "#6E78E6",
        color3: "#3E46A7",
        blocks: [{
          opcode: 'voiceTutorial',
          blockType: _blockType["default"].BUTTON,
          text: (0, _translation.formatMessage)({
            id: 'gui.blocklyText.button.accessTutorials',
            description: 'The button to access the user guide',
            "default": 'Access the User Guide'
          }),
          func: "BUTTON_VOICE_TUTORIAL"
        }, {
          opcode: 'speechToTextInitUserToken',
          blockType: _blockType["default"].COMMAND,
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
          opcode: 'whenIHearHat',
          text: (0, _translation.formatMessage)({
            id: "speech.whenIHear",
            description: 'Label for the blocklyText of the whenIHearHat',
            "default": 'when listening [PHRASE]'
          }),
          blockType: _blockType["default"].HAT,
          isEdgeActivated: false,
          shouldRestartExistingThreads: false,
          arguments: {
            PHRASE: {
              type: _argumentType["default"].STRING,
              defaultValue: (0, _translation.formatMessage)({
                id: 'speech.defaultWhenIHearValue',
                "default": 'hello',
                description: 'The default phrase/word that, when heard, triggers the event.'
              })
            }
          }
        }, {
          opcode: 'listenAndWait',
          text: (0, _translation.formatMessage)({
            id: "speech.listenAndWait",
            description: 'Label for the blocklyText of the listenAndWait',
            "default": 'listen and wait'
          }),
          blockType: _blockType["default"].COMMAND
        }, {
          opcode: 'getSpeech',
          text: (0, _translation.formatMessage)({
            id: "speech.getSpeech",
            description: 'Label for the blocklyText of the stopThread',
            "default": 'recognition result'
          }),
          blockType: _blockType["default"].REPORTER,
          checkboxInFlyout: true
        }, {
          opcode: 'setRecordTime',
          text: (0, _translation.formatMessage)({
            id: "speech.setRecordTime",
            description: 'Label for the blocklyText of the stopThread',
            "default": 'set to listen for [TIME] seconds each time'
          }),
          blockType: _blockType["default"].COMMAND,
          arguments: {
            TIME: {
              type: _argumentType["default"].SLIDER,
              inputParams: {
                rangeMax: 30,
                rangeMin: 0
              },
              defaultValue: 10
            }
          }
        }, {
          opcode: 'stopRecord',
          text: (0, _translation.formatMessage)({
            id: "speech.stopRecord",
            description: 'Label for the blocklyText of the stopThread',
            "default": 'stop speech recognition'
          }),
          blockType: _blockType["default"].COMMAND
        }, {
          opcode: 'controlSonogram',
          text: (0, _translation.formatMessage)({
            id: "speech.controlSonogram",
            description: 'Label for the blocklyText of the stopThread',
            "default": '[CONTROL] Sonogram'
          }),
          blockType: _blockType["default"].COMMAND,
          arguments: {
            CONTROL: {
              type: _argumentType["default"].STRING,
              menu: 'controlMenu',
              options: this._initControlMenu(),
              defaultValue: CONTROL.A
            }
          }
        }, {
          opcode: 'setServer',
          text: (0, _translation.formatMessage)({
            id: "speech.setServer",
            description: 'Label for the blocklyText of the upladFile',
            "default": 'Switch the voice recognition server to [SERVER]'
          }),
          blockType: _blockType["default"].COMMAND,
          arguments: {
            SERVER: {
              type: _argumentType["default"].STRING,
              menu: 'serverMenu',
              defaultValue: SERVER.B
            }
          }
        }],
        menus: {
          controlMenu: this._initControlMenu(),
          serverMenu: this._initServerMenu()
        }
      };
    }
  }, {
    key: "_initControlMenu",
    value: function _initControlMenu() {
      return [{
        text: (0, _translation.formatMessage)({
          id: "speech.show",
          description: 'Label for the blocklyText of the loop1',
          "default": 'show'
        }),
        value: CONTROL.A
      }, {
        text: (0, _translation.formatMessage)({
          id: "speech.hide",
          description: 'Label for the blocklyText of the loop2',
          "default": 'hide'
        }),
        value: CONTROL.B
      }];
    } //init server Menu for local msg

  }, {
    key: "_initServerMenu",
    value: function _initServerMenu() {
      return [{
        text: (0, _translation.formatMessage)({
          id: "speech.server1",
          description: 'Label for the blocklyText of the server1',
          "default": 'server1'
        }),
        value: SERVER.A
      }, {
        text: (0, _translation.formatMessage)({
          id: "speech.server2",
          description: 'Label for the blocklyText of the server2',
          "default": 'server2'
        }),
        value: SERVER.B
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

var _speechAI_Online = _interopRequireDefault(__webpack_require__(/*! ./speechAI_Online */ "./src/speechAI_Online.js"));

var _speechAI = _interopRequireDefault(__webpack_require__(/*! ./speechAI */ "./src/speechAI.js"));

var _translation = __webpack_require__(/*! ./translation */ "./src/translation/index.js");

var _diffMatchPatch = _interopRequireDefault(__webpack_require__(/*! diff-match-patch */ "./node_modules/diff-match-patch/index.js"));

var serverURL = 'wss://speech.scratch.mit.edu';
var finalResponseTimeoutDurationMs = 3000;

var OnlineFunc = /*#__PURE__*/function () {
  function OnlineFunc(runtime, extensionId) {
    (0, _classCallCheck2["default"])(this, OnlineFunc);
    this.runtime = runtime;
    this.extensionId = extensionId; //TODO:此时为了方便测试，使用了SpeechAIOnline，实际使用时需要改为SpeechAI

    this.speechAI = runtime.platform === 'web' ? new _speechAI_Online["default"](runtime) : new _speechAI["default"](runtime);
    this.init();
  }

  (0, _createClass2["default"])(OnlineFunc, [{
    key: "init",
    value: function init() {
      var _this = this;

      this.runtime.on('listenRecordEnd', function (recordData, dispose) {
        _this.recordEnd(recordData, dispose);
      });
      this.data = null;
      this.recordTime = 10;
      this.showSonogram = true;
      this.result = '';
      this.server = 'server2'; // default is scratch server

      this.isConnected = false;
      this._phraseList = [];
      this._utteranceForEdgeTrigger = null;
      this._speechPromises = [];
      this._speechTimeoutId = null;
      this._speechFinalResponseTimeout = null;
      this._scriptNode = null;
      this._socket = null;
      this._context = null;
      this._sourceNode = null;
      this._audioPromise = null;
      this.disposed = false;
      this._dmp = new _diffMatchPatch["default"]();
      this._dmp.Match_Threshold = 0.3;
      this._newSocketCallback = this._newSocketCallback.bind(this);
      this._setupSocketCallback = this._setupSocketCallback.bind(this);
      this._socketMessageCallback = this._socketMessageCallback.bind(this);
      this._processAudioCallback = this._processAudioCallback.bind(this);
      this._onTranscriptionFromServer = this._onTranscriptionFromServer.bind(this);
      this._resetListening = this._resetListening.bind(this);
      this._stopTranscription = this._stopTranscription.bind(this);
      this.runtime.on('PROJECT_STOP_ALL', this._resetListening.bind(this));
      this.runtime.on('PROJECT_START', this._resetEdgeTriggerUtterance.bind(this));
    }
  }, {
    key: "dispose",
    value: function dispose() {
      this.runtime.removeAllListeners('PROJECT_START');
      this.runtime.removeAllListeners('PROJECT_STOP_ALL');
      this.runtime.removeAllListeners('listenRecordEnd');
    }
  }, {
    key: "_processAudioCallback",
    value: function _processAudioCallback(e) {
      var MAX_INT = Math.pow(2, 16 - 1) - 1;
      var floatSamples = e.inputBuffer.getChannelData(0); // this.runtime.bindRU.runBindKey('handleLevelUpdate', this.computeRMS(floatSamples));

      this.runtime.speechRecognitionLevelChange(this.computeRMS(floatSamples));

      if (this._socket.readyState === WebSocket.CLOSED || this._socket.readyState === WebSocket.CLOSING) {
        this._stopTranscription(true);

        return;
      }

      this._socket.send(Int16Array.from(floatSamples.map(function (n) {
        return n * MAX_INT;
      })));
    }
  }, {
    key: "_startByteStream",
    value: function _startByteStream() {
      this._sourceNode = this._context.createMediaStreamSource(this._micStream);

      this._sourceNode.connect(this._scriptNode);

      this._scriptNode.addEventListener('audioprocess', this._processAudioCallback);

      this._scriptNode.connect(this._context.destination);
    }
  }, {
    key: "_onTranscriptionFromServer",
    value: function _onTranscriptionFromServer(e) {
      var result = null;

      try {
        result = JSON.parse(e.data);
      } catch (ex) {
        this.runtime.dfrobotAlert('提示', '从服务器返回的结果出错', {
          timeout: 4000
        });
        console.error("Problem parsing json. continuing: ".concat(ex));
        return;
      }

      this._processTranscriptionResult(result);
    }
  }, {
    key: "_socketMessageCallback",
    value: function _socketMessageCallback() {
      this._socket.addEventListener('message', this._onTranscriptionFromServer);

      this._startByteStream();
    }
  }, {
    key: "_stopListening",
    value: function _stopListening(isError) {
      if (this._context) {
        this._context.suspend.bind(this._context);
      }

      if (this._scriptNode) {
        this._scriptNode.removeEventListener('audioprocess', this._processAudioCallback);

        this._scriptNode.disconnect();
      }

      if (this._sourceNode) {
        this._sourceNode.disconnect();
      }

      if (isError) {
        this.runtime.dfrobotAlert('提示', '服务器连接错误，请重试', {
          timeout: 4000
        });
      }

      this.disposed = true;

      try {
        // this.runtime.bindRU.runBindKey('stopRecord', true);
        this.runtime.stopRecordSpeechRecognition(true);
        this.changeMonitorVisibility('speechRecord', false, 'speechRecord');

        if (this.showSonogram) {
          this.changeMonitorVisibility('sonogram', false, 'sonogram');
        }
      } catch (e) {
        console.log('stopRecord==already');
      }
    }
  }, {
    key: "_closeWebsocket",
    value: function _closeWebsocket() {
      if (this._socket && this._socket.readyState === this._socket.OPEN) {
        this._socket.close();
      }
    }
  }, {
    key: "_resolveSpeechPromises",
    value: function _resolveSpeechPromises() {
      for (var i = 0; i < this._speechPromises.length; i++) {
        var resFn = this._speechPromises[i];
        resFn();
      }

      this._speechPromises = [];
    }
  }, {
    key: "_handleResult",
    value: function _handleResult(result) {
      if (!result) return result;
      var lastChar = result.slice(result.length - 1);
      var regx = /[。|\.|\!|\?|\,]/g;

      if (lastChar.match(regx)) {
        return result.slice(0, result.length - 1);
      }

      return result;
    }
  }, {
    key: "_alertInfo",
    value: function _alertInfo(result) {
      switch (result.err_no) {
        case 3301:
          {
            this.runtime.dfrobotAlert('提示', '声音质量不好，请尝试重新录制识别', {
              timeout: 5000
            });
            break;
          }

        case 3308:
        case 3309:
        case 3310:
          this.runtime.dfrobotAlert('提示', '音频文件过大, 请尝试缩短录音时间', {
            timeout: 5000
          });
          break;

        case 3302:
          this.runtime.dfrobotAlert('提示', '应用鉴权失败，请至控制台检查是否开放语音识别功能', {
            timeout: 5000
          });
          break;

        case 3303:
        case 3304:
        case 3307:
          this.runtime.dfrobotAlert('提示', '识别失败，请靠近麦克风再进行语音录制', {
            timeout: 5000
          });
          break;

        default:
          break;
      }
    }
  }, {
    key: "recordEnd",
    value: function recordEnd(recordData, dispose) {
      var _this2 = this;

      if (this.server === 'server2') {
        recordData.then(function (wavBuffer) {
          _this2.data = wavBuffer;

          _this2.speechAI.recognize(wavBuffer).then(function (result) {
            _this2._alertInfo(result);

            if (result.err_no === 0) {
              _this2.result = result.result ? result.result[0] : '';
              _this2.result = _this2._handleResult(_this2.result);
              _this2._utteranceForEdgeTrigger = _this2.result;

              if (_this2.result) {
                _this2.runtime.extensionStartHats("".concat(_this2.extensionId, "_whenIHearHat"));
              }
            }

            if (result.err_no === 3305) {
              _this2.runtime.dfrobotAlert('提示', '语音识别已无可用额度，请查看”官方文档“常见问题”', {
                timeout: 5000
              });
            }
          })["catch"](function (err) {
            console.log("error=====", err);

            _this2.runtime.dfrobotAlert('提示', '请检查网络连接', {
              timeout: 5000
            });
          });

          dispose();
        });
      }
    }
  }, {
    key: "_resetListening",
    value: function _resetListening() {
      this.runtime.emitMicListening(false);

      this._stopListening();

      this._closeWebsocket();

      this._resolveSpeechPromises();
    }
  }, {
    key: "_stopTranscription",
    value: function _stopTranscription(isError) {
      this._stopListening(isError);

      if (this._socket && this._socket.readyState === this._socket.OPEN) {
        this._socket.send('stopTranscription');
      }

      this._speechFinalResponseTimeout = setTimeout(this._resetListening, finalResponseTimeoutDurationMs);
    }
  }, {
    key: "_setupSocketCallback",
    value: function _setupSocketCallback(values) {
      var _this3 = this;

      this._micStream = values[0];
      this._socket = values[1].target;

      this._socket.addEventListener('error', function (e) {
        _this3.runtime.dfrobotAlert('提示', '连接web socket出错', {
          timeout: 4000
        });

        console.error("Error from web socket: ".concat(e));
      });

      this._socket.addEventListener('message', this._socketMessageCallback, {
        once: true
      });

      var langCode = this._getViewerLanguageCode();

      this._socket.send(JSON.stringify({
        sampleRate: this._context.sampleRate,
        phrases: this._phraseList,
        locale: langCode
      }));
    }
  }, {
    key: "_newSocketCallback",
    value: function _newSocketCallback(resolve, reject) {
      this._socket = new WebSocket(serverURL);

      this._socket.addEventListener('open', resolve);

      this._socket.addEventListener('error', reject);
    }
  }, {
    key: "_resetEdgeTriggerUtterance",
    value: function _resetEdgeTriggerUtterance() {
      this._utteranceForEdgeTrigger = '';
    }
  }, {
    key: "_normalizeText",
    value: function _normalizeText(text) {
      text = String(text).toLowerCase();
      text = text.replace(/[.?!]/g, '');
      text = text.trim();
      return text;
    }
  }, {
    key: "_computeFuzzyMatch",
    value: function _computeFuzzyMatch(text, pattern) {
      if (!pattern || !text) {
        return -1;
      }

      var match = -1;

      try {
        match = this._dmp.match_main(text, pattern, 0);
      } catch (e) {
        return pattern.indexOf(text);
      }

      return match;
    }
  }, {
    key: "_speechMatches",
    value: function _speechMatches(pattern, text) {
      pattern = this._normalizeText(pattern);
      text = this._normalizeText(text);

      var match = this._computeFuzzyMatch(text, pattern);

      return match !== -1;
    }
  }, {
    key: "changeMonitorVisibility",
    value: function changeMonitorVisibility(id, visible, element) {
      this.runtime.monitorBlocks.changeBlock({
        id: id,
        // Monitor blocks for variables are the variable ID.
        element: element,
        // Mimic checkbox event from flyout.
        value: visible
      }, this.runtime);
    }
  }, {
    key: "_scanBlocksForPhraseList",
    value: function _scanBlocksForPhraseList() {
      var _this4 = this;

      var words = [];
      this.runtime.targets.forEach(function (target) {
        target.blocks._scripts.forEach(function (id) {
          var b = target.blocks.getBlock(id);

          if (b.opcode === "".concat(_this4.extensionId, "_whenIHearHat")) {
            var inputId = b.inputs.PHRASE.block;
            var inputBlock = target.blocks.getBlock(inputId);

            if (inputBlock.opcode === 'text') {
              var word = target.blocks.getBlock(inputId).fields.TEXT.value;
              words.push(word);
            }
          }
        });
      });
      return words;
    }
  }, {
    key: "_initializeMicrophone",
    value: function _initializeMicrophone() {
      var _this5 = this;

      if (!this._context) {
        this._context = new (window.AudioContext || window.webkitAudioContext)();
      }

      this._audioPromise = navigator.mediaDevices.getUserMedia({
        audio: true
      });

      this._audioPromise.then()["catch"](function (e) {
        _this5.runtime.dfrobotAlert('提示', '连接麦克风出错', {
          timeout: 4000
        });

        console.error("Problem connecting to microphone:  ".concat(e));
      });
    }
  }, {
    key: "_initScriptNode",
    value: function _initScriptNode() {
      this._scriptNode = this._context.createScriptProcessor(4096, 1, 1);
    }
  }, {
    key: "_newWebsocket",
    value: function _newWebsocket() {
      var _this6 = this;

      var websocketPromise = new Promise(this._newSocketCallback);
      Promise.all([this._audioPromise, websocketPromise]).then(this._setupSocketCallback)["catch"](function (e) {
        _this6.runtime.dfrobotAlert('提示', '连接服务器失败，请尝试切换语音识别服务器。', {
          timeout: 4000
        });

        console.error("Problem with setup:  ".concat(e));
      });
    }
  }, {
    key: "_initListening",
    value: function _initListening() {
      this._initializeMicrophone();

      this._initScriptNode();

      this._newWebsocket();
    }
  }, {
    key: "_startListening",
    value: function _startListening() {
      this.runtime.emitMicListening(true);

      this._initListening();
    }
  }, {
    key: "speechToTextInitUserToken",
    value: function speechToTextInitUserToken(args, util) {
      var _this7 = this;

      var _JSON$parse = JSON.parse(args.MODAL),
          key1 = _JSON$parse.key1,
          key2 = _JSON$parse.key2;

      var config_inner = {
        key1: key1,
        key2: key2
      };

      if (!config_inner.key1) {
        this.runtime.dfrobotAlert((0, _translation.formatMessage)({
          id: "gui.dialog.prompt",
          "default": "Note"
        }), 'API Key ' + (0, _translation.formatMessage)({
          id: 'gui.dialog.pictureAINotNull',
          "default": 'cannot be null'
        }), {
          mode: 1,
          timeout: 3000
        });
        return;
      }

      if (!config_inner.key2) {
        this.runtime.dfrobotAlert((0, _translation.formatMessage)({
          id: "gui.dialog.prompt",
          "default": "Note"
        }), 'Secret Key ' + (0, _translation.formatMessage)({
          id: 'gui.dialog.pictureAINotNull',
          "default": 'cannot be null'
        }), {
          mode: 1,
          timeout: 3000
        });
        return;
      }

      this.speechAI.setConfig(config_inner.accountid, config_inner.key1, config_inner.key2).then(function (data) {
        if (data.error === 'invalid_client') {
          _this7.runtime.dfrobotAlert((0, _translation.formatMessage)({
            id: "gui.dialog.prompt",
            "default": "Note"
          }), '切换独立账户失败，该id不存在，请检查后重试', {
            mode: 1,
            timeout: 4000
          });
        }
      })["catch"](function (error) {
        console.log("切换失败----", error);

        _this7.runtime.dfrobotAlert((0, _translation.formatMessage)({
          id: "gui.dialog.prompt",
          "default": "Note"
        }), '切换独立账户失败,' + (0, _translation.formatMessage)({
          id: 'gui.dialog.pictureAIInitServerError',
          "default": 'Error initializing the server, please check the account number and secret key'
        }), {
          mode: 1,
          timeout: 4000
        });
      });
    }
  }, {
    key: "whenIHearHat",
    value: function whenIHearHat(args, util) {
      return this._speechMatches(args.PHRASE, this._utteranceForEdgeTrigger);
    }
  }, {
    key: "listenAndWait",
    value: function listenAndWait(args, util) {
      var _this8 = this;

      this.disposed = false;
      this.result = '';
      this.changeMonitorVisibility('speechRecord', true, 'speechRecord');

      if (this.showSonogram) {
        this.changeMonitorVisibility('sonogram', true, 'sonogram');
      }

      var speechPromises = null;

      if (this.server === 'server1') {
        // this.runtime.bindRU.runBindKey('startRecord', true);
        this.runtime.startRecordSpeechRecognition(true);
        this._phraseList = this._scanBlocksForPhraseList();

        this._resetEdgeTriggerUtterance();

        speechPromises = new Promise(function (resolve) {
          var listeningInProgress = _this8._speechPromises.length > 0;

          _this8._speechPromises.push(resolve);

          if (!listeningInProgress) {
            _this8._startListening();
          }
        });
      } else {
        // this.runtime.bindRU.runBindKey('startRecord');
        this.runtime.startRecordSpeechRecognition();
      }

      var promise1 = new Promise(function (resolve) {
        _this8.runtime.once('stopRecordOnce', function () {
          if (_this8.server === 'server1') {
            _this8._speechPromises.push(resolve);

            _this8._stopTranscription();
          } else {
            resolve();
          }
        });
      });
      var timeId;
      var promise2 = new Promise(function (resolve) {
        timeId = setTimeout(function () {
          if (_this8.server === 'server1') {
            _this8._speechPromises.push(resolve);

            _this8._stopTranscription();
          } else {
            resolve();
          }
        }, _this8.recordTime * 1000);
      });

      if (this.server === 'server2') {
        return Promise.race([promise1, promise2])["finally"](function () {
          clearTimeout(timeId);

          _this8.changeMonitorVisibility('speechRecord', false, 'speechRecord');

          if (_this8.showSonogram) {
            _this8.changeMonitorVisibility('sonogram', false, 'sonogram');
          }

          if (_this8.server === 'server1') {
            if (_this8._speechTimeoutId) {
              clearTimeout(_this8._speechTimeoutId);
            }
          } else {
            _this8.runtime.removeAllListeners('stopRecordOnce');
          } // this.runtime.bindRU.runBindKey('stopRecord');


          _this8.runtime.stopRecordSpeechRecognition();
        });
      }

      return Promise.race([speechPromises, promise1, promise2]);
    }
  }, {
    key: "getSpeech",
    value: function getSpeech(args, util) {
      var _this9 = this;

      return new Promise(function (resolve, reject) {
        setTimeout(function () {
          if (_this9.result) {
            resolve(_this9.result.replace(/[。,?,!,？]$/gi, ''));
          }

          resolve(_this9.result);
        }, 2000);
      });
    }
  }, {
    key: "setRecordTime",
    value: function setRecordTime(args, util) {
      var time = args.TIME;

      if (isNaN(Number(time)) || Number(time) < 0) {
        time = 6;
      } else if (Number(time) > 30) {
        time = 30;
      } else {
        time = Math.floor(Number(time));
      }

      this.recordTime = time;
    }
  }, {
    key: "stopRecord",
    value: function stopRecord(args, util) {
      if (this.timeId) {
        clearTimeout(this.timeId);
        this.timeId = null;
      }

      this.runtime.emit('stopRecordOnce');
    }
  }, {
    key: "controlSonogram",
    value: function controlSonogram(args, util) {
      if (args.CONTROL === 'show') {
        this.showSonogram = true;
      } else {
        this.showSonogram = false;
      }
    }
  }, {
    key: "setServer",
    value: function setServer(args, util) {
      //TODO: 在线版切换server重置token
      this.server = args.SERVER;
    }
  }]);
  return OnlineFunc;
}();

var _default = OnlineFunc;
exports["default"] = _default;

//# sourceURL=webpack:///./src/onlineFunc.js?
},"./src/speechAI.js":
/*!*************************!*\
  !*** ./src/speechAI.js ***!
  \*************************/
/*! no static exports found */function(module,exports,__webpack_require__){"use strict";

var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ "./node_modules/@babel/runtime/helpers/interopRequireDefault.js");

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;

var _classCallCheck2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/classCallCheck */ "./node_modules/@babel/runtime/helpers/classCallCheck.js"));

var _createClass2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/createClass */ "./node_modules/@babel/runtime/helpers/createClass.js"));

var _buffer = __webpack_require__(/*! buffer/ */ "./node_modules/buffer/index.js");

var APP_ID = "16017380";
var API_KEY = "c35SlsFzhZsGin5Xu2sjgQe5";
var SECRET_KEY = "ftbZY1dAssFyLQ9D0E2waF84VQlHTZ7u";

var SpeechAI = /*#__PURE__*/function () {
  function SpeechAI() {
    (0, _classCallCheck2["default"])(this, SpeechAI);
    this.mac = this.getMac();
    this.wavHead = [];
    this.baiduTokenServer = "https://aip.baidubce.com/oauth/2.0/token";
    this.token = "";
    this.server = "https://vop.baidu.com/pro_api";
    this.setConfig(APP_ID, API_KEY, SECRET_KEY)["catch"](function (e) {
      return console.log("e===", e);
    });
  }

  (0, _createClass2["default"])(SpeechAI, [{
    key: "setConfig",
    value: function setConfig(APP_ID, API_KEY, SECRET_KEY) {
      var _this = this;

      if (API_KEY && SECRET_KEY) {
        return new Promise(function (resolve, reject) {
          fetch(_this.baiduTokenServer + '?grant_type=client_credentials&client_id=' + API_KEY + '&client_secret=' + SECRET_KEY).then(function (res) {
            return res.json();
          }).then(function (data) {
            resolve(data);

            if (data.access_token) {
              _this.token = data.access_token;
            }
          })["catch"](function (error) {
            reject(error);
          });
        });
      } else {
        this.initToken();
      }
    }
  }, {
    key: "initToken",
    value: function initToken() {
      var _this2 = this;

      fetch(this.baiduTokenServer + '?grant_type=client_credentials&client_id=' + API_KEY + '&client_secret=' + SECRET_KEY).then(function (res) {
        return res.json();
      }).then(function (data) {
        _this2.token = data.access_token;
      })["catch"](function (error) {
        _this2.token = "";
      });
    }
  }, {
    key: "getMac",
    value: function getMac() {
      var one = '0123456789';
      var two = '02468ACE';
      var macId = [];

      for (var i = 0; i < 6; i++) {
        macId.push(one.charAt(Math.floor(Math.random() * 10)) + two.charAt(Math.floor(Math.random() * 8)));
      }

      return macId.join('-');
    }
  }, {
    key: "toBuffer",
    value: function toBuffer(ab) {
      var buf = _buffer.Buffer.alloc(ab.byteLength);

      var view = new Uint8Array(ab);

      for (var i = 0; i < buf.length; ++i) {
        if (i < 24) {
          this.wavHead.push(view[i]);
        } else {
          buf[i] = view[i];
        }
      }

      return buf;
    }
  }, {
    key: "interpolateArray",
    value: function interpolateArray(data, newSampleRate, oldSampleRate) {
      var fitCount = Math.round(data.length * (newSampleRate / oldSampleRate));
      var newData = new Array();
      var springFactor = new Number((data.length - 1) / (fitCount - 1));
      newData[0] = data[0]; // for new allocation

      for (var i = 1; i < fitCount - 1; i++) {
        var tmp = i * springFactor;
        var before = new Number(Math.floor(tmp)).toFixed();
        var after = new Number(Math.ceil(tmp)).toFixed();
        var atPoint = tmp - before;
        newData[i] = this.linearInterpolate(data[before], data[after], atPoint);
      }

      newData[fitCount - 1] = data[data.length - 1]; // for new allocation

      return newData;
    }
  }, {
    key: "linearInterpolate",
    value: function linearInterpolate(before, after, atPoint) {
      return before + (after - before) * atPoint;
    }
  }, {
    key: "recognize",
    value: function recognize(voiceBuffer) {
      var c = this.toBuffer(voiceBuffer);
      return fetch("".concat(this.server, "?dev_pid=", 80001, "&token=").concat(this.token, "&cuid=").concat(new Date().getTime()), {
        headers: {
          'Content-Type': 'audio/pcm;rate=16000'
        },
        method: 'POST',
        body: c
      }).then(function (res) {
        return res.json();
      });
    }
  }]);
  return SpeechAI;
}();

var _default = SpeechAI;
exports["default"] = _default;

//# sourceURL=webpack:///./src/speechAI.js?
},"./src/speechAI_Online.js":
/*!********************************!*\
  !*** ./src/speechAI_Online.js ***!
  \********************************/
/*! no static exports found */function(module,exports,__webpack_require__){"use strict";

var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ "./node_modules/@babel/runtime/helpers/interopRequireDefault.js");

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;

var _classCallCheck2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/classCallCheck */ "./node_modules/@babel/runtime/helpers/classCallCheck.js"));

var _createClass2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/createClass */ "./node_modules/@babel/runtime/helpers/createClass.js"));

var _buffer = __webpack_require__(/*! buffer/ */ "./node_modules/buffer/index.js");

var SpeechAI = /*#__PURE__*/function () {
  function SpeechAI() {
    (0, _classCallCheck2["default"])(this, SpeechAI);
    this.mac = this.getMac();
    this.wavHead = [];
    this.tokenServer = "https://statistic.dfrobot.top/online/getServerTokenid"; //获取百度tokenID

    this.server = "https://statistic.dfrobot.top/online/speechToText";
    this.initToken();
  }

  (0, _createClass2["default"])(SpeechAI, [{
    key: "initToken",
    value: function initToken() {
      var _this = this;

      fetch(this.tokenServer).then(function (res) {
        return res.json();
      }).then(function (data) {
        _this.token = data.access_token;
      })["catch"](function (error) {
        _this.token = "";
      });
    }
  }, {
    key: "setConfig",
    value: function setConfig(APP_ID, API_KEY, SECRET_KEY) {
      var _this2 = this;

      if (API_KEY && SECRET_KEY) {
        return new Promise(function (resolve, reject) {
          fetch(_this2.tokenServer + '?key1=' + API_KEY + '&key2=' + SECRET_KEY).then(function (res) {
            return res.json();
          }).then(function (data) {
            if (data.access_token) {
              _this2.token = data.access_token;
            } else {
              _this2.initToken();
            }

            resolve(data);
          })["catch"](function (error) {
            reject(error);
          });
        });
      } else {
        this.initToken();
      }
    }
  }, {
    key: "getMac",
    value: function getMac() {
      var one = '0123456789';
      var two = '02468ACE';
      var macId = [];

      for (var i = 0; i < 6; i++) {
        macId.push(one.charAt(Math.floor(Math.random() * 10)) + two.charAt(Math.floor(Math.random() * 8)));
      }

      return macId.join('-');
    }
  }, {
    key: "toBuffer",
    value: function toBuffer(ab) {
      var buf = new _buffer.Buffer(ab.byteLength);
      var view = new Uint8Array(ab);

      for (var i = 0; i < buf.length; ++i) {
        if (i < 24) {
          this.wavHead.push(view[i]);
        } else {
          buf[i] = view[i];
        }
      }

      return buf;
    }
  }, {
    key: "interpolateArray",
    value: function interpolateArray(data, newSampleRate, oldSampleRate) {
      var fitCount = Math.round(data.length * (newSampleRate / oldSampleRate));
      var newData = new Array();
      var springFactor = new Number((data.length - 1) / (fitCount - 1));
      newData[0] = data[0]; // for new allocation

      for (var i = 1; i < fitCount - 1; i++) {
        var tmp = i * springFactor;
        var before = new Number(Math.floor(tmp)).toFixed();
        var after = new Number(Math.ceil(tmp)).toFixed();
        var atPoint = tmp - before;
        newData[i] = this.linearInterpolate(data[before], data[after], atPoint);
      }

      newData[fitCount - 1] = data[data.length - 1]; // for new allocation

      return newData;
    }
  }, {
    key: "linearInterpolate",
    value: function linearInterpolate(before, after, atPoint) {
      return before + (after - before) * atPoint;
    }
  }, {
    key: "recognize",
    value: function recognize(voiceBuffer) {
      var c = this.toBuffer(voiceBuffer);
      return fetch("".concat(this.server, "?dev_pid=", 80001, "&token=").concat(this.token, "&cuid=").concat(new Date().getTime()), {
        headers: {
          'Content-Type': 'audio/pcm;rate=16000'
        },
        method: 'POST',
        body: c
      }).then(function (res) {
        return res.json();
      });
    }
  }]);
  return SpeechAI;
}();

var _default = SpeechAI;
exports["default"] = _default;

//# sourceURL=webpack:///./src/speechAI_Online.js?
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
    "speech.whenIHear": "Сара [PHRASE] ансаҳауа",
    "speech.defaultWhenIHearValue": "ԥхьаҟа",
    "speech.listenAndWait": "Иӡырҩтәуп нас иԥштәуп"
  },
  "ar": {
    "speech.whenIHear": "عندما أسمع [PHRASE]",
    "speech.defaultWhenIHearValue": "هيا بنا",
    "speech.listenAndWait": "استمع وانتظر"
  },
  "am": {
    "speech.whenIHear": "[PHRASE]ን ሣዳምጥ",
    "speech.defaultWhenIHearValue": "ዕንሂድ",
    "speech.listenAndWait": "አዳምጥና ጠብቅ"
  },
  "az": {
    "speech.whenIHear": "Mən [PHRASE] eşitdikdə",
    "speech.defaultWhenIHearValue": "gedək",
    "speech.listenAndWait": "dinlə və gözlə"
  },
  "id": {
    "speech.whenIHear": "ketika aku mendengar [PHRASE]",
    "speech.defaultWhenIHearValue": "ayo pergi",
    "speech.listenAndWait": "dengarkan dan tunggu"
  },
  "bg": {
    "speech.whenIHear": "когато чуя [PHRASE]",
    "speech.defaultWhenIHearValue": "let''s go",
    "speech.listenAndWait": "слушай и чакай"
  },
  "cs": {
    "gui.extensionName.speechRecognition": "Rozpoznávání řeči",
    "gui.blocklyText.pictureai.initUserToken": "přepnout na samostatný účet[MODAL]",
    "speech.whenIHear": "když slyším [PHRASE]",
    "speech.defaultWhenIHearValue": "do toho",
    "speech.listenAndWait": "poslouchej a čekej",
    "speech.getSpeech": "výsledek rozpoznání",
    "speech.setRecordTime": "nastavit dobu záznamu na [TIME]",
    "speech.stopRecord": "zastavit rozpoznávání řeči",
    "speech.controlSonogram": "[CONTROL] sonogram",
    "speech.setServer": "přepnout server rozpoznávání řeči na [SERVER]",
    "speech.show": "zobrazit",
    "speech.hide": "skrýt",
    "speech.server1": "server1",
    "speech.server2": "server2",
    "gui.dialog.prompt": "Poznámka",
    "gui.dialog.pictureAINotNull": "nesmí být prázdné",
    "gui.dialog.pictureAIInitServerError": "Chyba při inicializaci serveru, zkontrolujte prosím číslo účtu a tajný klíč",
    "gui.blocklyText.baiduCloud.register": "zaregistrujte se k účtu Baidu Cloud",
    "gui.blocklyText.button.accessTutorials": "Zobrazit uživatelskou příručku"
  },
  "cy": {
    "speech.whenIHear": "pan fydda i'n clywed [PHRASE]",
    "speech.defaultWhenIHearValue": "ffwrdd a ni",
    "speech.listenAndWait": "gwrando ac aros"
  },
  "da": {
    "speech.whenIHear": "når jeg hører [PHRASE]",
    "speech.defaultWhenIHearValue": "lad os komme i gang",
    "speech.listenAndWait": "lyt og vent"
  },
  "de": {
    "gui.blocklyText.pictureai.initUserToken": "zu einem separaten Konto wechseln[MODAL]",
    "speech.whenIHear": "Wenn ich [PHRASE]höre",
    "speech.defaultWhenIHearValue": "los geht's",
    "speech.listenAndWait": "hör zu und warte",
    "speech.getSpeech": "Erkennungsergebnis",
    "speech.setRecordTime": "Aufnahmezeit auf [TIME] einstellen",
    "speech.stopRecord": "Spracherkennung stoppen",
    "speech.controlSonogram": "[CONTROL] Sonogramm",
    "speech.setServer": "Spracherkennungsserver auf [SERVER] umschalten",
    "speech.show": "anzeigen",
    "speech.hide": "ausblenden",
    "speech.server1": "Server1",
    "speech.server2": "Server2",
    "gui.dialog.prompt": "Hinweis",
    "gui.dialog.pictureAINotNull": "kann nicht null sein",
    "gui.dialog.pictureAIInitServerError": "Fehler beim Initialisieren des Servers. Bitte prüfe die Kontonummer und den geheimen Schlüssel."
  },
  "et": {
    "speech.whenIHear": "kui kuulen [PHRASE]",
    "speech.defaultWhenIHearValue": "alustame",
    "speech.listenAndWait": "kuula ja oota"
  },
  "el": {
    "gui.blocklyText.pictureai.initUserToken": "switch to a separate account[MODAL]",
    "speech.whenIHear": "όταν ακούσω [PHRASE]",
    "speech.defaultWhenIHearValue": "let's go",
    "speech.listenAndWait": "άκουσε και περίμενε",
    "speech.getSpeech": "recognition result",
    "speech.setRecordTime": "set record time to [TIME]",
    "speech.stopRecord": "stop speech recognition",
    "speech.controlSonogram": "[CONTROL] Sonogram",
    "speech.setServer": "switch speech recognition server to [SERVER]",
    "speech.show": "show",
    "speech.hide": "hide",
    "speech.server1": "server1",
    "speech.server2": "server2",
    "gui.dialog.prompt": "Σημειώσεις",
    "gui.dialog.pictureAINotNull": "δεν μπορεί να είναι κενό",
    "gui.dialog.pictureAIInitServerError": "Error initializing the server, please check the account number and secret key"
  },
  "en": {
    "gui.extensionName.speechRecognition": "Speech Recognition",
    "gui.blocklyText.pictureai.initUserToken": "switch to a separate account[MODAL]",
    "speech.whenIHear": "when heard [PHRASE]",
    "speech.defaultWhenIHearValue": "hello",
    "speech.listenAndWait": "listen and wait",
    "speech.getSpeech": "recognition result",
    "speech.setRecordTime": "set record time to [TIME]",
    "speech.stopRecord": "stop speech recognition",
    "speech.controlSonogram": "[CONTROL] Sonogram",
    "speech.setServer": "switch speech recognition server to [SERVER]",
    "speech.show": "show",
    "speech.hide": "hide",
    "speech.server1": "server1",
    "speech.server2": "server2",
    "gui.dialog.prompt": "Note",
    "gui.dialog.pictureAINotNull": "cannot be null",
    "gui.dialog.pictureAIInitServerError": "Error initializing the server, please check the account number and secret key",
    "gui.blocklyText.baiduCloud.register": "register for a Baidu Cloud account",
    "gui.blocklyText.button.accessTutorials": "Access the User Guide"
  },
  "es": {
    "speech.whenIHear": "cuando oiga [PHRASE]",
    "speech.defaultWhenIHearValue": "vamos",
    "speech.listenAndWait": "escuchar y esperar"
  },
  "es-419": {
    "speech.whenIHear": "al escuchar [PHRASE]",
    "speech.defaultWhenIHearValue": "vamos",
    "speech.listenAndWait": "escuchar y esperar",
    "speech.getSpeech": "Resultado de reconocimiento",
    "speech.setRecordTime": "set record time to [TIME]",
    "speech.stopRecord": "Para el reconocimiento de voz",
    "speech.controlSonogram": "[CONTROL] ecografía",
    "speech.setServer": "Cambiar el servidor del reconocimiento de voz a [SERVER]",
    "speech.show": "Iluminar",
    "speech.hide": "Atenuar",
    "speech.server1": "Servidor 1",
    "speech.server2": "server2",
    "gui.dialog.prompt": "Nota",
    "gui.dialog.pictureAINotNull": "cannot be null",
    "gui.dialog.pictureAIInitServerError": "Error initializing the server, please check the account number and secret key"
  },
  "eu": {
    "speech.whenIHear": " [PHRASE] entzutean",
    "speech.defaultWhenIHearValue": "goazen",
    "speech.listenAndWait": "entzun eta itxaron"
  },
  "fa": {
    "speech.whenIHear": "وقتی که من [PHRASE] را شنیدم",
    "speech.defaultWhenIHearValue": "بیا بریم",
    "speech.listenAndWait": "گوش کن و صبر کن"
  },
  "fr": {
    "gui.blocklyText.pictureai.initUserToken": "basculer vers un compte séparé [MODAL]",
    "speech.whenIHear": "when heard [PHRASE]",
    "speech.defaultWhenIHearValue": "hello",
    "speech.listenAndWait": "listen and wait",
    "speech.getSpeech": "recognition result",
    "speech.setRecordTime": "set record time [TIME]",
    "speech.stopRecord": "stop speech recognition",
    "speech.controlSonogram": "[CONTROL] Sonogram",
    "speech.setServer": "Switch the voice recognition server to [SERVER]",
    "speech.show": "show",
    "speech.hide": "hide",
    "speech.server1": "server1",
    "speech.server2": "server2",
    "gui.dialog.prompt": "Prompt",
    "gui.dialog.pictureAINotNull": "cannot be null",
    "gui.dialog.pictureAIInitServerError": "Error initializing the server, please check the account number and secret key"
  },
  "ga": {
    "speech.whenIHear": "nuair a chloisim [PHRASE]",
    "speech.defaultWhenIHearValue": "ar aghaidh linn",
    "speech.listenAndWait": "éist agus fan"
  },
  "gd": {
    "speech.whenIHear": "nuair a chluinneas mi [PHRASE]",
    "speech.defaultWhenIHearValue": "tiugainn",
    "speech.listenAndWait": "èist is fan"
  },
  "gl": {
    "speech.whenIHear": "ao ouvir [PHRASE]",
    "speech.defaultWhenIHearValue": "Imos aló",
    "speech.listenAndWait": "escoitar e agardar"
  },
  "ko": {
    "speech.whenIHear": "[PHRASE] 이(가) 들릴 때",
    "speech.defaultWhenIHearValue": "시작",
    "speech.listenAndWait": "듣고 기다리기",
    "speech.getSpeech": "식별 결과",
    "speech.setRecordTime": "매 번  [TIME] 초 듣기 설정",
    "speech.stopRecord": "음성식별 결과 듣기",
    "speech.controlSonogram": "[CONTROL] 음파",
    "speech.setServer": "음성식별 서버를 [SERVER]로 바꾸기",
    "speech.show": "보이기",
    "speech.hide": "숨기기",
    "speech.server1": "서버1",
    "speech.server2": "서버2",
    "gui.dialog.prompt": "공지사항",
    "gui.dialog.pictureAINotNull": "cannot be null",
    "gui.dialog.pictureAIInitServerError": "Error initializing the server, please check the account number and secret key"
  },
  "he": {
    "speech.whenIHear": "כאשר אני שומע [PHRASE]",
    "speech.defaultWhenIHearValue": "קדימה!",
    "speech.listenAndWait": "הקשב וחכה"
  },
  "hr": {
    "speech.whenIHear": "kada čujem [PHRASE]",
    "speech.defaultWhenIHearValue": "Krenimo",
    "speech.listenAndWait": "slušaj i čekaj"
  },
  "zu": {
    "speech.whenIHear": "uma ngizwa [PHRASE]",
    "speech.defaultWhenIHearValue": "asambe ",
    "speech.listenAndWait": "lalela ulinde "
  },
  "is": {
    "speech.whenIHear": "þegar ég heyri [PHRASE]",
    "speech.defaultWhenIHearValue": "förum",
    "speech.listenAndWait": "hlustaðu og bíddu"
  },
  "it": {
    "speech.whenIHear": "quando sento [PHRASE]",
    "speech.defaultWhenIHearValue": "via!",
    "speech.listenAndWait": "ascolta e attendi"
  },
  "ckb": {
    "speech.whenIHear": "کاتێک گوێم دەبێت لە [PHRASE]",
    "speech.defaultWhenIHearValue": "با بڕۆین",
    "speech.listenAndWait": "گوێبگرە و چاوەڕێ بکە"
  },
  "lv": {
    "speech.whenIHear": "kad es dzirdu [PHRASE]",
    "speech.defaultWhenIHearValue": "aiziet",
    "speech.listenAndWait": "klausīties un gaidīt"
  },
  "lt": {
    "speech.whenIHear": "kai išgirstu [PHRASE]",
    "speech.defaultWhenIHearValue": "pirmyn",
    "speech.listenAndWait": "paklausyti ir laukti"
  },
  "hu": {
    "gui.blocklyText.pictureai.initUserToken": "switch to a separate account[MODAL]",
    "speech.whenIHear": "amikor hallom [PHRASE]",
    "speech.defaultWhenIHearValue": "gyerünk",
    "speech.listenAndWait": "hallgass és várj",
    "speech.getSpeech": "recognition result",
    "speech.setRecordTime": "set record time to [TIME]",
    "speech.stopRecord": "stop speech recognition",
    "speech.controlSonogram": "[CONTROL] Sonogram",
    "speech.setServer": "switch speech recognition server to [SERVER]",
    "speech.show": "show",
    "speech.hide": "hide",
    "speech.server1": "server1",
    "speech.server2": "server2",
    "gui.dialog.prompt": "Jegyzet",
    "gui.dialog.pictureAINotNull": "Nem lehet null",
    "gui.dialog.pictureAIInitServerError": "Error initializing the server, please check the account number and secret key"
  },
  "mi": {
    "speech.whenIHear": "ina rongo ahau i [PHRASE]",
    "speech.defaultWhenIHearValue": "me haere tātou",
    "speech.listenAndWait": "whakarongo, tatari hoki"
  },
  "nl": {
    "speech.whenIHear": "als ik [PHRASE]hoor",
    "speech.defaultWhenIHearValue": "daar gaan we",
    "speech.listenAndWait": "luister en wacht"
  },
  "ja": {
    "gui.blocklyText.pictureai.initUserToken": "switch to a separate account[MODAL]",
    "speech.whenIHear": "[PHRASE]を聞いたとき",
    "speech.defaultWhenIHearValue": "行こう",
    "speech.listenAndWait": "聞いて",
    "speech.getSpeech": "recognition result",
    "speech.setRecordTime": "set record time to [TIME]",
    "speech.stopRecord": "stop speech recognition",
    "speech.controlSonogram": "[CONTROL] Sonogram",
    "speech.setServer": "switch speech recognition server to [SERVER]",
    "speech.show": "show",
    "speech.hide": "hide",
    "speech.server1": "server1",
    "speech.server2": "server2",
    "gui.dialog.prompt": "ノート",
    "gui.dialog.pictureAINotNull": "nullにすることはできません",
    "gui.dialog.pictureAIInitServerError": "サーバーの初期化中にエラーが発生しました。アカ​​ウントナンバーとシークレットキーを確認してください"
  },
  "ja-Hira": {
    "speech.whenIHear": "[PHRASE]をきいたとき",
    "speech.defaultWhenIHearValue": "いこう",
    "speech.listenAndWait": "きいて"
  },
  "nb": {
    "speech.whenIHear": "når jeg hører [PHRASE]",
    "speech.defaultWhenIHearValue": "hør her",
    "speech.listenAndWait": "lytt og vent"
  },
  "nn": {
    "speech.whenIHear": "når eg høyrer [PHRASE]",
    "speech.defaultWhenIHearValue": "kom igjen",
    "speech.listenAndWait": "lytt og vent"
  },
  "th": {
    "speech.whenIHear": "เมื่อฉันได้ยิน [PHRASE]",
    "speech.defaultWhenIHearValue": "เริ่มเลย!",
    "speech.listenAndWait": "ฟังและรอ",
    "speech.getSpeech": "วิเคราะห์ผลลัพธ์",
    "speech.setRecordTime": "ตั้งค่าบันทึกแต่ละครั้ง [TIME] วินาที",
    "speech.stopRecord": "วิเคราะห์เสียงพูดเสร็จสิ้น",
    "speech.controlSonogram": "[CONTROL] Sonogram",
    "speech.setServer": "สลับเซิร์ฟเวอร์วิเคราะห์เสียงพูดเป็น [SERVER]",
    "speech.show": "แสดง",
    "speech.hide": "ซ่อน",
    "speech.server1": "เซิร์ฟเวอร์1",
    "speech.server2": "เซิร์ฟเวอร์2",
    "gui.dialog.prompt": "หมายเหตุ",
    "gui.dialog.pictureAINotNull": "cannot be null",
    "gui.dialog.pictureAIInitServerError": "Error initializing the server, please check the account number and secret key"
  },
  "pl": {
    "speech.whenIHear": "kiedy wykryję dźwięk [PHRASE]",
    "speech.defaultWhenIHearValue": "chodźmy",
    "speech.listenAndWait": "posłuchaj i czekaj"
  },
  "pt": {
    "gui.blocklyText.pictureai.initUserToken": "mudar para uma conta separada[MODAL]",
    "speech.whenIHear": "Quando eu ouvir [PHRASE]",
    "speech.defaultWhenIHearValue": "vamos a isso",
    "speech.listenAndWait": "ouve e espera",
    "speech.getSpeech": "resultado do reconhecimento",
    "speech.setRecordTime": "define tempo de gravação para [TIME]",
    "speech.stopRecord": "parar reconhecimento auditivo ",
    "speech.controlSonogram": "[CONTROL] Sonograma",
    "speech.setServer": "alterar servidor do reconhecimento de discurso para [SERVER]",
    "speech.show": "mostrar",
    "speech.hide": "esconder",
    "speech.server1": "server1",
    "speech.server2": "server2",
    "gui.dialog.prompt": "Aviso",
    "gui.dialog.pictureAINotNull": "cannot be null",
    "gui.dialog.pictureAIInitServerError": "Erro ao inicilaizar o servidor, verifique o número de conta e a chave secreta"
  },
  "pt-br": {
    "gui.blocklyText.pictureai.initUserToken": "Alternar para uma conta separada [MODAL]",
    "speech.whenIHear": "quando eu escutar [PHRASE]",
    "speech.defaultWhenIHearValue": "vamos lá",
    "speech.listenAndWait": "escute e espere",
    "speech.getSpeech": "resultado do reconhecimento",
    "speech.setRecordTime": "definir tempo de gravação para [TIME]",
    "speech.stopRecord": "parar reconhecimento de fala",
    "speech.controlSonogram": "[CONTROL] Sonograma",
    "speech.setServer": "alternar servidor de reconhecimento de fala para [SERVER]",
    "speech.show": "mostrar",
    "speech.hide": "ocultar",
    "speech.server1": "servidor1",
    "speech.server2": "servidor2"
  },
  "ro": {
    "gui.extensionName.speechRecognition": "Recunoaștere vocală",
    "gui.blocklyText.pictureai.initUserToken": "Comută la un cont separat[MODAL]",
    "speech.whenIHear": "când aud [PHRASE]",
    "speech.defaultWhenIHearValue": "să începem",
    "speech.listenAndWait": "ascultă și așteaptă",
    "speech.getSpeech": "Rezultatul recunoașterii",
    "speech.setRecordTime": "Setează durata de înregistrare la [TIME]",
    "speech.stopRecord": "Oprește recunoașterea vocală",
    "speech.controlSonogram": "[CONTROL] Sonogramă",
    "speech.setServer": "Comută serverul de recunoaștere vocală la [SERVER]",
    "speech.show": "Afișează",
    "speech.hide": "Ascunde",
    "speech.server1": "server1",
    "speech.server2": "server2",
    "gui.dialog.prompt": "Notă",
    "gui.dialog.pictureAINotNull": "Nu poate fi nul",
    "gui.dialog.pictureAIInitServerError": "Eroare la inițializarea serverului, verificați numărul de cont și cheia secretă",
    "gui.blocklyText.baiduCloud.register": "Înregistrați-vă pentru un cont Baidu Cloud",
    "gui.blocklyText.button.accessTutorials": "Accesați Ghidul utilizatorului"
  },
  "ru": {
    "speech.whenIHear": "когда я слышу [PHRASE]",
    "speech.defaultWhenIHearValue": "начать движение",
    "speech.listenAndWait": "слушать и ждать"
  },
  "sr": {
    "speech.whenIHear": "када чујем [PHRASE]",
    "speech.defaultWhenIHearValue": "хајдемо",
    "speech.listenAndWait": "слушај и чекај"
  },
  "sk": {
    "speech.whenIHear": "pri vete [PHRASE]",
    "speech.defaultWhenIHearValue": "idem na to",
    "speech.listenAndWait": "vypočuj a rozpoznaj"
  },
  "sl": {
    "speech.whenIHear": "ko slišim [PHRASE]",
    "speech.defaultWhenIHearValue": "začnimo",
    "speech.listenAndWait": "poslušaj in čakaj"
  },
  "fi": {
    "speech.whenIHear": "kun kuulen [PHRASE]",
    "speech.defaultWhenIHearValue": "mennään",
    "speech.listenAndWait": "kuuntele ja odota"
  },
  "sv": {
    "speech.whenIHear": "när jag hör [PHRASE]",
    "speech.defaultWhenIHearValue": "kör igång",
    "speech.listenAndWait": "lyssna och vänta"
  },
  "vi": {
    "speech.whenIHear": "when I hear [PHRASE]",
    "speech.defaultWhenIHearValue": "let''s go",
    "speech.listenAndWait": "listen and wait"
  },
  "tr": {
    "speech.whenIHear": "[PHRASE] ifadesini duyduğunda",
    "speech.defaultWhenIHearValue": "hadi başlayalım",
    "speech.listenAndWait": "dinle ve bekle",
    "gui.dialog.prompt": "İleti",
    "gui.dialog.pictureAINotNull": "cannot be null",
    "gui.dialog.pictureAIInitServerError": "Error initializing the server, please check the account number and secret key"
  },
  "uk": {
    "gui.extensionName.speechRecognition": "Розпізнавання мовлення",
    "gui.blocklyText.pictureai.initUserToken": "Перейти до окремого облікового запису[MODAL]",
    "speech.whenIHear": "коли я чую [PHRASE]",
    "speech.defaultWhenIHearValue": "вперед",
    "speech.listenAndWait": "слухати і чекати",
    "speech.getSpeech": "Результат розпізнавання",
    "speech.setRecordTime": "Встановити час запису на [TIME]",
    "speech.stopRecord": "Зупинити розпізнавання мовлення",
    "speech.controlSonogram": "[CONTROL] Сонограма",
    "speech.setServer": "Перемкнути сервер розпізнавання мовлення на [SERVER]",
    "speech.show": "Показати",
    "speech.hide": "Приховати",
    "speech.server1": "Сервер1",
    "speech.server2": "Сервер2",
    "gui.dialog.prompt": "Примітка",
    "gui.dialog.pictureAINotNull": "Не може бути порожнім",
    "gui.dialog.pictureAIInitServerError": "Помилка ініціалізації сервера, перевірте номер облікового запису та секретний ключ",
    "gui.blocklyText.baiduCloud.register": "Зареєструвати обліковий запис Baidu Cloud",
    "gui.blocklyText.button.accessTutorials": "Переглянути посібник користувача"
  },
  "zh-cn": {
    "gui.extensionName.speechRecognition": "语音识别",
    "gui.blocklyText.pictureai.initUserToken": "切换至独立账户[MODAL]",
    "speech.whenIHear": "当听到[PHRASE]",
    "speech.defaultWhenIHearValue": "开始",
    "speech.listenAndWait": "听候语音输入",
    "speech.getSpeech": "识别结果",
    "speech.setRecordTime": "设置每次听 [TIME] 秒",
    "speech.stopRecord": "语音识别结束听",
    "speech.controlSonogram": "[CONTROL] 声波图",
    "speech.setServer": "切换语音识别服务器为 [SERVER]",
    "speech.show": "显示",
    "speech.hide": "隐藏",
    "speech.server1": "服务器1",
    "speech.server2": "服务器2",
    "gui.dialog.prompt": "提示",
    "gui.dialog.pictureAINotNull": "不能为空",
    "gui.dialog.pictureAIInitServerError": "初始化服务器出错，请检查账号及秘钥",
    "gui.blocklyText.baiduCloud.register": "注册百度云账号",
    "gui.blocklyText.button.accessTutorials": "访问使用教程"
  },
  "zh-tw": {
    "gui.blocklyText.pictureai.initUserToken": "切換至獨立賬戶[MODAL]",
    "speech.whenIHear": "當收到語音 [PHRASE]",
    "speech.defaultWhenIHearValue": "開始吧",
    "speech.listenAndWait": "收聽並等待",
    "speech.getSpeech": "識別結果",
    "speech.setRecordTime": "設置每次聽 [TIME] 秒",
    "speech.stopRecord": "語音識別結束聽",
    "speech.controlSonogram": "[CONTROL] 聲波圖",
    "speech.setServer": "切換語音識別服務器為 [SERVER]",
    "speech.show": "顯示",
    "speech.hide": "隱藏",
    "speech.server1": "服務器1",
    "speech.server2": "服務器2",
    "gui.dialog.prompt": "提示",
    "gui.dialog.pictureAINotNull": "不能為空",
    "gui.dialog.pictureAIInitServerError": "初始化服務器出錯，請檢查賬號及秘鑰"
  }
};
exports["default"] = _default;

//# sourceURL=webpack:///./src/translation/locales/index.js?
}});
const value=module.exports;Ctor=value.default||value;if(typeof Ctor!=='function')throw new Error('WEB_PACKAGE_EXPORT_NOT_CONSTRUCTOR');loaded=true;}
return new Ctor(runtime,instanceId);},dispose(){disposed=true;Ctor=undefined;}};}
