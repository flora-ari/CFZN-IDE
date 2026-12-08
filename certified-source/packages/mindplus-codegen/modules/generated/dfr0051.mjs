// Pinned MindPlus 3731; original function expressions retained. See manifest.json and NOTICE.md.
class DFR0051 {}
Object.defineProperty(DFR0051.prototype, "readVoltage", {value: function readVoltage(block, parameter) {
      var pin = parameter.PIN.code;
      if (this.board === 'pico' || this.board === 'esp32s3bit') {
        pin = this.getPin(pin);
      } else {
        pin = pin.replace(/P/g, "");
      }
      this.addInclude('DFRobot_Libraries', '#include <DFRobot_Libraries.h>');
      this.addObject('analogVoltage', 'DFRobot_AnalogVoltage', 'analogVoltage;');
      this.addCode(["analogVoltage.getVoltage(".concat(pin, ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default DFR0051;
