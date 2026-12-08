// Pinned MindPlus 3784; original function expressions retained. See manifest.json and NOTICE.md.
class SEN0619 {}
Object.defineProperty(SEN0619.prototype, "begin", {value: function begin(block, parameter) {
      this.addInclude('DFRobot_BMM350.h', '#include "DFRobot_BMM350.h"');
      this.addObject('DFRobot_BMM350_I2C', 'DFRobot_BMM350_I2C', 'bmm350(&Wire, 0x14);');
      this.addSetup('bmm350.begin', "bmm350.begin();");
      this.addSetup('bmm350.setOperationMode', "bmm350.setOperationMode(eBmm350NormalMode);");
      this.addSetup('bmm350.setPresetMode', "bmm350.setPresetMode(BMM350_PRESETMODE_HIGHACCURACY);");
      this.addSetup('bmm350.setRate', "bmm350.setRate(BMM350_DATA_RATE_25HZ);");
      this.addSetup('bmm350.setMeasurementXYZ', "bmm350.setMeasurementXYZ();");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0619.prototype, "getDataResults", {value: function getDataResults(block, parameter) {
      this.addInclude('DFRobot_BMM350.h', '#include "DFRobot_BMM350.h"');
      this.addObject('DFRobot_BMM350_I2C', 'DFRobot_BMM350_I2C', 'bmm350(&Wire, 0x14);');
      this.addObject('sBmm350MagData_t', 'sBmm350MagData_t', 'magData;');
      this.addCode("magData = bmm350.getGeomagneticData();");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0619.prototype, "getData", {value: function getData(block, parameter) {
      var type = parameter.MAGDATA.code;
      this.addInclude('DFRobot_BMM350.h', '#include "DFRobot_BMM350.h"');
      this.addObject('DFRobot_BMM350_I2C', 'DFRobot_BMM350_I2C', 'bmm350(&Wire, 0x14);');
      this.addObject('sBmm350MagData_t', 'sBmm350MagData_t', 'magData;');
      if (type === 'x') {
        this.addCode("magData.x");
      } else if (type === 'y') {
        this.addCode("magData.y");
      } else if (type === 'z') {
        this.addCode("magData.z");
      } else {
        this.addCode("bmm350.getCompassDegree()");
      }
    }, writable: true, enumerable: false, configurable: true});
export default SEN0619;
