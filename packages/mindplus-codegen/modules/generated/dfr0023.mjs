// Pinned MindPlus 3723; original function expressions retained. See manifest.json and NOTICE.md.
class DFR0023 {}
Object.defineProperty(DFR0023.prototype, "readLM35", {value: function readLM35(block, parameter) {
      if (this.board === 'esp32s3bit') {
        var pin = parameter.PIN.code;
        this.addInclude("DFRobot_Libraries", "#include <DFRobot_Libraries.h>");
        this.addObject("LM35", "DFRobot_LM35", "LM35;");
        this.addCode(["LM35.getTemperature(".concat(this.getPin(pin), ")"), this.ORDER_ATOMIC]);
      } else {
        var _pin = parameter.PIN.code.replace(/P/g, "");
        this.addInclude("DFRobot_Libraries", "#include <DFRobot_Libraries.h>");
        this.addObject("LM35", "DFRobot_LM35", "LM35;");
        this.addCode(["LM35.getTemperature(".concat(_pin, ")"), this.ORDER_ATOMIC]);
      }
    }, writable: true, enumerable: false, configurable: true});
export default DFR0023;
