// Pinned MindPlus 3819; original function expressions retained. See manifest.json and NOTICE.md.
class DFR0469 {}
Object.defineProperty(DFR0469.prototype, "init", {value: function init(block, parameter) {
      this.addInclude('DFRobot_DS0469', '#include <DFRobot_DS0469.h>');
      this.addObject('ds0469', 'DFRobot_DS0469', 'ds0469;');
      this.addSetup("ds0469.begin", "", true);
      this.addCode("ds0469.begin();");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0469.prototype, "adjustTime", {value: function adjustTime(block, parameter) {
      var year = parameter.YEAR.code;
      var month = parameter.MONTH.code;
      var date = parameter.DATE.code;
      var hour = parameter.HOUR.code;
      var minute = parameter.MINUTE.code;
      var second = parameter.SECOND.code;
      year = "constrain(".concat(year, ", 2000, 2099)");
      month = "constrain(".concat(month, ", 1, 12)");
      date = "constrain(".concat(date, ", 1, 31)");
      hour = "constrain(".concat(hour, ", 0, 23)");
      minute = "constrain(".concat(minute, ", 0, 59)");
      second = "constrain(".concat(second, ", 0, 59)");
      this.addInclude('DFRobot_DS0469', '#include <DFRobot_DS0469.h>');
      this.addObject('ds0469', 'DFRobot_DS0469', 'ds0469;');
      this.addSetup("ds0469.begin", "ds0469.begin();");
      this.addCode("ds0469.setTime(".concat(year, ", ").concat(month, ", ").concat(date, ", ").concat(hour, ", ").concat(minute, ", ").concat(second, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0469.prototype, "getTime", {value: function getTime(block, parameter) {
      var index = parameter.INDEX.code;
      if (index === "SECOND") {
        index = 'SECONDS';
      }
      this.addInclude('DFRobot_DS0469', '#include <DFRobot_DS0469.h>');
      this.addObject('ds0469', 'DFRobot_DS0469', 'ds0469;');
      this.addSetup("ds0469.begin", "ds0469.begin();");
      this.addCode(["ds0469.getTime(ds0469.".concat(index, ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default DFR0469;
