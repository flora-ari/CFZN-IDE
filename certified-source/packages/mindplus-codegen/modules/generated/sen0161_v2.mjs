// Pinned MindPlus 3764; original function expressions retained. See manifest.json and NOTICE.md.
class SEN0161_V2 {}
Object.defineProperty(SEN0161_V2.prototype, "readPH", {value: function readPH(block, parameter) {
      var pin = parameter.PIN.code.replace(/P/g, "");
      this.addInclude('DFRobot_PH', '#include <DFRobot_PH.h>');
      this.addObject('ph2', "DFRobot_PH2", "ph2;");
      this.addCode(["ph2.readPH(".concat(pin, ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default SEN0161_V2;
