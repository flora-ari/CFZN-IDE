// Pinned MindPlus 3818; original function expressions retained. See manifest.json and NOTICE.md.
class DFR0017 {}
Object.defineProperty(DFR0017.prototype, "eepromSensorInit", {value: function eepromSensorInit(block, parameter) {
      var addr = parameter.IICADDR.code;
      this.addInclude('DFRobot_24LC256', '#include <DFRobot_24LC256.h>');
      this.addObject('iiceeprom', "DFRobot_24LC256", "iiceeprom;");
      this.addSetup("iiceeprom.begin", "", true);
      this.addCode("iiceeprom.begin(".concat(addr, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0017.prototype, "eepromWriteString", {value: function eepromWriteString(block, parameter) {
      var key = parameter.KEY.code;
      var value = parameter.VALUE.code;
      this.addInclude('DFRobot_24LC256', '#include <DFRobot_24LC256.h>');
      this.addObject('iiceeprom', "DFRobot_24LC256", "iiceeprom;");
      this.addSetup("iiceeprom.begin", "iiceeprom.begin(0x50);");
      this.addCode("iiceeprom.write(".concat(key, ", ").concat(value, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0017.prototype, "eepromWriteNumber", {value: function eepromWriteNumber(block, parameter) {
      var key = parameter.KEY.code;
      var value = parameter.VALUE.code;
      this.addInclude('DFRobot_24LC256', '#include <DFRobot_24LC256.h>');
      this.addObject('iiceeprom', "DFRobot_24LC256", "iiceeprom;");
      this.addSetup("iiceeprom.begin", "iiceeprom.begin(0x50);");
      this.addCode("iiceeprom.write(".concat(key, ", ").concat(value, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0017.prototype, "eepromReadString", {value: function eepromReadString(block, parameter) {
      var key = parameter.KEY.code;
      this.addInclude('DFRobot_24LC256', '#include <DFRobot_24LC256.h>');
      this.addObject('iiceeprom', "DFRobot_24LC256", "iiceeprom;");
      this.addSetup("iiceeprom.begin", "iiceeprom.begin(0x50);");
      this.addCode(["iiceeprom.readString(".concat(key, ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0017.prototype, "eepromReadNumber", {value: function eepromReadNumber(block, parameter) {
      var key = parameter.KEY.code;
      this.addInclude('DFRobot_24LC256', '#include <DFRobot_24LC256.h>');
      this.addObject('iiceeprom', "DFRobot_24LC256", "iiceeprom;");
      this.addSetup("iiceeprom.begin", "iiceeprom.begin(0x50);");
      this.addCode(["iiceeprom.readNumber(".concat(key, ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0017.prototype, "eepromDeleteData", {value: function eepromDeleteData(block, parameter) {
      var key = parameter.KEY.code;
      this.addInclude('DFRobot_24LC256', '#include <DFRobot_24LC256.h>');
      this.addObject('iiceeprom', "DFRobot_24LC256", "iiceeprom;");
      this.addSetup("iiceeprom.begin", "iiceeprom.begin(0x50);");
      this.addCode("iiceeprom.remove(".concat(key, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0017.prototype, "eepromPrint", {value: function eepromPrint(block, parameter) {
      var baud = parameter.BAUD.code;
      this.addInclude('DFRobot_24LC256', '#include <DFRobot_24LC256.h>');
      this.addObject('iiceeprom', "DFRobot_24LC256", "iiceeprom;");
      this.addSetup("iiceeprom.begin", "iiceeprom.begin(0x50);");
      this.addCode("iiceeprom.printNameList(".concat(baud, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0017.prototype, "eepromGetInfo", {value: function eepromGetInfo(block, parameter) {
      var infoType = parameter.INFOTYPE.code;
      this.addInclude('DFRobot_24LC256', '#include <DFRobot_24LC256.h>');
      this.addObject('iiceeprom', "DFRobot_24LC256", "iiceeprom;");
      this.addSetup("iiceeprom.begin", "iiceeprom.begin(0x50);");
      this.addCode(["iiceeprom.".concat(infoType, "()"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0017.prototype, "eepromGetIsName", {value: function eepromGetIsName(block, parameter) {
      var key = parameter.KEY.code;
      this.addInclude('DFRobot_24LC256', '#include <DFRobot_24LC256.h>');
      this.addObject('iiceeprom', "DFRobot_24LC256", "iiceeprom;");
      this.addSetup("iiceeprom.begin", "iiceeprom.begin(0x50);");
      this.addCode(["iiceeprom.exists(".concat(key, ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0017.prototype, "eepromGetType", {value: function eepromGetType(block, parameter) {
      var key = parameter.KEY.code;
      var type = parameter.TYPE.code;
      var code;
      if (type === 'TEXT') {
        code = "iiceeprom.isString(".concat(key, ")");
      } else {
        code = "iiceeprom.isNumber(".concat(key, ")");
      }
      this.addInclude('DFRobot_24LC256', '#include <DFRobot_24LC256.h>');
      this.addObject('iiceeprom', "DFRobot_24LC256", "iiceeprom;");
      this.addSetup("iiceeprom.begin", "iiceeprom.begin(0x50);");
      this.addCode([code, this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0017.prototype, "eepromFormat", {value: function eepromFormat(block, parameter) {
      this.addInclude('DFRobot_24LC256', '#include <DFRobot_24LC256.h>');
      this.addObject('iiceeprom', "DFRobot_24LC256", "iiceeprom;");
      this.addSetup("iiceeprom.begin", "iiceeprom.begin(0x50);");
      this.addCode("iiceeprom.format();");
    }, writable: true, enumerable: false, configurable: true});
export default DFR0017;
