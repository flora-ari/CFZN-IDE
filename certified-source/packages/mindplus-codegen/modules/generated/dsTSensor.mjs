// Pinned MindPlus 3753; original function expressions retained. See manifest.json and NOTICE.md.
class DS18B20 {}
Object.defineProperty(DS18B20.prototype, "dsTSensor_readdtemperature", {value: function dsTSensor_readdtemperature(block, parameter) {
      var pin = this.getPin(parameter.PIN.code);
      this.addInclude('DFRobot_DS18B20', '#include <DFRobot_DS18B20.h>');
      this.addObject('DFRobot_DS18B20_' + pin, "DFRobot_DS18B20", "ds18b20_".concat(pin, ";"));
      this.addSetup("ds18b20_".concat(pin, ".begin"), "ds18b20_".concat(pin, ".begin(").concat(pin, ");"));
      this.addCode(["ds18b20_".concat(pin, ".getTempC()"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default DS18B20;
