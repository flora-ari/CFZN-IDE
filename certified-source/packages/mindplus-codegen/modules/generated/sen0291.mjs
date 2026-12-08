// Pinned MindPlus 3747; original function expressions retained. See manifest.json and NOTICE.md.
class SEN0291 {}
Object.defineProperty(SEN0291.prototype, "sen0291Init", {value: function sen0291Init(block, parameter) {
      var addr = parameter.IICADDR.code;
      this.addInclude("DFRobot_INA219", "#include <DFRobot_INA219.h>");
      this.addObject("ina219", "DFRobot_INA219_IIC", "ina219;");
      this.addSetup("ina219.begin", "", true);
      this.addCode("ina219.begin(".concat(addr, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0291.prototype, "sen0291Read", {value: function sen0291Read(block, parameter) {
      var load = parameter.LOAD.code;
      var code = "";
      if (load === "VOLTAGE") {
        code = "ina219.getBusVoltageMV()";
      } else if (load === "ELECTRIC") {
        code = "ina219.getCurrentMA()";
      } else if (load === "POWER") {
        code = "ina219.getPowerMW()";
      } else {
        code = "ina219.getShuntVoltageMV()";
      }
      this.addInclude("DFRobot_INA219", "#include <DFRobot_INA219.h>");
      this.addObject("ina219", "DFRobot_INA219_IIC", "ina219;");
      this.addSetup("ina219.begin", "ina219.begin(0x45);");
      this.addCode(["".concat(code), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0291.prototype, "sen0291Calibration", {value: function sen0291Calibration(block, parameter) {
      var ext = parameter.EXT.code;
      this.addInclude("DFRobot_INA219", "#include <DFRobot_INA219.h>");
      this.addObject("ina219", "DFRobot_INA219_IIC", "ina219;");
      this.addSetup("ina219.begin", "ina219.begin(0x45);");
      this.addCode("ina219.linearCalibrate(".concat(ext, ");"));
    }, writable: true, enumerable: false, configurable: true});
export default SEN0291;
