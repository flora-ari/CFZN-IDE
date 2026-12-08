// Pinned MindPlus 3720; original function expressions retained. See manifest.json and NOTICE.md.
class SEN0307 {}
Object.defineProperty(SEN0307.prototype, "readDistance", {value: function readDistance(block, parameter) {
      var pin = parameter.PIN.code;
      if (this.board !== "esp32") {
        pin = pin.replace(/P/g, "");
      }
      this.addInclude('DFRobot_Ultrasonic', '#include <DFRobot_Ultrasonic.h>');
      this.addObject('ultra' + pin, "DFRobot_Ultrasonic", "ultra".concat(pin, ";"), true);
      this.addSetup("ultra".concat(pin, ".begin"), "ultra".concat(pin, ".begin(").concat(pin, ");"));
      this.addCode(["ultra".concat(pin, ".getDistanceCm()"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default SEN0307;
