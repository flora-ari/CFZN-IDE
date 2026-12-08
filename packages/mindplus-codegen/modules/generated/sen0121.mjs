// Pinned MindPlus 3741; original function expressions retained. See manifest.json and NOTICE.md.
class SEN0121 {}
Object.defineProperty(SEN0121.prototype, "readSteam", {value: function readSteam(block, parameter) {
      if (this.board === 'esp32s3bit') {
        var pin = parameter.PIN.code;
        this.addCode(["analogRead(".concat(this.getPin(pin), ")"), this.ORDER_ATOMIC]);
      } else {
        var _pin = parameter.PIN.code.replace(/P/g, "");
        this.addCode(["analogRead(".concat(_pin, ")"), this.ORDER_ATOMIC]);
      }
    }, writable: true, enumerable: false, configurable: true});
export default SEN0121;
