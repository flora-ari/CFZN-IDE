// Pinned MindPlus 3719; original function expressions retained. See manifest.json and NOTICE.md.
class SEN0304 {}
Object.defineProperty(SEN0304.prototype, "initialIICAddr", {value: function initialIICAddr(block, parameter) {
      var addr = parameter.ADDR.code;
      if (parameter.ADDR.parType === "text") {
        addr = addr.replace(/\"/g, "");
        if (isNaN(addr)) {
          addr = 0x11;
        }
      }
      this.addInclude('Dfrobot_UltrasonicIIC', '#include <Dfrobot_UltrasonicIIC.h>');
      this.addObject('ult', 'Dfrobot_UltrasonicIIC', 'ult;');
      this.addSetup("ult.begin", "", true);
      this.addCode("ult.begin(".concat(addr, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0304.prototype, "changeI2CAddr", {value: function changeI2CAddr(block, parameter) {
      var addr = parameter.ADDR.code;
      if (parameter.ADDR.parType === "text") {
        addr = addr.replace(/\"/g, "");
        if (isNaN(addr)) {
          addr = 0x11;
        }
      }
      this.addInclude('Dfrobot_UltrasonicIIC', '#include <Dfrobot_UltrasonicIIC.h>');
      this.addObject('ult', 'Dfrobot_UltrasonicIIC', 'ult;');
      this.addCode("ult.changeAddr(".concat(addr, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0304.prototype, "readDistance", {value: function readDistance(block, parameter) {
      this.addInclude('Dfrobot_UltrasonicIIC', '#include <Dfrobot_UltrasonicIIC.h>');
      this.addObject('ult', 'Dfrobot_UltrasonicIIC', 'ult;');
      this.addSetup("ult.begin", "ult.begin(0x11);");
      this.addCode(["ult.getDistanceCm()", this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0304.prototype, "readTemperature", {value: function readTemperature(block, parameter) {
      this.addInclude('Dfrobot_UltrasonicIIC', '#include <Dfrobot_UltrasonicIIC.h>');
      this.addObject('ult', 'Dfrobot_UltrasonicIIC', 'ult;');
      this.addSetup("ult.begin", "ult.begin(0x11);");
      this.addCode(["ult.getTemperature()", this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default SEN0304;
