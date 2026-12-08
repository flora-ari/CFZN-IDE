// Pinned MindPlus 3823; original function expressions retained. See manifest.json and NOTICE.md.
class Eeprom {}
Object.defineProperty(Eeprom.prototype, "clear", {value: function clear(block, parameter) {
      this.addInclude('eeprom', '#include <DFRobot_eeprom.h>');
      this.addObject('eeprom', 'DFRobot_Eeprom', 'eeprom;');
      if (this.board === "esp32" || this.board === "pico" || this.board === "firebeetleesp32") {
        this.addSetup("eeprom.begin", "eeprom.begin();");
      }
      this.addCode("eeprom.clear();");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Eeprom.prototype, "read", {value: function read(block, parameter) {
      var ADDR = parameter.ADDR.code;
      this.addInclude('eeprom', '#include <DFRobot_eeprom.h>');
      this.addObject('eeprom', 'DFRobot_Eeprom', 'eeprom;');
      if (this.board === "esp32" || this.board === "pico" || this.board === "firebeetleesp32") {
        this.addSetup("eeprom.begin", "eeprom.begin();");
      }
      this.addCode(["eeprom.read(".concat(ADDR, ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Eeprom.prototype, "write", {value: function write(block, parameter) {
      var ADDR = parameter.ADDR.code;
      var DATA = parameter.DATA.code;
      this.addInclude('eeprom', '#include <DFRobot_eeprom.h>');
      this.addObject('eeprom', 'DFRobot_Eeprom', 'eeprom;');
      if (this.board === "esp32" || this.board === "pico" || this.board === "firebeetleesp32") {
        this.addSetup("eeprom.begin", "eeprom.begin();");
      }
      this.addCode("eeprom.write(".concat(ADDR, ",").concat(DATA, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Eeprom.prototype, "getCrc", {value: function getCrc(block, parameter) {
      var ADDRA = parameter.ADDRA.code;
      var ADDRB = parameter.ADDRB.code;
      this.addInclude('eeprom', '#include <DFRobot_eeprom.h>');
      this.addObject('eeprom', 'DFRobot_Eeprom', 'eeprom;');
      if (this.board === "esp32" || this.board === "pico" || this.board === "firebeetleesp32") {
        this.addSetup("eeprom.begin", "eeprom.begin();");
      }
      this.addCode(["eeprom.eeprom_crc(".concat(ADDRA, ",").concat(ADDRB, ")"), this.ORDER_ATOMIC]);
      return;
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Eeprom.prototype, "length", {value: function length(block, parameter) {
      this.addInclude('eeprom', '#include <DFRobot_eeprom.h>');
      this.addObject('eeprom', 'DFRobot_Eeprom', 'eeprom;');
      if (this.board === "esp32" || this.board === "pico" || this.board === "firebeetleesp32") {
        this.addSetup("eeprom.begin", "eeprom.begin();");
      }
      this.addCode(["eeprom.length()", this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default Eeprom;
