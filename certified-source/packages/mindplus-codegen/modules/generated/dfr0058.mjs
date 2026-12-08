// Pinned MindPlus 3733; original function expressions retained. See manifest.json and NOTICE.md.
class DFR0058 {}
Object.defineProperty(DFR0058.prototype, "readRotation", {value: function readRotation(block, parameter) {
      if (this.board === 'esp32s3bit') {
        var pin = parameter.PIN.code;
        this.addCode(["analogRead(".concat(this.getPin(pin), ")"), this.ORDER_ATOMIC]);
      } else {
        var _pin = parameter.PIN.code.replace(/P/g, "");
        this.addCode(["analogRead(".concat(_pin, ")"), this.ORDER_ATOMIC]);
      }
    }, writable: true, enumerable: false, configurable: true});
export default DFR0058;
