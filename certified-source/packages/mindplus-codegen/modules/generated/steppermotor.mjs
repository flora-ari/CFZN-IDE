// Pinned MindPlus 3789; original function expressions retained. See manifest.json and NOTICE.md.
class Steppermotor {}
Object.defineProperty(Steppermotor.prototype, "setXYStepsRs", {value: function setXYStepsRs(block, parameter) {
      var sxis = parameter.AXIS.code;
      var steps = parameter.STEPS.code;
      var speed = parameter.SPEED.code;
      var steSxis = sxis == 'X' ? "7, 8, 6" : "4, 12, 5";
      var steSteps;
      if (steps === '200(000)') {
        steSteps = 200;
      } else if (steps === '400(100)') {
        steSteps = 400;
      } else if (steps === '800(010)') {
        steSteps = 800;
      } else if (steps === '1600(110)') {
        steSteps = 1600;
      } else if (steps === '3200(001)') {
        steSteps = 3200;
      } else if (steps === '6400(101)') {
        steSteps = 6400;
      } else {
        steSteps = 200;
      }
      this.addInclude('DFRobot_Stepper', '#include <DFRobot_Stepper.h>');
      this.addObject('myStepper', 'DFRobot_Stepper', 'myStepper;');
      this.addCode("myStepper.stepperConfig(".concat(steSxis, ", ").concat(steSteps, ", ").concat(speed, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Steppermotor.prototype, "moveSteps", {value: function moveSteps(block, parameter) {
      var steps = parameter.STEPS.code;
      var rotatedir = parameter.ROTATEDIR.code;
      this.addInclude('DFRobot_Stepper', '#include <DFRobot_Stepper.h>');
      this.addObject('myStepper', 'DFRobot_Stepper', 'myStepper;');
      this.addCode("myStepper.step(".concat(steps, ", myStepper.").concat(rotatedir, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Steppermotor.prototype, "initialJointXYParam", {value: function initialJointXYParam(block, parameter) {
      var xsetInfo = parameter.XSET.code;
      var ysetInfo = parameter.YSET.code;
      this.addInclude('DFRobot_Stepper', '#include <DFRobot_Stepper.h>');
      this.addObject('myStepper', 'DFRobot_Stepper', 'myStepper;');
      this.addCode("myStepper.stepperConfig(7,8,6,".concat(xsetInfo.steps, ",").concat(xsetInfo.rs, ",4,12,5,").concat(ysetInfo.steps, ",").concat(ysetInfo.rs, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Steppermotor.prototype, "setJointSteps", {value: function setJointSteps(block, parameter) {
      var xsteps = parameter.XSTEPS.code;
      var rotatedirx = parameter.ROTATEDIRX.code;
      var ysteps = parameter.YSTEPS.code;
      var rotatediry = parameter.ROTATEDIRY.code;
      this.addInclude('DFRobot_Stepper', '#include <DFRobot_Stepper.h>');
      this.addObject('myStepper', 'DFRobot_Stepper', 'myStepper;');
      this.addCode("myStepper.step(".concat(xsteps, ", myStepper.").concat(rotatedirx, ", ").concat(ysteps, ", myStepper.").concat(rotatediry, ");"));
    }, writable: true, enumerable: false, configurable: true});
export default Steppermotor;
