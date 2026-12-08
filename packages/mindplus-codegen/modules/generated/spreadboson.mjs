// Pinned MindPlus 3682; original function expressions retained. See manifest.json and NOTICE.md.
class SpreadBoson {}
Object.defineProperty(SpreadBoson.prototype, "spreadElectricMachineryRun", {value: function spreadElectricMachineryRun(block, parameter) {
      var iobox = parameter.MOTOR.code;
      var speed = parameter.SPEED.code;
      var dir = parameter.DIR.code === 'FORWARD' ? 'CW' : 'CCW';
      this.addInclude('IOBOX_Motor', '#include <IOBOX_Motor.h>');
      this.addObject('motor_ib', 'IOBOX_Motor', 'motor_ib;');
      this.addCode("motor_ib.motorRun(motor_ib.".concat(iobox, ", motor_ib.").concat(dir, ", ").concat(speed, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SpreadBoson.prototype, "spreadElectricMachineryStop", {value: function spreadElectricMachineryStop(block, parameter) {
      var iobox = parameter.MOTOR.code;
      this.addInclude('IOBOX_Motor', '#include <IOBOX_Motor.h>');
      this.addObject('motor_ib', 'IOBOX_Motor', 'motor_ib;');
      this.addCode("motor_ib.motorStop(motor_ib.".concat(iobox, ");"));
    }, writable: true, enumerable: false, configurable: true});
export default SpreadBoson;
