// Pinned MindPlus 3774; original function expressions retained. See manifest.json and NOTICE.md.
class SEN0518 {}
Object.defineProperty(SEN0518.prototype, "max30102Init", {value: function max30102Init(block, parameter) {
      this.addInclude('DFRobot_BloodOxygen_S', '#include <DFRobot_BloodOxygen_S.h>');
      this.addObject('max30102', 'DFRobot_BloodOxygen_S_I2C', "max30102(&Wire, 0x57);");
      this.addSetup("max30102.begin", "max30102.begin();");
      this.addSetup("max30102.sensorStartCollect", "max30102.sensorStartCollect();");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0518.prototype, "initSerialMax30102", {value: function initSerialMax30102(block, parameter) {
      var serial = SEN0518.getSerial(parameter.SERIALPORT.code);
      var rx = parameter.PINR.code;
      var tx = parameter.PINT.code;
      if (serial === 'softSerial') {
        if (this.board === 'pico') {
          rx = this.getPin(rx);
          tx = this.getPin(tx);
        }
        this.addInclude('DFRobot_BloodOxygen_S', '#include <DFRobot_BloodOxygen_S.h>');
        this.addInclude('SoftwareSerial', '#include <SoftwareSerial.h>');
        this.addObject("softSerial(".concat(rx, ", ").concat(tx, ");"), "SoftwareSerial", "softSerial(".concat(rx, ", ").concat(tx, ");"));
        this.addObject('max30102', "DFRobot_BloodOxygen_S_SoftWareUart", "max30102(&softSerial, 9600);", true);
      } else {
        this.addInclude('DFRobot_BloodOxygen_S', '#include <DFRobot_BloodOxygen_S.h>');
        this.addObject("".concat(serial), 'DFRobot_BloodOxygen_S_HardWareUart', "max30102(&".concat(serial, ", 9600);"), true);
      }
      this.addSetup("max30102.begin", "max30102.begin();");
      this.addSetup("max30102.sensorStartCollect", "max30102.sensorStartCollect();");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0518.prototype, "max30102StartCollect", {value: function max30102StartCollect(block, parameter) {
      this.addInclude('DFRobot_BloodOxygen_S', '#include <DFRobot_BloodOxygen_S.h>');
      this.addCode("max30102.getHeartbeatSPO2();");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0518.prototype, "max30102GetValue", {value: function max30102GetValue(block, parameter) {
      var index = parameter.VALUE.code;
      this.addInclude('DFRobot_BloodOxygen_S', '#include <DFRobot_BloodOxygen_S.h>');
      if (index === 'SPO2') {
        this.addCode("max30102.getSPO2()");
      } else if (index === 'HEARTBEAT') {
        this.addCode("max30102.getHeartbeat()");
      } else {
        this.addCode("max30102.getTemperature_C()");
      }
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0518, "getSerial", {value: function getSerial(type) {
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
export default SEN0518;
