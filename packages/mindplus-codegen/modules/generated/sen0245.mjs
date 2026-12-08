// Pinned MindPlus 3742; original function expressions retained. See manifest.json and NOTICE.md.
class SEN0245 {}
Object.defineProperty(SEN0245.prototype, "init", {value: function init(block, parameter) {
      this.addInclude('DFRobot_VL53L0X', '#include <DFRobot_VL53L0X.h>');
      this.addObject('DFRobot_VL53L0X', 'DFRobot_VL53L0X', 'vl53l0x;');
      this.addSetup("vl53l0x.begin", "", true);
      this.addCode("vl53l0x.begin();");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0245.prototype, "setVL53L0X", {value: function setVL53L0X(block, parameter) {
      var precision = parameter.PRECISION.code;
      var mode = parameter.VALUE.code;
      this.addInclude('DFRobot_VL53L0X', '#include <DFRobot_VL53L0X.h>');
      this.addObject('DFRobot_VL53L0X', 'DFRobot_VL53L0X', 'vl53l0x;');
      this.addSetup("vl53l0x.begin", "vl53l0x.begin(0x50);");
      this.addCode("vl53l0x.setMode(vl53l0x.".concat(precision, ", vl53l0x.").concat(mode, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0245.prototype, "readVL53L0X", {value: function readVL53L0X(block, parameter) {
      this.addInclude('DFRobot_VL53L0X', '#include <DFRobot_VL53L0X.h>');
      this.addObject('DFRobot_VL53L0X', 'DFRobot_VL53L0X', 'vl53l0x;');
      this.addSetup("vl53l0x.begin", "vl53l0x.begin(0x50);");
      this.addCode(["vl53l0x.getDistance()", this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default SEN0245;
