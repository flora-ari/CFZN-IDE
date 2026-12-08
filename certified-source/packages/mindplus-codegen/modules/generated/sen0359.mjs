// Pinned MindPlus 3771; original function expressions retained. See manifest.json and NOTICE.md.
class SEN0359 {}
Object.defineProperty(SEN0359.prototype, "fingerprintInit", {value: function fingerprintInit(block, parameter) {
      this.addInclude('DFRobot_ID809', '#include <DFRobot_ID809.h>');
      this.addObject('ID809fingerprint', 'DFRobot_ID809_IIC', "ID809fingerprint(&Wire,0x1f);");
      this.addSetup("ID809fingerprint.begin", "ID809fingerprint.begin();");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0359.prototype, "fingerprintSuccess", {value: function fingerprintSuccess(block, parameter) {
      this.addCode("while(ID809fingerprint.isConnected() == false){delay(1000);};");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0359.prototype, "fingerprintSetLED", {value: function fingerprintSetLED(block, parameter) {
      var color = parameter.COLOR.code;
      var mode = parameter.MODE.code;
      var times = parameter.TIMES.code;
      this.addCode("ID809fingerprint.ctrlLED(ID809fingerprint.e".concat(mode, ",ID809fingerprint.eLED").concat(color, ",").concat(times, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0359.prototype, "fingerTouch", {value: function fingerTouch(block, parameter) {
      this.addCode("(ID809fingerprint.detectFinger())");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0359.prototype, "fingerprintCollection", {value: function fingerprintCollection(block, parameter) {
      var time = parameter.TIME.code;
      this.addCode("ID809fingerprint.collectionFingerprint(".concat(time, ") != ERR_ID809"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0359.prototype, "fingerprintMatch", {value: function fingerprintMatch(block, parameter) {
      this.addCode("(ID809fingerprint.search())");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0359.prototype, "fingerprintMatchID", {value: function fingerprintMatchID(block, parameter) {
      var id = parameter.ID.code;
      this.addCode("(ID809fingerprint.verify(".concat(id, "))"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0359.prototype, "getFingerprintID", {value: function getFingerprintID(block, parameter) {
      this.addCode("(ID809fingerprint.getEmptyID())");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0359.prototype, "fingerprintIDRegistrable", {value: function fingerprintIDRegistrable(block, parameter) {
      var id = parameter.ID.code;
      this.addCode("(ID809fingerprint.getStatusID(".concat(id, "))"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0359.prototype, "getRegisterNum", {value: function getRegisterNum(block, parameter) {
      this.addCode("(ID809fingerprint.getEnrollCount())");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0359.prototype, "saveID", {value: function saveID(block, parameter) {
      var id = parameter.ID.code;
      this.addCode("ID809fingerprint.storeFingerprint(".concat(id, ") != ERR_ID809"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0359.prototype, "deleteID", {value: function deleteID(block, parameter) {
      var id = parameter.ID.code;
      this.addCode("ID809fingerprint.delFingerprint(".concat(id, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(SEN0359.prototype, "deleteIDAll", {value: function deleteIDAll(block, parameter) {
      this.addCode("ID809fingerprint.delFingerprint(DELALL);");
    }, writable: true, enumerable: false, configurable: true});
export default SEN0359;
