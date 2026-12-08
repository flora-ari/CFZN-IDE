// Pinned MindPlus 3683; original function expressions retained. See manifest.json and NOTICE.md.
class SpreadMaqueen {}
Object.defineProperty(SpreadMaqueen.prototype, "whenReceiveInfraredSignal", {value: function whenReceiveInfraredSignal(block, parameter) {
      var pin = 'P16';
      pin = this.getPin(pin);
      this.addInclude('DFRobot_IRremote', '#include <DFRobot_IRremote.h>');
      this.addObject("remoteReceive_".concat(pin), 'IRremote_Receive', "remoteReceive_".concat(pin, ";"));
      this.addEvent("onIRReceive", "void", "onIRReceive", "uint8_t data", true);
      this.addSetup("remoteReceive_".concat(pin, ".begin"), "remoteReceive_".concat(pin, ".begin(").concat(pin, ");"));
      this.addSetup("remoteReceive_".concat(pin, ".setCallback"), "remoteReceive_".concat(pin, ".setCallback(onIRReceive);"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SpreadMaqueen.prototype, "robotSpeedMove", {value: function robotSpeedMove(block, parameter) {
      var speed = parameter.SPEED.code;
      var dir = parameter.DIR.code;
      this.addInclude('Maqueen_Motor', '#include <Maqueen_Motor.h>');
      this.addObject('motor_mq', 'Maqueen_Motor', 'motor_mq;');
      var code;
      if (dir == 'Forward') {
        code = ["motor_mq.motorRun(motor_mq.LEFT,motor_mq.CW,".concat(speed, ");"), "motor_mq.motorRun(motor_mq.RIGHT,motor_mq.CW,".concat(speed, ");")];
      } else if (dir == 'Backward') {
        code = ["motor_mq.motorRun(motor_mq.LEFT,motor_mq.CCW,".concat(speed, ");"), "motor_mq.motorRun(motor_mq.RIGHT,motor_mq.CCW,".concat(speed, ");")];
      } else if (dir == 'Turn Left') {
        code = ["motor_mq.motorRun(motor_mq.LEFT,motor_mq.CW,0);", "motor_mq.motorRun(motor_mq.RIGHT,motor_mq.CW,".concat(speed, ");")];
      } else {
        code = ["motor_mq.motorRun(motor_mq.LEFT,motor_mq.CW,".concat(speed, ");"), "motor_mq.motorRun(motor_mq.RIGHT,motor_mq.CW,0);"];
      }
      this.addCode(code.join('\n\t'));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SpreadMaqueen.prototype, "robotServo", {value: function robotServo(block, parameter) {
      var index = parameter.INDEX.code;
      var angle = parameter.ANGLE.code;
      this.addInclude('Maqueen_Motor', '#include <Maqueen_Motor.h>');
      this.addObject('motor_mq', 'Maqueen_Motor', 'motor_mq;');
      this.addCode("motor_mq.servo(motor_mq.".concat(index, ", ").concat(angle, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SpreadMaqueen.prototype, "setMotorSpeedMove", {value: function setMotorSpeedMove(block, parameter) {
      var motor = parameter.LEFTRIGHT.code;
      var speed = parameter.SPEED.code;
      var dir = parameter.DIR.code;
      var code = "motor_mq.motorRun(".concat(motor == 'Left' ? 'motor_mq.LEFT' : 'motor_mq.RIGHT', ",").concat(dir == 'Forward' ? 'motor_mq.CW' : 'motor_mq.CCW', ",").concat(speed, ");");
      this.addInclude('Maqueen_Motor', '#include <Maqueen_Motor.h>');
      this.addObject('motor_mq', 'Maqueen_Motor', 'motor_mq;');
      this.addCode(code);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SpreadMaqueen.prototype, "motorStop", {value: function motorStop(block, parameter) {
      this.addInclude('Maqueen_Motor', '#include <Maqueen_Motor.h>');
      this.addObject('motor_mq', 'Maqueen_Motor', 'motor_mq;');
      var code = ["motor_mq.motorStop(motor_mq.LEFT);", "motor_mq.motorStop(motor_mq.RIGHT);"];
      this.addCode(code.join('\n\t'));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SpreadMaqueen.prototype, "readUltrasonicDistance", {value: function readUltrasonicDistance(block, parameter) {
      this.addInclude('DFRobot_URM10', '#include <DFRobot_URM10.h>');
      this.addObject('urm10', 'DFRobot_URM10', 'urm10');
      this.addCode(["urm10.getDistanceCM(P1,P2)", this.ORDER_UNARY_POSTFIX]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SpreadMaqueen.prototype, "controlLeds", {value: function controlLeds(block, parameter) {
      var open = parameter.SWITCH.code;
      var led = parameter.LEFTRIGHT.code;
      var code = '';
      if (led === 'Left(P8)') {
        code = "digitalWrite(P8,".concat(open == 'Open' ? 'HIGH' : 'LOW', ");");
      } else {
        code = "digitalWrite(P12,".concat(open == 'Open' ? 'HIGH' : 'LOW', ");");
        this.addErrorPrompt({
          id: "gui.spreadmaqueen.perror",
          description: "Label for main header err prompt",
          default: "!Error:P12 pin led lamp is not available. Please select P8 pin led lamp."
        });
      }
      this.addCode(code);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SpreadMaqueen.prototype, "redLineSensor", {value: function redLineSensor(block, parameter) {
      var dir = parameter.LEFTRIGHT.code;
      var code = "digitalRead(".concat(dir == 'Left(P13)' ? 'P13' : 'P14', ")");
      this.addCode([code, this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SpreadMaqueen.prototype, "rgbColor", {value: function rgbColor(block, parameter) {
      var red = parameter.RED.code;
      var green = parameter.GREEN.code;
      var blue = parameter.BLUE.code;
      var code = "neoPixel_15.rgbToColor(round(".concat(red, "), round(").concat(green, "), round(").concat(blue, "))");
      this.addInclude("DFRobot_NeoPixel", "#include <DFRobot_NeoPixel.h>");
      this.addObject("neoPixel_15", "DFRobot_NeoPixel", "neoPixel_15;", true);
      this.addSetup("neoPixel_15", "neoPixel_15.begin(P15, 4, 255);");
      this.addCode([code, this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SpreadMaqueen.prototype, "allLedsShowColorFromWith", {value: function allLedsShowColorFromWith(block, parameter) {
      var num = parameter.NUM1.code;
      var color = parameter.COLOR.code;
      if (parameter.NUM1.parType === "spreadmaqueen.menu.lightnumMenu") {
        num = SpreadMaqueen.getRgbNum(num);
      }
      var code = "neoPixel_15.setRangeColor(".concat(num, ", ").concat(num, ", ").concat(color, ");");
      this.addInclude("DFRobot_NeoPixel", "#include <DFRobot_NeoPixel.h>");
      this.addObject("neoPixel_15", "DFRobot_NeoPixel", "neoPixel_15;", true);
      this.addSetup("neoPixel_15", "neoPixel_15.begin(P15, 4, 255);");
      this.addCode(code);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SpreadMaqueen.prototype, "rotatePixelsToShow", {value: function rotatePixelsToShow(block, parameter) {
      var num = parameter.NUM.code;
      var code = "neoPixel_15.rotate(".concat(num, ");");
      this.addInclude("DFRobot_NeoPixel", "#include <DFRobot_NeoPixel.h>");
      this.addObject("neoPixel_15", "DFRobot_NeoPixel", "neoPixel_15;", true);
      this.addSetup("neoPixel_15", "neoPixel_15.begin(P15, 4, 255);");
      this.addCode(code);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SpreadMaqueen.prototype, "numberOfLightsBright", {value: function numberOfLightsBright(block, parameter) {
      var bright = parameter.BRIGHT.code;
      this.addInclude("DFRobot_NeoPixel", "#include <DFRobot_NeoPixel.h>");
      this.addObject("neoPixel_15", "DFRobot_NeoPixel", "neoPixel_15;", true);
      this.addSetup("neoPixel_15", "neoPixel_15.begin(15, 4, ".concat(bright, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SpreadMaqueen.prototype, "spreadmaqueen_specialWirelessReceiveData_string_eventHeadInner_", {value: function spreadmaqueen_specialWirelessReceiveData_string_eventHeadInner_(block, parameter) {
      this.addCode(["data", this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SpreadMaqueen.prototype, "clear", {value: function clear(block, parameter) {
      this.addInclude("DFRobot_NeoPixel", "#include <DFRobot_NeoPixel.h>");
      this.addObject("neoPixel_15", "DFRobot_NeoPixel", "neoPixel_15;", true);
      this.addSetup("neoPixel_15", "neoPixel_15.begin(P15, 4, 255);");
      this.addCode("neoPixel_15.clear();");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SpreadMaqueen.prototype, "setWs2812Brightness", {value: function setWs2812Brightness(block, parameter) {
      var bright = parameter.BRIGHTNESS.code;
      this.addInclude("DFRobot_NeoPixel", "#include <DFRobot_NeoPixel.h>");
      this.addObject("neoPixel_15", "DFRobot_NeoPixel", "neoPixel_15;", true);
      this.addSetup("neoPixel_15", "neoPixel_15.begin(P15, 4, 255);");
      this.addCode("neoPixel_15.setBrightness(".concat(bright, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SpreadMaqueen, "getRgbNum", {value: function getRgbNum(rgbNum) {
      var value = 0;
      switch (rgbNum) {
        case "ALL":
          value = -1;
          break;
        case "RGB0":
          value = 0;
          break;
        case "RGB1":
          value = 1;
          break;
        case "RGB2":
          value = 2;
          break;
        case "RGB3":
          value = 3;
          break;
        default:
          value = 0;
          break;
      }
      return value;
    }, writable: true, enumerable: false, configurable: true});
export default SpreadMaqueen;
