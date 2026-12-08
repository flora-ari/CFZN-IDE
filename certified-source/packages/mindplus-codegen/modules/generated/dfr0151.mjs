// Pinned MindPlus 3821; original function expressions retained. See manifest.json and NOTICE.md.
class DFR0151 {}
Object.defineProperty(DFR0151.prototype, "init", {value: function init(block, parameter) {
      this.addInclude('DFRobot_DS1307', '#include <DFRobot_DS1307.h>');
      this.addObject('DFRobot_DS1307', 'DFRobot_DS1307', 'ds1307;');
      this.addSetup("ds1307.begin", "", true);
      this.addCode("ds1307.begin();");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0151.prototype, "adjustTime", {value: function adjustTime(block, parameter) {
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
      this.addInclude('DFRobot_DS1307', '#include <DFRobot_DS1307.h>');
      this.addObject('DFRobot_DS1307', 'DFRobot_DS1307', 'ds1307;');
      this.addSetup("ds1307.begin", "ds1307.begin();");
      this.addCode("ds1307.setTime(".concat(year, ", ").concat(month, ", ").concat(date, ", ").concat(hour, ", ").concat(minute, ", ").concat(second, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0151.prototype, "getTime", {value: function getTime(block, parameter) {
      var index = parameter.INDEX.code;
      this.addInclude('DFRobot_DS1307', '#include <DFRobot_DS1307.h>');
      this.addObject('DFRobot_DS1307', 'DFRobot_DS1307', 'ds1307;');
      this.addSetup("ds1307.begin", "ds1307.begin();");
      this.addCode(["ds1307.getTime(ds1307.".concat(index, ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default DFR0151;
