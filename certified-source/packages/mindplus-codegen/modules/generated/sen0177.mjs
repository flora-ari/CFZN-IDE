// Pinned MindPlus 3709; original function expressions retained. See manifest.json and NOTICE.md.
class SEN0177 {}
Object.defineProperty(SEN0177.prototype, "readDustSensor", {value: function readDustSensor(block, parameter) {
      var serial = SEN0177.getSerial(parameter.SERIALPORT.code);
      var rx = parameter.PINR.code;
      var tx = parameter.PINT.code;
      var type = parameter.TYPE.code;
      var setupCode;
      if (this.board === 'mega2560' || this.board === 'arduino' || this.board === 'arduinonano' || this.board === 'arduinounor3' || this.board === 'romeo' || this.board === 'esp32' || this.board === 'leonardo') {
        if (serial === 'softSerial') {
          this.addInclude('DFRobot_PM', '#include <DFRobot_PM.h>');
          this.addInclude('SoftwareSerial', '#include <SoftwareSerial.h>');
          this.addObject("spm".concat(rx).concat(tx), "DFRobot_PM", "spm".concat(rx).concat(tx, ";"));
          this.addObject("softSerialPm".concat(rx).concat(tx), "SoftwareSerial", "softSerialPm".concat(rx).concat(tx, "(").concat(rx, ", ").concat(tx, ");"));
          setupCode = "spm".concat(rx).concat(tx, ".begin(&softSerialPm").concat(rx).concat(tx, ");");
          this.addSetup("spm".concat(rx).concat(tx, ".begin"), setupCode);
        } else {
          this.addInclude('DFRobot_PM', '#include <DFRobot_PM.h>');
          this.addObject("pm".concat(rx).concat(tx), "DFRobot_PM", "pm".concat(rx).concat(tx, ";"));
          setupCode = "pm".concat(rx).concat(tx, ".begin(&").concat(serial, ", ").concat(rx, ", ").concat(tx, ");");
          this.addSetup("pm".concat(rx).concat(tx, ".begin"), setupCode);
        }
      }
      if (this.board === 'microbit' || this.board === 'maqueen' || this.board === 'maxbot') {
        rx = rx.replace(/P/g, "");
        tx = tx.replace(/P/g, "");
        if (serial === 'softSerial') {
          this.addInclude('DFRobot_PM', '#include <DFRobot_PM.h>');
          this.addInclude('SoftwareSerial', '#include <SoftwareSerial.h>');
          this.addObject("spm".concat(rx).concat(tx), "DFRobot_PM", "spm".concat(rx).concat(tx, ";"));
          this.addObject("softSerialPm".concat(rx).concat(tx), "SoftwareSerial", "softSerialPm".concat(rx).concat(tx, "(").concat(rx, ", ").concat(tx, ");"));
          setupCode = "spm".concat(rx).concat(tx, ".begin(&softSerialPm").concat(rx).concat(tx, ");");
          this.addSetup("spm".concat(rx).concat(tx, ".begin"), setupCode);
        } else {
          this.addInclude('DFRobot_PM', '#include <DFRobot_PM.h>');
          this.addObject("pm".concat(rx).concat(tx), "DFRobot_PM", "pm".concat(rx).concat(tx, ";"));
          setupCode = "pm".concat(rx).concat(tx, ".begin(").concat(rx, ", ").concat(tx, ");");
          this.addSetup("pm".concat(rx).concat(tx, ".begin"), setupCode);
        }
      }
      if (this.board === 'pico') {
        rx = this.getPin(rx);
        tx = this.getPin(tx);
        if (serial === 'softSerial') {
          this.addInclude('DFRobot_PM', '#include <DFRobot_PM.h>');
          this.addInclude('SoftwareSerial', '#include <SoftwareSerial.h>');
          this.addObject("spm".concat(rx).concat(tx), "DFRobot_PM", "spm".concat(rx).concat(tx, ";"));
          this.addObject("softSerialPm".concat(rx).concat(tx), "SoftwareSerial", "softSerialPm".concat(rx).concat(tx, "(").concat(rx, ", ").concat(tx, ");"));
          setupCode = "spm".concat(rx).concat(tx, ".begin(&softSerialPm").concat(rx).concat(tx, ");");
          this.addSetup("spm".concat(rx).concat(tx, ".begin"), setupCode);
        } else {
          this.addInclude('DFRobot_PM', '#include <DFRobot_PM.h>');
          this.addObject("pm".concat(rx).concat(tx), "DFRobot_PM", "pm".concat(rx).concat(tx, ";"));
          setupCode = "pm".concat(rx).concat(tx, ".begin(&").concat(serial, ", ").concat(rx, ", ").concat(tx, ");");
          this.addSetup("pm".concat(rx).concat(tx, ".begin"), setupCode);
        }
      }
      var code = "begin";
      if (serial === 'softSerial') {
        if (type == 'PM1.0') {
          code = "spm".concat(rx).concat(tx, ".readPM01()");
        } else if (type == 'PM2.5') {
          code = "spm".concat(rx).concat(tx, ".readPM2_5()");
        } else {
          code = "spm".concat(rx).concat(tx, ".readPM10()");
        }
      } else {
        if (type == 'PM1.0') {
          code = "pm".concat(rx).concat(tx, ".readPM01()");
        } else if (type == 'PM2.5') {
          code = "pm".concat(rx).concat(tx, ".readPM2_5()");
        } else {
          code = "pm".concat(rx).concat(tx, ".readPM10()");
        }
      }
      this.addCode([code, this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0177, "getSerial", {value: function getSerial(type) {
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
export default SEN0177;
