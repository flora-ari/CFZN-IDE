// Pinned MindPlus 3716; original function expressions retained. See manifest.json and NOTICE.md.
class DFR0022 {}
Object.defineProperty(DFR0022.prototype, "readGrayscale", {value: function readGrayscale(block, parameter) {
      var pin = parameter.PIN.code;
      if (this.board === 'pico') {
        pin = this.getPin(pin);
      } else {
        pin = pin.replace(/P/g, "");
      }
      this.addCode(["analogRead(".concat(pin, ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default DFR0022;
