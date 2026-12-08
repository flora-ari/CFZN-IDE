// Pinned MindPlus 3737; original function expressions retained. See manifest.json and NOTICE.md.
class DFR0061 {}
Object.defineProperty(DFR0061.prototype, "readJoyStickAxis", {value: function readJoyStickAxis(block, parameter) {
      var pin = parameter.PIN.code;
      if (this.board === 'pico' || this.board === 'esp32s3bit') {
        pin = this.getPin(pin);
      } else {
        pin = pin.replace(/P/g, "");
      }
      this.addCode(["analogRead(".concat(pin, ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0061.prototype, "readJoyStickButton", {value: function readJoyStickButton(block, parameter) {
      var pin = parameter.PIN.code;
      if (this.board === 'pico' || this.board === 'esp32s3bit') {
        pin = this.getPin(pin);
        this.addSetup("digitalRead_".concat(pin), "pinMode(".concat(pin, ", INPUT);"));
      } else {
        pin = pin.replace(/P/g, "");
      }
      this.addCode(["!digitalRead(".concat(pin, ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default DFR0061;
