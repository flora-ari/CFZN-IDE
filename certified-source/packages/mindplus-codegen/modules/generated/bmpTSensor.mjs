// Pinned MindPlus 3758; original function expressions retained. See manifest.json and NOTICE.md.
class BMP280 {}
Object.defineProperty(BMP280.prototype, "bmp280Init", {value: function bmp280Init(block, parameter) {
      this.addInclude('DFRobot_BMP280', '#include <DFRobot_BMP280.h>');
      this.addObject('bmp280', 'DFRobot_BMP280', 'bmp280;');
      // 使用了初始化模块，强制取消自动生成初始化代码
      this.addSetup('bmp280.begin', "", true);
      this.addCode("bmp280.begin(0x77);");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(BMP280.prototype, "readBmpSensor", {value: function readBmpSensor(block, parameter) {
      var type = parameter.TYPE.code;
      this.addInclude('DFRobot_BMP280', '#include <DFRobot_BMP280.h>');
      this.addObject('bmp280', 'DFRobot_BMP280', 'bmp280;');
      var code;
      switch (type) {
        case "atmospheric pressure":
          code = 'bmp280.getPressure()';
          break;
        case "altitude":
          code = 'bmp280.getAltitude()';
          break;
        case "temperature":
          code = 'bmp280.getTemperature()';
          break;
        default:
          break;
      }
      this.addSetup('bmp280.begin', "bmp280.begin(0x77);");
      this.addCode([code, this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default BMP280;
