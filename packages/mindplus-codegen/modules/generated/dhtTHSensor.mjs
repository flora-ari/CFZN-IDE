// Pinned MindPlus 3706; original function expressions retained. See manifest.json and NOTICE.md.
class DHT {}
Object.defineProperty(DHT.prototype, "dhtTHSensor_readMoistureTemperature", {value: function dhtTHSensor_readMoistureTemperature(block, parameter) {
      var pin = parameter.PIN.code;
      var dht = parameter.DHT.code.toLocaleLowerCase();
      var type = parameter.TYPE.code;
      pin = this.getPin(pin);
      var code = type === "temperature" ? "".concat(dht, "_").concat(pin, ".getTemperature()") : "".concat(dht, "_").concat(pin, ".getHumidity()");
      this.addInclude('DFRobot_DHT', '#include <DFRobot_DHT.h>');
      this.addObject("".concat(dht, "_").concat(pin), "DFRobot_DHT", "".concat(dht, "_").concat(pin, ";"));
      this.addSetup("".concat(dht, "_").concat(pin, ".begin"), "".concat(dht, "_").concat(pin, ".begin(").concat(pin, ", ").concat(dht.toUpperCase(), ");"));
      this.addCode([code, this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default DHT;
