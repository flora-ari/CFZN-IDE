// Pinned MindPlus 3808; original function expressions retained. See manifest.json and NOTICE.md.
class OLED12832 {}
Object.defineProperty(OLED12832.prototype, "displayInit", {value: function displayInit(block, parameter) {
      var addr = parameter.ADDR.code;
      if (parameter.ADDR.parType === 'text') {
        addr = addr.replace(/\"/g, "");
        if (isNaN(addr)) {
          addr = '0x20';
        }
      }
      this.addInclude('U8g2lib', '#include <U8g2lib.h>');
      this.addObject('U8G2_SSD1306_128X32_UNIVISION_F_HW_I2C', 'U8G2_SSD1306_128X32_UNIVISION_F_HW_I2C', 'u8g2_12832(U8G2_R0, U8X8_PIN_NONE);');
      var oled12832Begin = ["void oled12832Begin(uint8_t addr, uint8_t dir)", "{", "\tu8g2_12832.setI2CAddress(addr<<1);", "\tu8g2_12832.begin();", "\tu8g2_12832.enableUTF8Print();", "\tu8g2_12832.setFont(u8g2_font_unifont_t_chinese2);", "\tu8g2_12832.setFontDirection(dir);", "\tu8g2_12832.firstPage();", "}"];
      this.addFunction("oled12832Begin", "void", "oled12832Begin", "uint8_t addr, uint8_t dir", oled12832Begin);
      // 使用了初始化模块，强制取消自动生成初始化代码
      this.addSetup("oled12832Begin", '', true);
      this.addCode("oled12832Begin(".concat(addr, ", 0);"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(OLED12832.prototype, "displayShowTextInXY", {value: function displayShowTextInXY(block, parameter) {
      var x = parameter.X.code;
      var y = parameter.Y.code;
      var text = parameter.TEXT.code;
      this.addInclude('U8g2lib', '#include <U8g2lib.h>');
      this.addObject('U8G2_SSD1306_128X32_UNIVISION_F_HW_I2C', 'U8G2_SSD1306_128X32_UNIVISION_F_HW_I2C', 'u8g2_12832(U8G2_R0, U8X8_PIN_NONE);');
      var oled12832Begin = ["void oled12832Begin(uint8_t addr, uint8_t dir)", "{", "\tu8g2_12832.setI2CAddress(addr<<1);", "\tu8g2_12832.begin();", "\tu8g2_12832.enableUTF8Print();", "\tu8g2_12832.setFont(u8g2_font_unifont_t_chinese2);", "\tu8g2_12832.setFontDirection(dir);", "\tu8g2_12832.firstPage();", "}"];
      var oled12832Print = ["void oled12832Print(String text, uint8_t x, uint8_t y)", "{", "\tu8g2_12832.setCursor(x, y);", "\tu8g2_12832.print(text);", "\tu8g2_12832.nextPage();", "}"];
      this.addFunction("oled12832Begin", "void", "oled12832Begin", "uint8_t addr, uint8_t dir", oled12832Begin);
      this.addFunction("oled12832Print", "void", "oled12832Print", "String text, uint8_t x, uint8_t y", oled12832Print);
      this.addSetup("oled12832Begin", "oled12832Begin(0x3c, 0);");
      this.addCode("oled12832Print(".concat(text, ", ").concat(x, ", ").concat(y, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(OLED12832.prototype, "clear", {value: function clear(block, parameter) {
      this.addInclude('U8g2lib', '#include <U8g2lib.h>');
      this.addObject('U8G2_SSD1306_128X32_UNIVISION_F_HW_I2C', 'U8G2_SSD1306_128X32_UNIVISION_F_HW_I2C', 'u8g2_12832(U8G2_R0, U8X8_PIN_NONE);');
      this.addSetup("oled12832Begin", "oled12832Begin(0x3c, 0);");
      this.addCode("u8g2_12832.clear();");
    }, writable: true, enumerable: false, configurable: true});
export default OLED12832;
