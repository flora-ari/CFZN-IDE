// Pinned MindPlus 3694; original function expressions retained. See manifest.json and NOTICE.md.
class ArduinoPico {}
Object.defineProperty(ArduinoPico.prototype, "pico_functions", {value: function pico_functions(block, parameter) {}, writable: true, enumerable: false, configurable: true});

Object.defineProperty(ArduinoPico.prototype, "pico_led", {value: function pico_led(block, parameter) {
      var state = parameter.STATE.code;
      this.addSetup("led_25", "pinMode(25, OUTPUT);");
      this.addCode("digitalWrite(25, ".concat(state, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(ArduinoPico.prototype, "pico_readTemp", {value: function pico_readTemp(block, parameter) {
      this.addCode("analogReadTemp()");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(ArduinoPico.prototype, "pico_digitalRead", {value: function pico_digitalRead(block, parameter) {
      var pin = parameter.PIN.code.slice(2);
      this.addSetup("pinmode_".concat(pin), "pinMode(".concat(pin, ", INPUT);"));
      if (parameter.MODULE && parameter.MODULE.code === 'Line Sensor') {
        this.addCode(["!digitalRead(".concat(pin, ")"), this.ORDER_ATOMIC]);
      } else {
        this.addCode(["digitalRead(".concat(pin, ")"), this.ORDER_ATOMIC]);
      }
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(ArduinoPico.prototype, "pico_analogRead", {value: function pico_analogRead(block, parameter) {
      this.addCode(["analogRead(".concat(parameter.PIN.code.slice(2), ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(ArduinoPico.prototype, "pico_digitalWrite", {value: function pico_digitalWrite(block, parameter) {
      var pin = parameter.PIN.code.slice(2);
      var value = parameter.VALUE.code;
      this.addSetup("pinmode_".concat(pin), "pinMode(".concat(pin, ", OUTPUT);"));
      this.addCode("digitalWrite(".concat(pin, ", ").concat(value, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(ArduinoPico.prototype, "pico_analogWrite", {value: function pico_analogWrite(block, parameter) {
      var pin = parameter.PIN.code.slice(2);
      var value = parameter.VALUE.code;
      this.addCode("analogWrite(".concat(pin, ", ").concat(value, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(ArduinoPico.prototype, "pico_pinMode", {value: function pico_pinMode(block, parameter) {
      var pin = parameter.PIN.code.slice(2);
      var mode = parameter.MODE.code;
      this.addSetup("pinmode_".concat(pin), "pinMode(".concat(pin, ", ").concat(mode, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(ArduinoPico.prototype, "pico_serialSend", {value: function pico_serialSend(block, parameter) {
      var serial = parameter.SERIAL.code;
      var outputWay = parameter.WAY.code;
      var lineType = parameter.LINE.code;
      var strBlock = parameter.STRING.code;
      var type = parameter.STRING.parType;
      var setupCodeFlag = serial === 'SerialPort0' ? 'Serial' : serial === 'SerialPort1' ? 'Serial1' : 'Serial2';
      var setupCode = serial === 'SerialPort0' ? 'Serial.begin(9600);' : serial === 'SerialPort1' ? 'Serial1.begin(9600);' : 'Serial2.begin(9600);';
      // let code = ArduinoPico.getArduinoPrintStr(outputWay, lineType, strBlock, "Serial", type, parameter.STRING);
      var code = '';
      if (serial === 'SerialPort0') {
        code = ArduinoPico.getArduinoPrintStr(outputWay, lineType, strBlock, "Serial", type, parameter.STRING);
      } else if (serial === 'SerialPort1') {
        code = ArduinoPico.getArduinoPrintStr(outputWay, lineType, strBlock, "Serial1", type, parameter.STRING);
      } else {
        code = ArduinoPico.getArduinoPrintStr(outputWay, lineType, strBlock, "Serial2", type, parameter.STRING);
      }
      this.addSetupMainTop(setupCodeFlag, setupCode, false);
      this.addCode(code);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(ArduinoPico.prototype, "pico_havenumberread", {value: function pico_havenumberread(block, parameter) {
      var serial = parameter.SERIAL.code;
      var setupCodeFlag = serial === 'SerialPort0' ? 'Serial' : serial === 'SerialPort1' ? 'Serial1' : 'Serial2';
      var setupCode = serial === 'SerialPort0' ? 'Serial.begin(9600);' : serial === 'SerialPort1' ? 'Serial1.begin(9600, P0, P1);' : 'Serial2.begin(9600, P3, P2);';
      var code = serial === 'SerialPort0' ? 'Serial.available()' : serial === 'SerialPort1' ? 'Serial1.available()' : 'Serial2.available()';
      this.addSetupMainTop(setupCodeFlag, setupCode, false);
      this.addCode([code, this.ORDER_UNARY_POSTFIX]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(ArduinoPico.prototype, "pico_readserialdata", {value: function pico_readserialdata(block, parameter) {
      var serial = parameter.SERIAL.code;
      var setupCodeFlag = serial === 'SerialPort0' ? 'Serial' : serial === 'SerialPort1' ? 'Serial1' : 'Serial2';
      var setupCode = serial === 'SerialPort0' ? 'Serial.begin(9600);' : serial === 'SerialPort1' ? 'Serial1.begin(9600, P0, P1);' : 'Serial2.begin(9600, P3, P2);';
      var code = serial === 'SerialPort0' ? 'Serial.read()' : serial === 'SerialPort1' ? 'Serial1.read()' : 'Serial2.read()';
      this.addSetupMainTop(setupCodeFlag, setupCode, false);
      this.addCode([code, this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(ArduinoPico.prototype, "pico_readserialIntfloat", {value: function pico_readserialIntfloat(block, parameter) {
      var serial = parameter.SERIAL.code;
      var type = parameter.READTYPE.code;
      var code = '';
      var setupCodeFlag = serial === 'SerialPort0' ? 'Serial' : serial === 'SerialPort1' ? 'Serial1' : 'Serial2';
      var setupCode = serial === 'SerialPort0' ? 'Serial.begin(9600);' : serial === 'SerialPort1' ? 'Serial1.begin(9600, P0, P1);' : 'Serial2.begin(9600, P3, P2);';
      if (type === "int") {
        code = serial === 'SerialPort0' ? 'Serial.parseInt()' : serial === 'SerialPort1' ? 'Serial1.parseInt()' : 'Serial2.parseInt()';
      } else if (type === "float") {
        code = serial === 'SerialPort0' ? 'Serial.parseFloat()' : serial === 'SerialPort1' ? 'Serial1.parseFloat()' : 'Serial2.parseFloat()';
      } else {
        code = serial === 'SerialPort0' ? "Serial.readStringUntil('\\n')" : serial === 'SerialPort1' ? "Serial1.readStringUntil('\\n')" : "Serial2.readStringUntil('\\n')";
      }
      this.addSetupMainTop(setupCodeFlag, setupCode, false);
      this.addCode([code, this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(ArduinoPico.prototype, "pico_getNumOfFloat", {value: function pico_getNumOfFloat(block, parameter) {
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

Object.defineProperty(ArduinoPico.prototype, "pico_seriaRemapping", {value: function pico_seriaRemapping(block, parameter) {
      var serial = parameter.SERIALPORT.code;
      var baudrate = parameter.BAUD.code;
      var setupCodeFlag = serial === 'Hardware Serial1' ? 'Serial1' : 'Serial2';
      var code = serial === 'Hardware Serial1' ? "Serial1.begin(".concat(baudrate, ");") : "Serial2.begin(".concat(baudrate, ");");
      this.addSetupMainTop(setupCodeFlag, '', true);
      this.addCode(code);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(ArduinoPico.prototype, "pico_timer", {value: function pico_timer(block, parameter) {
      this.addCode(['millis()', this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(ArduinoPico, "getArduinoToneValue", {value: function getArduinoToneValue(tone) {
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

Object.defineProperty(ArduinoPico, "typeJudgment", {value: function typeJudgment(typeArrys) {
      if (typeArrys.indexOf('int32_t') != -1 || typeArrys.indexOf('uint32_t') != -1 || typeArrys.indexOf('float') != -1 || typeArrys.indexOf('bool') != -1) {
        return 'number';
      }
      if (typeArrys.indexOf('string') != -1) {
        return 'string';
      }
      return "";
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(ArduinoPico, "getArduinoPrintStr", {value: function getArduinoPrintStr(outputWay, lineType, argument0, serial, varibleType, parameter) {
      var code = "";
      if (outputWay === "original output") {
        if (parameter.parType !== 'text') {
          // 拖入block
          var type = ArduinoPico.typeJudgment(parameter.checkType || ['']);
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
          var _type = ArduinoPico.typeJudgment(parameter.checkType || ['']);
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
export default ArduinoPico;
