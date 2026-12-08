// Pinned MindPlus 3754; original function expressions retained. See manifest.json and NOTICE.md.
class HuskyLens {}
Object.defineProperty(HuskyLens.prototype, "init", {value: function init(block, parameter) {
      this.addInclude('DFRobot_HuskyLens', '#include <DFRobot_HuskyLens.h>');
      this.addObject('DFRobot_HuskyLens', "DFRobot_HuskyLens", "huskylens;");
      var trans = parameter.SETTING.code.trans;
      if (trans === 'I2C') {
        this.addCode("huskylens.beginI2CUntilSuccess();");
      } else {
        if (typeof trans === "undefined") return;
        trans = trans.replace(/\s/g, '_').toLowerCase();
        var rx = parameter.SETTING.code.trans_child[trans].serial_rx;
        var tx = parameter.SETTING.code.trans_child[trans].serial_tx;
        rx = this.getPin(rx);
        tx = this.getPin(tx);
        if (trans === 'software_serial') {
          this.addCode("huskylens.beginSoftwareSerialUntilSuccess(".concat(rx, ", ").concat(tx, ");"));
        } else if (trans === 'hardware_serial') {
          this.addCode("huskylens.beginHardwareSerialUntilSuccess(".concat(rx, ", ").concat(tx, ");"));
        } else if (trans === 'hardware_serial1') {
          this.addCode("huskylens.beginHardwareSerial1UntilSuccess(".concat(rx, ", ").concat(tx, ");"));
        } else if (trans === 'hardware_serial2') {
          this.addCode("huskylens.beginHardwareSerial2UntilSuccess(".concat(rx, ", ").concat(tx, ");"));
        } else {
          this.addCode("huskylens.beginHardwareSerial3UntilSuccess(".concat(rx, ", ").concat(tx, ");"));
        }
      }
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(HuskyLens.prototype, "changeAlgorithm", {value: function changeAlgorithm(block, parameter) {
      this.addInclude('DFRobot_HuskyLens', '#include <DFRobot_HuskyLens.h>');
      this.addObject('DFRobot_HuskyLens', "DFRobot_HuskyLens", "huskylens;");
      var algorithm = parameter.ALGORITHM.code;
      if (algorithm === "faceRecognition") {
        this.addCode("huskylens.writeAlgorithm(ALGORITHM_FACE_RECOGNITION);");
      } else if (algorithm === "objectTracking") {
        this.addCode("huskylens.writeAlgorithm(ALGORITHM_OBJECT_TRACKING);");
      } else if (algorithm === "objectRecognition") {
        this.addCode("huskylens.writeAlgorithm(ALGORITHM_OBJECT_RECOGNITION);");
      } else if (algorithm === "lineTracking") {
        this.addCode("huskylens.writeAlgorithm(ALGORITHM_LINE_TRACKING);");
      } else if (algorithm === "colorRecognition") {
        this.addCode("huskylens.writeAlgorithm(ALGORITHM_COLOR_RECOGNITION);");
      } else if (algorithm === "tagRecognition") {
        this.addCode("huskylens.writeAlgorithm(ALGORITHM_TAG_RECOGNITION);");
      } else if (algorithm === "objectClassification") {
        this.addCode("huskylens.writeAlgorithm(ALGORITHM_OBJECT_CLASSIFICATION);");
      } else if (algorithm === "QRRecognition") {
        this.addCode("huskylens.writeAlgorithm(ALGORITHM_QR_RECOGNITION);");
      } else {
        this.addCode("huskylens.writeAlgorithm(ALGORITHM_BARCODE_RECOGNITION);");
      }
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(HuskyLens.prototype, "requestFirst", {value: function requestFirst(block, parameter) {
      this.addInclude('DFRobot_HuskyLens', '#include <DFRobot_HuskyLens.h>');
      this.addObject('DFRobot_HuskyLens', "DFRobot_HuskyLens", "huskylens;");
      this.addCode("huskylens.request();");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(HuskyLens.prototype, "resultGetIsStudy", {value: function resultGetIsStudy(block, parameter) {
      this.addInclude('DFRobot_HuskyLens', '#include <DFRobot_HuskyLens.h>');
      this.addObject('DFRobot_HuskyLens', "DFRobot_HuskyLens", "huskylens;");
      var id = parameter.IDNUM.code;
      this.addCode(["huskylens.isLearned(".concat(id, ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(HuskyLens.prototype, "resultGetIDIsInPicture", {value: function resultGetIDIsInPicture(block, parameter) {
      this.addInclude('DFRobot_HuskyLens', '#include <DFRobot_HuskyLens.h>');
      this.addObject('DFRobot_HuskyLens', "DFRobot_HuskyLens", "huskylens;");
      var id = parameter.IDNUM.code;
      var boxarrow = parameter.BOXARROW.code;
      if (boxarrow === "box") {
        this.addCode(["huskylens.isAppear(".concat(id, ",HUSKYLENSResultBlock)"), this.ORDER_ATOMIC]);
      } else {
        this.addCode(["huskylens.isAppear(".concat(id, ",HUSKYLENSResultArrow)"), this.ORDER_ATOMIC]);
      }
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(HuskyLens.prototype, "resultGetIDParameter", {value: function resultGetIDParameter(block, parameter) {
      this.addInclude('DFRobot_HuskyLens', '#include <DFRobot_HuskyLens.h>');
      this.addObject('DFRobot_HuskyLens', "DFRobot_HuskyLens", "huskylens;");
      var id = parameter.IDNUM.code;
      var boxarrow = parameter.TYPE.code;
      var parameter2 = parameter.PARAMETER.code;
      if (boxarrow === "box") {
        switch (parameter2) {
          case "x_center":
            this.addCode(["huskylens.readBlockParameter(".concat(id, ").xCenter"), this.ORDER_ATOMIC]);
            break;
          case 'y_center':
            this.addCode(["huskylens.readBlockParameter(".concat(id, ").yCenter"), this.ORDER_ATOMIC]);
            break;
          case "w":
            this.addCode(["huskylens.readBlockParameter(".concat(id, ").width"), this.ORDER_ATOMIC]);
            break;
          case "h":
            this.addCode(["huskylens.readBlockParameter(".concat(id, ").height"), this.ORDER_ATOMIC]);
            break;
        }
      } else {
        switch (parameter2) {
          case "x1":
            this.addCode(["huskylens.readArrowParameter(".concat(id, ").xOrigin"), this.ORDER_ATOMIC]);
            break;
          case 'y1':
            this.addCode(["huskylens.readArrowParameter(".concat(id, ").yOrigin"), this.ORDER_ATOMIC]);
            break;
          case "x2":
            this.addCode(["huskylens.readArrowParameter(".concat(id, ").xTarget"), this.ORDER_ATOMIC]);
            break;
          case "y2":
            this.addCode(["huskylens.readArrowParameter(".concat(id, ").yTarget"), this.ORDER_ATOMIC]);
            break;
        }
      }
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(HuskyLens.prototype, "resultGetStudyedID", {value: function resultGetStudyedID(block, parameter) {
      this.addInclude('DFRobot_HuskyLens', '#include <DFRobot_HuskyLens.h>');
      this.addObject('DFRobot_HuskyLens', "DFRobot_HuskyLens", "huskylens;");
      this.addCode(["huskylens.readLearnedIDCount()", this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(HuskyLens.prototype, "resultGetIsBoxArrowTotal", {value: function resultGetIsBoxArrowTotal(block, parameter) {
      this.addInclude('DFRobot_HuskyLens', '#include <DFRobot_HuskyLens.h>');
      this.addObject('DFRobot_HuskyLens', "DFRobot_HuskyLens", "huskylens;");
      var boxarrow = parameter.BOXARROW.code;
      if (boxarrow === "box") {
        this.addCode(["huskylens.readCount(HUSKYLENSResultBlock)", this.ORDER_ATOMIC]);
      } else {
        this.addCode(["huskylens.readCount(HUSKYLENSResultArrow)", this.ORDER_ATOMIC]);
      }
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(HuskyLens.prototype, "resultGetIDsBoxArrowTotal", {value: function resultGetIDsBoxArrowTotal(block, parameter) {
      this.addInclude('DFRobot_HuskyLens', '#include <DFRobot_HuskyLens.h>');
      this.addObject('DFRobot_HuskyLens', "DFRobot_HuskyLens", "huskylens;");
      var id = parameter.IDNUM.code;
      var boxarrow = parameter.BOXARROW.code;
      if (boxarrow === "box") {
        this.addCode(["huskylens.readCount(".concat(id, ",HUSKYLENSResultBlock)"), this.ORDER_ATOMIC]);
      } else {
        this.addCode(["huskylens.readCount(".concat(id, ",HUSKYLENSResultArrow)"), this.ORDER_ATOMIC]);
      }
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(HuskyLens.prototype, "resultGetIDofWhichParameter", {value: function resultGetIDofWhichParameter(block, parameter) {
      this.addInclude('DFRobot_HuskyLens', '#include <DFRobot_HuskyLens.h>');
      this.addObject('DFRobot_HuskyLens', "DFRobot_HuskyLens", "huskylens;");
      var id = parameter.IDNUM.code;
      var num = parameter.BOXNUM.code;
      var boxarrow = parameter.TYPE.code;
      var parameter2 = parameter.PARAMETER.code;
      if (boxarrow === "box") {
        switch (parameter2) {
          case "x_center":
            this.addCode(["huskylens.readBlockParameter(".concat(id, ",").concat(num, ").xCenter"), this.ORDER_ATOMIC]);
            break;
          case 'y_center':
            this.addCode(["huskylens.readBlockParameter(".concat(id, ",").concat(num, ").yCenter"), this.ORDER_ATOMIC]);
            break;
          case "w":
            this.addCode(["huskylens.readBlockParameter(".concat(id, ",").concat(num, ").width"), this.ORDER_ATOMIC]);
            break;
          case "h":
            this.addCode(["huskylens.readBlockParameter(".concat(id, ",").concat(num, ").height"), this.ORDER_ATOMIC]);
            break;
        }
      } else {
        switch (parameter2) {
          case "x1":
            this.addCode(["huskylens.readArrowParameter(".concat(id, ",").concat(num, ").xOrigin"), this.ORDER_ATOMIC]);
            break;
          case 'y1':
            this.addCode(["huskylens.readArrowParameter(".concat(id, ",").concat(num, ").yOrigin"), this.ORDER_ATOMIC]);
            break;
          case "x2":
            this.addCode(["huskylens.readArrowParameter(".concat(id, ",").concat(num, ").xTarget"), this.ORDER_ATOMIC]);
            break;
          case "y2":
            this.addCode(["huskylens.readArrowParameter(".concat(id, ",").concat(num, ").yTarget"), this.ORDER_ATOMIC]);
            break;
        }
      }
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(HuskyLens.prototype, "resultGetIsInPicture", {value: function resultGetIsInPicture(block, parameter) {
      this.addInclude('DFRobot_HuskyLens', '#include <DFRobot_HuskyLens.h>');
      this.addObject('DFRobot_HuskyLens', "DFRobot_HuskyLens", "huskylens;");
      var boxarrow = parameter.BOXARROW.code;
      if (boxarrow === "box") {
        this.addCode(["huskylens.isAppearDirect(HUSKYLENSResultBlock)", this.ORDER_ATOMIC]);
      } else {
        this.addCode(["huskylens.isAppearDirect(HUSKYLENSResultArrow)", this.ORDER_ATOMIC]);
      }
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(HuskyLens.prototype, "resultGetNearCenter", {value: function resultGetNearCenter(block, parameter) {
      this.addInclude('DFRobot_HuskyLens', '#include <DFRobot_HuskyLens.h>');
      this.addObject('DFRobot_HuskyLens', "DFRobot_HuskyLens", "huskylens;");
      var boxarrow = parameter.TYPE.code;
      var parameter2 = parameter.PARAMETER2.code;
      if (boxarrow === "box") {
        switch (parameter2) {
          case "ID":
            this.addCode(["huskylens.readBlockCenterParameterDirect().ID", this.ORDER_ATOMIC]);
            break;
          case "x_center":
            this.addCode(["huskylens.readBlockCenterParameterDirect().xCenter", this.ORDER_ATOMIC]);
            break;
          case 'y_center':
            this.addCode(["huskylens.readBlockCenterParameterDirect().yCenter", this.ORDER_ATOMIC]);
            break;
          case "w":
            this.addCode(["huskylens.readBlockCenterParameterDirect().width", this.ORDER_ATOMIC]);
            break;
          case "h":
            this.addCode(["huskylens.readBlockCenterParameterDirect().height", this.ORDER_ATOMIC]);
            break;
        }
      } else {
        switch (parameter2) {
          case "ID":
            this.addCode(["huskylens.readArrowCenterParameterDirect().ID", this.ORDER_ATOMIC]);
            break;
          case "x1":
            this.addCode(["huskylens.readArrowCenterParameterDirect().xOrigin", this.ORDER_ATOMIC]);
            break;
          case 'y1':
            this.addCode(["huskylens.readArrowCenterParameterDirect().yOrigin", this.ORDER_ATOMIC]);
            break;
          case "x2":
            this.addCode(["huskylens.readArrowCenterParameterDirect().xTarget", this.ORDER_ATOMIC]);
            break;
          case "y2":
            this.addCode(["huskylens.readArrowCenterParameterDirect().yTarget", this.ORDER_ATOMIC]);
            break;
        }
      }
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(HuskyLens.prototype, "resultGetParameter", {value: function resultGetParameter(block, parameter) {
      this.addInclude('DFRobot_HuskyLens', '#include <DFRobot_HuskyLens.h>');
      this.addObject('DFRobot_HuskyLens', "DFRobot_HuskyLens", "huskylens;");
      var idnum = parameter.IDNUM.code;
      var boxarrow = parameter.TYPE.code;
      var parameter2 = parameter.PARAMETER2.code;
      if (boxarrow === "box") {
        switch (parameter2) {
          case "ID":
            this.addCode(["huskylens.readBlockParameterDirect(".concat(idnum, ").ID"), this.ORDER_ATOMIC]);
            break;
          case "x_center":
            this.addCode(["huskylens.readBlockParameterDirect(".concat(idnum, ").xCenter"), this.ORDER_ATOMIC]);
            break;
          case 'y_center':
            this.addCode(["huskylens.readBlockParameterDirect(".concat(idnum, ").yCenter"), this.ORDER_ATOMIC]);
            break;
          case "w":
            this.addCode(["huskylens.readBlockParameterDirect(".concat(idnum, ").width"), this.ORDER_ATOMIC]);
            break;
          case "h":
            this.addCode(["huskylens.readBlockParameterDirect(".concat(idnum, ").height"), this.ORDER_ATOMIC]);
            break;
        }
      } else {
        switch (parameter2) {
          case "ID":
            this.addCode(["huskylens.readArrowParameterDirect(".concat(idnum, ").ID"), this.ORDER_ATOMIC]);
            break;
          case "x1":
            this.addCode(["huskylens.readArrowParameterDirect(".concat(idnum, ").xOrigin"), this.ORDER_ATOMIC]);
            break;
          case 'y1':
            this.addCode(["huskylens.readArrowParameterDirect(".concat(idnum, ").yOrigin"), this.ORDER_ATOMIC]);
            break;
          case "x2":
            this.addCode(["huskylens.readArrowParameterDirect(".concat(idnum, ").xTarget"), this.ORDER_ATOMIC]);
            break;
          case "y2":
            this.addCode(["huskylens.readArrowParameterDirect(".concat(idnum, ").yTarget"), this.ORDER_ATOMIC]);
            break;
        }
      }
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(HuskyLens.prototype, "learnOnce", {value: function learnOnce(block, parameter) {
      var id = parameter.ID.code;
      this.addInclude('DFRobot_HuskyLens', '#include <DFRobot_HuskyLens.h>');
      this.addObject('DFRobot_HuskyLens', "DFRobot_HuskyLens", "huskylens;");
      this.addCode("huskylens.learnOnece(".concat(id, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(HuskyLens.prototype, "clearLearn", {value: function clearLearn(block, parameter) {
      this.addInclude('DFRobot_HuskyLens', '#include <DFRobot_HuskyLens.h>');
      this.addObject('DFRobot_HuskyLens', "DFRobot_HuskyLens", "huskylens;");
      this.addCode("huskylens.forgetLearn();");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(HuskyLens.prototype, "setIDname", {value: function setIDname(block, parameter) {
      var name = parameter.NAME.code;
      var id = parameter.ID.code;
      this.addInclude('DFRobot_HuskyLens', '#include <DFRobot_HuskyLens.h>');
      this.addObject('DFRobot_HuskyLens', "DFRobot_HuskyLens", "huskylens;");
      this.addCode("huskylens.writeName(String(".concat(name, "), ").concat(id, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(HuskyLens.prototype, "writeOSD", {value: function writeOSD(block, parameter) {
      var name = parameter.NAME.code;
      var x = parameter.X.code;
      var y = parameter.Y.code;
      this.addInclude('DFRobot_HuskyLens', '#include <DFRobot_HuskyLens.h>');
      this.addObject('DFRobot_HuskyLens', "DFRobot_HuskyLens", "huskylens;");
      this.addCode("huskylens.writeOSD(String(".concat(name, "), ").concat(x, ", ").concat(y, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(HuskyLens.prototype, "clearOSD", {value: function clearOSD(block, parameter) {
      this.addInclude('DFRobot_HuskyLens', '#include <DFRobot_HuskyLens.h>');
      this.addObject('DFRobot_HuskyLens', "DFRobot_HuskyLens", "huskylens;");
      this.addCode("huskylens.clearOSD();");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(HuskyLens.prototype, "TakeScreenshot", {value: function TakeScreenshot(block, parameter) {
      var type = parameter.TYPE.code;
      this.addInclude('DFRobot_HuskyLens', '#include <DFRobot_HuskyLens.h>');
      this.addObject('DFRobot_HuskyLens', "DFRobot_HuskyLens", "huskylens;");
      if (type === 'Take a picture') {
        this.addCode("huskylens.takePhotoToSDCard();");
      } else {
        this.addCode("huskylens.screenshotToSDCard();");
      }
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(HuskyLens.prototype, "loadAndSaveModel", {value: function loadAndSaveModel(block, parameter) {
      var type = parameter.TYPE.code;
      var index = parameter.INDEX.code;
      this.addInclude('DFRobot_HuskyLens', '#include <DFRobot_HuskyLens.h>');
      this.addObject('DFRobot_HuskyLens', "DFRobot_HuskyLens", "huskylens;");
      if (type === 'save') {
        this.addCode("huskylens.saveModelToTFCard(".concat(index, ");"));
      } else {
        this.addCode("huskylens.loadModelFromTFCard(".concat(index, ");"));
      }
    }, writable: true, enumerable: false, configurable: true});
export default HuskyLens;
