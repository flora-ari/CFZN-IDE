// Pinned MindPlus 3708; original function expressions retained. See manifest.json and NOTICE.md.
class SEN0170 {}
Object.defineProperty(SEN0170.prototype, "readWindspeed", {value: function readWindspeed(block, parameter) {
      // let pin = block.getFieldValue("PIN");
      var pin = parameter.PIN.code;
      if (this.board === 'pico') {
        pin = this.getPin(pin);
      } else {
        pin = pin.replace(/P/g, "");
      }
      this.addInclude('DFRobot_SEN0170', '#include <DFRobot_SEN0170.h>');
      this.addObject('sen0170', "DFRobot_SEN0170", "sen0170;");
      this.addCode(["sen0170.readSpeed(".concat(pin, ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default SEN0170;
