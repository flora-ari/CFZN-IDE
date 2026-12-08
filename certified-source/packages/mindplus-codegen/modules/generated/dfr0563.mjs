// Pinned MindPlus 3750; original function expressions retained. See manifest.json and NOTICE.md.
class DFR0563 {}
Object.defineProperty(DFR0563.prototype, "dfr0563ReadingLithiumBattery", {value: function dfr0563ReadingLithiumBattery(block, parameter) {
      var type = parameter.TYPE.code;
      this.addInclude('DFRobot_MAX17043', '#include <DFRobot_MAX17043.h>');
      this.addObject('gauge', 'DFRobot_MAX17043', 'gauge;');
      this.addSetup("gauge.begin", "gauge.begin();");
      var code;
      if (type === "voltage(mV)") {
        code = "gauge.readVoltage()";
      } else {
        code = "gauge.readPercentage()";
      }
      this.addCode([code, this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default DFR0563;
