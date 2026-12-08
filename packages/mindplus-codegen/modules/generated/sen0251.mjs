// Pinned MindPlus 3743; original function expressions retained. See manifest.json and NOTICE.md.
class SEN0251 {}
Object.defineProperty(SEN0251.prototype, "bmp388Init", {value: function bmp388Init(block, parameter) {
      this.addInclude('DFRobot_BMP388_I2C', '#include <DFRobot_BMP388_I2C.h>');
      this.addObject('bmp388', 'DFRobot_BMP388_I2C', 'bmp388;');
      // 使用了初始化模块，强制取消自动生成初始化代码
      this.addSetup('bmp388.begin', "", true);
      this.addCode("bmp388.begin();");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0251.prototype, "sen0251ReadAltitude", {value: function sen0251ReadAltitude(block, parameter) {
      this.addInclude('DFRobot_BMP388_I2C', '#include <DFRobot_BMP388_I2C.h>');
      this.addObject('bmp388', 'DFRobot_BMP388_I2C', 'bmp388;');
      this.addSetup("bmp388.begin", "bmp388.begin();");
      this.addCode(["bmp388.readAltitude()", this.ORDER_UNARY_POSTFIX]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0251.prototype, "sen0251ReadPressure", {value: function sen0251ReadPressure(block, parameter) {
      this.addInclude('DFRobot_BMP388_I2C', '#include <DFRobot_BMP388_I2C.h>');
      this.addObject('bmp388', 'DFRobot_BMP388_I2C', 'bmp388;');
      this.addSetup("bmp388.begin", "bmp388.begin();");
      this.addCode(["bmp388.readPressure()", this.ORDER_UNARY_POSTFIX]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0251.prototype, "sen0251ReadTemperature", {value: function sen0251ReadTemperature(block, parameter) {
      this.addInclude('DFRobot_BMP388_I2C', '#include <DFRobot_BMP388_I2C.h>');
      this.addObject('bmp388', 'DFRobot_BMP388_I2C', 'bmp388;');
      this.addSetup("bmp388.begin", "bmp388.begin();");
      this.addCode(["bmp388.readTemperature()", this.ORDER_UNARY_POSTFIX]);
    }, writable: true, enumerable: false, configurable: true});
export default SEN0251;
