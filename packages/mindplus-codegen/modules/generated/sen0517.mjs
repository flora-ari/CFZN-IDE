// Pinned MindPlus 3775; original function expressions retained. See manifest.json and NOTICE.md.
class SEN0517 {}
Object.defineProperty(SEN0517.prototype, "icp10111Init", {value: function icp10111Init(block, parameter) {
      this.addInclude('DFRobot_ICP10111', '#include <DFRobot_ICP10111.h>');
      this.addObject('bme10111', 'DFRobot_ICP10111', "bme10111;");
      this.addSetup('bme10111.begin', "bme10111.begin();\r\n\tbme10111.setWorkPattern(bme10111.eNormal);");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0517.prototype, "readicp10111Sensor", {value: function readicp10111Sensor(block, parameter) {
      var type = parameter.TYPE.code;
      switch (type) {
        case "Temperature":
          type = "bme10111.getTemperature()";
          break;
        case "Altitude":
          type = "bme10111.getElevation()";
          break;
        case "Pressure":
          type = "bme10111.getAirPressure()";
          break;
        default:
          type = "bme10111.getTemperature()";
          break;
      }
      this.addInclude('DFRobot_ICP10111', '#include <DFRobot_ICP10111.h>');
      this.addObject('bme10111', 'DFRobot_ICP10111', "bme10111;");
      this.addSetup('bme10111.begin', "bme10111.begin();\r\n\tbme10111.setWorkPattern(bme10111.eNormal);");
      this.addCode([type, this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default SEN0517;
