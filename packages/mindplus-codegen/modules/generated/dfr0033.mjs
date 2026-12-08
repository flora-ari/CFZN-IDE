// Pinned MindPlus 3729; original function expressions retained. See manifest.json and NOTICE.md.
class DFR0033 {}
Object.defineProperty(DFR0033.prototype, "readMagnetic", {value: function readMagnetic(block, parameter) {
      var pin = parameter.PIN.code;
      if (this.board === 'pico' || this.board === 'esp32s3bit') {
        pin = this.getPin(pin);
        this.addSetup("digitalRead_".concat(pin), "pinMode(".concat(pin, ", INPUT);"));
      } else {
        pin = pin.replace(/P/g, "");
      }
      this.addCode(["digitalRead(".concat(pin, ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default DFR0033;
