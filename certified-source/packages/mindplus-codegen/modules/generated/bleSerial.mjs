// Pinned MindPlus 3829; original function expressions retained. See manifest.json and NOTICE.md.
class BleSerial {}
Object.defineProperty(BleSerial.prototype, "bleSerialSlaveInit", {value: function bleSerialSlaveInit(block, parameter) {
      var name = parameter.NAME.code;
      this.addInclude('DFRobot_ESP32BLE.h', '#include <DFRobot_ESP32BLE.h>');
      this.addObject("DFRobot_BLE_UART", 'DFRobot_BLE_UART', "bleUart;");
      this.addSetup("bleUart.begin", "bleUart.begin(".concat(name, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(BleSerial.prototype, "bleSerialMasterInit", {value: function bleSerialMasterInit(block, parameter) {
      var mode = parameter.MODE.code;
      var name = parameter.NAME.code;
      mode = mode === 'Bluetooth name' ? 'false' : 'true';
      this.addInclude('DFRobot_ESP32BLE.h', '#include <DFRobot_ESP32BLE.h>');
      this.addObject("DFRobot_BLE_UART", 'DFRobot_BLE_UART', "bleUart;");
      this.addSetup("bleUart.begin", "bleUart.begin(".concat(name, ", true, ").concat(mode, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(BleSerial.prototype, "bleSerialConnected", {value: function bleSerialConnected(block, parameter) {
      this.addInclude('DFRobot_ESP32BLE.h', '#include <DFRobot_ESP32BLE.h>');
      this.addObject("DFRobot_BLE_UART", 'DFRobot_BLE_UART', "bleUart;");
      this.addCode(["bleUart.isConnected()", this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(BleSerial.prototype, "bleSerialReadableBytes", {value: function bleSerialReadableBytes(block, parameter) {
      this.addInclude('DFRobot_ESP32BLE.h', '#include <DFRobot_ESP32BLE.h>');
      this.addObject("DFRobot_BLE_UART", 'DFRobot_BLE_UART', "bleUart;");
      this.addCode(["bleUart.readableByte()", this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(BleSerial.prototype, "bleSerialReceivesData", {value: function bleSerialReceivesData(block, parameter) {
      this.addInclude('DFRobot_ESP32BLE.h', '#include <DFRobot_ESP32BLE.h>');
      this.addObject("DFRobot_BLE_UART", 'DFRobot_BLE_UART', "bleUart;");
      this.addSetup("bleUart.setRecvCall", "bleUart.setRecvCall(_ble_uart_rx_call);");
      this.addEvent("_ble_uart_rx_call", "void", "_ble_uart_rx_call", "const String& data", true);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(BleSerial.prototype, "bleSerialData_argumentReporterStringNumber_eventHeadInner_", {value: function bleSerialData_argumentReporterStringNumber_eventHeadInner_(block, parameter) {
      this.addCode(["data", this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(BleSerial.prototype, "bleSerialSend", {value: function bleSerialSend(block, parameter) {
      var content = parameter.BYTE.code;
      this.addInclude('DFRobot_ESP32BLE.h', '#include <DFRobot_ESP32BLE.h>');
      this.addObject("DFRobot_BLE_UART", 'DFRobot_BLE_UART', "bleUart;");
      this.addCode("bleUart.send(".concat(content, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(BleSerial.prototype, "bleSerialDisconnect", {value: function bleSerialDisconnect(block, parameter) {
      this.addInclude('DFRobot_ESP32BLE.h', '#include <DFRobot_ESP32BLE.h>');
      this.addObject("DFRobot_BLE_UART", 'DFRobot_BLE_UART', "bleUart;");
      this.addCode("bleUart.disconnect();");
    }, writable: true, enumerable: false, configurable: true});
export default BleSerial;
