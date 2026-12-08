// Pinned MindPlus 3807; original function expressions retained. See manifest.json and NOTICE.md.
class WS2812 {}
Object.defineProperty(WS2812.prototype, "ws2812_allLedsShowColorFromWith", {value: function ws2812_allLedsShowColorFromWith(block, parameter) {
      var pin = parameter.PIN.code;
      var num1 = parameter.NUM1.code;
      var num2 = parameter.NUM2.code;
      var color = parameter.COLOR.code;
      pin = this.getPin(pin);
      this.addInclude('DFRobot_NeoPixel', '#include <DFRobot_NeoPixel.h>');
      this.addObject("neoPixel_".concat(pin, ";"), "DFRobot_NeoPixel", "neoPixel_".concat(pin, ";"));
      this.addSetup("neoPixel_".concat(pin, ".begin"), "neoPixel_".concat(pin, ".begin(").concat(pin, ", 5, 255);"));
      this.addCode("neoPixel_".concat(pin, ".setRangeColor(").concat(num1, ", ").concat(num2, ", ").concat(color, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(WS2812.prototype, "ws2812_showGradientColor", {value: function ws2812_showGradientColor(block, parameter) {
      var pin = parameter.PIN.code;
      var num1 = parameter.NUM1.code;
      var num2 = parameter.NUM2.code;
      var color1 = parameter.COLOR1.code;
      var color2 = parameter.COLOR2.code;
      pin = this.getPin(pin);
      this.addInclude('DFRobot_NeoPixel', '#include <DFRobot_NeoPixel.h>');
      this.addObject("neoPixel_".concat(pin, ";"), "DFRobot_NeoPixel", "neoPixel_".concat(pin, ";"));
      this.addSetup("neoPixel_".concat(pin, ".begin"), "neoPixel_".concat(pin, ".begin(").concat(pin, ", 5, 255);"));
      this.addCode("neoPixel_".concat(pin, ".showRainbow(").concat(num1, ", ").concat(num2, ", ").concat(color1, ", ").concat(color2, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(WS2812.prototype, "ws2812_rgbColor", {value: function ws2812_rgbColor(block, parameter) {
      var red = parameter.RED.code;
      var green = parameter.GREEN.code;
      var blue = parameter.BLUE.code;
      var func = ['uint32_t rgbToColor(uint8_t r, uint8_t g, uint8_t b)', '{', '  return (uint32_t)((((uint32_t)r<<16) | ((uint32_t)g<<8)) | (uint32_t)b);', '}'];
      this.addFunction("rgbToColor", "uint32_t", "rgbToColor", "uint8_t r, uint8_t g, uint8_t b", func);
      this.addCode(["rgbToColor(round(".concat(red, "), round(").concat(green, "), round(").concat(blue, "))"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(WS2812.prototype, "ws2812_shiftPixelsToShow", {value: function ws2812_shiftPixelsToShow(block, parameter) {
      var pin = parameter.PIN.code;
      var num = parameter.NUM.code;
      pin = this.getPin(pin);
      this.addInclude('DFRobot_NeoPixel', '#include <DFRobot_NeoPixel.h>');
      this.addObject("neoPixel_".concat(pin, ";"), "DFRobot_NeoPixel", "neoPixel_".concat(pin, ";"));
      this.addSetup("neoPixel_".concat(pin, ".begin"), "neoPixel_".concat(pin, ".begin(").concat(pin, ", 5, 255);"));
      this.addCode("neoPixel_".concat(pin, ".shift(").concat(num, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(WS2812.prototype, "ws2812_rotatePixelsToShow", {value: function ws2812_rotatePixelsToShow(block, parameter) {
      var pin = parameter.PIN.code;
      var num = parameter.NUM.code;
      pin = this.getPin(pin);
      this.addInclude('DFRobot_NeoPixel', '#include <DFRobot_NeoPixel.h>');
      this.addObject("neoPixel_".concat(pin, ";"), "DFRobot_NeoPixel", "neoPixel_".concat(pin, ";"));
      this.addSetup("neoPixel_".concat(pin, ".begin"), "neoPixel_".concat(pin, ".begin(").concat(pin, ", 5, 255);"));
      this.addCode("neoPixel_".concat(pin, ".rotate(").concat(num, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(WS2812.prototype, "ws2812_numberOfLightsBright", {value: function ws2812_numberOfLightsBright(block, parameter) {
      var pin = parameter.PIN.code;
      var num = parameter.NUM.code;
      pin = this.getPin(pin);
      this.addInclude('DFRobot_NeoPixel', '#include <DFRobot_NeoPixel.h>');
      this.addObject("neoPixel_".concat(pin, ";"), "DFRobot_NeoPixel", "neoPixel_".concat(pin, ";"), true);
      this.addSetup("neoPixel_".concat(pin, ".begin"), "", true);
      this.addCode("neoPixel_".concat(pin, ".begin(").concat(pin, ", ").concat(num, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(WS2812.prototype, "ws2812_showHistogram", {value: function ws2812_showHistogram(block, parameter) {
      var pin = parameter.PIN.code;
      var num1 = parameter.NUM1.code;
      var num2 = parameter.NUM2.code;
      var value = parameter.VALUE.code;
      var max = parameter.MAX.code;
      pin = this.getPin(pin);
      this.addInclude('DFRobot_NeoPixel', '#include <DFRobot_NeoPixel.h>');
      this.addObject("neoPixel_".concat(pin, ";"), "DFRobot_NeoPixel", "neoPixel_".concat(pin, ";"));
      this.addSetup("neoPixel_".concat(pin, ".begin"), "neoPixel_".concat(pin, ".begin(").concat(pin, ", 5, 255);"));
      this.addCode("neoPixel_".concat(pin, ".showBarGraph(").concat(num1, ", ").concat(num2, ", ").concat(value, ", ").concat(max, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(WS2812.prototype, "ws2812_clearSingle", {value: function ws2812_clearSingle(block, parameter) {
      var pin = parameter.PIN.code;
      var num = parameter.NUM.code;
      pin = this.getPin(pin);
      this.addInclude('DFRobot_NeoPixel', '#include <DFRobot_NeoPixel.h>');
      this.addObject("neoPixel_".concat(pin, ";"), "DFRobot_NeoPixel", "neoPixel_".concat(pin, ";"));
      this.addSetup("neoPixel_".concat(pin, ".begin"), "neoPixel_".concat(pin, ".begin(").concat(pin, ", 5, 255);"));
      this.addCode("neoPixel_".concat(pin, ".setRangeColor(").concat(num, ", ").concat(num, ", 0x000000);"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(WS2812.prototype, "ws2812_clearMultiple", {value: function ws2812_clearMultiple(block, parameter) {
      var pin = parameter.PIN.code;
      var num1 = parameter.NUM1.code;
      var num2 = parameter.NUM2.code;
      pin = this.getPin(pin);
      this.addInclude('DFRobot_NeoPixel', '#include <DFRobot_NeoPixel.h>');
      this.addObject("neoPixel_".concat(pin, ";"), "DFRobot_NeoPixel", "neoPixel_".concat(pin, ";"));
      this.addSetup("neoPixel_".concat(pin, ".begin"), "neoPixel_".concat(pin, ".begin(").concat(pin, ", 5, 255);"));
      this.addCode("neoPixel_".concat(pin, ".setRangeColor(").concat(num1, ", ").concat(num2, ", 0x000000);"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(WS2812.prototype, "ws2812_clear", {value: function ws2812_clear(block, parameter) {
      var pin = parameter.PIN.code;
      pin = this.getPin(pin);
      this.addInclude('DFRobot_NeoPixel', '#include <DFRobot_NeoPixel.h>');
      this.addObject("neoPixel_".concat(pin, ";"), "DFRobot_NeoPixel", "neoPixel_".concat(pin, ";"));
      this.addSetup("neoPixel_".concat(pin, ".begin"), "neoPixel_".concat(pin, ".begin(").concat(pin, ", 5, 255);"));
      this.addCode("neoPixel_".concat(pin, ".clear();"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(WS2812.prototype, "ws2812_setBrightness", {value: function ws2812_setBrightness(block, parameter) {
      var pin = parameter.PIN.code;
      var brightness = parameter.BRIGHTNESS.code;
      pin = this.getPin(pin);
      this.addInclude('DFRobot_NeoPixel', '#include <DFRobot_NeoPixel.h>');
      this.addObject("neoPixel_".concat(pin, ";"), "DFRobot_NeoPixel", "neoPixel_".concat(pin, ";"));
      this.addSetup("neoPixel_".concat(pin, ".begin"), "neoPixel_".concat(pin, ".begin(").concat(pin, ", 5, 255);"));
      this.addCode("neoPixel_".concat(pin, ".setBrightness(").concat(brightness, ");"));
    }, writable: true, enumerable: false, configurable: true});
export default WS2812;
