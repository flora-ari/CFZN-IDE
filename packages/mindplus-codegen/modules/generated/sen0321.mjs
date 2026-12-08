// Pinned MindPlus 3768; original function expressions retained. See manifest.json and NOTICE.md.
class SEN0321 {}
Object.defineProperty(SEN0321.prototype, "ozoneInit", {value: function ozoneInit(block, parameter) {
      var addr = parameter.ADDR.code;
      var mode = parameter.MODE.code;
      this.addInclude('DFRobot_OzoneSensor_I2C', '#include <DFRobot_OzoneSensor_I2C.h>');
      this.addObject('Ozone', 'DFRobot_OzoneSensor_I2C', "Ozone;");
      this.addSetup("Ozone.begin", "Ozone.begin(".concat(addr, ");"));
      this.addSetup("Ozone.mode", "Ozone.SetModes(MEASURE_MODE_".concat(mode, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0321.prototype, "ozoneGetValue", {value: function ozoneGetValue(block, parameter) {
      var time = parameter.TIME.code;
      this.addCode("Ozone.ReadOzoneData(".concat(time, ")"));
    }, writable: true, enumerable: false, configurable: true});
export default SEN0321;
