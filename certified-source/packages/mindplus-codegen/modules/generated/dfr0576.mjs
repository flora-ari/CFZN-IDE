// Pinned MindPlus 3717; original function expressions retained. See manifest.json and NOTICE.md.
class DFR0576 {}
Object.defineProperty(DFR0576.prototype, "begin", {value: function begin(block, parameter) {
      var addr = parameter.ADDR.code;
      this.addInclude('DFRobot_I2CMultiplexer', '#include <DFRobot_I2CMultiplexer.h>');
      this.addObject('I2CMulti', "DFRobot_I2CMultiplexer", "I2CMulti;");
      this.addSetup("I2CMulti.begin", "", true);
      this.addCode("I2CMulti.begin(".concat(addr, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0576.prototype, "selectPort", {value: function selectPort(block, parameter) {
      var port = parameter.PORT.code;
      this.addInclude('DFRobot_I2CMultiplexer', '#include <DFRobot_I2CMultiplexer.h>');
      this.addObject('I2CMulti', "DFRobot_I2CMultiplexer", "I2CMulti;");
      this.addSetup("I2CMulti.begin", "I2CMulti.begin(0x70);");
      this.addCode("I2CMulti.selectPort(".concat(port, ");"));
    }, writable: true, enumerable: false, configurable: true});
export default DFR0576;
