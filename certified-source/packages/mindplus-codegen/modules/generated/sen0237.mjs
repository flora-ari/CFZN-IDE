// Pinned MindPlus 3762; original function expressions retained. See manifest.json and NOTICE.md.
class SEN0237 {}
Object.defineProperty(SEN0237.prototype, "readDO", {value: function readDO(block, parameter) {
      var pin = parameter.PIN.code.replace(/P/g, "");
      this.addInclude('DFRobot_DO', '#include <DFRobot_DO.h>');
      this.addObject('Do', "DFRobot_DO", "Do;");
      this.addCode(["Do.readDO(".concat(pin, ", 25.0f)"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default SEN0237;
