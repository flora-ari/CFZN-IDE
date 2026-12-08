// Pinned MindPlus 3725; original function expressions retained. See manifest.json and NOTICE.md.
class DFR0027 {}
Object.defineProperty(DFR0027.prototype, "whenVibration", {value: function whenVibration(block, parameter) {
      if (this.board === "microbit") {
        var pin = parameter.PIN.code;
        pin = this.getPin(pin);
        var name = 'shake' + '_' + 'down' + '_' + pin;
        this.addInclude("DFRobot_edgeTrigging", "#include <DFRobot_edgeTrigging.h>");
        this.addObject("DFRobot_edgeTrigging", "DFRobot_edgeTrigging", "edge;");
        this.addEvent(name, "void", name, "", true);
        this.addSetup("edge.registerEvent".concat(pin, "down").concat(name), "edge.registerEvent(".concat(pin, ", EDGE_FALLING, ").concat(name, ");"));
      } else {
        var _pin = parameter.PIN.code;
        _pin = this.getPin(_pin);
        this.addInclude("DFRobot_Libraries", "#include <DFRobot_Libraries.h>");
        this.addObject("shake", "DFRobot_Shake", "shake;");
        this.addEvent("shakeEvent".concat(_pin), "void", "shakeEvent".concat(_pin), "", true);
        this.addSetup(block.id, "shake.onShakeEvent(".concat(_pin, ", shakeEvent").concat(_pin, ");"), false);
      }
    }, writable: true, enumerable: false, configurable: true});
export default DFR0027;
