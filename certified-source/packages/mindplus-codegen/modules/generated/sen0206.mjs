// Pinned MindPlus 3744; original function expressions retained. See manifest.json and NOTICE.md.
class SEN0206 {}
Object.defineProperty(SEN0206.prototype, "init", {value: function init(block, parameter) {
      var addr = parameter.VALUE.code;
      this.addInclude('DFRobot_MLX90614', '#include <DFRobot_MLX90614.h>');
      this.addObject('mlx90614', 'DFRobot_MLX90614_IIC', 'mlx90614;');
      this.addCode(["while(NO_ERR != mlx90614.begin(".concat(addr, "))"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0206.prototype, "setEmissivityCorrectionCoefficient", {value: function setEmissivityCorrectionCoefficient(block, parameter) {
      var value = parameter.VALUE.code;
      this.addInclude('DFRobot_MLX90614', '#include <DFRobot_MLX90614.h>');
      this.addObject('mlx90614', 'DFRobot_MLX90614_IIC', 'mlx90614;');
      this.addCode(["mlx90614.setEmissivityCorrectionCoefficient(".concat(value, ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0206.prototype, "sen0206Measuring", {value: function sen0206Measuring(block, parameter) {
      var type = parameter.TYPE.code;
      var uint = parameter.UINT.code;
      var code = "";
      if (type === "object" && uint === "celsius") {
        code = "mlx90614.getObjectTempC()";
      } else if (type === "object" && uint === "fahrenheit") {
        code = "mlx90614.getObjectTempF()";
      } else if (type === "environment" && uint === "celsius") {
        code = "mlx90614.getAmbientTempC()";
      } else {
        code = "mlx90614.getAmbientTempF()";
      }
      this.addInclude('DFRobot_MLX90614', '#include <DFRobot_MLX90614.h>');
      this.addObject('mlx90614', 'DFRobot_MLX90614_IIC', 'mlx90614;');
      this.addCode([code, this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0206.prototype, "setI2CAddress", {value: function setI2CAddress(block, parameter) {
      var value = parameter.VALUE.code;
      this.addInclude('DFRobot_MLX90614', '#include <DFRobot_MLX90614.h>');
      this.addObject('mlx90614', 'DFRobot_MLX90614_IIC', 'mlx90614;');
      this.addCode(["mlx90614.setIICAddress(".concat(value, ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default SEN0206;
