// Pinned MindPlus 3816; original function expressions retained. See manifest.json and NOTICE.md.
class SERIALPORT {}
Object.defineProperty(SERIALPORT.prototype, "serialPortHaveDataRead", {value: function serialPortHaveDataRead(block, parameter) {
      this.addSetupMainTop('Serial.begin', "Serial.begin(9600);", false);
      this.addCode(['Serial.available()', this.ORDER_UNARY_POSTFIX]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SERIALPORT.prototype, "serialPortReadSerialData", {value: function serialPortReadSerialData(block, parameter) {
      var message = parameter.MESSAGE.code;
      this.addInclude('DFRobot_SerialPort', '#include <DFRobot_SerialPort.h>');
      this.addSetupMainTop('Serial.begin', "Serial.begin(9600);", false);
      this.addObject("serialport", "DFRobot_SerialPort", "serialport;");
      this.addCode(["serialport.waitData(".concat(message, ")"), this.ORDER_UNARY_POSTFIX]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SERIALPORT.prototype, "serialPortSendMessage", {value: function serialPortSendMessage(block, parameter) {
      var message = parameter.MESSAGE.code;
      var value = parameter.VALUE.code;
      this.addInclude('DFRobot_SerialPort', '#include <DFRobot_SerialPort.h>');
      this.addSetupMainTop('Serial.begin', "Serial.begin(9600);", false);
      this.addObject("serialport", "DFRobot_SerialPort", "serialport;");
      this.addCode("serialport.writeData(".concat(message, ", String(").concat(value, "));"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SERIALPORT.prototype, "setBaud", {value: function setBaud(block, parameter) {
      var baud = parameter.BAUD.code;
      this.addSetupMainTop('Serial.begin', "", true);
      this.addCode("Serial.begin(".concat(baud, ");"));
    }, writable: true, enumerable: false, configurable: true});
export default SERIALPORT;
