// Pinned MindPlus 3711; original function expressions retained. See manifest.json and NOTICE.md.
class SEN0097 {}
Object.defineProperty(SEN0097.prototype, "init", {value: function init(block, parameter) {
      this.addInclude('DFRobot_BH1750', '#include <DFRobot_BH1750.h>');
      this.addObject('BH1750', "DFRobot_BH1750", "BH1750;");
      this.addSetup("BH1750.begin", "", true);
      this.addCode("BH1750.begin();");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0097.prototype, "readAmbientLight", {value: function readAmbientLight(block, parameter) {
      this.addInclude('DFRobot_BH1750', '#include <DFRobot_BH1750.h>');
      this.addObject('BH1750', "DFRobot_BH1750", "BH1750;");
      this.addSetup("BH1750.begin", "BH1750.begin();");
      this.addCode(["BH1750.BH1750_Read()", this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default SEN0097;
