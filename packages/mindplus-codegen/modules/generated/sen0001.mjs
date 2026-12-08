// Pinned MindPlus 3756; original function expressions retained. See manifest.json and NOTICE.md.
class URM {}
Object.defineProperty(URM.prototype, "readUltrasound", {value: function readUltrasound(block, parameter) {
      var trig = parameter.TRIG.code;
      var echo = parameter.ECHO.code;
      var unit = parameter.UNIT.code;
      trig = this.getPin(trig);
      echo = this.getPin(echo);
      this.addInclude('DFRobot_URM10', '#include <DFRobot_URM10.h>');
      this.addObject("urm10", 'DFRobot_URM10', 'urm10;');
      var code = unit === "cm" ? "urm10.getDistanceCM(".concat(trig, ", ").concat(echo, ")") : "urm10.getDistanceIN(".concat(trig, ", ").concat(echo, ")");
      this.addCode([code, this.ORDER_UNARY_POSTFIX]);
    }, writable: true, enumerable: false, configurable: true});
export default URM;
