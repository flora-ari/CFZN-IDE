// Pinned MindPlus 3817; original function expressions retained. See manifest.json and NOTICE.md.
class IICScan {}
Object.defineProperty(IICScan.prototype, "IICScan_readICCAddr", {value: function IICScan_readICCAddr(block, parameter) {
      this.addInclude('DFRobot_IICScan', '#include <DFRobot_IICScan.h>');
      this.addObject('iicscan', 'DFRobot_IICScan', 'iicscan;');
      this.addCode(["iicscan.scan()", this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default IICScan;
