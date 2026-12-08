// Pinned MindPlus 3688; original function expressions retained. See manifest.json and NOTICE.md.
class MaqueenPlus {}
Object.defineProperty(MaqueenPlus.prototype, "PidSwitch", {value: function PidSwitch(block, parameter) {
      this.addInclude('DFRobot_MaqueenPlus', '#include <DFRobot_MaqueenPlus.h>');
      this.addObject('maqueenPlus', 'DFRobot_MaqueenPlus', 'maqueenPlus;');
      if (this.board === "microbit") {
        this.addSetupTop('MaqueenPlus.IICbegin', "maqueenPlus.IICbegin();", true);
      }
      this.addCode("maqueenPlus.writePid(maqueenPlus.".concat(parameter.SWITCH.code, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlus.prototype, "setMotorSpeedMove", {value: function setMotorSpeedMove(block, parameter) {
      var dir = parameter.DIR.code;
      var speed = parameter.SPEED.code;
      var speedDir = parameter.SPEEDDIR.code;
      this.addInclude('DFRobot_MaqueenPlus', '#include <DFRobot_MaqueenPlus.h>');
      this.addObject('maqueenPlus', 'DFRobot_MaqueenPlus', 'maqueenPlus;');
      if (this.board === "microbit") {
        this.addSetupTop('MaqueenPlus.IICbegin', "maqueenPlus.IICbegin();", true);
      }
      this.addCode("maqueenPlus.motorRun(maqueenPlus.".concat(dir, ", maqueenPlus.").concat(speedDir, ", ").concat(speed, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlus.prototype, "setMotorStop", {value: function setMotorStop(block, parameter) {
      var dir = parameter.DIR.code;
      this.addInclude('DFRobot_MaqueenPlus', '#include <DFRobot_MaqueenPlus.h>');
      this.addObject('maqueenPlus', 'DFRobot_MaqueenPlus', 'maqueenPlus;');
      if (this.board === "microbit") {
        this.addSetupTop('MaqueenPlus.IICbegin', "maqueenPlus.IICbegin();", true);
      }
      this.addCode("maqueenPlus.motorStop(maqueenPlus.".concat(dir, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlus.prototype, "setMotorCompensation", {value: function setMotorCompensation(block, parameter) {
      var dir = parameter.DIR.code;
      var speed = parameter.SPEED.code;
      this.addInclude('DFRobot_MaqueenPlus', '#include <DFRobot_MaqueenPlus.h>');
      this.addObject('maqueenPlus', 'DFRobot_MaqueenPlus', 'maqueenPlus;');
      if (this.board === "microbit") {
        this.addSetupTop('MaqueenPlus.IICbegin', "maqueenPlus.IICbegin();", true);
      }
      this.addCode("maqueenPlus.mostotCompensation(maqueenPlus.".concat(dir, ", ").concat(speed, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlus.prototype, "readMoterSpeed", {value: function readMoterSpeed(block, parameter) {
      var dir = parameter.DIR.code;
      this.addInclude('DFRobot_MaqueenPlus', '#include <DFRobot_MaqueenPlus.h>');
      this.addObject('maqueenPlus', 'DFRobot_MaqueenPlus', 'maqueenPlus;');
      if (this.board === "microbit") {
        this.addSetupTop('MaqueenPlus.IICbegin', "maqueenPlus.IICbegin();", true);
      }
      this.addCode(["maqueenPlus.readSpeed(maqueenPlus.".concat(dir, ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlus.prototype, "readMoterDir", {value: function readMoterDir(block, parameter) {
      var dir = parameter.DIR.code;
      this.addInclude('DFRobot_MaqueenPlus', '#include <DFRobot_MaqueenPlus.h>');
      this.addObject('maqueenPlus', 'DFRobot_MaqueenPlus', 'maqueenPlus;');
      if (this.board === "microbit") {
        this.addSetupTop('MaqueenPlus.IICbegin', "maqueenPlus.IICbegin();", true);
      }
      this.addCode(["maqueenPlus.readDirection(maqueenPlus.".concat(dir, ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlus.prototype, "clearMoterRunedCircle", {value: function clearMoterRunedCircle(block, parameter) {
      var dir = parameter.DIR.code;
      this.addInclude('DFRobot_MaqueenPlus', '#include <DFRobot_MaqueenPlus.h>');
      this.addObject('maqueenPlus', 'DFRobot_MaqueenPlus', 'maqueenPlus;');
      if (this.board === "microbit") {
        this.addSetupTop('MaqueenPlus.IICbegin', "maqueenPlus.IICbegin();", true);
      }
      this.addCode("maqueenPlus.clearDistance(maqueenPlus.".concat(dir, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlus.prototype, "getMoterRunedCircle", {value: function getMoterRunedCircle(block, parameter) {
      var dir = parameter.DIR.code;
      this.addInclude('DFRobot_MaqueenPlus', '#include <DFRobot_MaqueenPlus.h>');
      this.addObject('maqueenPlus', 'DFRobot_MaqueenPlus', 'maqueenPlus;');
      if (this.board === "microbit") {
        this.addSetupTop('MaqueenPlus.IICbegin', "maqueenPlus.IICbegin();", true);
      }
      this.addCode("maqueenPlus.readeDistance(maqueenPlus.".concat(dir, ")"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlus.prototype, "setServo", {value: function setServo(block, parameter) {
      var index = parameter.INDEX.code;
      var angle = parameter.ANGLE.code;
      this.addInclude('DFRobot_MaqueenPlus', '#include <DFRobot_MaqueenPlus.h>');
      this.addObject('maqueenPlus', 'DFRobot_MaqueenPlus', 'maqueenPlus;');
      if (this.board === "microbit") {
        this.addSetupTop('MaqueenPlus.IICbegin', "maqueenPlus.IICbegin();", true);
      }
      this.addCode("maqueenPlus.servoRun(maqueenPlus.".concat(index, ", ").concat(angle, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlus.prototype, "setRgb", {value: function setRgb(block, parameter) {
      var dir = parameter.DIR.code;
      var color = parameter.COLOR.code;
      this.addInclude('DFRobot_MaqueenPlus', '#include <DFRobot_MaqueenPlus.h>');
      this.addObject('maqueenPlus', 'DFRobot_MaqueenPlus', 'maqueenPlus;');
      if (this.board === "microbit") {
        this.addSetupTop('MaqueenPlus.IICbegin', "maqueenPlus.IICbegin();", true);
      }
      this.addCode("maqueenPlus.setRGB(maqueenPlus.".concat(dir, ", ").concat(MaqueenPlus.colorNumberToName(color), ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlus.prototype, "readSensationSensor", {value: function readSensationSensor(block, parameter) {
      var index = parameter.INDEX.code;
      this.addInclude('DFRobot_MaqueenPlus', '#include <DFRobot_MaqueenPlus.h>');
      this.addObject('maqueenPlus', 'DFRobot_MaqueenPlus', 'maqueenPlus;');
      if (this.board === "microbit") {
        this.addSetupTop('MaqueenPlus.IICbegin', "maqueenPlus.IICbegin();", true);
      }
      this.addCode(["maqueenPlus.readPatrol(maqueenPlus.".concat(index, ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlus.prototype, "readSensationSensorYscaleValue", {value: function readSensationSensorYscaleValue(block, parameter) {
      var index = parameter.INDEX.code;
      this.addInclude('DFRobot_MaqueenPlus', '#include <DFRobot_MaqueenPlus.h>');
      this.addObject('maqueenPlus', 'DFRobot_MaqueenPlus', 'maqueenPlus;');
      if (this.board === "microbit") {
        this.addSetupTop('MaqueenPlus.IICbegin', "maqueenPlus.IICbegin();", true);
      }
      this.addCode(["maqueenPlus.readPatrolVoltage(maqueenPlus.".concat(index, ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlus.prototype, "getVersion", {value: function getVersion(block, parameter) {
      this.addInclude('DFRobot_MaqueenPlus', '#include <DFRobot_MaqueenPlus.h>');
      this.addObject('maqueenPlus', 'DFRobot_MaqueenPlus', 'maqueenPlus;');
      if (this.board === "microbit") {
        this.addSetupTop('MaqueenPlus.IICbegin', "maqueenPlus.IICbegin();", true);
      }
      this.addCode(["maqueenPlus.readVersion()", this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlus.prototype, "readUltrasonic", {value: function readUltrasonic(block, parameter) {
      var trig = this.getPin(parameter.TRIG.code);
      var echo = this.getPin(parameter.ECHO.code);
      var unit = parameter.UNIT.code;
      this.addInclude('DFRobot_MaqueenPlus', '#include <DFRobot_MaqueenPlus.h>');
      this.addObject('maqueenPlus', 'DFRobot_MaqueenPlus', 'maqueenPlus;');
      if (this.board === "microbit") {
        this.addSetupTop('MaqueenPlus.IICbegin', "maqueenPlus.IICbegin();", true);
      }
      this.addCode(["maqueenPlus.getDistance".concat(unit, "(").concat(trig, ", ").concat(echo, ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlus.prototype, "eventInfrared", {value: function eventInfrared(block, parameter) {
      var pin = this.getPin('P16');
      this.addInclude('DFRobot_MaqueenPlus', '#include <DFRobot_MaqueenPlus.h>');
      this.addObject('maqueenPlus', 'DFRobot_MaqueenPlus', 'maqueenPlus;');
      if (this.board === "microbit") {
        this.addSetupTop('MaqueenPlus.IICbegin', "maqueenPlus.IICbegin();", true);
      }
      this.addEvent("eventIRReceive", "void", "eventIRReceive", "uint8_t data", true);
      this.addSetup('maqueenPlus.begin', "maqueenPlus.begin(".concat(pin, ");"));
      this.addSetup("maqueenPlus.setCallback", "maqueenPlus.setCallback(eventIRReceive);");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlus.prototype, "maqueenPlus_eventInfraredData_eventHeadInner_", {value: function maqueenPlus_eventInfraredData_eventHeadInner_(block, parameter) {
      this.addCode(["data", this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlus, "colorNumberToName", {value: function colorNumberToName(color) {
      switch (color) {
        case '0xFFFFFF':
          return 'maqueenPlus.WHITH';
        case '0xFF0000':
          return 'maqueenPlus.RED';
        case '0x00FF00':
          return 'maqueenPlus.GREEN';
        case '0x0000FF':
          return 'maqueenPlus.BLUE';
        case '0xFFFF00':
          return 'maqueenPlus.YELLOW';
        case '0x00FFFF':
          return 'maqueenPlus.CYAN';
        case '0xFF00FF':
          return 'maqueenPlus.PINK';
        case '0x000000':
          return 'maqueenPlus.PUT';
        default:
          return color;
      }
    }, writable: true, enumerable: false, configurable: true});
export default MaqueenPlus;
