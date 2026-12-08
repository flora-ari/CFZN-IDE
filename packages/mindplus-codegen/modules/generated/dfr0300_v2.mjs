// Pinned MindPlus 3763; original function expressions retained. See manifest.json and NOTICE.md.
class DFR0300_V2 {}
Object.defineProperty(DFR0300_V2.prototype, "readEC", {value: function readEC(block, parameter) {
      var pin = parameter.PIN.code.replace(/P/g, "");
      this.addInclude('DFRobot_EC_V2', '#include <DFRobot_EC_V2.h>');
      this.addObject("ec_v2", "DFRobot_EC_V2", "ec_v2;");
      this.addSetup("ec_v2.begin", "ec_v2.begin();");
      //this.addCode([`ec_v2.calibration();\n\tec_v2.readEC(${pin}, 25.0f)`, this.ORDER_ATOMIC]);
      this.addCode(["ec_v2.readEC(".concat(pin, ", 25.0f)"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default DFR0300_V2;
