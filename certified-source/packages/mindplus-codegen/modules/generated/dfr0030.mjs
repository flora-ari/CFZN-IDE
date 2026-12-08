// Pinned MindPlus 3728; original function expressions retained. See manifest.json and NOTICE.md.
class DFR0030 {}
Object.defineProperty(DFR0030.prototype, "readTouch", {value: function readTouch(block, parameter) {
      var pin = parameter.PIN.code;
      if (this.board === 'pico' || this.board === 'esp32s3bit') {
        pin = this.getPin(pin);
        this.addSetup("digitalRead_".concat(pin), "pinMode(".concat(pin, ", INPUT);"));
      } else {
        pin = pin.replace(/P/g, "");
      }
      this.addCode(["digitalRead(".concat(pin, ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default DFR0030;
