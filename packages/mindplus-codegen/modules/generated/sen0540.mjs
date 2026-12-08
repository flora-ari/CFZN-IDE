// Pinned MindPlus 3780; original function expressions retained. See manifest.json and NOTICE.md.
class SEN0540 {}
Object.defineProperty(SEN0540.prototype, "initI2C", {value: function initI2C(block, parameter) {
      this.addInclude('DFRobot_LTR390UV.h', '#include "DFRobot_LTR390UV.h"');
      this.addObject('ltr390', 'DFRobot_LTR390UV', 'ltr390(LTR390UV_DEVICE_ADDR, &Wire);');
      this.addSetup('ltr390.begin', "while(ltr390.begin() != 0){delay(1000);}");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0540.prototype, "setALSOrUVSMeasRate", {value: function setALSOrUVSMeasRate(block, parameter) {
      var rate = parameter.RATE.code;
      var time = parameter.TIME.code;
      this.addInclude('DFRobot_LTR390UV.h', '#include "DFRobot_LTR390UV.h"');
      this.addObject('ltr390', 'DFRobot_LTR390UV', 'ltr390(LTR390UV_DEVICE_ADDR, &Wire);');
      this.addCode("ltr390.setALSOrUVSMeasRate(ltr390.".concat(rate, ",ltr390.").concat(time, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0540.prototype, "setALSOrUVSGain", {value: function setALSOrUVSGain(block, parameter) {
      var gain = parameter.GAIN.code;
      this.addInclude('DFRobot_LTR390UV.h', '#include "DFRobot_LTR390UV.h"');
      this.addObject('ltr390', 'DFRobot_LTR390UV', 'ltr390(LTR390UV_DEVICE_ADDR, &Wire);');
      this.addCode("ltr390.setALSOrUVSGain(ltr390.".concat(gain, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0540.prototype, "setmode", {value: function setmode(block, parameter) {
      var mode = parameter.MODE.code;
      this.addInclude('DFRobot_LTR390UV.h', '#include "DFRobot_LTR390UV.h"');
      this.addObject('ltr390', 'DFRobot_LTR390UV', 'ltr390(LTR390UV_DEVICE_ADDR, &Wire);');
      this.addCode("ltr390.setMode(ltr390.".concat(mode, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0540.prototype, "getData", {value: function getData(block, parameter) {
      var mod = parameter.MOD.code;
      this.addInclude('DFRobot_LTR390UV.h', '#include "DFRobot_LTR390UV.h"');
      this.addObject('ltr390', 'DFRobot_LTR390UV', 'ltr390(LTR390UV_DEVICE_ADDR, &Wire);');
      this.addCode("ltr390.".concat(mod, "()"));
    }, writable: true, enumerable: false, configurable: true});
export default SEN0540;
