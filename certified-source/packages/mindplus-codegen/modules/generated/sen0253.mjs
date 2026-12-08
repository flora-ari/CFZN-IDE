// Pinned MindPlus 3745; original function expressions retained. See manifest.json and NOTICE.md.
class SEN0253 {}
Object.defineProperty(SEN0253.prototype, "sen0253Init", {value: function sen0253Init(block, parameter) {
      var level = parameter.LEVEL.code;
      this.addInclude("DFRobot_BNO055", "#include <DFRobot_BNO055.h>");
      this.addObject('bno', "DFRobot_BNO055_IIC", "bno;", true);
      this.addSetup("bno.begin", "", true);
      this.addCode("bno.begin(".concat(level === "LOW" ? "0x28" : "0x29", ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0253.prototype, "sen0253Power", {value: function sen0253Power(block, parameter) {
      var model = parameter.MODEL.code;
      this.addInclude("DFRobot_BNO055", "#include <DFRobot_BNO055.h>");
      this.addObject('bno', 'DFRobot_BNO055_IIC', 'bno;');
      if (model === 'normal') {
        model = 'ePowerModeNormal';
      } else if (model === 'low power') {
        model = 'ePowerModeLowPower';
      } else {
        model = 'ePowerModeSuspend';
      }
      this.addSetup("bno.begin", "bno.begin(0x28);");
      this.addCode("bno.setPowerMode(bno.".concat(model, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0253.prototype, "sen0253GetEuler", {value: function sen0253GetEuler(block, parameter) {
      var euler = parameter.EULER.code;
      switch (euler) {
        case "Roll":
          euler = 'roll';
          break;
        case "Pitch":
          euler = 'pitch';
          break;
        case "Yaw":
          euler = 'head';
          break;
        default:
          euler = 'roll';
          break;
      }
      this.addInclude("DFRobot_BNO055", "#include <DFRobot_BNO055.h>");
      this.addObject('bno', 'DFRobot_BNO055_IIC', 'bno;');
      this.addSetup("bno.begin", "bno.begin(0x28);");
      this.addCode(["bno.getEul().".concat(euler), this.ORDER_UNARY_POSTFIX]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0253.prototype, "sen0253GetQua", {value: function sen0253GetQua(block, parameter) {
      var axis = parameter.AXIS.code;
      this.addInclude("DFRobot_BNO055", "#include <DFRobot_BNO055.h>");
      this.addObject('bno', 'DFRobot_BNO055_IIC', 'bno;');
      this.addSetup("bno.begin", "bno.begin(0x28);");
      this.addCode(["bno.getQua().".concat(axis), this.ORDER_UNARY_POSTFIX]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0253.prototype, "sen0253GetAcc", {value: function sen0253GetAcc(block, parameter) {
      var axis = parameter.AXIS.code;
      this.addInclude("DFRobot_BNO055", "#include <DFRobot_BNO055.h>");
      this.addObject('bno', 'DFRobot_BNO055_IIC', 'bno;');
      this.addSetup("bno.begin", "bno.begin(0x28);");
      this.addCode(["bno.getAxis(bno.eAxisAcc).".concat(axis), this.ORDER_UNARY_POSTFIX]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0253.prototype, "sen0253GetMag", {value: function sen0253GetMag(block, parameter) {
      var axis = parameter.AXIS.code;
      this.addInclude("DFRobot_BNO055", "#include <DFRobot_BNO055.h>");
      this.addObject('bno', 'DFRobot_BNO055_IIC', 'bno;');
      this.addSetup("bno.begin", "bno.begin(0x28);");
      this.addCode(["bno.getAxis(bno.eAxisMag).".concat(axis), this.ORDER_UNARY_POSTFIX]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0253.prototype, "sen0253GetLinearAcc", {value: function sen0253GetLinearAcc(block, parameter) {
      var axis = parameter.AXIS.code;
      this.addInclude("DFRobot_BNO055", "#include <DFRobot_BNO055.h>");
      this.addObject('bno', 'DFRobot_BNO055_IIC', 'bno;');
      this.addSetup("bno.begin", "bno.begin(0x28);");
      this.addCode(["bno.getAxis(bno.eAxisLia).".concat(axis), this.ORDER_UNARY_POSTFIX]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0253.prototype, "sen0253GetGravitCapacity", {value: function sen0253GetGravitCapacity(block, parameter) {
      var axis = parameter.AXIS.code;
      this.addInclude("DFRobot_BNO055", "#include <DFRobot_BNO055.h>");
      this.addObject('bno', 'DFRobot_BNO055_IIC', 'bno;');
      this.addSetup("bno.begin", "bno.begin(0x28);");
      this.addCode(["bno.getAxis(bno.eAxisGrv).".concat(axis), this.ORDER_UNARY_POSTFIX]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0253.prototype, "sen0253GetAngularVelocity", {value: function sen0253GetAngularVelocity(block, parameter) {
      var axis = parameter.AXIS.code;
      this.addInclude("DFRobot_BNO055", "#include <DFRobot_BNO055.h>");
      this.addObject('bno', 'DFRobot_BNO055_IIC', 'bno;');
      this.addSetup("bno.begin", "bno.begin(0x28);");
      this.addCode(["bno.getAxis(bno.eAxisGyr).".concat(axis), this.ORDER_UNARY_POSTFIX]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0253.prototype, "sen0253GetBmp280", {value: function sen0253GetBmp280(block, parameter) {
      var type = parameter.PARAMETER.code;
      var code;
      switch (type) {
        case "airPressure":
          code = 'bno.getPressure()';
          break;
        case "elevation":
          code = 'bno.getAltitude()';
          break;
        case "temperature":
          code = 'bno.getTemperature()';
          break;
        default:
          break;
      }
      this.addInclude("DFRobot_BNO055", "#include <DFRobot_BNO055.h>");
      this.addObject('bno', 'DFRobot_BNO055_IIC', 'bno;');
      this.addSetup("bno.begin", "bno.begin(0x28);");
      this.addCode([code, this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default SEN0253;
