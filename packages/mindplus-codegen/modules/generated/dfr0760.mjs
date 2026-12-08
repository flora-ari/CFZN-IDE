// Pinned MindPlus 3793; original function expressions retained. See manifest.json and NOTICE.md.
class DFR0760 {}
Object.defineProperty(DFR0760.prototype, "syntheticVoiceInit", {value: function syntheticVoiceInit(block, parameter) {
      var version = parameter.VERSION.code;
      this.addInclude('DFRobot_SpeechSynthesis_M', '#include <DFRobot_SpeechSynthesis_M.h>');
      this.addObject('DFRobot_SpeechSynthesis_sstts', "DFRobot_SpeechSynthesis_I2C", "sstts;", true);
      this.addSetup('sstts.begin', "", true);
      this.addCode("sstts.begin(sstts.e".concat(version, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0760.prototype, "syntheticVoice", {value: function syntheticVoice(block, parameter) {
      var voicevalue = parameter.VOICEVALUE.code;
      this.addInclude('DFRobot_SpeechSynthesis_M', '#include <DFRobot_SpeechSynthesis_M.h>');
      this.addObject('DFRobot_SpeechSynthesis_sstts', "DFRobot_SpeechSynthesis_I2C", "sstts;");
      this.addCode("sstts.speak(".concat(voicevalue, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0760.prototype, "flashStorage", {value: function flashStorage(block, parameter) {
      var voicevalue = parameter.FALSH.code;
      this.addInclude('DFRobot_SpeechSynthesis_M', '#include <DFRobot_SpeechSynthesis_M.h>');
      this.addObject('DFRobot_SpeechSynthesis_sstts', "DFRobot_SpeechSynthesis_I2C", "sstts;");
      this.addCode("(F(".concat(voicevalue, "))"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0760.prototype, "speechSynthesisSettings", {value: function speechSynthesisSettings(block, parameter) {
      var volume = parameter.VOLUME.code;
      var speed = parameter.SPEED.code;
      var intonation = parameter.INTONATION.code;
      var speeker = parameter.SPEEKER.code;
      this.addInclude('DFRobot_SpeechSynthesis_M', '#include <DFRobot_SpeechSynthesis_M.h>');
      this.addObject('DFRobot_SpeechSynthesis_sstts', "DFRobot_SpeechSynthesis_I2C", "sstts;");
      this.addSetup('sstts.setVolume', "", true);
      this.addCode("sstts.setVolume(".concat(volume, ");"));
      this.addSetup('sstts.setSpeed', "", true);
      this.addCode("sstts.setSpeed(".concat(speed, ");"));
      this.addSetup('sstts.setSoundType', "", true);
      this.addCode("sstts.setSoundType(sstts.".concat(speeker, ");"));
      this.addSetup('sstts.setTone', "", true);
      this.addCode("sstts.setTone(".concat(intonation, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0760.prototype, "setEnglishPron", {value: function setEnglishPron(block, parameter) {
      var pron = parameter.Pron.code;
      this.addInclude('DFRobot_SpeechSynthesis_M', '#include <DFRobot_SpeechSynthesis_M.h>');
      this.addObject('DFRobot_SpeechSynthesis_sstts', "DFRxobot_SpeechSynthesis_I2C", "sstts;");
      this.addSetup('sstts.setEnglishPron', "", true);
      this.addCode("sstts.setEnglishPron(sstts.".concat(pron, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0760.prototype, "initSerialNfcEsp32", {value: function initSerialNfcEsp32(block, parameter) {
      var version = parameter.VERSION.code;
      var serial = DFR0760.getSerial(parameter.SERIALPORT.code);
      var rx = parameter.PINR.code;
      var tx = parameter.PINT.code;
      rx = this.getPin(rx);
      tx = this.getPin(tx);
      this.addInclude('DFRobot_SpeechSynthesis_M', '#include <DFRobot_SpeechSynthesis_M.h>');
      this.addObject('DFRobot_SpeechSynthesis_sstts', "DFRobot_SpeechSynthesis_UART", "sstts;", true);
      this.addSetup("sstts.begin_".concat(serial), "sstts.begin(sstts.e".concat(version, ", &").concat(serial, ", ").concat(rx, ", ").concat(tx, ");"), true);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0760.prototype, "initSerialNfc", {value: function initSerialNfc(block, parameter) {
      var version = parameter.VERSION.code;
      var serial = DFR0760.getSerial(parameter.SERIALPORT.code);
      var rx = parameter.PINR.code;
      var tx = parameter.PINT.code;
      if (this.board === 'mega2560' || this.board === 'pico') {
        if (this.board === 'pico') {
          rx = this.getPin(rx);
          tx = this.getPin(tx);
        }
        if (serial === 'softSerial') {
          this.addInclude('DFRobot_SpeechSynthesis_M', '#include <DFRobot_SpeechSynthesis_M.h>');
          this.addInclude('SoftwareSerial', '#include <SoftwareSerial.h>');
          this.addObject('DFRobot_SpeechSynthesis_sstts', "DFRobot_SpeechSynthesis_UART", "sstts;", true);
          this.addObject("softSerial(".concat(rx, ", ").concat(tx, ");"), "SoftwareSerial", "softSerial(".concat(rx, ", ").concat(tx, ");"));
        } else {
          this.addInclude('DFRobot_SpeechSynthesis_M', '#include <DFRobot_SpeechSynthesis_M.h>');
          this.addObject('DFRobot_SpeechSynthesis_sstts', "DFRobot_SpeechSynthesis_UART", "sstts;", true);
        }
      }
      this.addSetup("".concat(serial, ".begin"), "".concat(serial, ".begin(115200);"), true);
      this.addSetup("sstts.begin_".concat(serial), "sstts.begin(sstts.e".concat(version, ", ").concat(serial, ");"), true);
      // this.addCode(`sstts.begin(${serial});`);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0760, "getSerial", {value: function getSerial(type) {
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
export default DFR0760;
