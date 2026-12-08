// Pinned MindPlus 3691; original function expressions retained. See manifest.json and NOTICE.md.
class MotorBit {}
Object.defineProperty(MotorBit.prototype, "motorBitServo", {value: function motorBitServo(block, parameter) {
      this.addInclude('Microbit_Motor', '#include <Microbit_Motor.h>');
      this.addObject('motorbit', 'Microbit_Motor', 'motorbit;');
      this.addCode("motorbit.servo(".concat(parameter.PIN.code, ", ").concat(parameter.DEGREE.code, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MotorBit.prototype, "motorBitMotorRun", {value: function motorBitMotorRun(block, parameter) {
      var motor = parameter.MOTOR.code;
      var speed = parameter.SPEED.code;
      var dir = parameter.DIR.code === 'FORWARD' ? 'CW' : 'CCW';
      this.addInclude('Microbit_Motor', '#include <Microbit_Motor.h>');
      this.addObject('motorbit', 'Microbit_Motor', 'motorbit;');
      this.addCode("motorbit.motorRun(".concat(motor, ", ").concat(dir, ", ").concat(speed, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MotorBit.prototype, "motorBitMotorStop", {value: function motorBitMotorStop(block, parameter) {
      this.addInclude('Microbit_Motor', '#include <Microbit_Motor.h>');
      this.addObject('motorbit', 'Microbit_Motor', 'motorbit;');
      this.addCode("motorbit.motorStop(".concat(parameter.MOTOR.code, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MotorBit.prototype, "motorBitStepper", {value: function motorBitStepper(block, parameter) {
      var num = parameter.NUM.code;
      var stepper = parameter.STEPPER.code;
      var dir = parameter.ROTATEDIR.code;
      var anglecircle = parameter.ANGLECIRCLE.code;
      this.addInclude('Microbit_Motor', '#include <Microbit_Motor.h>');
      this.addObject('motorbit', 'Microbit_Motor', 'motorbit;');
      if (anglecircle == 'ANGLE') {
        this.addCode("motorbit.stepperDegree42(".concat(stepper, ",  ").concat(dir, ",  ").concat(num, ");"));
      } else {
        this.addCode("motorbit.stepperTurn42(".concat(stepper, ",  ").concat(dir, ",  ").concat(num, ");"));
      }
    }, writable: true, enumerable: false, configurable: true});
export default MotorBit;
