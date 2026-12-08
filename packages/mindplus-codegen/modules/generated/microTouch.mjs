// Pinned MindPlus 3687; original function expressions retained. See manifest.json and NOTICE.md.
class MicroTouch {}
Object.defineProperty(MicroTouch.prototype, "whenButtonPressed", {value: function whenButtonPressed(block, parameter) {
      var key = MicroTouch.keyId(parameter.KEY.code);
      var name = "touch".concat(key.replace("key", "Key"), "Callback");
      this.addEvent(name, "void", name, "", true);
      this.addInclude("DFRobot_MicroTouch", "#include <DFRobot_MicroTouch.h>");
      this.addSetup("microTouch.begin", "microTouch.begin();");
      this.addSetup(block.id, "microTouch.touchKeyRegister(microTouch.".concat(key, ", ").concat(name, ");"), false);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MicroTouch.prototype, "isButtonPressed", {value: function isButtonPressed(block, parameter) {
      var key = MicroTouch.keyId(parameter.KEY.code);
      this.addInclude("DFRobot_MicroTouch", "#include <DFRobot_MicroTouch.h>");
      this.addSetup("microTouch.begin", "microTouch.begin();");
      this.addCode(["microTouch.keyPressed(microTouch.".concat(key, ")"), this.ORDER_UNARY_POSTFIX]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MicroTouch.prototype, "readKeyNormalMode", {value: function readKeyNormalMode(block, parameter) {
      this.addInclude("DFRobot_MicroTouch", "#include <DFRobot_MicroTouch.h>");
      this.addSetup("microTouch.begin", "microTouch.begin();");
      this.addCode(["microTouch.readKeyBasc()", this.ORDER_UNARY_POSTFIX]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MicroTouch.prototype, "readKeyMathMode", {value: function readKeyMathMode(block, parameter) {
      var keyType = parameter.KEYTYPE.code;
      this.addInclude("DFRobot_MicroTouch", "#include <DFRobot_MicroTouch.h>");
      this.addSetup("microTouch.begin", "microTouch.begin();");
      if (keyType === 'Number key(num)') {
        this.addCode(["microTouch.readNumKeyMath()", this.ORDER_UNARY_POSTFIX]);
      } else {
        this.addCode(["microTouch.readFunKeyMath()", this.ORDER_UNARY_POSTFIX]);
      }
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MicroTouch.prototype, "rgbBrightness", {value: function rgbBrightness(block, parameter) {
      var brightness = parameter.BRIGHTNESS.code;
      var pin = 'P15';
      pin = this.getPin(pin);
      this.addInclude('DFRobot_NeoPixel', '#include <DFRobot_NeoPixel.h>');
      this.addObject("neoPixel_".concat(pin, ";"), "DFRobot_NeoPixel", "neoPixel_".concat(pin, ";"));
      this.addSetup("neoPixel_".concat(pin, ".begin"), "neoPixel_".concat(pin, ".begin(").concat(pin, ", 16, 255);"));
      this.addCode("neoPixel_".concat(pin, ".setBrightness(").concat(brightness, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MicroTouch.prototype, "rgbOff", {value: function rgbOff(block, parameter) {
      var pin = 'P15';
      pin = this.getPin(pin);
      this.addInclude('DFRobot_NeoPixel', '#include <DFRobot_NeoPixel.h>');
      this.addObject("neoPixel_".concat(pin, ";"), "DFRobot_NeoPixel", "neoPixel_".concat(pin, ";"));
      this.addSetup("neoPixel_".concat(pin, ".begin"), "neoPixel_".concat(pin, ".begin(").concat(pin, ", 16, 255);"));
      this.addCode("neoPixel_".concat(pin, ".clear();"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MicroTouch.prototype, "rgbColor", {value: function rgbColor(block, parameter) {
      var pin = 'P15';
      var red = parameter.RED.code;
      var green = parameter.GREEN.code;
      var blue = parameter.BLUE.code;
      pin = this.getPin(pin);
      this.addInclude('DFRobot_NeoPixel', '#include <DFRobot_NeoPixel.h>');
      this.addObject("neoPixel_".concat(pin, ";"), "DFRobot_NeoPixel", "neoPixel_".concat(pin, ";"));
      this.addSetup("neoPixel_".concat(pin, ".begin"), "neoPixel_".concat(pin, ".begin(").concat(pin, ", 16, 255);"));
      this.addCode(["neoPixel_".concat(pin, ".rgbToColor(round(").concat(red, "), round(").concat(green, "), round(").concat(blue, "))"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MicroTouch.prototype, "allLedsShowColorFromWith", {value: function allLedsShowColorFromWith(block, parameter) {
      var pin = 'P15';
      var num1 = parameter.NUM1.code;
      var num2 = parameter.NUM2.code;
      var color = parameter.COLOR.code;
      pin = this.getPin(pin);
      this.addInclude('DFRobot_NeoPixel', '#include <DFRobot_NeoPixel.h>');
      this.addObject("neoPixel_".concat(pin, ";"), "DFRobot_NeoPixel", "neoPixel_".concat(pin, ";"));
      this.addSetup("neoPixel_".concat(pin, ".begin"), "neoPixel_".concat(pin, ".begin(").concat(pin, ", 16, 255);"));
      this.addCode("neoPixel_".concat(pin, ".setRangeColor(").concat(num1, ", ").concat(num2, ", ").concat(color, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MicroTouch.prototype, "coordinateDisplay", {value: function coordinateDisplay(block, parameter) {
      var pin = 'P15';
      var x = parameter.X.code;
      var y = parameter.Y.code;
      var color = parameter.COLOR.code;
      pin = this.getPin(pin);
      this.addInclude("DFRobot_MicroTouch", "#include <DFRobot_MicroTouch.h>");
      this.addInclude('DFRobot_NeoPixel', '#include <DFRobot_NeoPixel.h>');
      this.addObject("neoPixel_".concat(pin, ";"), "DFRobot_NeoPixel", "neoPixel_".concat(pin, ";"));
      this.addSetup("neoPixel_".concat(pin, ".begin"), "neoPixel_".concat(pin, ".begin(").concat(pin, ", 16, 255);"));
      this.addCode("neoPixel_".concat(pin, ".setPixelColor(microTouch.coorToPixel(").concat(x, ", ").concat(y, "), ").concat(color, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MicroTouch.prototype, "showGradientColor", {value: function showGradientColor(block, parameter) {
      var pin = 'P15';
      var num1 = parameter.NUM1.code;
      var num2 = parameter.NUM2.code;
      var color1 = parameter.COLOR1.code;
      var color2 = parameter.COLOR2.code;
      pin = this.getPin(pin);
      this.addInclude('DFRobot_NeoPixel', '#include <DFRobot_NeoPixel.h>');
      this.addObject("neoPixel_".concat(pin, ";"), "DFRobot_NeoPixel", "neoPixel_".concat(pin, ";"));
      this.addSetup("neoPixel_".concat(pin, ".begin"), "neoPixel_".concat(pin, ".begin(").concat(pin, ", 16, 255);"));
      this.addCode("neoPixel_".concat(pin, ".showRainbow(").concat(num1, ", ").concat(num2, ", ").concat(color1, ", ").concat(color2, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MicroTouch.prototype, "servo", {value: function servo(block, parameter) {
      var index = parameter.INDEX.code;
      var angle = parameter.ANGLE.code;
      this.addInclude('DFRobot_MicroTouch', '#include <DFRobot_MicroTouch.h>');
      this.addCode("microTouch.servo(microTouch.".concat(index, ", ").concat(angle, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MicroTouch.prototype, "motorRun", {value: function motorRun(block, parameter) {
      var index = parameter.MOTOR.code;
      var speed = parameter.SPEED.code;
      var dir = parameter.DIR.code;
      this.addInclude('DFRobot_MicroTouch', '#include <DFRobot_MicroTouch.h>');
      this.addCode("microTouch.motorRun(microTouch.".concat(index, ", ").concat(speed, ", microTouch.").concat(dir, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MicroTouch.prototype, "motorStop", {value: function motorStop(block, parameter) {
      var index = parameter.MOTOR.code;
      this.addInclude('DFRobot_MicroTouch', '#include <DFRobot_MicroTouch.h>');
      this.addCode("microTouch.motorStop(microTouch.".concat(index, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MicroTouch.prototype, "vibrationMotor", {value: function vibrationMotor(block, parameter) {
      var sw = parameter.SWITCH.code === "Turn on" ? "true" : "false";
      this.addInclude('DFRobot_MicroTouch', '#include <DFRobot_MicroTouch.h>');
      this.addCode("microTouch.vibrationMotor(".concat(sw, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MicroTouch, "keyId", {value: function keyId(key) {
      var id = '';
      switch (key) {
        case '1':
          id = 'key1';
          break;
        case '2':
          id = 'key2';
          break;
        case '3':
          id = 'key3';
          break;
        case '4':
          id = 'key4';
          break;
        case '5':
          id = 'key5';
          break;
        case '6':
          id = 'key6';
          break;
        case '7':
          id = 'key7';
          break;
        case '8':
          id = 'key8';
          break;
        case '9':
          id = 'key9';
          break;
        case '0':
          id = 'key0';
          break;
        case '+':
          id = 'keyplus';
          break;
        case '-':
          id = 'keyminus';
          break;
        case '×':
          id = 'keymul';
          break;
        case '÷':
          id = 'keydiv';
          break;
        case '=':
          id = 'keyequal';
          break;
        case 'DF':
          id = 'keydf';
          break;
        case 'ANY':
          id = 'keyany';
          break;
        default:
          id = 'key1';
          break;
      }
      return id;
    }, writable: true, enumerable: false, configurable: true});
export default MicroTouch;
