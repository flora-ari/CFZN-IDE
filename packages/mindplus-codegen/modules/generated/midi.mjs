// Pinned MindPlus 3796; original function expressions retained. See manifest.json and NOTICE.md.
class MIDI {}
Object.defineProperty(MIDI.prototype, "midiInit", {value: function midiInit(block, parameter) {
      var serial = MIDI.getSerial(parameter.SERIALPORT.code);
      var rx = parameter.RX.code;
      var tx = parameter.TX.code;
      rx = this.getPin(rx);
      tx = this.getPin(tx);
      var setupCode;
      if (this.board === "mega2560") {
        if (serial === "softSerial") {
          this.addInclude('DFRobot_Midi', '#include <DFRobot_Midi.h>');
          this.addInclude('SoftwareSerial', '#include <SoftwareSerial.h>');
          this.addObject('Midi', "DFRobot_Midi", "Midi;");
          this.addObject("softSerialMidi(".concat(rx, ", ").concat(tx, ");"), "SoftwareSerial", "softSerialMidi(".concat(rx, ", ").concat(tx, ");"));
          setupCode = "Midi.begin(&softSerialMidi);";
        } else {
          this.addInclude('DFRobot_Midi', '#include <DFRobot_Midi.h>');
          this.addObject('Midi', "DFRobot_Midi", "Midi;");
          setupCode = "Midi.begin(&".concat(serial, ", ").concat(rx, ", ").concat(tx, ");");
        }
      } else if (this.board === "arduino" || this.board === "arduinonano" || this.board === "arduinounor3" || this.board === "romeo") {
        if (serial === "softSerial") {
          this.addInclude('DFRobot_Midi', '#include <DFRobot_Midi.h>');
          this.addInclude('SoftwareSerial', '#include <SoftwareSerial.h>');
          this.addObject('Midi', "DFRobot_Midi", "Midi;");
          this.addObject("softSerialMidi(".concat(rx, ", ").concat(tx, ");"), "SoftwareSerial", "softSerialMidi(".concat(rx, ", ").concat(tx, ");"));
          setupCode = "Midi.begin(&softSerialMidi);";
        } else {
          this.addInclude('DFRobot_Midi', '#include <DFRobot_Midi.h>');
          this.addObject('Midi', "DFRobot_Midi", "Midi;");
          setupCode = "Midi.begin(&".concat(serial, ", ").concat(rx, ", ").concat(tx, ");");
        }
      } else if (this.board === "microbit" || this.board === 'maqueen' || this.board === 'maxbot') {
        if (serial === "softSerial") {
          this.addInclude('DFRobot_Midi', '#include <DFRobot_Midi.h>');
          this.addInclude('SoftwareSerial', '#include <SoftwareSerial.h>');
          this.addObject('Midi', "DFRobot_Midi", "Midi;");
          this.addObject("softSerialMidi(".concat(rx, ", ").concat(tx, ");"), "SoftwareSerial", "softSerialMidi(".concat(rx, ", ").concat(tx, ");"));
          setupCode = "Midi.begin(&softSerialMidi);";
        } else {
          this.addInclude('DFRobot_Midi', '#include <DFRobot_Midi.h>');
          this.addObject('Midi', "DFRobot_Midi", "Midi;");
          setupCode = "Midi.begin(".concat(rx, ", ").concat(tx, ");");
        }
      } else if (this.board === 'esp32' || this.board === 'telloesp32' || this.board === 'firebeetleesp32' || this.board === 'firebeetleesp32e') {
        if (serial === "softSerial") {
          this.addInclude('DFRobot_Midi', '#include <DFRobot_Midi.h>');
          this.addInclude('SoftwareSerial', '#include <SoftwareSerial.h>');
          this.addObject('Midi', "DFRobot_Midi", "Midi;");
          this.addObject("softSerialMidi(".concat(rx, ", ").concat(tx, ");"), "SoftwareSerial", "softSerialMidi(".concat(rx, ", ").concat(tx, ");"));
          setupCode = "Midi.begin(&softSerialMidi);";
        } else {
          this.addInclude('DFRobot_Midi', '#include <DFRobot_Midi.h>');
          this.addObject('Midi', "DFRobot_Midi", "Midi;");
          setupCode = "Midi.begin(&".concat(serial, ", ").concat(rx, ", ").concat(tx, ");");
        }
      } else if (this.board === 'leonardo') {
        if (serial === "softSerial") {
          this.addInclude('DFRobot_Midi', '#include <DFRobot_Midi.h>');
          this.addInclude('SoftwareSerial', '#include <SoftwareSerial.h>');
          this.addObject('Midi', "DFRobot_Midi", "Midi;");
          this.addObject("softSerialMidi(".concat(rx, ", ").concat(tx, ");"), "SoftwareSerial", "softSerialMidi(".concat(rx, ", ").concat(tx, ");"));
          setupCode = "Midi.begin(&softSerialMidi);";
        } else {
          this.addInclude('DFRobot_Midi', '#include <DFRobot_Midi.h>');
          this.addObject('Midi', "DFRobot_Midi", "Midi;");
          setupCode = "Midi.begin(&".concat(serial, ", ").concat(rx, ", ").concat(tx, ");");
        }
      }
      // if (serial === 'softSerial') {
      // 	this.addInclude('SoftwareSerial', '#include <SoftwareSerial.h>');
      // 	this.addObject(`softSerialMidi(${rx}, ${tx});`, `SoftwareSerial`, `softSerialMidi(${rx}, ${tx});`);
      // 	setupCode = `softSerialMidi.begin(31250);`;
      // } else {
      // 	setupCode = `Serial.begin(31250);`;
      // }	
      this.addCode(setupCode);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MIDI.prototype, "midiOutput", {value: function midiOutput(block, parameter) {
      var channel = parameter.CHANNEL.code;
      var pitch = parameter.PITCH.code;
      var speed = parameter.SPEED.code;
      this.addInclude('DFRobot_Midi', '#include <DFRobot_Midi.h>');
      this.addObject('Midi', "DFRobot_Midi", "Midi;");
      this.addCode("Midi.noteOn(".concat(channel, ", ").concat(pitch, ", ").concat(speed, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MIDI, "getSerial", {value: function getSerial(type) {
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
export default MIDI;
