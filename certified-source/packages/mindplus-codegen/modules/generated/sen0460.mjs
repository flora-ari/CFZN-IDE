// Pinned MindPlus 3778; original function expressions retained. See manifest.json and NOTICE.md.
class SEN0460 {}
Object.defineProperty(SEN0460.prototype, "begin", {value: function begin(block, parameter) {
      this.addInclude('DFRobot_AirQualitySensor.h', '#include "DFRobot_AirQualitySensor.h"');
      this.addObject('particle', 'DFRobot_AirQualitySensor_I2C', 'particle(&Wire, 0x19);');
      this.addSetup('particle.begin()', "while(!particle.begin())\n\t{\n\t\tdelay(500);\n\t}");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0460.prototype, "readConcentration", {value: function readConcentration(block, parameter) {
      var kaiguan = parameter.KAIGUAN.code;
      var environment = parameter.ENVIRONMENT.code;
      kaiguan = kaiguan.replaceAll('.', '_');
      environment = environment === "standard particles" ? "STANDARD" : "ATMOSPHERE";
      this.addInclude('DFRobot_AirQualitySensor.h', '#include "DFRobot_AirQualitySensor.h"');
      this.addObject('particle', 'DFRobot_AirQualitySensor_I2C', 'particle(&Wire, 0x19);');
      this.addCode("particle.gainParticleConcentration_ugm3(PARTICLE_".concat(kaiguan, "_").concat(environment, ")"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0460.prototype, "readCount", {value: function readCount(block, parameter) {
      var particlediameter = parameter.PARTICLEDIAMETER.code;
      particlediameter = particlediameter.slice(0, -2).replaceAll('.', '_');
      this.addInclude('DFRobot_AirQualitySensor.h', '#include "DFRobot_AirQualitySensor.h"');
      this.addObject('particle', 'DFRobot_AirQualitySensor_I2C', 'particle(&Wire, 0x19);');
      this.addCode("particle.gainParticleNum_Every0_1L(PARTICLENUM_".concat(particlediameter, "_UM_EVERY0_1L_AIR)"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0460.prototype, "readDeviceVersion", {value: function readDeviceVersion(block, parameter) {
      this.addInclude('DFRobot_AirQualitySensor.h', '#include "DFRobot_AirQualitySensor.h"');
      this.addObject('particle', 'DFRobot_AirQualitySensor_I2C', 'particle(&Wire, 0x19);');
      this.addCode("particle.gainVersion()");
    }, writable: true, enumerable: false, configurable: true});
export default SEN0460;
