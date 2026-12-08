// Pinned MindPlus 3776; original function expressions retained. See manifest.json and NOTICE.md.
class DFR0789 {}
Object.defineProperty(DFR0789.prototype, "rgbButtonInit", {value: function rgbButtonInit(block, parameter) {
      var addr = parameter.ADDR.code;
      this.addInclude('DFRobot_RGBButton.h', '#include <DFRobot_RGBButton.h>');
      this.addObject('RGBButton', "DFRobot_RGBButton", "RGBButton(&Wire, ".concat(addr, ");"));
      this.addSetup("RGBButton.begin()", "while(!RGBButton.begin()){};");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0789.prototype, "setRgbButtonColor1", {value: function setRgbButtonColor1(block, parameter) {
      var r = parameter.RED.code;
      var g = parameter.GREEN.code;
      var b = parameter.BLUE.code;
      this.addCode("RGBButton.setRGBColor(".concat(r, ",").concat(g, ",").concat(b, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0789.prototype, "setRgbButtonColor", {value: function setRgbButtonColor(block, parameter) {
      var color = parameter.COLOR.code;
      if ("".concat(color) === '0xFF0000') {
        this.addCode("RGBButton.setRGBColor(RGBButton.eRed);");
      } else if ("".concat(color) === '0xFF7F00') {
        this.addCode("RGBButton.setRGBColor(RGBButton.eOrange);");
      } else if ("".concat(color) === '0xFFFF00') {
        this.addCode("RGBButton.setRGBColor(RGBButton.eYellow);");
      } else if ("".concat(color) === '0x00FF00') {
        this.addCode("RGBButton.setRGBColor(RGBButton.eGreen);");
      } else if ("".concat(color) === '0x00FFFF') {
        this.addCode("RGBButton.setRGBColor(RGBButton.eCyan);");
      } else if ("".concat(color) === '0x0000FF') {
        this.addCode("RGBButton.setRGBColor(RGBButton.eBlue);");
      } else if ("".concat(color) === '0x8B00FF') {
        this.addCode("RGBButton.setRGBColor(RGBButton.ePurple);");
      } else if ("".concat(color) === '0xFFFFFF') {
        this.addCode("RGBButton.setRGBColor(RGBButton.eWhite);");
      } else if ("".concat(color) === '0x000000') {
        this.addCode("RGBButton.setRGBColor(RGBButton.eBlack);");
      }
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0789.prototype, "getRgbButtonStatus", {value: function getRgbButtonStatus(block, parameter) {
      this.addCode(["RGBButton.getButtonStatus()", this.ORDER_UNARY_POSTFIX]);
    }, writable: true, enumerable: false, configurable: true});
export default DFR0789;
