// Pinned MindPlus 3757; original function expressions retained. See manifest.json and NOTICE.md.
class Tds {}
Object.defineProperty(Tds.prototype, "readAnalogPin", {value: function readAnalogPin(block, parameter) {
      var pin = parameter.PIN.code;
      if (this.board === 'pico') {
        pin = this.getPin(pin);
      } else {
        pin = pin.replace(/P/g, "");
      }
      this.addInclude('DFRobot_TDS', '#include <DFRobot_TDS.h>');
      this.addObject("tds_".concat(pin), "DFRobot_TDS", "tds_".concat(pin, "(").concat(pin, ");"));
      this.addCode(["tds_".concat(pin, ".getTdsValue()"), this.ORDER_UNARY_POSTFIX]);
    }, writable: true, enumerable: false, configurable: true});
export default Tds;
