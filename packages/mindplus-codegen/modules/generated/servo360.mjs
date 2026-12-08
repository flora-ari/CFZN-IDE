// Pinned MindPlus 3786; original function expressions retained. See manifest.json and NOTICE.md.
class servo360 {}
Object.defineProperty(servo360.prototype, "setServo360", {value: function setServo360(block, parameter) {
      var pin = parameter.PIN.code;
      var speed = parameter.SPEED.code;
      var dir = parameter.DIR.code;
      pin = this.getPin(pin);
      if (dir === 'CCW' && speed !== 0) {
        speed = "-".concat(speed);
      }
      this.addInclude('DFRobot_Libraries', '#include <DFRobot_Libraries.h>');
      this.addObject("servo360_".concat(pin), 'DFRobot_Servo360', "servo360_".concat(pin, ";"));
      this.addSetup("servo360_".concat(pin, ".attach"), "servo360_".concat(pin, ".attach(").concat(pin, ");"));
      this.addCode("servo360_".concat(pin, ".speed(").concat(speed, ");"));
    }, writable: true, enumerable: false, configurable: true});
export default servo360;
