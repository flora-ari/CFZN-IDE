// Pinned MindPlus 3805; original function expressions retained. See manifest.json and NOTICE.md.
class LCD1602 {}
Object.defineProperty(LCD1602.prototype, "initialIICAddr", {value: function initialIICAddr(block, parameter) {
      var addr = parameter.ADDR.code;
      if (parameter.ADDR.parType === 'text') {
        addr = addr.replace(/\"/g, "");
        if (isNaN(addr)) {
          addr = '0x20';
        }
      }
      this.addInclude('DFRobot_LiquidCrystal_I2C', '#include <DFRobot_LiquidCrystal_I2C.h>');
      this.addObject("lcd1602", "DFRobot_LiquidCrystal_I2C", "lcd1602;");
      this.addSetup("lcd1602.begin", "", true);
      this.addCode("lcd1602.begin(".concat(addr, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(LCD1602.prototype, "displayInLine", {value: function displayInLine(block, parameter) {
      var line = parameter.LINE.code;
      var str = parameter.TEXT.code;
      this.addInclude('DFRobot_LiquidCrystal_I2C', '#include <DFRobot_LiquidCrystal_I2C.h>');
      this.addObject("lcd1602", "DFRobot_LiquidCrystal_I2C", "lcd1602;");
      this.addSetup("lcd1602.begin", "lcd1602.begin(0x20);");
      this.addCode("lcd1602.printLine(uint32_t(".concat(line, "), ").concat(str, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(LCD1602.prototype, "displayInXY", {value: function displayInXY(block, parameter) {
      var str = parameter.TEXT.code;
      var x = parameter.X.code;
      var y = parameter.Y.code;
      this.addInclude('DFRobot_LiquidCrystal_I2C', '#include <DFRobot_LiquidCrystal_I2C.h>');
      this.addObject("lcd1602", "DFRobot_LiquidCrystal_I2C", "lcd1602;");
      this.addSetup("lcd1602.begin", "lcd1602.begin(0x20);");
      this.addCode("lcd1602.print(uint32_t(".concat(x, "), uint32_t(").concat(y, "), ").concat(str, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(LCD1602.prototype, "displayClear", {value: function displayClear(block, parameter) {
      this.addInclude('DFRobot_LiquidCrystal_I2C', '#include <DFRobot_LiquidCrystal_I2C.h>');
      this.addObject("lcd1602", "DFRobot_LiquidCrystal_I2C", "lcd1602;");
      this.addSetup("lcd1602.begin", "lcd1602.begin(0x20);");
      this.addCode("lcd1602.clear();");
    }, writable: true, enumerable: false, configurable: true});
export default LCD1602;
