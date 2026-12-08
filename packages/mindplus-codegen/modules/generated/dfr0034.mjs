// Pinned MindPlus 3730; original function expressions retained. See manifest.json and NOTICE.md.
class DFR0034 {}
Object.defineProperty(DFR0034.prototype, "readSound", {value: function readSound(block, parameter) {
      var pin = parameter.PIN.code;
      if (this.board === 'pico' || this.board === 'esp32s3bit') {
        pin = this.getPin(pin);
      } else {
        pin = pin.replace(/P/g, "");
      }
      this.addCode(["analogRead(".concat(pin, ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default DFR0034;
