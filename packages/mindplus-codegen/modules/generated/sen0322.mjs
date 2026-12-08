// Pinned MindPlus 3783; original function expressions retained. See manifest.json and NOTICE.md.
class SEN0322 {}
Object.defineProperty(SEN0322.prototype, "oxygenSensorInit", {value: function oxygenSensorInit(block, parameter) {
      var address = parameter.ADDRESS.code;
      this.addInclude('DFRobot_OxygenSensor.h', '#include "DFRobot_OxygenSensor.h"');
      this.addObject('Oxygen', 'DFRobot_OxygenSensor', 'Oxygen;');
      this.addSetup('Oxygen.begin', "while(!Oxygen.begin(".concat(address, "));"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0322.prototype, "oxygenSensorReady", {value: function oxygenSensorReady(block, parameter) {
      var number = parameter.AVERAGE.code;
      this.addInclude('DFRobot_OxygenSensor.h', '#include "DFRobot_OxygenSensor.h"');
      this.addObject('Oxygen', 'DFRobot_OxygenSensor', 'Oxygen;');
      this.addCode("Oxygen.ReadOxygenData(".concat(number, ")"));
    }, writable: true, enumerable: false, configurable: true});
export default SEN0322;
