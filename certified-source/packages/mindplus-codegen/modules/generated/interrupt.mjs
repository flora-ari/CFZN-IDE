// Pinned MindPlus 3825; original function expressions retained. See manifest.json and NOTICE.md.
class Interrupt {}
Object.defineProperty(Interrupt.prototype, "interruptExcute", {value: function interruptExcute(block, parameter) {
      var pin = parameter.PIN.code;
      var mode = parameter.MODE.code;
      pin = this.getPin(pin);
      var degeMode;
      var name = 'edge' + '_' + mode + '_' + pin;
      // let degeMode = mode == 'up' ? "EDGE_RISING" : "EDGE_FALLING";
      switch (mode) {
        case 'up':
          degeMode = "EDGE_RISING";
          break;
        case 'down':
          degeMode = "EDGE_FALLING";
          break;
        case 'change':
          degeMode = "EDGE_CHANGE";
          break;
      }
      this.addInclude('DFRobot_edgeTrigging', '#include <DFRobot_edgeTrigging.h>');
      this.addObject('DFRobot_edgeTrigging', 'DFRobot_edgeTrigging', 'edge;');
      this.addEvent(name, "void", name, "", true);
      this.addSetup("edge.registerEvent".concat(pin).concat(degeMode).concat(name), "edge.registerEvent(".concat(pin, ", ").concat(degeMode, ", ").concat(name, ");"));
      return '';
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Interrupt.prototype, "cancleInterrupt", {value: function cancleInterrupt(block, parameter) {
      var pin = parameter.PIN.code;
      pin = this.getPin(pin);
      this.addInclude('DFRobot_edgeTrigging', '#include <DFRobot_edgeTrigging.h>');
      this.addObject('DFRobot_edgeTrigging', 'DFRobot_edgeTrigging', 'edge;');
      this.addCode("edge.releaseEvent(".concat(pin, ");"));
    }, writable: true, enumerable: false, configurable: true});
export default Interrupt;
