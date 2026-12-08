// Pinned MindPlus 3822; original function expressions retained. See manifest.json and NOTICE.md.
class Goble {}
Object.defineProperty(Goble.prototype, "buttonIsPressed", {value: function buttonIsPressed(block, parameter) {
      var button = parameter.BUTTON.code;
      this.addInclude('GoBLE', '#include <GoBLE.h>');
      var codeStr = '';
      if (button == '1') {
        codeStr = "readSwitchUp";
      } else if (button == '2') {
        codeStr = "readSwitchRight";
      } else if (button == '3') {
        codeStr = "readSwitchDown";
      } else if (button == '4') {
        codeStr = "readSwitchLeft";
      } else if (button == '5') {
        codeStr = "readSwitchSelect";
      } else if (button == '6') {
        codeStr = "readSwitchStart";
      } else {
        codeStr = "readSwitchUp";
      }
      this.addSetup("Serial.begin", "Serial.begin(115200);", true);
      this.addSetup("Goble.begin", "Goble.begin();");
      this.addCode(["Goble.".concat(codeStr, "()"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Goble.prototype, "readAxis", {value: function readAxis(block, parameter) {
      var sxis = parameter.AXIS.code;
      this.addInclude('GoBLE', '#include <GoBLE.h>');
      var codeStr;
      if (sxis == 'X') {
        codeStr = "readJoystickX";
      } else if (sxis == 'Y') {
        codeStr = "readJoystickY";
      } else {
        codeStr = "readJoystickX";
      }
      this.addSetup("Serial.begin", "Serial.begin(115200);", true);
      this.addSetup("Goble.begin", "Goble.begin();");
      this.addCode(["Goble.".concat(codeStr, "()"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default Goble;
