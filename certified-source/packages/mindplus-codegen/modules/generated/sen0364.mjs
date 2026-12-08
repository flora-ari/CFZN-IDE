// Pinned MindPlus 3770; original function expressions retained. See manifest.json and NOTICE.md.
class SEN0364 {}
Object.defineProperty(SEN0364.prototype, "visibleSpectrumInit", {value: function visibleSpectrumInit(block, parameter) {
      this.addInclude('DFRobot_AS7341_I2C', '#include <DFRobot_AS7341_I2C.h>');
      this.addObject('as7341', 'DFRobot_AS7341_I2C', "as7341;");
      this.addSetup("Alcohol.begin", "while(as7341.begin() != 0);");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0364.prototype, "LEDswitch", {value: function LEDswitch(block, parameter) {
      var mode = parameter.SWITCH.code;
      // this.addInclude('DFRobot_AS7341_I2C', '#include <DFRobot_AS7341_I2C.h>');
      // this.addObject('as7341','DFRobot_AS7341_I2C', `as7341;`);
      this.addCode("as7341.enableLed(".concat(mode, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0364.prototype, "LEDBrightness", {value: function LEDBrightness(block, parameter) {
      var value = parameter.BRIGHTNESS.code;
      // this.addInclude('DFRobot_AS7341_I2C', '#include <DFRobot_AS7341_I2C.h>');
      // this.addObject('as7341','DFRobot_AS7341_I2C', `as7341;`);
      this.addCode("as7341.controlLed(".concat(value, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0364.prototype, "visibleSpectrumSet", {value: function visibleSpectrumSet(block, parameter) {
      var mode = parameter.MODE.code;
      // this.addInclude('DFRobot_AS7341_I2C', '#include <DFRobot_AS7341_I2C.h>');
      // this.addObject('as7341','DFRobot_AS7341_I2C', `as7341;`);
      if (mode === '1') {
        this.addCode("as7341.startMeasure(as7341.eF1F4ClearNIR);");
      } else {
        this.addCode("as7341.startMeasure(as7341.eF5F8ClearNIR);");
      }
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0364.prototype, "spectrumGetValue", {value: function spectrumGetValue(block, parameter) {
      var channel = parameter.CHANNEL.code;
      if (channel === "F1(405-425)nm") {
        this.addCode("as7341.readData(0)");
      } else if (channel === "F2(435-455)nm") {
        this.addCode("as7341.readData(1)");
      } else if (channel === "F3(470-490)nm") {
        this.addCode("as7341.readData(2)");
      } else if (channel === "F4(505-525)nm") {
        this.addCode("as7341.readData(3)");
      } else if (channel === "F5(545-565)nm") {
        this.addCode("as7341.readData(0)");
      } else if (channel === "F6(580-600)nm") {
        this.addCode("as7341.readData(1)");
      } else if (channel === "F7(620-640)nm") {
        this.addCode("as7341.readData(2)");
      } else if (channel === "F8(670-690)nm") {
        this.addCode("as7341.readData(3)");
      } else if (channel === "Clear") {
        this.addCode("as7341.readData(4)");
      } else {
        this.addCode("as7341.readData(5)");
      }
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0364.prototype, "spectrumGetFreq", {value: function spectrumGetFreq(block, parameter) {
      this.addCode("as7341.readFlickerData()");
    }, writable: true, enumerable: false, configurable: true});
export default SEN0364;
