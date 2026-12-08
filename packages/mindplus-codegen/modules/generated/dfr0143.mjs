// Pinned MindPlus 3739; original function expressions retained. See manifest.json and NOTICE.md.
class DFR0143 {}
Object.defineProperty(DFR0143.prototype, "readAccelerometer", {value: function readAccelerometer(block, parameter) {
      var pin = parameter.PIN.code.replace(/P/g, "");
      this.addCode(["analogRead(".concat(pin, ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default DFR0143;
