// Pinned MindPlus 3766; original function expressions retained. See manifest.json and NOTICE.md.
class SEN0315 {}
Object.defineProperty(SEN0315.prototype, "PAJ7620U2init", {value: function PAJ7620U2init(block, parameter) {
      var mode = parameter.MODE.code;
      this.addInclude('DFRobot_PAJ7620U2_I2C', '#include <DFRobot_PAJ7620U2_I2C.h>');
      this.addObject('paj', 'DFRobot_PAJ7620U2', 'paj;');
      this.addSetup("paj.begin", "paj.begin();");
      this.addCode("paj.setGestureHighRate(".concat(mode === 'high' ? true : false, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0315.prototype, "PAJ7620U2GetValue", {value: function PAJ7620U2GetValue(block, parameter) {
      this.addInclude('DFRobot_PAJ7620U2_I2C', '#include <DFRobot_PAJ7620U2_I2C.h>');
      this.addObject('paj', 'DFRobot_PAJ7620U2', 'paj;');
      this.addSetup("paj.begin", "paj.begin();");
      this.addCode("gesture = paj.getGesture();");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0315.prototype, "PAJ7620U2IsTriggered", {value: function PAJ7620U2IsTriggered(block, parameter) {
      var gesture = parameter.GESTURE.code;
      this.addInclude('DFRobot_PAJ7620U2_I2C', '#include <DFRobot_PAJ7620U2_I2C.h>');
      this.addObject('paj', 'DFRobot_PAJ7620U2', 'paj;');
      this.addSetup("paj.begin", "paj.begin();");
      this.addCode("(paj.gestureDescription((DFRobot_PAJ7620U2::eGesture_t)gesture)==\"".concat(gesture, "\")"));
    }, writable: true, enumerable: false, configurable: true});
export default SEN0315;
