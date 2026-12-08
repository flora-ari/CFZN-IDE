// Pinned MindPlus 3713; original function expressions retained. See manifest.json and NOTICE.md.
class SEN0202 {}
Object.defineProperty(SEN0202.prototype, "readGestureSensor", {value: function readGestureSensor(block, parameter) {
      var pin = this.getPin(parameter.PIN.code);
      var rst = this.getPin(parameter.RST.code);
      var type = SEN0202.getTypeForGesture(parameter.TYPE.code);
      this.addInclude('DFRobot_Gesture', '#include <DFRobot_Gesture.h>');
      this.addObject("gesture".concat(pin).concat(rst), "DFRobot_Gesture", "gesture".concat(pin).concat(rst, ";"));
      this.addSetup("gesture".concat(pin).concat(rst, ".begin"), "gesture".concat(pin).concat(rst, ".begin(").concat(pin, ",").concat(rst, ");"));
      this.addCode(["gesture".concat(pin).concat(rst, ".onGesture(").concat(type, ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0202, "getTypeForGesture", {value: function getTypeForGesture(type) {
      var value = "";
      switch (type) {
        case "up":
          value = "GESTURE_UP";
          break;
        case "down":
          value = "GESTURE_DOWN";
          break;
        case "left":
          value = "GESTURE_LEFT";
          break;
        case "right":
          value = "GESTURE_RIGHT";
          break;
        case "ccw":
          value = 'GESTURE_CCW';
          break;
        case "cw":
          value = "GESTURE_CW";
          break;
        default:
          value = "GESTURE_UP";
          break;
      }
      return value;
    }, writable: true, enumerable: false, configurable: true});
export default SEN0202;
