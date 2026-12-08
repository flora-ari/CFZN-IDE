// Pinned MindPlus 3798; original function expressions retained. See manifest.json and NOTICE.md.
class DFR0231 {}
Object.defineProperty(DFR0231.prototype, "initSerialNfcIIC", {value: function initSerialNfcIIC(block, parameter) {
      this.addInclude('DFRobot_NFC0231', '#include <DFRobot_NFC0231.h>');
      this.addObject('pn532', 'DFRobot_PN532_IIC', 'pn532;', true);
      this.addSetup("pn532.begin", "", true);
      this.addCode("pn532.begin();");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0231.prototype, "initSerialNfcEsp32", {value: function initSerialNfcEsp32(block, parameter) {
      var serial = DFR0231.getSerial(parameter.SERIALPORT.code);
      var rx = parameter.PINR.code;
      var tx = parameter.PINT.code;
      rx = this.getPin(rx);
      tx = this.getPin(tx);
      this.addInclude('DFRobot_NFC0231', '#include <DFRobot_NFC0231.h>');
      this.addObject('pn532', 'DFRobot_PN532_UART', 'pn532;', true);
      this.addSetup("pn532.begin", "", true);
      this.addCode("pn532.begin(&".concat(serial, ", ").concat(rx, ", ").concat(tx, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0231.prototype, "initSerialNfc", {value: function initSerialNfc(block, parameter) {
      var serial = DFR0231.getSerial(parameter.SERIALPORT.code);
      var rx = parameter.PINR.code;
      var tx = parameter.PINT.code;
      if (this.board === 'mega2560') {
        if (serial === 'softSerial') {
          serial = 'Serial1';
        }
        // 	this.addInclude('DFRobot_NFC0231', '#include <DFRobot_NFC0231.h>');
        // 	this.addInclude('SoftwareSerial', '#include <SoftwareSerial.h>');
        // 	this.addObject('pn532', `DFRobot_PN532_UART`, `pn532;`, true);
        // 	this.addObject(`softSerial(${rx}, ${tx});`, `SoftwareSerial`, `softSerial(${rx}, ${tx});`);
        // } else {
        this.addInclude('DFRobot_NFC0231', '#include <DFRobot_NFC0231.h>');
        this.addObject('pn532', 'DFRobot_PN532_UART', 'pn532;', true);
        // }	
      }
      if (this.board === 'arduino' || this.board === 'arduinonano' || this.board === 'arduinounor3' || this.board === 'romeo') {
        if (serial === 'softSerial') {
          this.addInclude('DFRobot_NFC0231', '#include <DFRobot_NFC0231.h>');
          this.addInclude('SoftwareSerial', '#include <SoftwareSerial.h>');
          this.addObject('pn532', "DFRobot_PN532_UART", "pn532;", true);
          this.addObject("softSerial(".concat(rx, ", ").concat(tx, ");"), "SoftwareSerial", "softSerial(".concat(rx, ", ").concat(tx, ");"));
        } else {
          this.addInclude('DFRobot_NFC0231', '#include <DFRobot_NFC0231.h>');
          this.addObject('pn532', 'DFRobot_PN532_UART', 'pn532;', true);
          serial = "Serial";
        }
      }
      if (this.board === 'microbit' || this.board === 'maqueen' || this.board === 'maxbot') {}
      if (this.board === 'pico') {
        rx = this.getPin(rx);
        tx = this.getPin(tx);
        if (serial === 'softSerial') {
          this.addInclude('DFRobot_NFC0231', '#include <DFRobot_NFC0231.h>');
          this.addObject('pn532', "DFRobot_PN532_UART", "pn532;", true);
          this.addObject("softSerial(".concat(rx, ", ").concat(tx, ");"), "SoftwareSerial", "softSerial(".concat(rx, ", ").concat(tx, ");"));
        } else {
          this.addInclude('DFRobot_NFC0231', '#include <DFRobot_NFC0231.h>');
          this.addObject('pn532', 'DFRobot_PN532_UART', 'pn532;', true);
        }
      }
      if (this.board === 'esp32') {}
      if (this.board === 'leonardo') {
        if (serial === 'softSerial') {
          this.addInclude('DFRobot_NFC0231', '#include <DFRobot_NFC0231.h>');
          this.addInclude('SoftwareSerial', '#include <SoftwareSerial.h>');
          this.addObject('pn532', "DFRobot_PN532_UART", "pn532;");
          this.addObject("softSerial(".concat(rx, ", ").concat(tx, ");"), "SoftwareSerial", "softSerial(".concat(rx, ", ").concat(tx, ");"));
        } else {
          this.addInclude('DFRobot_NFC0231', '#include <DFRobot_NFC0231.h>');
          this.addObject('pn532', 'DFRobot_PN532_UART', 'pn532;');
          serial = "Serial1";
        }
      }
      this.addSetup("pn532.begin", "", true);
      this.addCode("pn532.begin(&".concat(serial, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0231.prototype, "writeSerialNfc", {value: function writeSerialNfc(block, parameter) {
      var datablock = parameter.DATABLOCK.code;
      var bytes = parameter.BYTES.code;
      var value = parameter.VALUE.code;
      this.addInclude('DFRobot_NFC0231', '#include <DFRobot_NFC0231.h>');
      this.addObject('pn532', 'DFRobot_PN532_IIC', 'pn532;');
      this.addSetup("pn532.begin", "pn532.begin();");
      this.addCode("pn532.writeData(".concat(datablock, ", ").concat(bytes, ", ").concat(value, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0231.prototype, "readSerialNfcAll", {value: function readSerialNfcAll(block, parameter) {
      var datablock = parameter.DATABLOCK.code;
      this.addInclude('DFRobot_NFC0231', '#include <DFRobot_NFC0231.h>');
      this.addObject('pn532', 'DFRobot_PN532_IIC', 'pn532;');
      this.addSetup("pn532.begin", "pn532.begin();");
      this.addCode(["pn532.readData(".concat(datablock, ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0231.prototype, "readSerialNfc", {value: function readSerialNfc(block, parameter) {
      var datablock = parameter.DATABLOCK.code;
      var bytes = parameter.BYTES.code;
      this.addInclude('DFRobot_NFC0231', '#include <DFRobot_NFC0231.h>');
      this.addObject('pn532', 'DFRobot_PN532_IIC', 'pn532;');
      this.addSetup("pn532.begin", "pn532.begin();");
      this.addCode(["pn532.readData(".concat(datablock, ", ").concat(bytes, ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0231.prototype, "readSerialNfcUid", {value: function readSerialNfcUid(block, parameter) {
      this.addInclude('DFRobot_NFC0231', '#include <DFRobot_NFC0231.h>');
      this.addObject('pn532', 'DFRobot_PN532_IIC', 'pn532;');
      this.addSetup("pn532.begin", "pn532.begin();");
      this.addCode(["pn532.readUid()", this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0231.prototype, "scanSerialNfcUid", {value: function scanSerialNfcUid(block, parameter) {
      var text = parameter.TEXT.code;
      this.addInclude('DFRobot_NFC0231', '#include <DFRobot_NFC0231.h>');
      this.addObject('pn532', 'DFRobot_PN532_IIC', 'pn532;');
      this.addSetup("pn532.begin", "pn532.begin();");
      this.addCode(["pn532.scan(".concat(text, ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0231.prototype, "scanSerialNfc", {value: function scanSerialNfc(block, parameter) {
      this.addInclude('DFRobot_NFC0231', '#include <DFRobot_NFC0231.h>');
      this.addObject('pn532', 'DFRobot_PN532_IIC', 'pn532;');
      this.addSetup("pn532.begin", "pn532.begin();");
      this.addCode(["pn532.scan()", this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0231, "getSerial", {value: function getSerial(type) {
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
export default DFR0231;
