// Pinned MindPlus 3785; original function expressions retained. See manifest.json and NOTICE.md.
class serialMp3 {}
Object.defineProperty(serialMp3.prototype, "initSerialMp3", {value: function initSerialMp3(block, parameter) {
      var serial = serialMp3.getSerial(parameter.SERIALPORT.code);
      var rx = parameter.RX.code;
      var tx = parameter.TX.code;
      rx = this.getPin(rx);
      tx = this.getPin(tx);
      var setupCode;
      if (this.board === 'mega2560') {
        if (serial === 'softSerial') {
          this.addInclude('DFRobot_SerialMp3', '#include <DFRobot_SerialMp3.h>');
          this.addInclude('SoftwareSerial', '#include <SoftwareSerial.h>');
          this.addObject('serialMp3', "DFRobot_SerialMp3", "serialMp3;");
          this.addObject("softSerialserialMp3(".concat(rx, ", ").concat(tx, ");"), "SoftwareSerial", "softSerialserialMp3(".concat(rx, ", ").concat(tx, ");"));
          setupCode = "serialMp3.begin(&softSerialserialMp3);";
        } else {
          this.addInclude('DFRobot_SerialMp3', '#include <DFRobot_SerialMp3.h>');
          this.addObject('serialMp3', "DFRobot_SerialMp3", "serialMp3;");
          setupCode = "serialMp3.begin(&".concat(serial, ", ").concat(rx, ", ").concat(tx, ");");
        }
      } else if (this.board === 'pico') {
        if (serial === 'softSerial') {
          this.addInclude('DFRobot_SerialMp3', '#include <DFRobot_SerialMp3.h>');
          this.addInclude('SoftwareSerial', '#include <SoftwareSerial.h>');
          this.addObject('serialMp3', "DFRobot_SerialMp3", "serialMp3;");
          this.addObject("softSerialserialMp3(".concat(rx, ", ").concat(tx, ");"), "SoftwareSerial", "softSerialserialMp3(".concat(rx, ", ").concat(tx, ");"));
          setupCode = "serialMp3.begin(&softSerialserialMp3);";
        } else {
          this.addInclude('DFRobot_SerialMp3', '#include <DFRobot_SerialMp3.h>');
          this.addObject('serialMp3', "DFRobot_SerialMp3", "serialMp3;");
          setupCode = "serialMp3.begin(&".concat(serial, ", ").concat(rx, ", ").concat(tx, ");");
        }
      } else if (this.board === 'arduino' || this.board === 'arduinonano' || this.board === 'arduinounor3' || this.board === 'romeo') {
        if (serial === 'softSerial') {
          this.addInclude('DFRobot_SerialMp3', '#include <DFRobot_SerialMp3.h>');
          this.addInclude('SoftwareSerial', '#include <SoftwareSerial.h>');
          this.addObject('serialMp3', "DFRobot_SerialMp3", "serialMp3;");
          this.addObject("softSerialserialMp3(".concat(rx, ", ").concat(tx, ");"), "SoftwareSerial", "softSerialserialMp3(".concat(rx, ", ").concat(tx, ");"));
          setupCode = "serialMp3.begin(&softSerialserialMp3);";
        } else {
          this.addInclude('DFRobot_SerialMp3', '#include <DFRobot_SerialMp3.h>');
          this.addObject('serialMp3', "DFRobot_SerialMp3", "serialMp3;");
          setupCode = "serialMp3.begin(&".concat(serial, ", ").concat(rx, ", ").concat(tx, ");");
        }
      } else if (this.board === 'microbit' || this.board === 'maqueen' || this.board === 'maxbot') {
        if (serial === 'softSerial') {
          this.addInclude('DFRobot_SerialMp3', '#include <DFRobot_SerialMp3.h>');
          this.addInclude('SoftwareSerial', '#include <SoftwareSerial.h>');
          this.addObject('serialMp3', "DFRobot_SerialMp3", "serialMp3;");
          this.addObject("softSerialserialMp3(".concat(rx, ", ").concat(tx, ");"), "SoftwareSerial", "softSerialserialMp3(".concat(rx, ", ").concat(tx, ");"));
          setupCode = "serialMp3.begin(&softSerialserialMp3);";
        } else {
          this.addInclude('DFRobot_SerialMp3', '#include <DFRobot_SerialMp3.h>');
          this.addObject('serialMp3', "DFRobot_SerialMp3", "serialMp3;");
          setupCode = "serialMp3.begin(".concat(rx, ", ").concat(tx, ");");
        }
      } else if (this.board === 'esp32' || this.board === 'telloesp32' || this.board === 'firebeetleesp32' || this.board === 'firebeetleesp32e' || this.board === 'esp32s3bit') {
        if (serial === 'softSerial') {
          this.addInclude('DFRobot_SerialMp3', '#include <DFRobot_SerialMp3.h>');
          this.addInclude('SoftwareSerial', '#include <SoftwareSerial.h>');
          this.addObject('serialMp3', "DFRobot_SerialMp3", "serialMp3;");
          this.addObject("softSerialserialMp3(".concat(rx, ", ").concat(tx, ");"), "SoftwareSerial", "softSerialserialMp3(".concat(rx, ", ").concat(tx, ");"));
          setupCode = "serialMp3.begin(&softSerialserialMp3);";
        } else {
          this.addInclude('DFRobot_SerialMp3', '#include <DFRobot_SerialMp3.h>');
          this.addObject('serialMp3', "DFRobot_SerialMp3", "serialMp3;");
          setupCode = "serialMp3.begin(&".concat(serial, ", ").concat(rx, ", ").concat(tx, ");");
        }
      } else if (this.board === 'leonardo') {
        if (serial === 'softSerial') {
          this.addInclude('DFRobot_SerialMp3', '#include <DFRobot_SerialMp3.h>');
          this.addInclude('SoftwareSerial', '#include <SoftwareSerial.h>');
          this.addObject('serialMp3', "DFRobot_SerialMp3", "serialMp3;");
          this.addObject("softSerialserialMp3(".concat(rx, ", ").concat(tx, ");"), "SoftwareSerial", "softSerialserialMp3(".concat(rx, ", ").concat(tx, ");"));
          setupCode = "serialMp3.begin(&softSerialserialMp3);";
        } else {
          this.addInclude('DFRobot_SerialMp3', '#include <DFRobot_SerialMp3.h>');
          this.addObject('serialMp3', "DFRobot_SerialMp3", "serialMp3;");
          setupCode = "serialMp3.begin(&".concat(serial, ", ").concat(rx, ", ").concat(tx, ");");
        }
      } else if (this.board === 'esp8266') {
        if (serial === 'softSerial') {
          this.addInclude('DFRobot_SerialMp3', '#include <DFRobot_SerialMp3.h>');
          this.addInclude('SoftwareSerial', '#include <SoftwareSerial.h>');
          this.addObject('serialMp3', "DFRobot_SerialMp3", "serialMp3;");
          this.addObject("softSerialserialMp3(".concat(rx, ", ").concat(tx, ");"), "SoftwareSerial", "softSerialserialMp3(".concat(rx, ", ").concat(tx, ");"));
          setupCode = "serialMp3.begin(&softSerialserialMp3);";
        } else {
          this.addInclude('DFRobot_SerialMp3', '#include <DFRobot_SerialMp3.h>');
          this.addObject('serialMp3', "DFRobot_SerialMp3", "serialMp3;");
          setupCode = "serialMp3.begin(&".concat(serial, ", ").concat(rx, ", ").concat(tx, ");");
        }
      }
      this.addCode(setupCode);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(serialMp3.prototype, "controlSerialMp3", {value: function controlSerialMp3(block, parameter) {
      var control = parameter.CONTROL.code;
      var code;
      if (control == 'play') {
        code = "serialMp3.play();";
      } else if (control == 'query play status') {
        code = "serialMp3.queryPlayStatus();";
      } else if (control == 'pause') {
        code = "serialMp3.pause();";
      } else if (control == 'end') {
        code = "serialMp3.end();";
      } else if (control == 'prev') {
        code = "serialMp3.prev();";
      } else if (control == 'next') {
        code = "serialMp3.next();";
      } else if (control == 'volume up') {
        code = "serialMp3.volumeUp();";
      } else if (control == 'volume down') {
        code = "serialMp3.volumeDown();";
      } else {
        code = "serialMp3.play();";
      }
      this.addInclude('DFRobot_SerialMp3', '#include <DFRobot_SerialMp3.h>');
      this.addObject('serialMp3', "DFRobot_SerialMp3", "serialMp3;");
      this.addCode(code);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(serialMp3.prototype, "controlSerialMp3Play", {value: function controlSerialMp3Play(block, parameter) {
      var value = parameter.VALUE.code;
      this.addInclude('DFRobot_SerialMp3', '#include <DFRobot_SerialMp3.h>');
      this.addObject('serialMp3', "DFRobot_SerialMp3", "serialMp3;");
      this.addCode("serialMp3.playList(".concat(value, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(serialMp3.prototype, "volumeSerialMp3Play", {value: function volumeSerialMp3Play(block, parameter) {
      var volume = parameter.VOLUME.code;
      this.addInclude('DFRobot_SerialMp3', '#include <DFRobot_SerialMp3.h>');
      this.addObject('serialMp3', "DFRobot_SerialMp3", "serialMp3;");
      this.addCode("serialMp3.volume(".concat(volume, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(serialMp3, "getSerial", {value: function getSerial(type) {
      var serial = "";
      switch (type) {
        case 'Hardware Serial':
          serial = 'Serial';
          break;
        case 'Hardware Serial1':
          serial = 'Serial1';
          break;
        case 'Hardware Serial2':
          serial = 'Serial2';
          break;
        case 'Hardware Serial3':
          serial = 'Serial3';
          break;
        case 'Software Serial':
          serial = 'softSerial';
          break;
        default:
          serial = 'Serial';
          break;
      }
      return serial;
    }, writable: true, enumerable: false, configurable: true});
export default serialMp3;
