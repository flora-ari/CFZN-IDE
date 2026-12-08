// Pinned MindPlus 3704; original function expressions retained. See manifest.json and NOTICE.md.
class Vortex {}
Object.defineProperty(Vortex.prototype, "vortexSetUp", {value: function vortexSetUp(block, parameter) {}, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Vortex.prototype, "vortex_go", {value: function vortex_go(block, parameter) {
      var speed = parameter.SPEED.code;
      var dir = Vortex.getVortexLevelArr(parameter.DIRECTION.code);
      this.addInclude('DFRobot_Libraries', '#include <DFRobot_Libraries.h>');
      this.addCode("vortex.motorRun(vortex.".concat(dir, ", ").concat(speed, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Vortex.prototype, "vortex_setMotor", {value: function vortex_setMotor(block, parameter) {
      var speed = parameter.SPEED.code;
      var dir = parameter.DIRECTION.code;
      var wheel = parameter.MOTOR.code;
      dir = dir === 'go forward' ? 'FORWARD' : 'BACKWARDS';
      wheel = wheel === 'left wheel' ? 'LEFT' : 'RIGHT';
      this.addInclude('DFRobot_Libraries', '#include <DFRobot_Libraries.h>');
      this.addCode("vortex.motorRun(vortex.".concat(wheel, ", vortex.").concat(dir, ", ").concat(speed, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Vortex.prototype, "vortex_stop", {value: function vortex_stop(block, parameter) {
      this.addInclude('DFRobot_Libraries', '#include <DFRobot_Libraries.h>');
      this.addCode('vortex.motorStop();');
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Vortex.prototype, "vortex_setExpression", {value: function vortex_setExpression(block, parameter) {
      var expression = parameter.EXPRESSION.code;
      var color = parameter.COLOR.code;
      var includeStr = "";
      var objectStr = "";
      if (this.vortexVersion === "V0.5") {
        includeStr = "VortexRGBOld";
        objectStr = "LED_OLD";
      } else {
        includeStr = "VortexRGB";
        objectStr = "LED";
      }
      var hexStr = Vortex.getHexStringFromValue(expression);
      this.pushArray("facemap", "const uint8_t facemap[][10]", "{".concat(hexStr, "}"), 10, false, false);
      this.addConstant("facemap", this.getArray("facemap", true).code, true);
      var items = this.getArray("facemap", true).item;
      for (var i = 0; i < items.length; i++) {
        if ("{".concat(hexStr, "}") === items[i]) {
          expression = "facemap[".concat(i, "]");
          break;
        }
      }
      color = Vortex.getValueByColor(color);
      this.addInclude("".concat(includeStr), "#include <".concat(includeStr, ".h>"));
      this.addSetup("".concat(objectStr, ".Init"), "".concat(objectStr, ".Init();"));
      this.addCode("".concat(objectStr, ".setUserFace(").concat(color, ", ").concat(expression, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Vortex.prototype, "vortex_setLightChange", {value: function vortex_setLightChange(block, parameter) {
      var dir = parameter.DIRECTION.code;
      var light = parameter.LIGHT.code;
      var time = parameter.SECOND.code;
      var color = parameter.COLOR.code;
      if (parameter.COLOR.parType === 'colour_palette') {
        color = parseInt(color);
        color = [(color & 0xff0000) >> 16, (color & 0x00ff00) >> 8, color & 0x0000ff];
      } else {
        color = ["((int32_t)".concat(color, ">>16)&0xff"), "((int32_t)".concat(color, ">>8)&0xff"), "(int32_t)".concat(color, "&0xff")];
      }
      var includeStr = "";
      var objectStr = "";
      if (this.vortexVersion === "V0.5") {
        includeStr = "VortexRGBOld";
        objectStr = "LED_OLD";
      } else {
        includeStr = "VortexRGB";
        objectStr = "LED";
      }
      if (isNaN(Number(time))) {
        time = "".concat(time, "*50");
      } else {
        time = Number(time) * 50;
      }
      this.addInclude("".concat(includeStr), "#include <".concat(includeStr, ".h>"));
      if (this.vortexVersion === "V0.5") {
        this.addSetup("vortexBeginOld", "vortexBeginOld();");
      } else {
        this.addSetup("vortexBegin", "vortexBegin();");
      }
      var code;
      if (light === "bottom lights") {
        dir = Vortex.getValueByAllDirBottom(dir);
        code = "".concat(objectStr, ".skirtCount(") + dir + ' ,' + color[0] + ' ,' + color[1] + ' ,' + color[2] + ' ,' + time + ');';
      } else {
        dir = Vortex.getValueByAllDirTop(dir);
        code = "".concat(objectStr, ".topCount(") + dir + ' ,' + color[0] + ' ,' + color[1] + ' ,' + color[2] + ' ,' + time + ');';
      }
      this.addCode(code);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Vortex.prototype, "vortex_setVolume", {value: function vortex_setVolume(block, parameter) {
      var includeStr = "";
      var objectStr = "";
      if (this.vortexVersion === "V0.5") {
        includeStr = "VortexMp3Old";
        objectStr = "player_old";
      } else {
        includeStr = "VortexMp3";
        objectStr = "player";
      }
      var volume = parameter.VALUE.code;
      this.addInclude("".concat(includeStr), "#include <".concat(includeStr, ".h>"));
      this.addSetup("".concat(objectStr, ".init"), "".concat(objectStr, ".init();"));
      this.addCode("".concat(objectStr, ".setVolume(").concat(volume, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Vortex.prototype, "vortex_playMusic", {value: function vortex_playMusic(block, parameter) {
      var includeStr = "";
      var objectStr = "";
      if (this.vortexVersion === "V0.5") {
        includeStr = "VortexMp3Old";
        objectStr = "player_old";
      } else {
        includeStr = "VortexMp3";
        objectStr = "player";
      }
      var index = parameter.VALUE.code;
      this.addInclude("".concat(includeStr), "#include <".concat(includeStr, ".h>"));
      this.addSetup("".concat(objectStr, ".init"), "".concat(objectStr, ".init();"));
      this.addSetup("".concat(objectStr, ".setVolume"), "".concat(objectStr, ".setVolume(50);"));
      this.addCode("".concat(objectStr, ".play(").concat(index, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Vortex.prototype, "vortex_stopMusic", {value: function vortex_stopMusic(block, parameter) {
      var includeStr = "";
      var objectStr = "";
      if (this.vortexVersion === "V0.5") {
        includeStr = "VortexMp3Old";
        objectStr = "player_old";
      } else {
        includeStr = "VortexMp3";
        objectStr = "player";
      }
      this.addInclude("".concat(includeStr), "#include <".concat(includeStr, ".h>"));
      this.addCode("".concat(objectStr, ".stop();"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Vortex.prototype, "vortex_startDance", {value: function vortex_startDance(block, parameter) {
      var includeStr = "";
      var codeStr1 = "";
      var codeStr2 = "";
      if (this.vortexVersion === "V0.5") {
        includeStr = "VortexDanceOld";
        codeStr1 = "danceinitOld";
        codeStr2 = "dancestartOld";
      } else {
        includeStr = "VortexDance";
        codeStr1 = "danceinit";
        codeStr2 = "dancestart";
      }
      var value = Number(parameter.VALUE.code) - 1;
      this.addInclude("".concat(includeStr), "#include <".concat(includeStr, ".h>"));
      if (this.vortexVersion === "V0.5") {
        this.addSetup("vortexBeginOld", "vortexBeginOld();");
      } else {
        this.addSetup("vortexBegin", "vortexBegin();");
      }
      this.addCode("".concat(codeStr2, "(").concat(value, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Vortex.prototype, "vortex_stopDance", {value: function vortex_stopDance(block, parameter) {
      var includeStr = "";
      var codeStr = "";
      if (this.vortexVersion === "V0.5") {
        includeStr = "VortexDanceOld";
        codeStr = "dancestopOld";
      } else {
        includeStr = "VortexDance";
        codeStr = "dancestop";
      }
      this.addInclude("".concat(includeStr), "#include <".concat(includeStr, ".h>"));
      if (this.vortexVersion === "V0.5") {
        this.addSetup("vortexBeginOld", "vortexBeginOld();");
      } else {
        this.addSetup("vortexBegin", "vortexBegin();");
      }
      this.addCode("".concat(codeStr, "();"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Vortex.prototype, "vortex_barriersDetection", {value: function vortex_barriersDetection(block, parameter) {
      var includeStr = "";
      var codeStr = "";
      if (this.vortexVersion === "V0.5") {
        includeStr = "VortexProximitySensorOld";
        codeStr = "proximitySensorInit";
      } else {
        includeStr = "VortexProximitySensor";
        codeStr = "proximitySensorSetup";
      }
      this.addInclude("".concat(includeStr), "#include <".concat(includeStr, ".h>"));
      this.addSetup("".concat(codeStr), "".concat(codeStr, "();"));
      this.addCode(["proximitySensorRead()", this.ORDER_UNARY_POSTFIX]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Vortex.prototype, "vortex_readSensor", {value: function vortex_readSensor(block, parameter) {
      var sensorField = parameter.SENSOR.code;
      var sensor;
      var code;
      if (this.vortexVersion === "V0.5") {
        sensor = Vortex.getVortexSensorByMenuOld(sensorField);
        switch (sensorField) {
          case "back right":
            code = "analogRead(".concat(sensor, ")*0.571");
            break;
          case "positive front left":
            code = "analogRead(".concat(sensor, ")*0.667");
            break;
          case "back left":
            code = "analogRead(".concat(sensor, ")*0.736");
            break;
          case "front right":
            code = "analogRead(".concat(sensor, ")*0.618");
            break;
          case "front left":
            code = "analogRead(".concat(sensor, ")*0.699");
            break;
          case "positive front right":
            code = "analogRead(".concat(sensor, ")*0.673");
            break;
        }
      } else {
        sensor = Vortex.getVortexSensorByMenu(sensorField);
        switch (sensorField) {
          case "back right":
            code = "analogRead(".concat(sensor, ")*1.205");
            break;
          case "positive front left":
            code = "analogRead(".concat(sensor, ")*0.931");
            break;
          case "back left":
            code = "analogRead(".concat(sensor, ")*1.193");
            break;
          case "front right":
            code = "analogRead(".concat(sensor, ")*1.087");
            break;
          case "front left":
            code = "analogRead(".concat(sensor, ")*1.259");
            break;
          case "positive front right":
            code = "analogRead(".concat(sensor, ")*1.429");
            break;
        }
      }
      this.addCode([code, this.ORDER_UNARY_POSTFIX]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Vortex, "getVortexLevelArr", {value: function getVortexLevelArr(dir) {
      switch (dir) {
        case 'go forward':
          dir = 'FORWARD';
          break;
        case 'back up':
          dir = 'BACKWARDS';
          break;
        case 'turn left':
          dir = 'TURNLEFT';
          break;
        case 'turn right':
          dir = 'TURNRIGHT';
          break;
        default:
          dir = 'FORWARD';
          break;
      }
      return dir;
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Vortex, "getValueByColor", {value: function getValueByColor(color) {
      var value = 1;
      switch (color) {
        case "0x000000":
          value = 0;
          break;
        case "0xFF0000":
          value = 4;
          break;
        case "0x00FF00":
          value = 2;
          break;
        case "0x0000FF":
          value = 1;
          break;
        case "0xFFFF00":
          value = 6;
          break;
        case "0x00FFFF":
          value = 3;
          break;
        case "0xFFFFFF":
          value = 7;
          break;
        case "0xFF00FF":
          value = 5;
          break;
        default:
          value = color;
          break;
      }
      return value;
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Vortex, "getHexStringFromValue", {value: function getHexStringFromValue(value) {
      if (!value) return '';
      var leftStr = [];
      var rightStr = [];
      for (var i = 0; i < 5; i++) {
        var one = value.slice(i * 10, 10 * (i + 1));
        var left = parseInt(one.slice(0, 5).split("").reverse().join(""), 2).toString(16).toUpperCase();
        var right = parseInt(one.slice(5, 10).split("").join(""), 2).toString(16).toUpperCase();
        if (left.length === 1 || right.length === 1) {
          left = "0x0" + left;
          right = "0x0" + right;
        } else {
          left = "0x" + left;
          right = "0x" + right;
        }
        leftStr.push(left);
        rightStr.push(right);
      }
      return leftStr.join(',') + ',' + rightStr.join(',');
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Vortex, "getVortexSensorByMenu", {value: function getVortexSensorByMenu(sensor) {
      var value;
      switch (sensor) {
        case "back right":
          value = "A0";
          break;
        case "positive front left":
          value = "A1";
          break;
        case "back left":
          value = "A2";
          break;
        case "front right":
          value = "A6";
          break;
        case "front left":
          value = "A7";
          break;
        case "positive front right":
          value = "A3";
          break;
        default:
          value = "A0";
          break;
      }
      return value;
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Vortex, "getVortexSensorByMenuOld", {value: function getVortexSensorByMenuOld(sensor) {
      var value;
      switch (sensor) {
        case "back right":
          value = "A7";
          break;
        case "positive front left":
          value = "A2";
          break;
        case "back left":
          value = "A6";
          break;
        case "front right":
          value = "A0";
          break;
        case "front left":
          value = "A3";
          break;
        case "positive front right":
          value = "A1";
          break;
        default:
          value = "A7";
          break;
      }
      return value;
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Vortex, "getValueByAllDirBottom", {value: function getValueByAllDirBottom(dir) {
      var value;
      switch (dir) {
        case "all":
          value = 63;
          break;
        case "right ahead":
          value = 4;
          break;
        case "right astern":
          value = 32;
          break;
        case "front left":
          value = 2;
          break;
        case "front right":
          value = 8;
          break;
        case "left rear":
          value = 1;
          break;
        case "right rear":
          value = 16;
          break;
        default:
          value = 63;
          break;
      }
      return value;
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Vortex, "getValueByAllDirTop", {value: function getValueByAllDirTop(dir) {
      var value;
      switch (dir) {
        case "all":
          value = 63;
          break;
        case "right ahead":
          value = 8;
          break;
        case "right astern":
          value = 1;
          break;
        case "front left":
          value = 16;
          break;
        case "front right":
          value = 4;
          break;
        case "left rear":
          value = 32;
          break;
        case "right rear":
          value = 2;
          break;
        default:
          value = 63;
          break;
      }
      return value;
    }, writable: true, enumerable: false, configurable: true});
export default Vortex;
