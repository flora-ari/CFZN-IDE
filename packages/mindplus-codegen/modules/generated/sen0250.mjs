// Pinned MindPlus 3721; original function expressions retained. See manifest.json and NOTICE.md.
class SEN0250 {}
Object.defineProperty(SEN0250.prototype, "setMode", {value: function setMode(block, parameter) {
      var mode = parameter.MODE.code;
      var addr = parameter.ADDR.code;
      var setupCode;
      switch (mode) {
        case "Step":
          setupCode = "bmi160.begin(DFRobot_BMI160::eStep, ".concat(addr, ");");
          break;
        case "Measure":
          setupCode = "bmi160.begin(DFRobot_BMI160::eAcc, ".concat(addr, ");");
          break;
        default:
          setupCode = "bmi160.begin(DFRobot_BMI160::eStep, ".concat(addr, ");");
          break;
      }
      this.addInclude('DFRobot_BMI160', '#include <DFRobot_BMI160.h>');
      this.addObject('bmi160', 'DFRobot_BMI160', 'bmi160;', true);
      this.addSetup("bmi160.begin", "", true);
      this.addCode(setupCode);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0250.prototype, "readAccelerated", {value: function readAccelerated(block, parameter) {
      var axis = parameter.AXIS.code.toUpperCase();
      this.addInclude('DFRobot_BMI160', '#include <DFRobot_BMI160.h>');
      this.addObject('bmi160', 'DFRobot_BMI160', 'bmi160;', true);
      this.addSetup("bmi160.begin", "bmi160.begin(DFRobot_BMI160::eStep, 0x69);");
      this.addCode(["bmi160.getAcc".concat(axis, "()"), this.ORDER_UNARY_POSTFIX]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0250.prototype, "getStepNumber", {value: function getStepNumber(block, parameter) {
      this.addInclude('DFRobot_BMI160', '#include <DFRobot_BMI160.h>');
      this.addObject('bmi160', 'DFRobot_BMI160', 'bmi160;', true);
      this.addSetup("bmi160.begin", "bmi160.begin(DFRobot_BMI160::eStep, 0x69);");
      this.addCode(["bmi160.getstep()", this.ORDER_UNARY_POSTFIX]);
    }, writable: true, enumerable: false, configurable: true});
export default SEN0250;
