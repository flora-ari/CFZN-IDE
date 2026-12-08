// Pinned MindPlus 3736; original function expressions retained. See manifest.json and NOTICE.md.
class SEN0132 {}
Object.defineProperty(SEN0132.prototype, "readCarbonMonoxide", {value: function readCarbonMonoxide(block, parameter) {
      var pin = parameter.PIN.code;
      if (this.board === 'pico') {
        pin = this.getPin(pin);
      } else if (this.board === 'esp32s3bit') {
        pin = this.getPin(pin);
      } else {
        pin = pin.replace(/P/g, "");
      }
      this.addCode(["analogRead(".concat(pin, ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default SEN0132;
