// Pinned MindPlus 3811; original function expressions retained. See manifest.json and NOTICE.md.
class DFR0072 {}
Object.defineProperty(DFR0072.prototype, "dfr0072Init", {value: function dfr0072Init(block, parameter) {
      var datapin = parameter.DATAPIN.code;
      var rtcpin = parameter.RTCPIN.code;
      var clspin = parameter.CLSPIN.code;
      var endian = parameter.ENDIAN.code === "MSB" ? "MSBFIRST" : "LSBFIRST";
      if (this.board === 'pico') {
        datapin = this.getPin(datapin);
        rtcpin = this.getPin(rtcpin);
        clspin = this.getPin(clspin);
      }
      this.addInclude('DFRobot_ShiftOut', '#include <DFRobot_ShiftOut.h>');
      this.addObject('DFRobot_ShiftOut', 'DFRobot_ShiftOut', 'shift;');
      this.addCode("shift.begin(".concat(datapin, ",").concat(rtcpin, ",").concat(clspin, ",").concat(endian, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0072.prototype, "dfr0072ShowNumber", {value: function dfr0072ShowNumber(block, parameter) {
      var num = parameter.NUM.code === "off" ? "-1" : parameter.NUM.code;
      this.addInclude('DFRobot_ShiftOut', '#include <DFRobot_ShiftOut.h>');
      this.addObject('DFRobot_ShiftOut', 'DFRobot_ShiftOut', 'shift;');
      this.addCode("shift.led(".concat(num, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0072.prototype, "dfr0072Dot", {value: function dfr0072Dot(block, parameter) {
      var dot = parameter.DOT.code;
      this.addInclude('DFRobot_ShiftOut', '#include <DFRobot_ShiftOut.h>');
      this.addObject('DFRobot_ShiftOut', 'DFRobot_ShiftOut', 'shift;');
      if (dot === "true") {
        this.addCode("shift.dot(true);");
      } else {
        this.addCode("shift.dot(false);");
      }
    }, writable: true, enumerable: false, configurable: true});
export default DFR0072;
