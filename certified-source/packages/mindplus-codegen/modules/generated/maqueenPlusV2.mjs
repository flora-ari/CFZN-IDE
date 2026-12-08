// Pinned MindPlus 3689; original function expressions retained. See manifest.json and NOTICE.md.
class MaqueenPlusV2 {}
Object.defineProperty(MaqueenPlusV2.prototype, "setMotorSpeedMove", {value: function setMotorSpeedMove(block, parameter) {
      var dir = parameter.DIR.code;
      var speed = parameter.SPEED.code;
      var speedDir = parameter.SPEEDDIR.code;
      this.addInclude('DFRobot_MaqueenPlusV2', '#include <DFRobot_MaqueenPlusV2.h>');
      this.addObject('maqueenPlusV2', 'DFRobot_MaqueenPlusV2', 'maqueenPlus;');
      this.addCode("maqueenPlus.motorRun(maqueenPlus.".concat(dir, ", maqueenPlus.").concat(speedDir, ", ").concat(speed, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlusV2.prototype, "setMotorStop", {value: function setMotorStop(block, parameter) {
      var dir = parameter.DIR.code;
      this.addInclude('DFRobot_MaqueenPlusV2', '#include <DFRobot_MaqueenPlusV2.h>');
      this.addObject('maqueenPlusV2', 'DFRobot_MaqueenPlusV2', 'maqueenPlus;');
      this.addCode("maqueenPlus.motorStop(maqueenPlus.".concat(dir, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlusV2.prototype, "setRgb", {value: function setRgb(block, parameter) {
      var dir = parameter.DIR.code;
      var color = parameter.COLOR.code;
      this.addInclude('DFRobot_MaqueenPlusV2', '#include <DFRobot_MaqueenPlusV2.h>');
      this.addObject('maqueenPlusV2', 'DFRobot_MaqueenPlusV2', 'maqueenPlus;');
      this.addCode("maqueenPlus.setRGB(maqueenPlus.".concat(dir, ", maqueenPlus.").concat(color, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlusV2.prototype, "maqueenPlusV2_ws2812Begin", {value: function maqueenPlusV2_ws2812Begin(block, parameter) {
      var pin = parameter.PIN.code;
      var num = parameter.NUM.code;
      if (this.board === 'esp32s3bit') {
        pin = this.getPin(pin);
      } else {
        pin = pin.replace(/P/g, "");
      }
      this.addInclude('DFRobot_MaqueenPlusV2', '#include <DFRobot_MaqueenPlusV2.h>');
      this.addObject('maqueenPlusV2', 'DFRobot_MaqueenPlusV2', 'maqueenPlus;');
      this.addSetup('maqueenPlusV2.begin', "", true);
      this.addCode("maqueenPlus.begin(".concat(pin, ", ").concat(num, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlusV2.prototype, "maqueenPlusV2_ws2812SetBrightness", {value: function maqueenPlusV2_ws2812SetBrightness(block, parameter) {
      var pin = parameter.PIN.code;
      var brightness = parameter.BRIGHTNESS.code;
      if (this.board === 'esp32s3bit') {
        pin = this.getPin(pin);
      } else {
        pin = pin.replace(/P/g, "");
      }
      this.addInclude('DFRobot_MaqueenPlusV2', '#include <DFRobot_MaqueenPlusV2.h>');
      this.addObject('maqueenPlusV2', 'DFRobot_MaqueenPlusV2', 'maqueenPlus;');
      this.addSetup('maqueenPlusV2.begin', "maqueenPlus.begin(".concat(pin, ", 4);"));
      this.addCode("maqueenPlus.setBrightness(".concat(brightness, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlusV2.prototype, "maqueenPlusV2_ws2812Clear", {value: function maqueenPlusV2_ws2812Clear(block, parameter) {
      var pin = parameter.PIN.code;
      if (this.board === 'esp32s3bit') {
        pin = this.getPin(pin);
      } else {
        pin = pin.replace(/P/g, "");
      }
      this.addInclude('DFRobot_MaqueenPlusV2', '#include <DFRobot_MaqueenPlusV2.h>');
      this.addObject('maqueenPlusV2', 'DFRobot_MaqueenPlusV2', 'maqueenPlus;');
      this.addSetup('maqueenPlusV2.begin', "maqueenPlus.begin(".concat(pin, ", 4);"));
      this.addCode("maqueenPlus.clear();");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlusV2.prototype, "maqueenPlusV2_ws2812AllLedsShowColorFromWith", {value: function maqueenPlusV2_ws2812AllLedsShowColorFromWith(block, parameter) {
      var pin = parameter.PIN.code;
      var num1 = parameter.NUM1.code;
      var num2 = parameter.NUM2.code;
      var color = parameter.COLOR.code;
      if (this.board === 'esp32s3bit') {
        pin = this.getPin(pin);
      } else {
        pin = pin.replace(/P/g, "");
      }
      this.addInclude('DFRobot_MaqueenPlusV2', '#include <DFRobot_MaqueenPlusV2.h>');
      this.addObject('maqueenPlusV2', 'DFRobot_MaqueenPlusV2', 'maqueenPlus;');
      this.addSetup('maqueenPlusV2.begin', "maqueenPlus.begin(".concat(pin, ", 4);"));
      this.addCode("maqueenPlus.setRangeColor(".concat(num1, ", ").concat(num2, ", ").concat(color, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlusV2.prototype, "maqueenPlusV2_ws2812RgbColor", {value: function maqueenPlusV2_ws2812RgbColor(block, parameter) {
      var red = parameter.RED.code;
      var green = parameter.GREEN.code;
      var blue = parameter.BLUE.code;
      var func = ['uint32_t rgbToColor(uint8_t r, uint8_t g, uint8_t b)', '{', '  return (uint32_t)((((uint32_t)r<<16) | ((uint32_t)g<<8)) | (uint32_t)b);', '}'];
      this.addFunction("rgbToColor", "uint32_t", "rgbToColor", "uint8_t r, uint8_t g, uint8_t b", func);
      this.addCode("rgbToColor(round(".concat(red, "), round(").concat(green, "), round(").concat(blue, "))"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlusV2.prototype, "readSensationSensor", {value: function readSensationSensor(block, parameter) {
      var index = parameter.INDEX.code;
      this.addInclude('DFRobot_MaqueenPlusV2', '#include <DFRobot_MaqueenPlusV2.h>');
      this.addObject('maqueenPlusV2', 'DFRobot_MaqueenPlusV2', 'maqueenPlus;');
      this.addCode("maqueenPlus.readPatrol(maqueenPlus.".concat(index, ")"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlusV2.prototype, "readSensationSensorYscaleValue", {value: function readSensationSensorYscaleValue(block, parameter) {
      var index = parameter.INDEX.code;
      this.addInclude('DFRobot_MaqueenPlusV2', '#include <DFRobot_MaqueenPlusV2.h>');
      this.addObject('maqueenPlusV2', 'DFRobot_MaqueenPlusV2', 'maqueenPlus;');
      this.addCode("maqueenPlus.readPatrolVoltage(maqueenPlus.".concat(index, ")"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlusV2.prototype, "getVersion", {value: function getVersion(block, parameter) {
      this.addInclude('DFRobot_MaqueenPlusV2', '#include <DFRobot_MaqueenPlusV2.h>');
      this.addObject('maqueenPlusV2', 'DFRobot_MaqueenPlusV2', 'maqueenPlus;');
      this.addCode("maqueenPlus.readVersion()");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlusV2.prototype, "readUltrasonic", {value: function readUltrasonic(block, parameter) {
      var trig = this.getPin(parameter.TRIG.code);
      var echo = this.getPin(parameter.ECHO.code);
      this.addInclude('DFRobot_MaqueenPlusV2', '#include <DFRobot_MaqueenPlusV2.h>');
      this.addObject('maqueenPlusV2', 'DFRobot_MaqueenPlusV2', 'maqueenPlus;');
      this.addCode("maqueenPlus.getDistanceCM(".concat(trig, ", ").concat(echo, ")"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlusV2.prototype, "readIR", {value: function readIR(block, parameter) {
      var pin = this.getPin('P16');
      this.addInclude('DFRobot_MaqueenPlusV2', '#include <DFRobot_MaqueenPlusV2.h>');
      this.addObject('maqueenPlusV2', 'DFRobot_MaqueenPlusV2', 'maqueenPlus;');
      this.addSetup('maqueenPlus.IRbegin', "maqueenPlus.IRbegin(".concat(pin, ");"));
      this.addCode("maqueenPlus.getData()");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlusV2.prototype, "eventInfrared", {value: function eventInfrared(block, parameter) {
      var pin = this.getPin('P16');
      this.addInclude('DFRobot_MaqueenPlusV2', '#include <DFRobot_MaqueenPlusV2.h>');
      this.addObject('maqueenPlusV2', 'DFRobot_MaqueenPlusV2', 'maqueenPlus;');
      this.addEvent("eventIRReceive", "void", "eventIRReceive", "int8_t data", true);
      this.addSetup('maqueenPlus.IRbegin', "maqueenPlus.IRbegin(".concat(pin, ");"));
      this.addSetup("maqueenPlus.setCallback", "maqueenPlus.setCallback(eventIRReceive);");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlusV2.prototype, "maqueenPlus_eventInfraredData_eventHeadInner_", {value: function maqueenPlus_eventInfraredData_eventHeadInner_(block, parameter) {
      this.addCode(["data", this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlusV2.prototype, "systemInit", {value: function systemInit(block, parameter) {
      this.addInclude('DFRobot_MaqueenPlusV2', '#include <DFRobot_MaqueenPlusV2.h>');
      this.addObject('maqueenPlusV2', 'DFRobot_MaqueenPlusV2', 'maqueenPlus;');
      this.addSetup("maqueenPlus.sys_int", "maqueenPlus.sys_int();");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlusV2.prototype, "setPatrolSpeed", {value: function setPatrolSpeed(block, parameter) {
      var speed = parameter.SPEED.code;
      this.addInclude('DFRobot_MaqueenPlusV2', '#include <DFRobot_MaqueenPlusV2.h>');
      this.addObject('maqueenPlusV2', 'DFRobot_MaqueenPlusV2', 'maqueenPlus;');
      this.addCode("maqueenPlus.Line_speed(".concat(speed, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlusV2.prototype, "setIntersectionRunMode", {value: function setIntersectionRunMode(block, parameter) {
      var mode = parameter.RUNMODE.code;
      this.addInclude('DFRobot_MaqueenPlusV2', '#include <DFRobot_MaqueenPlusV2.h>');
      this.addObject('maqueenPlusV2', 'DFRobot_MaqueenPlusV2', 'maqueenPlus;');
      this.addCode("maqueenPlus.Croos1(".concat(MaqueenPlusV2.getRunMode(mode), ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlusV2.prototype, "setTRordRunMode", {value: function setTRordRunMode(block, parameter) {
      var mode = parameter.RUNMODE.code;
      this.addInclude('DFRobot_MaqueenPlusV2', '#include <DFRobot_MaqueenPlusV2.h>');
      this.addObject('maqueenPlusV2', 'DFRobot_MaqueenPlusV2', 'maqueenPlus;');
      this.addCode("maqueenPlus.Croos2(".concat(MaqueenPlusV2.getRunMode(mode), ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlusV2.prototype, "setLeftOrStraightRunMode", {value: function setLeftOrStraightRunMode(block, parameter) {
      var mode = parameter.RUNMODE.code;
      this.addInclude('DFRobot_MaqueenPlusV2', '#include <DFRobot_MaqueenPlusV2.h>');
      this.addObject('maqueenPlusV2', 'DFRobot_MaqueenPlusV2', 'maqueenPlus;');
      this.addCode("maqueenPlus.Croos3(".concat(MaqueenPlusV2.getRunMode(mode), ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlusV2.prototype, "setRightOrStraightRunMode", {value: function setRightOrStraightRunMode(block, parameter) {
      var mode = parameter.RUNMODE.code;
      this.addInclude('DFRobot_MaqueenPlusV2', '#include <DFRobot_MaqueenPlusV2.h>');
      this.addObject('maqueenPlusV2', 'DFRobot_MaqueenPlusV2', 'maqueenPlus;');
      this.addCode("maqueenPlus.Croos4(".concat(MaqueenPlusV2.getRunMode(mode), ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlusV2.prototype, "patrolling", {value: function patrolling(block, parameter) {
      var patrol = parameter.PATROLLING.code;
      patrol = patrol == 'on' ? 1 : 0;
      this.addInclude('DFRobot_MaqueenPlusV2', '#include <DFRobot_MaqueenPlusV2.h>');
      this.addObject('maqueenPlusV2', 'DFRobot_MaqueenPlusV2', 'maqueenPlus;');
      this.addCode("maqueenPlus.Line_traking(".concat(patrol, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlusV2.prototype, "intersectionDetecting", {value: function intersectionDetecting(block, parameter) {
      this.addInclude('DFRobot_MaqueenPlusV2', '#include <DFRobot_MaqueenPlusV2.h>');
      this.addObject('maqueenPlusV2', 'DFRobot_MaqueenPlusV2', 'maqueenPlus;');
      this.addCode("maqueenPlus.Inquire_cross()");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlusV2.prototype, "readLightIntensity", {value: function readLightIntensity(block, parameter) {
      var type = parameter.TYPE.code;
      type = type == 'left' ? 1 : 0;
      this.addInclude('DFRobot_MaqueenPlusV2', '#include <DFRobot_MaqueenPlusV2.h>');
      this.addObject('maqueenPlusV2', 'DFRobot_MaqueenPlusV2', 'maqueenPlus;');
      this.addCode("maqueenPlus.Get_light(".concat(type, ")"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlusV2.prototype, "pidControlDistance", {value: function pidControlDistance(block, parameter) {
      var dir = parameter.DIR.code;
      var distance = parameter.DISTANCE.code;
      var sta = parameter.IT.code;
      dir = dir == 'CW' ? 1 : 2;
      sta = sta == 'allow' ? 1 : 0;
      this.addInclude('DFRobot_MaqueenPlusV2', '#include <DFRobot_MaqueenPlusV2.h>');
      this.addObject('maqueenPlusV2', 'DFRobot_MaqueenPlusV2', 'maqueenPlus;');
      this.addCode("maqueenPlus.Distance_control(".concat(dir, ", ").concat(distance, ", ").concat(sta, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlusV2.prototype, "pidControlAngle", {value: function pidControlAngle(block, parameter) {
      var angle = parameter.ANGLE.code;
      var sta = parameter.IT.code;
      sta = sta == 'allow' ? 1 : 0;
      this.addInclude('DFRobot_MaqueenPlusV2', '#include <DFRobot_MaqueenPlusV2.h>');
      this.addObject('maqueenPlusV2', 'DFRobot_MaqueenPlusV2', 'maqueenPlus;');
      this.addCode("maqueenPlus.Angle_control(".concat(angle, ", ").concat(sta, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlusV2.prototype, "pidControlStop", {value: function pidControlStop(block, parameter) {
      this.addInclude('DFRobot_MaqueenPlusV2', '#include <DFRobot_MaqueenPlusV2.h>');
      this.addObject('maqueenPlusV2', 'DFRobot_MaqueenPlusV2', 'maqueenPlus;');
      this.addCode("maqueenPlus.pid_stop();");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlusV2.prototype, "readRealTimeSpeed", {value: function readRealTimeSpeed(block, parameter) {
      var dir = parameter.TYPE.code;
      dir = dir == 'left wheel' ? 1 : 0;
      this.addInclude('DFRobot_MaqueenPlusV2', '#include <DFRobot_MaqueenPlusV2.h>');
      this.addObject('maqueenPlusV2', 'DFRobot_MaqueenPlusV2', 'maqueenPlus;');
      this.addCode("maqueenPlus.Get_speed(".concat(dir, ")"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlusV2.prototype, "setRgblLed", {value: function setRgblLed(block, parameter) {
      var type = parameter.TYPE.code;
      var rgb = parameter.RGB.code;
      type = type === 'all' ? 2 : type === 'left' ? 1 : 0;
      this.addInclude('DFRobot_MaqueenPlusV2', '#include <DFRobot_MaqueenPlusV2.h>');
      this.addObject('maqueenPlusV2', 'DFRobot_MaqueenPlusV2', 'maqueenPlus;');
      this.addCode("maqueenPlus.set_rgbLed(".concat(type, ", ").concat(rgb, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlusV2.prototype, "laserrangingSensorInit", {value: function laserrangingSensorInit(block, parameter) {
      var addr = parameter.ADDRESS.code;
      var matrix = parameter.MATRIX.code;
      matrix = matrix === 'Obstacle avoidance' ? "eObstacle" : "eMatrix";
      this.addInclude('DFRobot_matrixLidarDistanceSensor.h', '#include <DFRobot_matrixLidarDistanceSensor.h>');
      this.addObject('tof.IICAddress', 'uint8_t', "tofAddress = ".concat(addr, ";"), true);
      this.addObject('DFRobot_matrixLidarDistanceSensor_I2C', 'DFRobot_matrixLidarDistanceSensor_I2C', 'tof(tofAddress);');
      this.addSetup('tof.begin', "tof.begin();");
      this.addSetup('tof.getAllDataConfig', "tof.getAllDataConfig(".concat(matrix, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlusV2.prototype, "acquireObstacleData", {value: function acquireObstacleData(block, parameter) {
      this.addInclude('DFRobot_matrixLidarDistanceSensor.h', '#include <DFRobot_matrixLidarDistanceSensor.h>');
      this.addObject('tof.IICAddress', 'uint8_t', "tofAddress = 0x33;", false);
      this.addObject('DFRobot_matrixLidarDistanceSensor_I2C', 'DFRobot_matrixLidarDistanceSensor_I2C', 'tof(tofAddress);');
      this.addCode("tof.requestObstacleSensorData();");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlusV2.prototype, "setObstacleDistance", {value: function setObstacleDistance(block, parameter) {
      var distance = parameter.DISTANCE.code;
      this.addInclude('DFRobot_matrixLidarDistanceSensor.h', '#include <DFRobot_matrixLidarDistanceSensor.h>');
      this.addObject('tof.IICAddress', 'uint8_t', "tofAddress = 0x33;", false);
      this.addObject('DFRobot_matrixLidarDistanceSensor_I2C', 'DFRobot_matrixLidarDistanceSensor_I2C', 'tof(tofAddress);');
      this.addCode("tof.configAvoidance(".concat(distance, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlusV2.prototype, "emergencyWarning", {value: function emergencyWarning(block, parameter) {
      this.addInclude('DFRobot_matrixLidarDistanceSensor.h', '#include <DFRobot_matrixLidarDistanceSensor.h>');
      this.addObject('tof.IICAddress', 'uint8_t', "tofAddress = 0x33;", false);
      this.addObject('DFRobot_matrixLidarDistanceSensor_I2C', 'DFRobot_matrixLidarDistanceSensor_I2C', 'tof(tofAddress);');
      this.addCode(["tof.getEmergencyFlag()", this.ORDER_UNARY_POSTFIX]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlusV2.prototype, "obstacleSuggestion", {value: function obstacleSuggestion(block, parameter) {
      this.addInclude('DFRobot_matrixLidarDistanceSensor.h', '#include <DFRobot_matrixLidarDistanceSensor.h>');
      this.addObject('tof.IICAddress', 'uint8_t', "tofAddress = 0x33;", false);
      this.addObject('DFRobot_matrixLidarDistanceSensor_I2C', 'DFRobot_matrixLidarDistanceSensor_I2C', 'tof(tofAddress);');
      this.addCode(["tof.getDir()", this.ORDER_UNARY_POSTFIX]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlusV2.prototype, "getObstacleDistance", {value: function getObstacleDistance(block, parameter) {
      var side = parameter.SIDE.code;
      side = side === 'Left' ? "eLeft" : side === 'Front' ? "eMiddle" : "eRight";
      this.addInclude('DFRobot_matrixLidarDistanceSensor.h', '#include <DFRobot_matrixLidarDistanceSensor.h>');
      this.addObject('tof.IICAddress', 'uint8_t', "tofAddress = 0x33;", false);
      this.addObject('DFRobot_matrixLidarDistanceSensor_I2C', 'DFRobot_matrixLidarDistanceSensor_I2C', 'tof(tofAddress);');
      this.addCode(["tof.getDistance(".concat(side, ")"), this.ORDER_UNARY_POSTFIX]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlusV2.prototype, "matrixPointOutput", {value: function matrixPointOutput(block, parameter) {
      var x = parameter.X.code;
      var y = parameter.Y.code;
      this.addInclude('DFRobot_matrixLidarDistanceSensor.h', '#include <DFRobot_matrixLidarDistanceSensor.h>');
      this.addObject('tof.IICAddress', 'uint8_t', "tofAddress = 0x33;", false);
      this.addObject('DFRobot_matrixLidarDistanceSensor_I2C', 'DFRobot_matrixLidarDistanceSensor_I2C', 'tof(tofAddress);');
      this.addCode(["tof.getFixedPointData(".concat(x, ", ").concat(y, ")"), this.ORDER_UNARY_POSTFIX]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MaqueenPlusV2, "getRunMode", {value: function getRunMode(str) {
      var mode = {
        'left': 1,
        'right': 2,
        'straight': 3,
        'stop': 4
      };
      return mode[str];
    }, writable: true, enumerable: false, configurable: true});
export default MaqueenPlusV2;
