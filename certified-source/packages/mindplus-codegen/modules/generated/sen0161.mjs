// Pinned MindPlus 3761; original function expressions retained. See manifest.json and NOTICE.md.
class SEN0161 {}
Object.defineProperty(SEN0161.prototype, "readPH", {value: function readPH(block, parameter) {
      var pin = parameter.PIN.code.replace(/P/g, "");
      this.addInclude('DFRobot_PH', '#include <DFRobot_PH.h>');
      this.addObject('ph', "DFRobot_PH", "ph;");
      this.addCode(["ph.readPH(".concat(pin, ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default SEN0161;
