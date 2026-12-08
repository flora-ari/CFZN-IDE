// Pinned MindPlus 3794; original function expressions retained. See manifest.json and NOTICE.md.
class DFR0017 {}
Object.defineProperty(DFR0017.prototype, "setRelay", {value: function setRelay(block, parameter) {
      var pin = parameter.PIN.code;
      if (this.board === 'pico' || this.board === 'esp32s3bit') {
        pin = this.getPin(pin);
      } else {
        pin = pin.replace(/P/g, "");
      }
      var _switch = parameter.SWITCH.code;
      if (this.board === 'pico' || this.board === 'esp32s3bit') {
        this.addSetup("pinMode_".concat(pin), "pinMode(".concat(pin, ", OUTPUT);"));
        if (_switch == 'Open') {
          this.addCode("digitalWrite(".concat(pin, ", HIGH);"));
        } else {
          this.addCode("digitalWrite(".concat(pin, ", LOW);"));
        }
      } else {
        if (_switch == 'Open') {
          this.addCode("digitalWrite(".concat(pin, ", HIGH);"));
        } else {
          this.addCode("digitalWrite(".concat(pin, ", LOW);"));
        }
      }
    }, writable: true, enumerable: false, configurable: true});
export default DFR0017;
