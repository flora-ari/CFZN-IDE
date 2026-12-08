// Pinned MindPlus 3826; original function expressions retained. See manifest.json and NOTICE.md.
class SDCARD {}
Object.defineProperty(SDCARD.prototype, "initCS", {value: function initCS(block, parameter) {
      var cspin = parameter.CSPIN.code;
      cspin = this.getPin(cspin);
      this.addInclude("DFRobot_SD", "#include <DFRobot_SD.h>");
      this.addObject("DFRobot_SD", "DFRobot_SD", "sdfile;");
      this.addCode(["sdfile.begin(".concat(cspin, ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SDCARD.prototype, "readFileNLine", {value: function readFileNLine(block, parameter) {
      var file = parameter.FILE.code;
      var line = parameter.LINE.code;
      this.addInclude("DFRobot_SD", "#include <DFRobot_SD.h>");
      this.addObject("DFRobot_SD", "DFRobot_SD", "sdfile;");
      this.addCode(["sdfile.readLine(".concat(file, ", ").concat(line, ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SDCARD.prototype, "readFileAll", {value: function readFileAll(block, parameter) {
      var file = parameter.FILE.code;
      this.addInclude("DFRobot_SD", "#include <DFRobot_SD.h>");
      this.addObject("DFRobot_SD", "DFRobot_SD", "sdfile;");
      this.addCode(["sdfile.readAllText(".concat(file, ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SDCARD.prototype, "writeFile", {value: function writeFile(block, parameter) {
      var file = parameter.FILE.code;
      var msg = parameter.MSG.code;
      var type = parameter.TYPE.code;
      var wrap = parameter.WRAP.code;
      type = type === "APPEND" ? true : false;
      wrap = wrap === "WARP" ? true : false;
      if (parameter.MSG.parType === "content_input") {
        msg = this.formatEscapeCharacter(msg);
        this.pushArray("textArray", "const String textArray[]", "".concat(msg), 1, false, false);
        this.addConstant("textArray", this.getArray("textArray", true).code, true);
        var items = this.getArray("textArray", true).item;
        for (var i = 0; i < items.length; i++) {
          if (msg === items[i]) {
            msg = "textArray[".concat(i, "]");
            break;
          }
        }
      }
      this.addInclude("DFRobot_SD", "#include <DFRobot_SD.h>");
      this.addObject("DFRobot_SD", "DFRobot_SD", "sdfile;");
      this.addCode("sdfile.writeText(".concat(file, ", ").concat(msg, ", ").concat(type, ", ").concat(wrap, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SDCARD.prototype, "deleteFile", {value: function deleteFile(block, parameter) {
      var file = parameter.FILE.code;
      this.addInclude("DFRobot_SD", "#include <DFRobot_SD.h>");
      this.addObject("DFRobot_SD", "DFRobot_SD", "sdfile;");
      this.addCode("sdfile.deleteFile(".concat(file, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SDCARD.prototype, "getFileMsg", {value: function getFileMsg(block, parameter) {
      var file = parameter.FILE.code;
      var info = parameter.INFO.code;
      this.addInclude("DFRobot_SD", "#include <DFRobot_SD.h>");
      this.addObject("DFRobot_SD", "DFRobot_SD", "sdfile;");
      var code = "";
      if (info === "NAME") {
        code = "eNAME";
      } else if (info === "PATH") {
        code = "ePATH";
      } else if (info === "TYPE") {
        code = "eTYPE";
      } else if (info === "LINE") {
        code = "eLINES";
      } else {
        code = "eSIZE";
      }
      this.addCode(["sdfile.getFileInfo(".concat(file, ", sdfile.").concat(code, ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SDCARD.prototype, "lsFile", {value: function lsFile(block, parameter) {
      var baud = parameter.BAUD.code;
      this.addInclude("DFRobot_SD", "#include <DFRobot_SD.h>");
      this.addObject("DFRobot_SD", "DFRobot_SD", "sdfile;");
      this.addCode("sdfile.ls(".concat(baud, ");"));
    }, writable: true, enumerable: false, configurable: true});
export default SDCARD;
