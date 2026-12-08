// Pinned MindPlus 3799; original function expressions retained. See manifest.json and NOTICE.md.
class Ps2 {}
Object.defineProperty(Ps2.prototype, "initPs2Handle", {value: function initPs2Handle(block, parameter) {
      this.addInclude('DFRobot_PS2X', '#include <DFRobot_PS2X.h>');
      this.addObject('DFRobot_PS2X', "DFRobot_PS2X", "ps2x;");
      var dat = this.getPin(parameter.DAT.code);
      var cmd = this.getPin(parameter.CMD.code);
      var sel = this.getPin(parameter.SEL.code);
      var clk = this.getPin(parameter.CLK.code);
      var rumble = parameter.RUMBLE.code;
      if (rumble === "ON") {
        rumble = true;
      } else {
        rumble = false;
      }
      var code = this.board === 'pico' || this.board === 'mega2560' ? "\n\tps2x.enableRumble();" : "";
      this.addCode("ps2x.config_gamepad(".concat(clk, ",").concat(cmd, ",").concat(sel, ",").concat(dat, ", true, ").concat(rumble, ");").concat(code, "\n\tdelay(300);"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Ps2.prototype, "ps2OpenRunmble", {value: function ps2OpenRunmble(block, parameter) {
      this.addInclude('DFRobot_PS2X', '#include <DFRobot_PS2X.h>');
      this.addObject('DFRobot_PS2X', "DFRobot_PS2X", "ps2x;");
      var rumble = parameter.RUMBLE.code;
      var strength = parameter.STRENGTH.code;
      if (rumble === "ON") {
        rumble = true;
      } else {
        rumble = false;
      }
      this.addCode("ps2x.set_rumble(".concat(rumble, ", ").concat(strength, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Ps2.prototype, "ps2Reflush", {value: function ps2Reflush(block, parameter) {
      this.addInclude('DFRobot_PS2X', '#include <DFRobot_PS2X.h>');
      this.addObject('DFRobot_PS2X', "DFRobot_PS2X", "ps2x;");
      this.addCode("ps2x.read_gamepad();\n\tdelay(30);");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Ps2.prototype, "ps2ButtonState", {value: function ps2ButtonState(block, parameter) {
      this.addInclude('DFRobot_PS2X', '#include <DFRobot_PS2X.h>');
      this.addObject('DFRobot_PS2X', "DFRobot_PS2X", "ps2x;");
      var button = parameter.BUTTON.code;
      var state = parameter.STATE.code;
      var func = "";
      var pram = "";
      switch (state) {
        case 'Hold':
          func = "Button";
          break;
        case 'Pressed':
          func = "ButtonPressed";
          break;
        case 'Released':
          func = "ButtonReleased";
          break;
        case 'CHANGE':
          func = "NewButtonState";
          break;
        default:
          func = "Button";
          break;
      }
      switch (button) {
        case 'Triangle':
          pram = "PSB_GREEN";
          break;
        case 'Circle':
          pram = "PSB_RED";
          break;
        case 'Cross':
          pram = "PSB_BLUE";
          break;
        case 'Square':
          pram = "PSB_PINK";
          break;
        case 'Left 1':
          pram = "PSB_L1";
          break;
        case 'Left 2':
          pram = "PSB_L2";
          break;
        case 'Left 3':
          pram = "PSB_L3";
          break;
        case 'Right 1':
          pram = "PSB_R1";
          break;
        case 'Right 2':
          pram = "PSB_R2";
          break;
        case 'Right 3':
          pram = "PSB_R3";
          break;
        case 'Up':
          pram = "PSB_PAD_UP";
          break;
        case 'Right':
          pram = "PSB_PAD_RIGHT";
          break;
        case 'Down':
          pram = "PSB_PAD_DOWN";
          break;
        case 'Left':
          pram = "PSB_PAD_LEFT";
          break;
        case 'Select':
          pram = "PSB_SELECT";
          break;
        case 'Start':
          pram = "PSB_START";
          break;
        default:
          func = "PSB_START";
          break;
      }
      this.addCode(["ps2x.".concat(func, "(").concat(pram, ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Ps2.prototype, "ps2Joystick", {value: function ps2Joystick(block, parameter) {
      this.addInclude('DFRobot_PS2X', '#include <DFRobot_PS2X.h>');
      this.addObject('DFRobot_PS2X', "DFRobot_PS2X", "ps2x;");
      var joystick = parameter.JOYSTICK.code;
      var pram = "";
      switch (joystick) {
        case 'Right X':
          pram = "PSS_RX";
          break;
        case 'Right Y':
          pram = "PSS_RY";
          break;
        case 'Left X':
          pram = "PSS_LX";
          break;
        case 'Left Y':
          pram = "PSS_LY";
          break;
        default:
          pram = "PSS_RX";
          break;
      }
      this.addCode(["ps2x.Analog(".concat(pram, ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default Ps2;
