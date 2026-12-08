// Pinned MindPlus 3787; original function expressions retained. See manifest.json and NOTICE.md.
class Steer {}
Object.defineProperty(Steer.prototype, "setservo", {value: function setservo(block, parameter) {
      var pin = parameter.PIN.code;
      var angle = parameter.DEGREE.code;
      pin = this.getPin(pin);
      this.addInclude('DFRobot_Servo', '#include <DFRobot_Servo.h>');
      this.addObject("servo".concat(pin, ";"), "Servo", "servo_".concat(pin, ";"));
      this.addSetup("servo_".concat(pin, ".attach"), "servo_".concat(pin, ".attach(").concat(pin, ");"));
      this.addCode("servo_".concat(pin, ".angle(abs(").concat(angle, "));"));
    }, writable: true, enumerable: false, configurable: true});
export default Steer;
