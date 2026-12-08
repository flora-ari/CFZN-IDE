// Pinned MindPlus 3769; original function expressions retained. See manifest.json and NOTICE.md.
class SEN0376 {}
Object.defineProperty(SEN0376.prototype, "weightInit", {value: function weightInit(block, parameter) {
      var addr = parameter.ADDR.code;
      this.addInclude('DFRobot_HX711_I2C', '#include <DFRobot_HX711_I2C.h>');
      this.addObject('hx711', 'DFRobot_HX711_I2C', "hx711(&Wire ,".concat(addr, ");"));
      this.addSetup("hx711.begin", "while(!hx711.begin());");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0376.prototype, "weightCal", {value: function weightCal(block, parameter) {
      var cal = parameter.CAL.code;
      this.addCode("hx711.setCalWeight(".concat(cal, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0376.prototype, "weightAutoCal", {value: function weightAutoCal(block, parameter) {
      var cal = parameter.CAL.code;
      this.addCode("hx711.setThreshold(".concat(cal, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0376.prototype, "weightStartUpCal", {value: function weightStartUpCal(block, parameter) {
      this.addCode("hx711.enableCal();");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0376.prototype, "IsSucesse", {value: function IsSucesse(block, parameter) {
      this.addCode("hx711.getCalFlag()");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0376.prototype, "setCal", {value: function setCal(block, parameter) {
      this.addCode("hx711.setCalibration(hx711.getCalibration());");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0376.prototype, "getWeightValue", {value: function getWeightValue(block, parameter) {
      this.addCode("(hx711.readWeight())");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0376.prototype, "getCalValue", {value: function getCalValue(block, parameter) {
      this.addCode("(hx711.getCalibration())");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0376.prototype, "setCalValue", {value: function setCalValue(block, parameter) {
      var cal = parameter.CAL.code;
      this.addCode("hx711.setCalibration(".concat(cal, ");"));
    }, writable: true, enumerable: false, configurable: true});
export default SEN0376;
