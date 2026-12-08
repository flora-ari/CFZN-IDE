// Pinned MindPlus 3791; original function expressions retained. See manifest.json and NOTICE.md.
class DFR0699 {}
Object.defineProperty(DFR0699.prototype, "init", {value: function init(block, parameter) {
      var addr = parameter.ADDR.code;
      this.addInclude('DFRobot_VoiceRecorder', '#include <DFRobot_VoiceRecorder.h>');
      this.addObject('DFRobot_VoiceRecorder_I2C voicerecorder', "DFRobot_VoiceRecorder_I2C", "voicerecorder(&Wire);");
      this.addCode("while (voicerecorder.begin(".concat(addr, ") != 0);"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0699.prototype, "chooseAudioNum", {value: function chooseAudioNum(block, parameter) {
      var audio = parameter.AUDIO.code;
      this.addCode("voicerecorder.setVoiceNumber(".concat(audio, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0699.prototype, "getAudioNum", {value: function getAudioNum(block, parameter) {
      this.addCode("(voicerecorder.getVoiceNumber())");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0699.prototype, "reRecord", {value: function reRecord(block, parameter) {
      this.addCode("voicerecorder.deleteVoice();");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0699.prototype, "startRecording", {value: function startRecording(block, parameter) {
      this.addCode("voicerecorder.recordvoiceStart();");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0699.prototype, "recordingEnd", {value: function recordingEnd(block, parameter) {
      this.addCode("voicerecorder.recordVoiceEnd();");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0699.prototype, "recordingIsExist", {value: function recordingIsExist(block, parameter) {
      this.addCode("(voicerecorder.getVoiceState()==VOICE_HAVED_AUDIO)");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0699.prototype, "recordingPlay", {value: function recordingPlay(block, parameter) {
      this.addCode("voicerecorder.playVoiceStart();");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0699.prototype, "waitRecordingPlay", {value: function waitRecordingPlay(block, parameter) {
      this.addCode("while(voicerecorder.getNowState()!=VOICE_NONE);");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0699.prototype, "fingerprintSpeechSynthesis", {value: function fingerprintSpeechSynthesis(block, parameter) {
      var value = parameter.VALUE.code;
      var num = parameter.NUM.code;
      this.addCode("voicerecorder.VoiceSynthesis(".concat(value, ",").concat(num, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0699.prototype, "fingerprintSpeechSynthesisMode", {value: function fingerprintSpeechSynthesisMode(block, parameter) {
      var value = parameter.VALUE.code;
      var str = parameter.STR.code;
      var mode = parameter.MODE.code;
      this.addCode("voicerecorder.VoiceSynthesis(".concat(value, ",").concat(str, ",VOICE_").concat(mode, "_MODE);"));
    }, writable: true, enumerable: false, configurable: true});
export default DFR0699;
