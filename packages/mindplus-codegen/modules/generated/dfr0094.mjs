// Pinned MindPlus 3795; original function expressions retained. See manifest.json and NOTICE.md.
class DFR0094 {}
Object.defineProperty(DFR0094.prototype, "readIRReceived", {value: function readIRReceived(block, parameter) {
      var pin = parameter.PIN.code;
      pin = this.getPin(pin);
      this.addInclude('DFRobot_IRremote', '#include <DFRobot_IRremote.h>');
      this.addObject('remoteReceive_' + pin, 'IRremote_Receive', "remoteReceive_".concat(pin, ";"));
      this.addSetup("remoteReceive_".concat(pin, ".begin"), "remoteReceive_".concat(pin, ".begin(").concat(pin, ");"));
      this.addCode(["remoteReceive_".concat(pin, ".getIrCommand()"), this.ORDER_UNARY_POSTFIX]);
    }, writable: true, enumerable: false, configurable: true});
export default DFR0094;
