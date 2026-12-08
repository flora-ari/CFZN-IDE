// Pinned MindPlus 3788; original function expressions retained. See manifest.json and NOTICE.md.
class Pump {}
Object.defineProperty(Pump.prototype, "speedMove", {value: function speedMove(block, parameter) {
      var pin = parameter.PIN.code;
      var speed = parameter.SPEED.code;
      var dir = parameter.DIR.code;
      pin = this.getPin(pin);
      if (dir === 'Backward' && speed !== 0) {
        speed = "-".concat(speed);
      }
      this.addInclude('DFRobot_Libraries', '#include <DFRobot_Libraries.h>');
      this.addObject("servo360_".concat(pin), 'DFRobot_Servo360', "servo360_".concat(pin, ";"));
      this.addSetup("servo360_".concat(pin, ".attach"), "servo360_".concat(pin, ".attach(").concat(pin, ");"));
      this.addCode("servo360_".concat(pin, ".speed(").concat(speed, ");"));
    }, writable: true, enumerable: false, configurable: true});
export default Pump;
