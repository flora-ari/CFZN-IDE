// Pinned MindPlus 609; original function expressions retained. See manifest.json and NOTICE.md.
class Mp3 {}
Object.defineProperty(Mp3.prototype, "initMp3", {value: function initMp3(block, parameter) {
      var serial = Mp3.getSerial(parameter.SERIALPORT.code);
      var rx = parameter.RX.code;
      var tx = parameter.TX.code;
      var code;
      if (this.board === 'arduino' || this.board === 'arduinonano' || this.board === 'arduinounor3' || this.board === 'romeo' || this.board === 'mega2560') {
        if (serial === 'softSerial') {
          this.addInclude('DFRobot_PlayerMini', '#include <DFRobot_PlayerMini.h>\n#include <SoftwareSerial.h>');
          this.addObject('mp3', "DFRobot_PlayerMini", "mp3;");
          this.addObject("softSerialmp3(".concat(rx, ", ").concat(tx, ");"), "SoftwareSerial", "softSerialmp3(".concat(rx, ", ").concat(tx, ");"));
          code = "mp3.begin(&softSerialmp3);";
        } else {
          this.addInclude('DFRobot_PlayerMini', '#include <DFRobot_PlayerMini.h>');
          this.addObject('mp3', 'DFRobot_PlayerMini', 'mp3;');
          code = "mp3.begin(&".concat(serial, ", ").concat(rx, ", ").concat(tx, ");");
        }
      } else if (this.board === 'microbit' || this.board === 'maqueen' || this.board === 'maxbot') {
        rx = rx.replace(/P/g, "");
        tx = tx.replace(/P/g, "");
        if (serial === 'softSerial') {
          this.addInclude('DFRobot_PlayerMini', '#include <DFRobot_PlayerMini.h>\n#include <SoftwareSerial.h>');
          this.addObject('mp3', "DFRobot_PlayerMini", "mp3;");
          this.addObject("softSerialmp3(".concat(rx, ", ").concat(tx, ");"), "SoftwareSerial", "softSerialmp3(".concat(rx, ", ").concat(tx, ");"));
          code = "mp3.begin(&softSerialmp3);";
        } else {
          this.addInclude('DFRobot_PlayerMini', '#include <DFRobot_PlayerMini.h>');
          this.addObject('mp3', 'DFRobot_PlayerMini', 'mp3;');
          code = "mp3.begin(".concat(rx, ", ").concat(tx, ");");
        }
      } else if (this.board === 'pico') {
        rx = this.getPin(rx);
        tx = this.getPin(tx);
        if (serial === 'softSerial') {
          this.addInclude('DFRobot_PlayerMini', '#include <DFRobot_PlayerMini.h>\n#include <SoftwareSerial.h>');
          this.addObject('mp3', "DFRobot_PlayerMini", "mp3;");
          this.addObject("softSerialmp3(".concat(rx, ", ").concat(tx, ");"), "SoftwareSerial", "softSerialmp3(".concat(rx, ", ").concat(tx, ");"));
          code = "mp3.begin(&softSerialmp3);";
        } else {
          this.addInclude('DFRobot_PlayerMini', '#include <DFRobot_PlayerMini.h>');
          this.addObject('mp3', 'DFRobot_PlayerMini', 'mp3;');
          code = "mp3.begin(&".concat(serial, ", ").concat(rx, ", ").concat(tx, ");");
        }
      } else if (this.board === 'esp32' || this.board === 'firebeetleesp32' || this.board === 'firebeetleesp32e' || this.board === 'esp32s3bit') {
        if (serial === 'softSerial') {
          this.addInclude('DFRobot_PlayerMini', '#include <DFRobot_PlayerMini.h>\n#include <SoftwareSerial.h>');
          this.addObject('mp3', "DFRobot_PlayerMini", "mp3;");
          this.addObject("softSerialmp3(".concat(rx, ", ").concat(tx, ");"), "SoftwareSerial", "softSerialmp3(".concat(rx, ", ").concat(tx, ");"));
          code = "mp3.begin(&softSerialmp3);";
        } else {
          this.addInclude('DFRobot_PlayerMini', '#include <DFRobot_PlayerMini.h>');
          this.addObject('mp3', 'DFRobot_PlayerMini', 'mp3;');
          code = "mp3.begin(&".concat(serial, ", ").concat(rx, ", ").concat(tx, ");");
        }
      } else if (this.board === 'leonardo') {
        if (serial === 'softSerial') {
          this.addInclude('DFRobot_PlayerMini', '#include <DFRobot_PlayerMini.h>\n#include <SoftwareSerial.h>');
          this.addObject('mp3', "DFRobot_PlayerMini", "mp3;");
          this.addObject("softSerialmp3(".concat(rx, ", ").concat(tx, ");"), "SoftwareSerial", "softSerialmp3(".concat(rx, ", ").concat(tx, ");"));
          code = "mp3.begin(&softSerialmp3);";
        } else {
          this.addInclude('DFRobot_PlayerMini', '#include <DFRobot_PlayerMini.h>');
          this.addObject('mp3', 'DFRobot_PlayerMini', 'mp3;');
          code = "mp3.begin(&".concat(serial, ", ").concat(rx, ", ").concat(tx, ");");
        }
      } else if (this.board === 'telloesp32') {
        rx = rx.slice(2);
        tx = tx.slice(2);
        if (serial === 'softSerial') {
          this.addInclude('DFRobot_PlayerMini', '#include <DFRobot_PlayerMini.h>\n#include <SoftwareSerial.h>');
          this.addObject('mp3', "DFRobot_PlayerMini", "mp3;");
          this.addObject("softSerialmp3(".concat(rx, ", ").concat(tx, ");"), "SoftwareSerial", "softSerialmp3(".concat(rx, ", ").concat(tx, ");"));
          code = "mp3.begin(&softSerialmp3);";
        } else {
          this.addInclude('DFRobot_PlayerMini', '#include <DFRobot_PlayerMini.h>');
          this.addObject('mp3', 'DFRobot_PlayerMini', 'mp3;');
          code = "mp3.begin(&".concat(serial, ", ").concat(rx, ", ").concat(tx, ");");
        }
      }
      this.addCode(code);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Mp3.prototype, "setMP3Volume", {value: function setMP3Volume(block, parameter) {
      var volume = parameter.VOLUME.code;
      this.addInclude('DFRobot_PlayerMini', '#include <DFRobot_PlayerMini.h>');
      this.addObject('mp3', 'DFRobot_PlayerMini', 'mp3;');
      this.addCode("mp3.volume(".concat(volume, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Mp3.prototype, "setMP3PlayMode", {value: function setMP3PlayMode(block, parameter) {
      var mode = Mp3.getMP3Mode(parameter.MODE.code);
      this.addInclude('DFRobot_PlayerMini', '#include <DFRobot_PlayerMini.h>');
      this.addObject('mp3', 'DFRobot_PlayerMini', 'mp3;');
      this.addCode("mp3.".concat(mode, "();"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Mp3.prototype, "setMP3PlaySong", {value: function setMP3PlaySong(block, parameter) {
      this.addInclude('DFRobot_PlayerMini', '#include <DFRobot_PlayerMini.h>');
      this.addObject('mp3', 'DFRobot_PlayerMini', 'mp3;');
      var num = parameter.NUM.code;
      this.addCode("mp3.playMp3Folder(".concat(num, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Mp3, "getSerial", {value: function getSerial(type) {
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

Object.defineProperty(Mp3, "getMP3Mode", {value: function getMP3Mode(type) {
      var mode = '';
      switch (type) {
        case 'Stop':
          mode = 'stop';
          break;
        case 'Play':
          mode = 'start';
          break;
        case 'Loop':
          mode = 'enableLoopAll';
          break;
        case 'Random':
          mode = 'randomAll';
          break;
        case 'Pause':
          mode = 'pause';
          break;
        case 'Previous':
          mode = 'previous';
          break;
        case 'Next':
          mode = 'next';
          break;
        case 'Volume+':
          mode = 'volumeUp';
          break;
        case 'Volume-':
          mode = 'volumeDown';
          break;
        default:
          mode = 'stop';
          break;
      }
      return mode;
    }, writable: true, enumerable: false, configurable: true});
export default Mp3;
