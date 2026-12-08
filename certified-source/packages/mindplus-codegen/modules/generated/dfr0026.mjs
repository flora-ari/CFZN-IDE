// Pinned MindPlus 3724; original function expressions retained. See manifest.json and NOTICE.md.
class DFR0026 {}
Object.defineProperty(DFR0026.prototype, "readAmbientLight", {value: function readAmbientLight(block, parameter) {
      var pin = parameter.PIN.code;
      if (this.board === 'pico' || this.board === 'esp32s3bit') {
        pin = this.getPin(pin);
      } else {
        pin = pin.replace(/P/g, "");
      }
      this.addCode(["analogRead(".concat(pin, ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default DFR0026;
