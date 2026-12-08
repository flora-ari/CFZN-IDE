// Pinned MindPlus 3726; original function expressions retained. See manifest.json and NOTICE.md.
class DFR0028 {}
Object.defineProperty(DFR0028.prototype, "readTiltSensor", {value: function readTiltSensor(block, parameter) {
      if (this.board === 'pico') {
        var pin = parseInt(parameter.PIN.code.slice(2));
        this.addSetup("dfr0028", "pinMode(".concat(pin, ", INPUT);"));
        this.addCode("digitalRead(".concat(pin, ")"));
      } else if (this.board === 'esp32s3bit') {
        var _pin = parameter.PIN.code;
        this.addSetup("dfr0028", "pinMode(".concat(_pin, ", INPUT);"));
        this.addCode(["digitalRead(".concat(this.getPin(_pin), ")"), this.ORDER_ATOMIC]);
      } else {
        var _pin2 = parameter.PIN.code.replace(/P/g, "");
        this.addCode(["digitalRead(".concat(_pin2, ")"), this.ORDER_ATOMIC]);
      }
    }, writable: true, enumerable: false, configurable: true});
export default DFR0028;
