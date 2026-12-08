// Pinned MindPlus 3755; original function expressions retained. See manifest.json and NOTICE.md.
class DFR0715 {}
Object.defineProperty(DFR0715.prototype, "ASRInit", {value: function ASRInit(block, parameter) {
      var asrmode = parameter.MODE.code;
      var phonemode = parameter.PHONEMODE.code;
      this.addInclude('DFRobot_ASR', '#include <DFRobot_ASR_M.h>');
      this.addObject('DFRobot_ASR asr', "DFRobot_ASR", "asr;");
      this.addSetup('asr.begin', "", true);
      this.addCode("asr.begin(".concat(asrmode, ", ").concat(phonemode, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0715.prototype, "addKeywords", {value: function addKeywords(block, parameter) {
      var keyword = parameter.KEYWORD.code;
      var number = parameter.NUMBER.code;
      this.addInclude('DFRobot_ASR', '#include <DFRobot_ASR_M.h>');
      this.addObject('DFRobot_ASR asr', "DFRobot_ASR", "asr;");
      this.addSetup("addCommand_".concat(keyword), "", true);
      this.addCode("asr.addCommand(".concat(keyword, ", ").concat(number, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0715.prototype, "beginToIdentify", {value: function beginToIdentify(block, parameter) {
      this.addInclude('DFRobot_ASR', '#include <DFRobot_ASR_M.h>');
      this.addObject('DFRobot_ASR asr', "DFRobot_ASR", "asr;");
      // this.addSetup("asr.start", `asr.start();`);
      this.addSetup('asr.start', "", true);
      this.addCode("asr.start();");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0715.prototype, "recognitionOfASpeech", {value: function recognitionOfASpeech(block, parameter) {
      this.addInclude('DFRobot_ASR', '#include <DFRobot_ASR_M.h>');
      this.addObject('DFRobot_ASR asr', "DFRobot_ASR", "asr;");
      this.addCode("asr.read()");
    }, writable: true, enumerable: false, configurable: true});
export default DFR0715;
