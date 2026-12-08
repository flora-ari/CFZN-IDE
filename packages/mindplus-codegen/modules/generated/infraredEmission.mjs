// Pinned MindPlus 3800; original function expressions retained. See manifest.json and NOTICE.md.
class InfraredEmission {}
Object.defineProperty(InfraredEmission.prototype, "emissionPinAndBit", {value: function emissionPinAndBit(block, parameter) {
      var pin = parameter.PIN.code;
      var bit = parameter.BIT.code;
      var type = parameter.TYPE.code;
      var value = parameter.VALUE.code;
      pin = this.getPin(pin);
      if (parameter.VALUE.parType === "text") {
        value = value.replace(/\"/g, '') || '0x89ABCDEF';
        if (isNaN(Number(value))) {
          value = 0;
        }
      }
      this.addInclude('DFRobot_IRremote', '#include <DFRobot_IRremote.h>');
      this.addObject("remoteSend_".concat(pin), "IRremote_Send", "remoteSend_".concat(pin, ";"));
      this.addSetup("remoteSend_".concat(pin), "remoteSend_".concat(pin, ".begin(").concat(pin, ");"));
      this.addCode("remoteSend_".concat(pin, ".send").concat(type, "(").concat(value, ", ").concat(bit, ");"));
    }, writable: true, enumerable: false, configurable: true});
export default InfraredEmission;
