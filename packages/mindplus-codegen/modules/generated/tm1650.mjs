// Pinned MindPlus 3809; original function expressions retained. See manifest.json and NOTICE.md.
class TM1650 {}
Object.defineProperty(TM1650.prototype, "tmi1650Init", {value: function tmi1650Init(block, parameter) {
      this.addInclude('DFRobot_TM1650', '#include <DFRobot_TM1650.h>');
      this.addObject("tm1650", "DFRobot_TM1650", "tm1650;");
      this.addSetup("tm1650.init", "", true);
      this.addCode("tm1650.init();");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(TM1650.prototype, "fourTubeMode", {value: function fourTubeMode(block, parameter) {
      var displayType = parameter.TYPE.code;
      this.addInclude('DFRobot_TM1650', '#include <DFRobot_TM1650.h>');
      this.addObject("tm1650", "DFRobot_TM1650", "tm1650;");
      this.addSetup("tm1650.init", "tm1650.init();");
      switch (displayType) {
        case 'Open':
          this.addCode("tm1650.displayOn();");
          break;
        case 'Close':
          this.addCode("tm1650.displayOff();");
          break;
        case 'Clear Screen':
          this.addCode("tm1650.clear();");
          break;
      }
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(TM1650.prototype, "fourTubeShowInput", {value: function fourTubeShowInput(block, parameter) {
      var str = parameter.TEXT.code;
      this.addInclude('DFRobot_TM1650', '#include <DFRobot_TM1650.h>');
      this.addObject("tm1650", "DFRobot_TM1650", "tm1650;");
      this.addSetup("tm1650.init", "tm1650.init();");
      this.addCode("tm1650.displayString(".concat(str, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(TM1650.prototype, "fourTubeControlPoint", {value: function fourTubeControlPoint(block, parameter) {
      var num = parameter.ORDER.code;
      var status = parameter.STATUS.code;
      this.addInclude('DFRobot_TM1650', '#include <DFRobot_TM1650.h>');
      this.addObject("tm1650", "DFRobot_TM1650", "tm1650;");
      this.addSetup("tm1650.init", "tm1650.init();");
      this.addCode("tm1650.setDot(".concat(num, "-1, ").concat(Boolean(status === 'Bright'), ");"));
    }, writable: true, enumerable: false, configurable: true});
export default TM1650;
