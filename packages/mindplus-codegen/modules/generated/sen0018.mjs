// Pinned MindPlus 3734; original function expressions retained. See manifest.json and NOTICE.md.
class SEN0018 {}
Object.defineProperty(SEN0018.prototype, "readInfraredMotion", {value: function readInfraredMotion(block, parameter) {
      var pin = parameter.PIN.code;
      if (this.board === 'pico' || this.board === 'esp32s3bit') {
        pin = this.getPin(pin);
        this.addSetup("digitalRead_".concat(pin), "pinMode(".concat(pin, ", INPUT);"));
      } else {
        pin = pin.replace(/P/g, "");
      }
      this.addCode(["digitalRead(".concat(pin, ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default SEN0018;
