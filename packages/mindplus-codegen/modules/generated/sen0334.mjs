// Pinned MindPlus 3782; original function expressions retained. See manifest.json and NOTICE.md.
class SEN0334 {}
Object.defineProperty(SEN0334.prototype, "init", {value: function init(block, parameter) {
      var address = parameter.ADDRESS.code;
      this.addInclude('DFRobot_SHT3x.h', '#include "DFRobot_SHT3x.h"');
      this.addObject('sht3x', 'DFRobot_SHT3x', "sht3x(&Wire,".concat(address, ",4);"));
      this.addSetup('sht3x.begin', "while (sht3x.begin() != 0);");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0334.prototype, "getData", {value: function getData(block, parameter) {
      var data = parameter.DATA.code;
      this.addInclude('DFRobot_SHT3x.h', '#include "DFRobot_SHT3x.h"');
      this.addObject('sht3x', 'DFRobot_SHT3x', "sht3x(&Wire,0x45,4);", false);
      this.addCode("sht3x.".concat(data, "()"));
    }, writable: true, enumerable: false, configurable: true});
export default SEN0334;
