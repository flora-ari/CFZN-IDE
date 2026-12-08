// Pinned MindPlus 3735; original function expressions retained. See manifest.json and NOTICE.md.
class SEN0014 {}
Object.defineProperty(SEN0014.prototype, "readDistance", {value: function readDistance(block, parameter) {
      var pin = this.getPin(parameter.PIN.code);
      this.addInclude('DFRobot_Libraries', '#include <DFRobot_Libraries.h>');
      this.addObject('sharp', "DFRobot_Sharp", "sharp;");
      this.addCode(["sharp.distanceMm(".concat(pin, ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default SEN0014;
