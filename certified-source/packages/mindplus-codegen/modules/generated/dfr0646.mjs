// Pinned MindPlus 3810; original function expressions retained. See manifest.json and NOTICE.md.
class DFR0646 {}
Object.defineProperty(DFR0646.prototype, "tmi1650Init", {value: function tmi1650Init(block, parameter) {
      var address = parameter.ADDRESS.code;
      this.addInclude('DFRobot_LedDisplayModule.h', '#include "DFRobot_LedDisplayModule.h"');
      this.addObject("DFRobot_LedDisplayModule", "DFRobot_LedDisplayModule", "LED(&Wire, ".concat(address, ");"));
      this.addSetup("tmi1650Init", "while(LED.begin(LED.e8Bit) != 0) {delay(1000);}");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0646.prototype, "eightTubeMode", {value: function eightTubeMode(block, parameter) {
      var displayType = parameter.TYPE.code;
      this.addInclude('DFRobot_LedDisplayModule.h', '#include "DFRobot_LedDisplayModule.h"');
      this.addObject("DFRobot_LedDisplayModule", "DFRobot_LedDisplayModule", "LED(&Wire, 0xE0);");
      this.addSetup("tmi1650Init", "while(LED.begin(LED.e8Bit) != 0) {delay(1000);}");
      switch (displayType) {
        case 'Open':
          this.addCode("LED.displayOn();");
          this.addCode("LED.setDisplayArea(1,2,3,4,5,6,7,8);");
          break;
        case 'Close':
          this.addCode("LED.displayOff();");
          break;
        case 'Clear Screen':
          this.addCode("LED.print();");
          break;
      }
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0646.prototype, "eightTubeShowInput", {value: function eightTubeShowInput(block, parameter) {
      var str = parameter.TEXT.code;
      this.addInclude('DFRobot_LedDisplayModule.h', '#include "DFRobot_LedDisplayModule.h"');
      this.addObject("DFRobot_LedDisplayModule", "DFRobot_LedDisplayModule", "LED(&Wire, 0xE0);");
      this.addSetup("tmi1650Init", "while(LED.begin(LED.e8Bit) != 0) {delay(1000);}");
      this.addCode("LED.displayString(".concat(str, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0646.prototype, "eightTubeControlPoint", {value: function eightTubeControlPoint(block, parameter) {
      var num = parameter.ORDER.code;
      var status = parameter.STATUS.code;
      this.addInclude('DFRobot_LedDisplayModule.h', '#include "DFRobot_LedDisplayModule.h"');
      this.addObject("DFRobot_LedDisplayModule", "DFRobot_LedDisplayModule", "LED(&Wire, 0xE0);");
      this.addSetup("tmi1650Init", "while(LED.begin(LED.e8Bit) != 0) {delay(1000);}");
      this.addCode("LED.setDot(".concat(num, ", ").concat(Boolean(status === 'Bright'), ");"));
    }, writable: true, enumerable: false, configurable: true});
export default DFR0646;
