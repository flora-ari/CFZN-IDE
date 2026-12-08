// Pinned MindPlus 264; original function expressions retained. See manifest.json and NOTICE.md.
class ArduinoUno {}
Object.defineProperty(ArduinoUno.prototype, "arduino_functions", {value: function arduino_functions(block, parameter) {}, writable: true, enumerable: false, configurable: true});

Object.defineProperty(ArduinoUno.prototype, "arduino_set_pinMode", {value: function arduino_set_pinMode(block, parameter) {
      var pin = parameter.PIN.code;
      var mode = parameter.PINMODE.code;
      this.addSetupMainTop("set_pinMode_".concat(pin), "", true);
      this.addCode("pinMode(".concat(pin, ", ").concat(mode, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(ArduinoUno.prototype, "arduino_read_dig", {value: function arduino_read_dig(block, parameter) {
      this.addSetupMainTop("set_pinMode_".concat(parameter.PIN.code), "pinMode(".concat(parameter.PIN.code, ", INPUT);"), false);
      if (parameter.MODULE && parameter.MODULE.code === 'Line Sensor') {
        this.addCode(["!digitalRead(".concat(parameter.PIN.code, ")"), this.ORDER_ATOMIC]);
      } else {
        this.addCode(["digitalRead(".concat(parameter.PIN.code, ")"), this.ORDER_ATOMIC]);
      }
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(ArduinoUno.prototype, "arduino_read_analog", {value: function arduino_read_analog(block, parameter) {
      this.addCode(["analogRead(".concat(parameter.PIN.code, ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(ArduinoUno.prototype, "arduino_set_pwm", {value: function arduino_set_pwm(block, parameter) {
      var pin = parameter.PIN.code;
      var value = parameter.VALUE.code;
      this.addCode("analogWrite(".concat(pin, ", ").concat(value, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(ArduinoUno.prototype, "arduino_set_digital", {value: function arduino_set_digital(block, parameter) {
      var pin = parameter.PIN.code;
      var level = parameter.LEVEL.code;
      this.addSetupMainTop("set_pinMode_".concat(parameter.PIN.code), "pinMode(".concat(parameter.PIN.code, ", OUTPUT);"), false);
      this.addCode("digitalWrite(".concat(pin, ", ").concat(level, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(ArduinoUno.prototype, "arduino_read_ultrasonic", {value: function arduino_read_ultrasonic(block, parameter) {
      var trig = parameter.TRIG.code;
      var echo = parameter.ECHO.code;
      this.addInclude('DFRobot_URM10', '#include <DFRobot_URM10.h>');
      this.addObject("urm10", 'DFRobot_URM10', 'urm10;');
      this.addCode(["urm10.getDistanceCM(".concat(trig, ", ").concat(echo, ")"), this.ORDER_UNARY_POSTFIX]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(ArduinoUno.prototype, "arduino_set_turmpet", {value: function arduino_set_turmpet(block, parameter) {
      this.addInclude("DFRobot_Libraries", "#include <DFRobot_Libraries.h>");
      this.addObject("DFTone", "DFRobot_Tone", "DFTone;");
      var pin = parameter.PIN.code;
      var tone = parameter.TONE.code;
      var beat = ArduinoUno.getBeatValue(parameter.BEAT.code);
      this.addCode("DFTone.play(".concat(pin, ", ").concat(tone, ", ").concat(beat, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(ArduinoUno.prototype, "arduino_serial_send", {value: function arduino_serial_send(block, parameter) {
      var outputWay = parameter.WAY.code;
      var lineType = parameter.LINE.code;
      var strBlock = parameter.STRING.code;
      var type = parameter.STRING.parType;
      var code = ArduinoUno.getArduinoPrintStr(outputWay, lineType, strBlock, "Serial", type, parameter.STRING);
      this.addSetupMainTop('Serial.begin', "Serial.begin(9600);", false);
      this.addCode(code);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(ArduinoUno.prototype, "arduino_havenumberread", {value: function arduino_havenumberread(block, parameter) {
      this.addSetupMainTop('Serial.begin', "Serial.begin(9600);", false);
      this.addCode(['Serial.available()', this.ORDER_UNARY_POSTFIX]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(ArduinoUno.prototype, "arduino_readserialdata", {value: function arduino_readserialdata(block, parameter) {
      this.addSetupMainTop('Serial.begin', "Serial.begin(9600);", false);
      this.addCode(['Serial.read()', this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(ArduinoUno.prototype, "arduino_readserialIntfloat", {value: function arduino_readserialIntfloat(block, parameter) {
      this.addSetupMainTop('Serial.begin', "Serial.begin(9600);", false);
      var type = parameter.READTYPE.code;
      if (type === "int") {
        this.addCode(["Serial.parseInt()", this.ORDER_ATOMIC]);
      } else if (type === "float") {
        this.addCode(["Serial.parseFloat()", this.ORDER_ATOMIC]);
      } else {
        this.addCode(["Serial.readStringUntil('\\n')", this.ORDER_ATOMIC]);
      }
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(ArduinoUno.prototype, "arduino_getNumOfFloat", {value: function arduino_getNumOfFloat(block, parameter) {
      var target = parameter.TARGET.code;
      var num = parameter.NNUMS.code;
      var code = '';
      if (parameter.TARGET.parType === "math_number" && parameter.NNUMS.parType === "math_range") {
        num = parseInt(num);
        var pos = target.indexOf('.');
        if (num === 0) {
          code = "String(\"".concat(pos === -1 ? target : target.substring(0, pos), "\")");
        } else {
          if (pos === -1) {
            code = "String(\"".concat(target, ".").concat("0".repeat(num), "\")");
          } else {
            target += "0".repeat(num);
            code = "String(\"".concat(target.substring(0, pos + num + 1), "\")");
          }
        }
      } else {
        var func = ['String numberRetain(float t, uint8_t n)', '{', '  String str=t<0 ? "-" : ""; int8_t _n=n; t=abs(t);', '  for(; _n>=0; --_n){', '    uint32_t integer = floor(t);', '    float decimal = t - integer;', '    str += _n == n ? (String(integer) + (n ? "." : "")) : integer;', '    t = decimal*10;', '  }', '  return str;', '}'];
        this.addFunction("numberRetain", "String", "numberRetain", "float t, uint8_t n", func);
        code = "numberRetain(".concat(target, ",").concat(num, ")");
      }
      this.addCode([code, this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(ArduinoUno.prototype, "arduino_set_serial", {value: function arduino_set_serial(block, parameter) {
      this.addSetupMainTop('Serial.begin', "", true);
      var baudrate = parameter.BAUD.code;
      this.addCode("Serial.begin(".concat(baudrate, ");"));
      ;
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(ArduinoUno.prototype, "arduino_read_infrared", {value: function arduino_read_infrared(block, parameter) {
      var pin = parameter.PIN.code;
      this.addInclude('DFRobot_IRremote', '#include <DFRobot_IRremote.h>');
      this.addObject('remoteReceive_' + pin, 'IRremote_Receive', "remoteReceive_".concat(pin, ";"));
      this.addSetup("remoteReceive_".concat(pin, ".begin"), "remoteReceive_".concat(pin, ".begin(").concat(pin, ");"));
      this.addCode(["remoteReceive_".concat(pin, ".getIrCommand()"), this.ORDER_UNARY_POSTFIX]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(ArduinoUno.prototype, "arduino_read_pin_level", {value: function arduino_read_pin_level(block, parameter) {
      var pin = parameter.PIN.code;
      var type = parameter.LEVEL.code;
      var timeout = parameter.TIMEOUT.code;
      this.addCode(["pulseIn(".concat(pin, ", ").concat(type, ", ").concat(timeout, ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(ArduinoUno.prototype, "arduino_timer", {value: function arduino_timer(block, parameter) {
      this.addCode(['millis()', this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(ArduinoUno, "getArduinoToneValue", {value: function getArduinoToneValue(tone) {
      var toneValue;
      switch (tone) {
        case 'C4':
          toneValue = 262;
          break;
        case 'C3':
          toneValue = 131;
          break;
        case 'D3':
          toneValue = 147;
          break;
        case 'E3':
          toneValue = 165;
          break;
        case 'F3':
          toneValue = 175;
          break;
        case 'G3':
          toneValue = 196;
          break;
        case 'A3':
          toneValue = 220;
          break;
        case 'B3':
          toneValue = 247;
          break;
        case 'D4':
          toneValue = 294;
          break;
        case 'E4':
          toneValue = 330;
          break;
        case 'F4':
          toneValue = 349;
          break;
        case 'G4':
          toneValue = 392;
          break;
        case 'A4':
          toneValue = 440;
          break;
        case 'B4':
          toneValue = 494;
          break;
        case 'C5':
          toneValue = 523;
          break;
        case 'D5':
          toneValue = 587;
          break;
        case 'E5':
          toneValue = 659;
          break;
        case 'F5':
          toneValue = 698;
          break;
        case 'G5':
          toneValue = 784;
          break;
        case 'A5':
          toneValue = 880;
          break;
        case 'B5':
          toneValue = 988;
          break;
        case 'no sound':
          toneValue = 0;
          break;
        default:
          toneValue = 262;
          break;
      }
      return toneValue;
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(ArduinoUno, "getBeatValue", {value: function getBeatValue(beat) {
      var beatValue;
      switch (beat) {
        case "Half":
        case "Harf":
          beatValue = 500;
          break;
        case "Quarter":
          beatValue = 250;
          break;
        case "One In Eighth":
          beatValue = 125;
          break;
        case "Whole Beat":
          beatValue = 1000;
          break;
        case "Double Beat":
          beatValue = 2000;
          break;
        case "Stop":
          beatValue = 0;
          break;
        default:
          beatValue = beat;
          break;
      }
      return beatValue;
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(ArduinoUno, "typeJudgment", {value: function typeJudgment(typeArrys) {
      if (typeArrys.indexOf('int32_t') != -1 || typeArrys.indexOf('uint32_t') != -1 || typeArrys.indexOf('float') != -1 || typeArrys.indexOf('bool') != -1) {
        return 'number';
      }
      if (typeArrys.indexOf('string') != -1) {
        return 'string';
      }
      return "";
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(ArduinoUno, "getArduinoPrintStr", {value: function getArduinoPrintStr(outputWay, lineType, argument0, serial, varibleType, parameter) {
      var code = "";
      if (outputWay === "original output") {
        if (parameter.parType !== 'text') {
          // 拖入block
          var type = ArduinoUno.typeJudgment(parameter.checkType || ['']);
          if (type === 'string') {
            argument0 += '.c_str()';
          }
        } else {
          // 没有拖入block
          if (argument0.indexOf('\"') !== -1) {
            argument0 = argument0.slice(1, argument0.length - 1);
          }
          if (argument0.match(/^[ ]+$/) || isNaN(Number(argument0))) {
            // 全是空格或者字符串
            argument0 = "\"".concat(argument0, "\"");
          } else {
            if (argument0.indexOf(" ") !== -1) {
              argument0 = "\"".concat(argument0, "\"");
            } else {
              argument0 = Number(argument0);
            }
          }
        }
        if (lineType === "Wrap") {
          code = serial + '.write(' + argument0 + ');\n' + '\t' + serial + '.println();';
        } else {
          code = serial + '.write(' + argument0 + ');';
        }
      } else if (outputWay === "string output") {
        if (lineType === "Wrap") {
          code = serial + '.println(' + argument0 + ');';
        } else {
          code = serial + '.print(' + argument0 + ');';
        }
      } else if (outputWay === "HEX output") {
        if (parameter.parType !== 'text') {
          // 拖入block
          var _type = ArduinoUno.typeJudgment(parameter.checkType || ['']);
          if (_type === 'string') {
            argument0 = "String(".concat(argument0, ").charAt(0)");
          } else {
            argument0 = "int32_t(".concat(argument0, ")");
          }
        } else {
          // 没有拖入block
          if (argument0.indexOf('\"') !== -1) {
            argument0 = argument0.slice(1, argument0.length - 1);
          }
          if (isNaN(Number(argument0))) {
            // 字符串
            argument0 = "String(\"".concat(argument0, "\").charAt(0)");
          } else {
            if (argument0.indexOf("0x") !== -1) {// 十六进制数
            } else {
              // 十进制数
              argument0 = Number(argument0);
            }
          }
        }
        if (lineType === "Wrap") {
          code = serial + '.println(' + argument0 + ', HEX);';
        } else {
          code = serial + '.print(' + argument0 + ', HEX);';
        }
      }
      return code;
    }, writable: true, enumerable: false, configurable: true});
export default ArduinoUno;
