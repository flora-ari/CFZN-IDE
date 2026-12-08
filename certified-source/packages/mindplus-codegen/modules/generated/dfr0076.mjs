// Pinned MindPlus 3738; original function expressions retained. See manifest.json and NOTICE.md.
class DFR0076 {}
Object.defineProperty(DFR0076.prototype, "readFlameSensor", {value: function readFlameSensor(block, parameter) {
      var pin = parameter.PIN.code;
      if (this.board === 'pico' || this.board === 'esp32s3bit') {
        pin = this.getPin(pin);
      } else if (this.board !== "esp32") {
        pin = pin.replace(/P/g, "");
      }
      this.addCode(["analogRead(".concat(pin, ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default DFR0076;
