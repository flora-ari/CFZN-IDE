// Pinned MindPlus 3759; original function expressions retained. See manifest.json and NOTICE.md.
class SEN0165 {}
Object.defineProperty(SEN0165.prototype, "readORP", {value: function readORP(block, parameter) {
      var pin = parameter.PIN.code.replace(/P/g, "");
      this.addInclude('DFRobot_ORP', '#include <DFRobot_ORP.h>');
      this.addObject('orp', "DFRobot_ORP", "orp;");
      this.addCode(["orp.readORP(".concat(pin, ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default SEN0165;
