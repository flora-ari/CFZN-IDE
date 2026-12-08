// Pinned MindPlus 3781; original function expressions retained. See manifest.json and NOTICE.md.
class SEN0575 {}
Object.defineProperty(SEN0575.prototype, "init", {value: function init(block, parameter) {
      this.addInclude('DFRobot_RainfallSensor.h', '#include "DFRobot_RainfallSensor.h"');
      this.addObject('rainSensor', 'DFRobot_RainfallSensor_I2C', 'rainSensor(&Wire);');
      this.addSetup('rainSensor.begin', "while(!rainSensor.begin()){delay(500);}");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0575.prototype, "getRainfall", {value: function getRainfall(block, parameter) {
      this.addInclude('DFRobot_RainfallSensor.h', '#include "DFRobot_RainfallSensor.h"');
      this.addObject('rainSensor', 'DFRobot_RainfallSensor_I2C', 'rainSensor(&Wire);');
      this.addCode("rainSensor.getRainfall()");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0575.prototype, "getRainfallTime", {value: function getRainfallTime(block, parameter) {
      var hour = parameter.HOUR.code;
      this.addInclude('DFRobot_RainfallSensor.h', '#include "DFRobot_RainfallSensor.h"');
      this.addObject('rainSensor', 'DFRobot_RainfallSensor_I2C', 'rainSensor(&Wire);');
      this.addCode("rainSensor.getRainfall(".concat(hour, ")"));
    }, writable: true, enumerable: false, configurable: true});
export default SEN0575;
