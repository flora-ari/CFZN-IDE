// Pinned MindPlus 3779; original function expressions retained. See manifest.json and NOTICE.md.
class SEN0536 {}
Object.defineProperty(SEN0536.prototype, "init", {value: function init(block, parameter) {
      this.addInclude('DFRobot_SCD4X.h', '#include "DFRobot_SCD4X.h"');
      this.addObject('scd4x', 'DFRobot_SCD4X', 'scd4x(&Wire, 0x62);');
      this.addSetup('scd4x.begin', "while(!scd4x.begin()){};");
      this.addSetup('scd4x.setTempComp', "scd4x.setTempComp(4.0);");
      this.addSetup('scd4x.setSensorAltitude', "scd4x.setSensorAltitude(540);");
      this.addSetup('scd4x.enablePeriodMeasure', "scd4x.enablePeriodMeasure(SCD4X_START_PERIODIC_MEASURE);");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0536.prototype, "available", {value: function available(block, parameter) {
      this.addInclude('DFRobot_SCD4X.h', '#include "DFRobot_SCD4X.h"');
      this.addObject('scd4x', 'DFRobot_SCD4X', 'scd4x(&Wire, 0x62);');
      this.addCode("scd4x.getDataReadyStatus()");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0536.prototype, "readData", {value: function readData(block, parameter) {
      this.addInclude('DFRobot_SCD4X.h', '#include "DFRobot_SCD4X.h"');
      this.addObject('scd4x', 'DFRobot_SCD4X', 'scd4x(&Wire, 0x62);');
      this.addObject('scd4x::sSensorMeasurement_t', 'DFRobot_SCD4X::sSensorMeasurement_t', 'data;');
      this.addCode("scd4x.readMeasurement(&data);");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0536.prototype, "getData", {value: function getData(block, parameter) {
      var dat = parameter.DAT.code;
      this.addInclude('DFRobot_SCD4X.h', '#include "DFRobot_SCD4X.h"');
      this.addObject('scd4x', 'DFRobot_SCD4X', 'scd4x(&Wire, 0x62);');
      this.addCode("".concat(dat));
    }, writable: true, enumerable: false, configurable: true});
export default SEN0536;
