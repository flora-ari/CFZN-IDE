// Pinned MindPlus 3749; original function expressions retained. See manifest.json and NOTICE.md.
class DFR0588 {}
Object.defineProperty(DFR0588.prototype, "initPin", {value: function initPin(block, parameter) {
      var hp = this.getPin(parameter.HUM.code);
      var tp = this.getPin(parameter.TEM.code);
      this.addInclude('DFRobot_SHT30', '#include <DFRobot_SHT30.h>');
      this.addObject('sht', 'DFRobot_SHT30', 'sht;');
      this.addCode("sht.begin(".concat(tp, ", ").concat(hp, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0588.prototype, "getTemperature", {value: function getTemperature(block, parameter) {
      var unit = parameter.UNIT.code;
      var code = unit === "CELSIUS" ? "sht.getTemperatureC()" : "sht.getTemperatureF()";
      this.addInclude('DFRobot_SHT30', '#include <DFRobot_SHT30.h>');
      this.addObject('sht', 'DFRobot_SHT30', 'sht;');
      this.addCode([code, this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0588.prototype, "getHumidity", {value: function getHumidity(block, parameter) {
      this.addInclude('DFRobot_SHT30', '#include <DFRobot_SHT30.h>');
      this.addObject('sht', 'DFRobot_SHT30', 'sht;');
      this.addCode(["sht.getHumidity()", this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default DFR0588;
