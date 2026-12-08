// Pinned MindPlus 3806; original function expressions retained. See manifest.json and NOTICE.md.
class DFR0021 {}
Object.defineProperty(DFR0021.prototype, "setLed", {value: function setLed(block, parameter) {
      var pin = parameter.PIN.code;
      if (this.board === 'pico') {
        pin = this.getPin(pin);
        this.addSetup("dfr0028", "pinMode(".concat(pin, ", OUTPUT);"));
      } else {
        pin = pin.replace(/P/g, "");
      }
      var _switch = parameter.SWITCH.code;
      if (_switch == 'Open') {
        this.addCode("digitalWrite(".concat(pin, ", HIGH);"));
      } else {
        this.addCode("digitalWrite(".concat(pin, ", LOW);"));
      }
    }, writable: true, enumerable: false, configurable: true});
export default DFR0021;
