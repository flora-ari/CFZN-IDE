// Pinned MindPlus 3714; original function expressions retained. See manifest.json and NOTICE.md.
class SEN0203 {}
Object.defineProperty(SEN0203.prototype, "readHeartRate", {value: function readHeartRate(block, parameter) {
      var pin = parameter.PIN.code;
      if (this.board === 'pico' || this.board === 'esp32s3bit') {
        pin = this.getPin(pin);
      } else if (this.board === 'esp32') {} else {
        pin = pin.replace(/P/g, "");
      }
      var type = parameter.TYPE.code;
      var myswitch = parameter.SWITCH.code;
      if (type == 'heartRate') {
        this.addInclude('DFRobot_Heartrate', '#include <DFRobot_Heartrate.h>');
        this.addObject('heartrate', "DFRobot_Heartrate", "heartrate;");
        if (myswitch == 'A') {
          this.addSetup("heartrate.begin", "heartrate.begin(ANALOG_MODE);");
        } else {
          this.addSetup("heartrate.begin", "heartrate.begin(DIGITAL_MODE);");
        }
        this.addCode(["heartrate.getRate(".concat(pin, ")"), this.ORDER_ATOMIC]);
      } else {
        this.addCode(["analogRead(".concat(pin, ")"), this.ORDER_ATOMIC]);
      }
    }, writable: true, enumerable: false, configurable: true});
export default SEN0203;
