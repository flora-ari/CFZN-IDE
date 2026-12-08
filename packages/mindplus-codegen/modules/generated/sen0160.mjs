// Pinned MindPlus 3751; original function expressions retained. See manifest.json and NOTICE.md.
class SEN0160 {}
Object.defineProperty(SEN0160.prototype, "init", {value: function init(block, parameter) {
      var DOUT = this.getPin(parameter.DOUT.code);
      var SCK = this.getPin(parameter.SCK.code);
      var VALUE = parameter.VALUE.code;
      this.addInclude('DFRobot_Hx711', '#include <DFRobot_Hx711.h>');
      this.addObject("Hx711".concat(DOUT).concat(SCK), "Hx711", "scale".concat(DOUT).concat(SCK, ";"));
      this.addSetup("scale".concat(DOUT).concat(SCK, ".begin"), "scale".concat(DOUT).concat(SCK, ".begin(").concat(DOUT, ",").concat(SCK, ");"));
      this.addCode("scale".concat(DOUT).concat(SCK, ".setScale(").concat(VALUE, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0160.prototype, "readValue", {value: function readValue(block, parameter) {
      var DOUT = this.getPin(parameter.DOUT.code);
      var SCK = this.getPin(parameter.SCK.code);
      this.addInclude('DFRobot_Hx711', '#include <DFRobot_Hx711.h>');
      this.addObject("Hx711".concat(DOUT).concat(SCK), "Hx711", "scale".concat(DOUT).concat(SCK, ";"));
      this.addSetup("scale".concat(DOUT).concat(SCK, ".begin"), "scale".concat(DOUT).concat(SCK, ".begin(").concat(DOUT, ",").concat(SCK, ");"));
      this.addCode(["scale".concat(DOUT).concat(SCK, ".getGram()"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default SEN0160;
