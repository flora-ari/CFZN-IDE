// Pinned MindPlus 3746; original function expressions retained. See manifest.json and NOTICE.md.
class SEN0290 {}
Object.defineProperty(SEN0290.prototype, "sen0290_specialWirelessReceiveData_string", {value: function sen0290_specialWirelessReceiveData_string(block, parameter) {
      this.addCode(["message", this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0290.prototype, "sen0290Init", {value: function sen0290Init(block, parameter) {
      var irqPin = parameter.IRQPIN.code;
      var i2cAddr = parameter.IICADDR.code;
      this.addInclude('DFRobot_AS3935_I2C', '#include <DFRobot_AS3935_I2C.h>');
      this.addInclude('Lib_I2C', '#include <Lib_I2C.h>');
      this.addObject('lightning', 'DFRobot_AS3935_I2C', 'lightning;');
      this.addCode("lightning.init(".concat(irqPin, ",").concat(i2cAddr, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0290.prototype, "sen0290IICInit", {value: function sen0290IICInit(block, parameter) {
      this.addInclude('DFRobot_AS3935_I2C', '#include <DFRobot_AS3935_I2C.h>');
      this.addInclude('Lib_I2C', '#include <Lib_I2C.h>');
      this.addObject('lightning', 'DFRobot_AS3935_I2C', 'lightning;');
      this.addCode(["lightning.IICInit()", this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0290.prototype, "sen0290ManualCalibration", {value: function sen0290ManualCalibration(block, parameter) {
      var capacitance = parameter.CAPACITANCE.code;
      var mode = parameter.MODE.code;
      var dist = parameter.DIST.code;
      mode = mode === "indoors" ? "0" : "1";
      dist = dist === "distDis" ? "0" : "1";
      this.addInclude('DFRobot_AS3935_I2C', '#include <DFRobot_AS3935_I2C.h>');
      this.addInclude('Lib_I2C', '#include <Lib_I2C.h>');
      this.addObject('lightning', 'DFRobot_AS3935_I2C', 'lightning;');
      this.addCode("lightning.manualCal(".concat(capacitance, ",").concat(mode, ",").concat(dist, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0290.prototype, "sen0290GetInterruptSrc", {value: function sen0290GetInterruptSrc(block, parameter) {
      this.addInclude('DFRobot_AS3935_I2C', '#include <DFRobot_AS3935_I2C.h>');
      this.addInclude('Lib_I2C', '#include <Lib_I2C.h>');
      this.addObject('lightning', 'DFRobot_AS3935_I2C', 'lightning;');
      this.addCode(["lightning.getInterruptSrc()", this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0290.prototype, "sen0290GetLightningDistKm", {value: function sen0290GetLightningDistKm(block, parameter) {
      this.addInclude('DFRobot_AS3935_I2C', '#include <DFRobot_AS3935_I2C.h>');
      this.addInclude('Lib_I2C', '#include <Lib_I2C.h>');
      this.addObject('lightning', 'DFRobot_AS3935_I2C', 'lightning;');
      this.addCode(["lightning.getLightningDistKm()", this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0290.prototype, "sen0290GetStrikeEnergyRaw", {value: function sen0290GetStrikeEnergyRaw(block, parameter) {
      this.addInclude('DFRobot_AS3935_I2C', '#include <DFRobot_AS3935_I2C.h>');
      this.addInclude('Lib_I2C', '#include <Lib_I2C.h>');
      this.addObject('lightning', 'DFRobot_AS3935_I2C', 'lightning;');
      this.addCode(["lightning.getStrikeEnergyRaw()", this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default SEN0290;
