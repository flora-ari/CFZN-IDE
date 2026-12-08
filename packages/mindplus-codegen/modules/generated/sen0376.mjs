// Pinned MindPlus 3767; original function expressions retained. See manifest.json and NOTICE.md.
class SEN0376 {}
Object.defineProperty(SEN0376.prototype, "alcoholInit", {value: function alcoholInit(block, parameter) {
      var addr = parameter.ADDR.code;
      var mode = parameter.MODE.code;
      this.addInclude('DFRobot_Alcohol_I2C', '#include <DFRobot_Alcohol.h>');
      this.addObject('Alcohol', 'DFRobot_Alcohol_I2C', "Alcohol(&Wire ,".concat(addr, ");"));
      this.addSetup("Alcohol.begin", "while(!Alcohol.begin());");
      this.addSetup("Alcohol.mode", "Alcohol.SetModes(MEASURE_MODE_".concat(mode, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0376.prototype, "alcoholGetValue", {value: function alcoholGetValue(block, parameter) {
      var time = parameter.TIME.code;
      this.addCode("Alcohol.ReadAlcoholData(".concat(time, ")"));
    }, writable: true, enumerable: false, configurable: true});
export default SEN0376;
