// Pinned MindPlus 3712; original function expressions retained. See manifest.json and NOTICE.md.
class SEN0236 {}
Object.defineProperty(SEN0236.prototype, "bme280Init", {value: function bme280Init(block, parameter) {
      this.addInclude('DFRobot_BME280', '#include <DFRobot_BME280.h>');
      this.addObject('bme280', "DFRobot_BME280_IIC", "bme280;");
      // 使用了初始化模块，强制取消自动生成初始化代码
      this.addSetup('bme280.begin', "", true);
      this.addCode("bme280.begin(0x77);");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0236.prototype, "readbme280Sensor", {value: function readbme280Sensor(block, parameter) {
      var type = parameter.TYPE.code;
      switch (type) {
        case "Temperature":
          type = "bme280.getTemperature()";
          break;
        case "Humidity":
          type = "bme280.getHumidity()";
          break;
        case "Altitude":
          type = "bme280.getAltitude()";
          break;
        case "Pressure":
          type = "bme280.getPressure()";
          break;
        default:
          type = "bme280.getTemperature()";
          break;
      }
      this.addInclude('DFRobot_BME280', '#include <DFRobot_BME280.h>');
      this.addObject('bme280', "DFRobot_BME280_IIC", "bme280;");
      this.addSetup('bme280.begin', "bme280.begin(0x77);");
      this.addCode([type, this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default SEN0236;
