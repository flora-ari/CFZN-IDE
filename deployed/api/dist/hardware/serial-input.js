"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.serialObject = serialObject;
exports.serialUuid = serialUuid;
exports.serialOptions = serialOptions;
exports.serialInteger = serialInteger;
exports.serialQueryInteger = serialQueryInteger;
exports.serialBytes = serialBytes;
const api_error_1 = require("../common/api-error");
function serialObject(value, fields) {
    if (!value || typeof value !== 'object' || Array.isArray(value) || Object.keys(value).some(key => !fields.includes(key))) {
        throw (0, api_error_1.invalid)(`Provide only supported serial fields (${fields.join(', ')}).`);
    }
    return value;
}
function serialUuid(value, field) {
    if (typeof value !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value)) {
        throw (0, api_error_1.invalid)('Provide a UUID.', field);
    }
    return value.toLowerCase();
}
function serialOptions(value) {
    const input = serialObject(value, ['baudRate', 'dataBits', 'stopBits', 'parity', 'flowControl']);
    const { baudRate, dataBits, stopBits, parity, flowControl } = input;
    if (typeof baudRate !== 'number' || !Number.isInteger(baudRate) || baudRate < 1 || baudRate > 4294967295 ||
        (dataBits !== 7 && dataBits !== 8) || (stopBits !== 1 && stopBits !== 2) ||
        (parity !== 'none' && parity !== 'even' && parity !== 'odd') || (flowControl !== 'none' && flowControl !== 'hardware')) {
        throw (0, api_error_1.invalid)('Provide valid baudRate, dataBits, stopBits, parity and flowControl.', 'options');
    }
    return { baudRate, dataBits, stopBits, parity, flowControl };
}
function serialInteger(value, field, max, min = 0) {
    if (typeof value !== 'number' || !Number.isSafeInteger(value) || value < min || value > max)
        throw (0, api_error_1.invalid)('Provide an integer in the supported range.', field);
    return value;
}
function serialQueryInteger(value, field, max, fallback) {
    if (value === undefined && fallback !== undefined)
        return fallback;
    if (typeof value !== 'string' || !/^(0|[1-9][0-9]*)$/.test(value))
        throw (0, api_error_1.invalid)('Provide a nonnegative integer.', field);
    return serialInteger(Number(value), field, max);
}
function serialBytes(value) {
    if (typeof value !== 'string')
        throw (0, api_error_1.invalid)('Provide Base64 bytes.', 'dataBase64');
    if (value.length > 4 * Math.ceil(65536 / 3))
        throw (0, api_error_1.tooLarge)('Serial writes are limited to 64 KiB.');
    const bytes = Buffer.from(value, 'base64');
    if (bytes.toString('base64') !== value)
        throw (0, api_error_1.invalid)('Provide canonical Base64 bytes.', 'dataBase64');
    if (bytes.length > 65536)
        throw (0, api_error_1.tooLarge)('Serial writes are limited to 64 KiB.');
    return bytes;
}
