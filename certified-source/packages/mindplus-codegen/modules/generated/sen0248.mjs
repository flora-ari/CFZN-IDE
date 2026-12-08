// Pinned MindPlus 3718; original function expressions retained. See manifest.json and NOTICE.md.
class SEN0248 {}
Object.defineProperty(SEN0248.prototype, "bme680Init", {value: function bme680Init(block, parameter) {
      this.addInclude('DFRobot_BME680_I2C', '#include <DFRobot_BME680_I2C.h>');
      this.addObject('bme680', 'DFRobot_BME680_I2C', 'bme680;');
      // 使用了初始化模块，强制取消自动生成初始化代码
      this.addSetup('bme680.begin', "", true);
      this.addCode("bme680.begin(0x77);");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0248.prototype, "readBME680", {value: function readBME680(block, parameter) {
      var type = parameter.TYPE.code;
      var code;
      switch (type) {
        case "Temperature":
          code = 'bme680.readTemperature()';
          break;
        case "Pressure":
          code = 'bme680.readPressure()';
          break;
        case "Humidity":
          code = 'bme680.readHumidity()';
          break;
        case "Altitude":
          code = 'bme680.readAltitude()';
          break;
        case "GasResistance":
          code = 'bme680.readGasResistance()';
          break;
        default:
          code = 'bme680.readTemperature()';
          break;
      }
      this.addInclude('DFRobot_BME680_I2C', '#include <DFRobot_BME680_I2C.h>');
      this.addObject('bme680', 'DFRobot_BME680_I2C', 'bme680;');
      this.addSetup("bme680.begin", "bme680.begin(0x77);");
      this.addCode([code, this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default SEN0248;
