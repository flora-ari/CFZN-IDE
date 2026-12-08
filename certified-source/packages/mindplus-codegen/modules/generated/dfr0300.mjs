// Pinned MindPlus 3760; original function expressions retained. See manifest.json and NOTICE.md.
class DFR0300 {}
Object.defineProperty(DFR0300.prototype, "readEC", {value: function readEC(block, parameter) {
      var pin = parameter.PIN.code.replace(/P/g, "");
      this.addInclude('DFRobot_EC', '#include <DFRobot_EC.h>');
      this.addObject("ec", "DFRobot_EC", "ec;");
      this.addCode(["ec.readEC(".concat(pin, ", 25.0f)"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default DFR0300;
