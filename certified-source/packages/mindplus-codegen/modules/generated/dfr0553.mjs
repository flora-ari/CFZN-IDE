// Pinned MindPlus 3748; original function expressions retained. See manifest.json and NOTICE.md.
class DFR0553 {}
Object.defineProperty(DFR0553.prototype, "dfr0553InitIICAddr", {value: function dfr0553InitIICAddr(block, parameter) {
      var addr = parameter.ADDR.code;
      this.addInclude('DFRobot_ADS1115', '#include <DFRobot_ADS1115.h>');
      this.addObject('ads', 'DFRobot_ADS1115', 'ads;');
      this.addSetup("ads.begin", "", true);
      this.addCode("ads.begin(".concat(addr, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0553.prototype, "dfr0553ReadVoltage", {value: function dfr0553ReadVoltage(block, parameter) {
      var pin = parameter.PIN.code;
      this.addInclude('DFRobot_ADS1115', '#include <DFRobot_ADS1115.h>');
      this.addObject('ads', 'DFRobot_ADS1115', 'ads;');
      var code = "";
      if (pin === "A0") {
        code = "ads.readVoltage(0)";
      } else if (pin === "A1") {
        code = "ads.readVoltage(1)";
      } else if (pin === "A2") {
        code = "ads.readVoltage(2)";
      } else {
        code = "ads.readVoltage(3)";
      }
      this.addSetup('ads.begin', "ads.begin(0x48);");
      this.addCode([code, this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0553.prototype, "dfr0553GetAisleVoltageDifference", {value: function dfr0553GetAisleVoltageDifference(block, parameter) {
      var aisle = parameter.AISLE.code;
      this.addInclude('DFRobot_ADS1115', '#include <DFRobot_ADS1115.h>');
      this.addObject('ads', 'DFRobot_ADS1115', 'ads;');
      var code;
      if (aisle === "0 and 1") {
        code = "ads.ComparatorVoltage(0)";
      } else if (aisle === "0 and 3") {
        code = "ads.ComparatorVoltage(1)";
      } else if (aisle === "1 and 3") {
        code = "ads.ComparatorVoltage(2)";
      } else {
        code = "ads.ComparatorVoltage(3)";
      }
      this.addSetup('ads.begin', "ads.begin(0x48);");
      this.addCode([code, this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default DFR0553;
