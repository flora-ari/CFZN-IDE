// Pinned MindPlus 3773; original function expressions retained. See manifest.json and NOTICE.md.
class SEN0514 {}
Object.defineProperty(SEN0514.prototype, "ens160Init", {value: function ens160Init(block, parameter) {
      var addr = parameter.ADDR.code;
      this.addInclude('DFRobot_ENS160', '#include <DFRobot_ENS160.h>');
      this.addObject('ens160', 'DFRobot_ENS160_I2C', "ens160(&Wire, ".concat(addr, ");"));
      this.addSetup("ens160.begin", "ens160.begin();");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0514.prototype, "ens160SetMode", {value: function ens160SetMode(block, parameter) {
      var mode = parameter.MODE.code;
      this.addInclude('DFRobot_ENS160', '#include <DFRobot_ENS160.h>');
      this.addObject('ens160', 'DFRobot_ENS160_I2C', "ens160(&Wire, 0x53);");
      this.addSetup("ens160.begin", "ens160.begin();");
      this.addCode("ens160.setPWRMode(ENS160_".concat(mode, "_MODE);"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0514.prototype, "ens160CalComp", {value: function ens160CalComp(block, parameter) {
      var temp = parameter.TEMP.code;
      var humi = parameter.HUMI.code;
      this.addInclude('DFRobot_ENS160', '#include <DFRobot_ENS160.h>');
      this.addObject('ens160', 'DFRobot_ENS160_I2C', "ens160(&Wire, 0x53);");
      this.addSetup("ens160.begin", "ens160.begin();");
      this.addCode("ens160.setTempAndHum(".concat(temp, ",").concat(humi, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0514.prototype, "ens160GetValue", {value: function ens160GetValue(block, parameter) {
      var index = parameter.VALUE.code;
      this.addInclude('DFRobot_ENS160', '#include <DFRobot_ENS160.h>');
      this.addObject('ens160', 'DFRobot_ENS160_I2C', "ens160(&Wire, 0x53);");
      this.addSetup("ens160.begin", "ens160.begin();");
      if (index === 'ECO2') {
        this.addCode("ens160.getECO2()");
      } else if (index === 'TVOC') {
        this.addCode("ens160.getTVOC()");
      } else if (index === 'AQI') {
        this.addCode("ens160.getAQI()");
      } else {
        this.addCode("ens160.getENS160Status()");
      }
    }, writable: true, enumerable: false, configurable: true});
export default SEN0514;
