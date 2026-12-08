// Pinned MindPlus 3772; original function expressions retained. See manifest.json and NOTICE.md.
class SEN0497 {}
Object.defineProperty(SEN0497.prototype, "DHT20Init", {value: function DHT20Init(block, parameter) {
      this.addInclude('DFRobot_DHT20_I2C', '#include <DFRobot_DHT20_I2C.h>');
      this.addObject('dht20', 'DFRobot_DHT20_I2C', "dht20;");
      this.addSetup("dht20.begin", "while(dht20.begin()){delay(1000);}");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0497.prototype, "DHT20Read", {value: function DHT20Read(block, parameter) {
      var mode = parameter.INDEX.code;
      this.addInclude('DFRobot_DHT20_I2C', '#include <DFRobot_DHT20_I2C.h>');
      this.addObject('dht20', 'DFRobot_DHT20_I2C', "dht20;");
      this.addSetup("dht20.begin", "while(dht20.begin()){delay(1000);}");
      mode === "TEMP" ? this.addCode("(dht20.getTemperature())") : this.addCode("(dht20.getHumidity()*100)");
    }, writable: true, enumerable: false, configurable: true});
export default SEN0497;
