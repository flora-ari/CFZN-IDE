// Pinned MindPlus 3752; original function expressions retained. See manifest.json and NOTICE.md.
class TCS34725 {}
Object.defineProperty(TCS34725.prototype, "initTcs34725", {value: function initTcs34725(block, parameter) {
      this.addInclude('DFRobot_TCS34725', '#include <DFRobot_TCS34725.h>');
      this.addObject("tcs34725", "DFRobot_TCS34725", "tcs34725;");
      this.addSetup("tcs34725.begin", "", true);
      this.addCode("tcs34725.begin();");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(TCS34725.prototype, "readTcs34725", {value: function readTcs34725(block, parameter) {
      var color = parameter.COLOR.code;
      var format = parameter.FORMAT.code;
      this.addInclude('DFRobot_TCS34725', '#include <DFRobot_TCS34725.h>');
      this.addObject("tcs34725", "DFRobot_TCS34725", "tcs34725;");
      this.addSetup("tcs34725.begin", "tcs34725.begin();");
      var code;
      if (format !== 'Turn the GAMMA') {
        switch (color) {
          case 'R':
            code = "tcs34725.getRed()";
            break;
          case 'G':
            code = "tcs34725.getGreen()";
            break;
          case 'B':
            code = "tcs34725.getBlue()";
            break;
          default:
            break;
        }
      } else {
        switch (color) {
          case 'R':
            code = "tcs34725.getRedToGamma()";
            break;
          case 'G':
            code = "tcs34725.getGreenToGamma()";
            break;
          case 'B':
            code = "tcs34725.getBlueToGamma()";
            break;
          default:
            break;
        }
      }
      this.addCode([code, this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default TCS34725;
