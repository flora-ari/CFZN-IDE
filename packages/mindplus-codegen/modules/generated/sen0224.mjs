// Pinned MindPlus 3722; original function expressions retained. See manifest.json and NOTICE.md.
class SEN0224 {}
Object.defineProperty(SEN0224.prototype, "init", {value: function init(block, parameter) {
      this.addInclude('DFRobot_LIS2DH12', '#include <DFRobot_LIS2DH12.h>');
      this.addObject('DFRobot_LIS2DH12', 'DFRobot_LIS2DH12', 'lis;');
      this.addSetup("lis.begin", "", true);
      this.addCode("lis.begin(LIS2DH12_RANGE_8GA);");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0224.prototype, "readAccelerated", {value: function readAccelerated(block, parameter) {
      var axis = parameter.AXIS.code.toUpperCase();
      this.addInclude('DFRobot_LIS2DH12', '#include <DFRobot_LIS2DH12.h>');
      this.addObject('DFRobot_LIS2DH12', 'DFRobot_LIS2DH12', 'lis;');
      this.addSetup("lis.begin", "lis.begin(LIS2DH12_RANGE_8GA);");
      this.addCode(["lis.get".concat(axis, "()"), this.ORDER_UNARY_POSTFIX]);
    }, writable: true, enumerable: false, configurable: true});
export default SEN0224;
