// Pinned MindPlus 3820; original function expressions retained. See manifest.json and NOTICE.md.
class DFR0126 {}
Object.defineProperty(DFR0126.prototype, "setPin", {value: function setPin(block, parameter) {
      var spin = parameter.SPIN.code;
      var rpin = parameter.RPIN.code;
      var apin = parameter.APIN.code;
      spin = this.getPin(spin);
      rpin = this.getPin(rpin);
      apin = this.getPin(apin);
      this.addInclude('AudioAnalyzer', '#include <AudioAnalyzer.h>');
      this.addObject('Analyzer', 'Analyzer', 'Audio;');
      this.addCode("Audio.begin(".concat(spin, ",").concat(rpin, ",").concat(apin, ");"));
      ;
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0126.prototype, "readSoundFreq", {value: function readSoundFreq(block, parameter) {
      var freq = parameter.FREQ.code;
      var index = DFR0126.getValue(freq);
      this.addInclude('AudioAnalyzer', '#include <AudioAnalyzer.h>');
      this.addObject('Analyzer', 'Analyzer', 'Audio;');
      this.addCode(["Audio.readFreq(".concat(index, ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0126, "getValue", {value: function getValue(freq) {
      var value = 0;
      switch (freq) {
        case '63':
          value = 0;
          break;
        case '160':
          value = 1;
          break;
        case '400':
          value = 2;
          break;
        case '1K':
          value = 3;
          break;
        case '2.5K':
          value = 4;
          break;
        case '6.25K':
          value = 5;
          break;
        case '16K':
          value = 6;
          break;
        default:
          value = 0;
          break;
      }
      return value;
    }, writable: true, enumerable: false, configurable: true});
export default DFR0126;
