// Pinned MindPlus 3710; original function expressions retained. See manifest.json and NOTICE.md.
class SEN0228 {}
Object.defineProperty(SEN0228.prototype, "init", {value: function init(block, parameter) {
      this.addInclude('DFRobot_VEML7700', '#include <DFRobot_VEML7700.h>');
      this.addObject('veml7700', "DFRobot_VEML7700", "veml7700;");
      this.addSetup("veml7700.begin", "", true);
      this.addCode("veml7700.begin();");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0228.prototype, "readAmbientLight", {value: function readAmbientLight(block, parameter) {
      this.addInclude('DFRobot_VEML7700', '#include <DFRobot_VEML7700.h>');
      this.addObject('veml7700', "DFRobot_VEML7700", "veml7700;");
      this.addSetup("veml7700.begin", "veml7700.begin();");
      this.addCode(["veml7700.getALSLux()", this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default SEN0228;
