// Pinned MindPlus 3765; original function expressions retained. See manifest.json and NOTICE.md.
class SEN0318 {}
Object.defineProperty(SEN0318.prototype, "CCS811init", {value: function CCS811init(block, parameter) {
      var time = parameter.TIME.code;
      this.addInclude('DFRobot_CCS811_I2C', '#include <DFRobot_CCS811_I2C.h>');
      this.addObject('ccs811', 'DFRobot_CCS811_I2C', 'ccs811;');
      this.addSetup("ccs811.begin", "while(ccs811.begin() != 0);");
      if (time !== "close") {
        this.addSetup("ccs811.setMeasCycle", "ccs811.setMeasCycle(ccs811.eCycle_".concat(time, ");"));
      } else {
        this.addSetup("ccs811.setMeasCycle", "ccs811.setMeasCycle(ccs811.eClosed);");
      }
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0318.prototype, "writeBaseline", {value: function writeBaseline(block, parameter) {
      var base = parameter.BASE.code;
      this.addInclude('DFRobot_CCS811_I2C', '#include <DFRobot_CCS811_I2C.h>');
      this.addObject('ccs811', 'DFRobot_CCS811_I2C', 'ccs811;');
      this.addCode("ccs811.writeBaseLine(".concat(base, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0318.prototype, "readValueBool", {value: function readValueBool(block, parameter) {
      this.addInclude('DFRobot_CCS811_I2C', '#include <DFRobot_CCS811_I2C.h>');
      this.addObject('ccs811', 'DFRobot_CCS811_I2C', 'ccs811;');
      this.addCode("ccs811.checkDataReady()");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0318.prototype, "readCO2TVCO", {value: function readCO2TVCO(block, parameter) {
      var type = parameter.TYPE.code;
      this.addInclude('DFRobot_CCS811_I2C', '#include <DFRobot_CCS811_I2C.h>');
      this.addObject('ccs811', 'DFRobot_CCS811_I2C', 'ccs811;');
      if (type === "CO2(ppm)") {
        this.addCode("ccs811.getCO2PPM()");
      } else {
        this.addCode("ccs811.getTVOCPPB()");
      }
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0318.prototype, "CCS811ReadBaseline", {value: function CCS811ReadBaseline(block, parameter) {
      this.addInclude('DFRobot_CCS811_I2C', '#include <DFRobot_CCS811_I2C.h>');
      this.addObject('ccs811', 'DFRobot_CCS811_I2C', 'ccs811;');
      this.addSetup("ccs811.begin", "while(ccs811.begin() != 0);");
      this.addCode("ccs811.readBaseLine()");
    }, writable: true, enumerable: false, configurable: true});
export default SEN0318;
