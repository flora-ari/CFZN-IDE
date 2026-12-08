// Pinned MindPlus 3790; original function expressions retained. See manifest.json and NOTICE.md.
class DFR0552 {}
Object.defineProperty(DFR0552.prototype, "init", {value: function init(block, parameter) {
      var ref = parameter.REF.code;
      var addr = parameter.ADDR.code;
      this.addInclude('DFRobot_MCP4725', '#include <DFRobot_MCP4725.h>');
      this.addObject('DFRobot_MCP4725 dac', "DFRobot_MCP4725", "dac;");
      this.addSetup("dac.init", "", true);
      this.addCode("dac.init(".concat(addr, ", ").concat(ref, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0552.prototype, "outputTriangularWave", {value: function outputTriangularWave(block, parameter) {
      var amplitude = parameter.AMPLITUDE.code;
      var freq = parameter.FREQ.code;
      var dcbias = parameter.DCBIAS.code;
      var duty = parameter.DUTY.code;
      this.addInclude('DFRobot_MCP4725', '#include <DFRobot_MCP4725.h>');
      this.addObject('DFRobot_MCP4725 dac', "DFRobot_MCP4725", "dac;");
      this.addSetup("dac.init", "dac.init(0x60, 5000);");
      this.addCode("dac.outputTriangle(".concat(amplitude, ", ").concat(freq, ", ").concat(dcbias, ", ").concat(duty, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0552.prototype, "outputSineWave", {value: function outputSineWave(block, parameter) {
      var amplitude = parameter.AMPLITUDE.code;
      var freq = parameter.FREQ.code;
      var dcbias = parameter.DCBIAS.code;
      this.addInclude('DFRobot_MCP4725', '#include <DFRobot_MCP4725.h>');
      this.addObject('DFRobot_MCP4725 dac', "DFRobot_MCP4725", "dac;");
      this.addSetup("dac.init", "dac.init(0x60, 5000);");
      this.addCode("dac.outputSin(".concat(amplitude, ", ").concat(freq, ", ").concat(dcbias, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0552.prototype, "outputVoltage", {value: function outputVoltage(block, parameter) {
      var voltage = parameter.VOLTAGE.code;
      this.addInclude('DFRobot_MCP4725', '#include <DFRobot_MCP4725.h>');
      this.addObject('DFRobot_MCP4725 dac', "DFRobot_MCP4725", "dac;");
      this.addSetup("dac.init", "dac.init(0x60, 5000);");
      this.addCode("dac.outputVoltage(".concat(voltage, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0552.prototype, "memoryVoltage", {value: function memoryVoltage(block, parameter) {
      var voltage = parameter.VOLTAGE.code;
      this.addInclude('DFRobot_MCP4725', '#include <DFRobot_MCP4725.h>');
      this.addObject('DFRobot_MCP4725 dac', "DFRobot_MCP4725", "dac;");
      this.addSetup("dac.init", "dac.init(0x60, 5000);");
      this.addCode("dac.outputVoltageEEPROM(".concat(voltage, ");"));
    }, writable: true, enumerable: false, configurable: true});
export default DFR0552;
