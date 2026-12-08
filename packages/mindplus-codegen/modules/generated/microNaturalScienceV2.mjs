// Pinned MindPlus 3686; original function expressions retained. See manifest.json and NOTICE.md.
class MicroNaturalScience {}
Object.defineProperty(MicroNaturalScience.prototype, "requestData", {value: function requestData(block, parameter) {
      this.addInclude('DFRobot_MicroNaturalV2', '#include <DFRobot_MicroNaturalV2.h>');
      this.addObject('ns', "DFRobot_MicroNaturalV2", "ns;");
      this.addCode("ns.request();");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MicroNaturalScience.prototype, "readUltravioletLight", {value: function readUltravioletLight(block, parameter) {
      this.addInclude('DFRobot_MicroNaturalV2', '#include <DFRobot_MicroNaturalV2.h>');
      this.addObject('ns', "DFRobot_MicroNaturalV2", "ns;");
      this.addCode("ns.readUltraviolet()");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MicroNaturalScience.prototype, "readSoilValue", {value: function readSoilValue(block, parameter) {
      var pin = parameter.PIN.code.replace(/[^0-9]/ig, "");
      this.addCode(["analogRead(".concat(pin, ")"), this.ORDER_UNARY_POSTFIX]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MicroNaturalScience.prototype, "readNaturalLight", {value: function readNaturalLight(block, parameter) {
      this.addInclude('DFRobot_MicroNaturalV2', '#include <DFRobot_MicroNaturalV2.h>');
      this.addObject('ns', "DFRobot_MicroNaturalV2", "ns;");
      this.addCode("ns.readNaturalLight()");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MicroNaturalScience.prototype, "readSoundIntensity", {value: function readSoundIntensity(block, parameter) {
      this.addInclude('DFRobot_MicroNaturalV2', '#include <DFRobot_MicroNaturalV2.h>');
      this.addObject('ns', "DFRobot_MicroNaturalV2", "ns;");
      this.addCode("ns.readSound()");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MicroNaturalScience.prototype, "readWaterTemperature", {value: function readWaterTemperature(block, parameter) {
      this.addInclude('DFRobot_MicroNaturalV2', '#include <DFRobot_MicroNaturalV2.h>');
      this.addObject('ns', "DFRobot_MicroNaturalV2", "ns;");
      this.addCode("ns.readWaterTemp()");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MicroNaturalScience.prototype, "readBme280", {value: function readBme280(block, parameter) {
      var temp = parameter.TYPE.code;
      this.addInclude('DFRobot_MicroNaturalV2', '#include <DFRobot_MicroNaturalV2.h>');
      this.addObject('ns', "DFRobot_MicroNaturalV2", "ns;");
      this.addCode("ns.readBME280(ns.".concat(temp, ")"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MicroNaturalScience.prototype, "readTDS", {value: function readTDS(block, parameter) {
      this.addInclude('DFRobot_MicroNaturalV2', '#include <DFRobot_MicroNaturalV2.h>');
      this.addObject('ns', "DFRobot_MicroNaturalV2", "ns;");
      this.addCode("ns.readTDS()");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MicroNaturalScience.prototype, "readCO2TVOC", {value: function readCO2TVOC(block, parameter) {
      var temp = parameter.TYPE.code;
      this.addInclude('DFRobot_MicroNaturalV2', '#include <DFRobot_MicroNaturalV2.h>');
      this.addObject('ns', "DFRobot_MicroNaturalV2", "ns;");
      this.addCode("ns.readTVOC(ns.".concat(temp, ")"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MicroNaturalScience.prototype, "setBme280", {value: function setBme280(block, parameter) {
      var temp = parameter.NUM.code;
      this.addInclude('DFRobot_MicroNaturalV2', '#include <DFRobot_MicroNaturalV2.h>');
      this.addObject('ns', "DFRobot_MicroNaturalV2", "ns;");
      this.addCode("ns.setBaseline(".concat(temp, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MicroNaturalScience.prototype, "setTDSK", {value: function setTDSK(block, parameter) {
      var temp = parameter.NUM.code;
      this.addInclude('DFRobot_MicroNaturalV2', '#include <DFRobot_MicroNaturalV2.h>');
      this.addObject('ns', "DFRobot_MicroNaturalV2", "ns;");
      this.addCode("ns.setTDS(".concat(temp, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MicroNaturalScience.prototype, "OLEDShowString", {value: function OLEDShowString(block, parameter) {
      var num1 = parameter.NUM1.code;
      var num2 = parameter.NUM2.code;
      var num3 = parameter.NUM3.code;
      var str = parameter.STR.code;
      this.addInclude('DFRobot_MicroNaturalV2', '#include <DFRobot_MicroNaturalV2.h>');
      this.addObject('ns', "DFRobot_MicroNaturalV2", "ns;");
      this.addSetup("ns.begin", 'ns.OLEDBegin();');
      this.addCode("ns.setOLEDShowString(".concat(num1, ", ").concat(num2, ", ").concat(num3, ", ").concat(str, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MicroNaturalScience.prototype, "OLEDClearXY", {value: function OLEDClearXY(block, parameter) {
      var num1 = parameter.NUM1.code;
      var num2 = parameter.NUM2.code;
      var num3 = parameter.NUM3.code;
      this.addInclude('DFRobot_MicroNaturalV2', '#include <DFRobot_MicroNaturalV2.h>');
      this.addObject('ns', "DFRobot_MicroNaturalV2", "ns;");
      this.addCode("ns.clearOLED(".concat(num1, ", ").concat(num2, ", ").concat(num3, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MicroNaturalScience.prototype, "OLEDClear", {value: function OLEDClear(block, parameter) {
      var num3 = parameter.NUM3.code;
      this.addInclude('DFRobot_MicroNaturalV2', '#include <DFRobot_MicroNaturalV2.h>');
      this.addObject('ns', "DFRobot_MicroNaturalV2", "ns;");
      this.addCode("ns.clearOLEDRow(".concat(num3, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MicroNaturalScience.prototype, "MotorRun", {value: function MotorRun(block, parameter) {
      var dir = parameter.DIR.code;
      var speed = parameter.SPEED.code;
      this.addInclude('DFRobot_MicroNaturalV2', '#include <DFRobot_MicroNaturalV2.h>');
      this.addObject('ns', "DFRobot_MicroNaturalV2", "ns;");
      this.addCode("ns.mototRun(ns.".concat(dir, ", ").concat(speed, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MicroNaturalScience.prototype, "MotorStop", {value: function MotorStop(block, parameter) {
      this.addInclude('DFRobot_MicroNaturalV2', '#include <DFRobot_MicroNaturalV2.h>');
      this.addObject('ns', "DFRobot_MicroNaturalV2", "ns;");
      this.addCode("ns.mototStop();");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MicroNaturalScience.prototype, "RGBSetBackground", {value: function RGBSetBackground(block, parameter) {
      var num = parameter.NUM.code;
      this.addInclude('DFRobot_MicroNaturalV2', '#include <DFRobot_MicroNaturalV2.h>');
      this.addObject('ns', "DFRobot_MicroNaturalV2", "ns;");
      this.addSetup("ns.begin", 'ns.begin(15, 4, 255);');
      this.addCode("ns.setBrightness(".concat(num, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MicroNaturalScience.prototype, "RGBShowColorFromWith", {value: function RGBShowColorFromWith(block, parameter) {
      var color = parameter.COLOR.code;
      this.addInclude('DFRobot_MicroNaturalV2', '#include <DFRobot_MicroNaturalV2.h>');
      this.addObject('ns', "DFRobot_MicroNaturalV2", "ns;");
      this.addSetup("ns.begin", 'ns.begin(15, 4, 255);');
      this.addCode("ns.setRangeColor(0, 3, ".concat(color, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MicroNaturalScience.prototype, "RGBShowMulticolor", {value: function RGBShowMulticolor(block, parameter) {
      var num1 = parameter.NUM1.code;
      var num2 = parameter.NUM2.code;
      this.addInclude('DFRobot_MicroNaturalV2', '#include <DFRobot_MicroNaturalV2.h>');
      this.addObject('ns', "DFRobot_MicroNaturalV2", "ns;");
      this.addSetup("ns.begin", 'ns.begin(15, 4, 255);');
      this.addCode("ns.showRainbow(0, 3, ".concat(num1, ", ").concat(num2, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MicroNaturalScience.prototype, "RGBShowNumColorFromWith", {value: function RGBShowNumColorFromWith(block, parameter) {
      var num = parameter.NUM.code;
      var color = parameter.COLOR.code;
      // let index = (num << 8) | num;
      this.addInclude('DFRobot_MicroNaturalV2', '#include <DFRobot_MicroNaturalV2.h>');
      this.addObject('ns', "DFRobot_MicroNaturalV2", "ns;");
      this.addSetup("ns.begin", 'ns.begin(15, 4, 255);');
      if (num === 1 || num === 2 || num === 3 || num === 4) {
        num = num - 1 << 8 | num - 1;
        this.addCode("ns.setColor(".concat(num, ", ").concat(color, ");"));
      } else {
        this.addCode("ns.setColor(".concat(num, ", ").concat(color, ");"));
      }
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MicroNaturalScience.prototype, "RGBRange", {value: function RGBRange(block, parameter) {
      var num1 = parameter.NUM1.code;
      var num2 = parameter.NUM2.code;
      this.addInclude('DFRobot_MicroNaturalV2', '#include <DFRobot_MicroNaturalV2.h>');
      this.addObject('ns', "DFRobot_MicroNaturalV2", "ns;");
      this.addSetup("ns.begin", 'ns.begin(15, 4, 255);');
      this.addCode("ns.RGBRange(".concat(num1, ", ").concat(num2, ")"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MicroNaturalScience.prototype, "ws2812_rgbColor", {value: function ws2812_rgbColor(block, parameter) {
      var red = parameter.RED.code;
      var green = parameter.GREEN.code;
      var blue = parameter.BLUE.code;
      var func = ['uint32_t rgbToColor(uint8_t r, uint8_t g, uint8_t b)', '{', '  return (uint32_t)((((uint32_t)r<<16) | ((uint32_t)g<<8)) | (uint32_t)b);', '}'];
      this.addFunction("rgbToColor", "uint32_t", "rgbToColor", "uint8_t r, uint8_t g, uint8_t b", func);
      this.addCode(["rgbToColor(round(".concat(red, "), round(").concat(green, "), round(").concat(blue, "))"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MicroNaturalScience.prototype, "RGBclear", {value: function RGBclear(block, parameter) {
      this.addInclude('DFRobot_MicroNaturalV2', '#include <DFRobot_MicroNaturalV2.h>');
      this.addObject('ns', "DFRobot_MicroNaturalV2", "ns;");
      this.addSetup("ns.begin", 'ns.begin(15, 4, 255);');
      this.addCode("ns.clear();");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MicroNaturalScience.prototype, "WIFIConnect", {value: function WIFIConnect(block, parameter) {
      var ssid = parameter.SSID.code;
      var password = parameter.PASSWORD.code;
      this.addInclude('DFRobot_MicroNaturalV2', '#include <DFRobot_MicroNaturalV2.h>');
      this.addObject('ns', "DFRobot_MicroNaturalV2", "ns;");
      this.addCode("ns.IoTWIFI(".concat(ssid, ", ").concat(password, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MicroNaturalScience.prototype, "initMqtt", {value: function initMqtt(block, parameter) {
      this.addInclude('DFRobot_MicroNaturalV2', '#include <DFRobot_MicroNaturalV2.h>');
      this.addObject('ns', "DFRobot_MicroNaturalV2", "ns;");
      var platform = parameter.SETTING.code.platform;
      if (platform === "easy iot") {
        var server = parameter.SETTING.code.platform_child.easy_iot.Server;
        var username = parameter.SETTING.code.platform_child.easy_iot.Username;
        var password = parameter.SETTING.code.platform_child.easy_iot.Password;
        var topic = parameter.SETTING.code.platform_child.easy_iot.topic;
        this.addCode("ns.microIoT_MQTT(\"".concat(username, "\", \"").concat(password, "\", \"").concat(topic, "\", ns.").concat(server, ");"));
      } else if (platform === "siot") {
        var _username = parameter.SETTING.code.platform_child.siot.User;
        var _password = parameter.SETTING.code.platform_child.siot.Password;
        var _topic = parameter.SETTING.code.platform_child.siot.topic;
        var serverIp = parameter.SETTING.code.platform_child.siot.ServerIp;
        this.addCode("ns.microIoT_MQTT(\"".concat(_username, "\", \"").concat(_password, "\", \"").concat(_topic, "\", ns.").concat(platform, ", \"").concat(serverIp, "\");"));
      }
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MicroNaturalScience.prototype, "V2_sendmsgToCloudPlatform", {value: function V2_sendmsgToCloudPlatform(block, parameter) {
      var topic = parameter.TOPIC.code;
      var msg = parameter.MSG.code;
      this.addInclude('DFRobot_MicroNaturalV2', '#include <DFRobot_MicroNaturalV2.h>');
      this.addObject('ns', "DFRobot_MicroNaturalV2", "ns;");
      this.addCode("ns.microIoT_SendMessage(".concat(msg, ", ns.").concat(topic, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MicroNaturalScience.prototype, "V2_addToCloudPlatform", {value: function V2_addToCloudPlatform(block, parameter) {
      var topic = parameter.TOPIC.code;
      var topicId = parameter.MSG.code;
      this.addInclude('DFRobot_MicroNaturalV2', '#include <DFRobot_MicroNaturalV2.h>');
      this.addObject('ns', "DFRobot_MicroNaturalV2", "ns;");
      this.addCode("ns.microIoT_add_topic(ns.".concat(topic, ", ").concat(topicId, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MicroNaturalScience.prototype, "whenReceivedData", {value: function whenReceivedData(block, parameter) {
      var topic = parameter.TOPIC.code.replace(/[^0-9]/ig, "");
      var name = "MqttEventT" + topic;
      var buf = this.getArray("msgHandles", true);
      for (var index = 0; index < 5; index++) {
        if (Number(topic) === index) {
          buf.item[index] = name;
        } else if (!buf.item[index]) {
          buf.item[index] = "NULL";
        }
      }
      this.pushArray("msgHandles", "const MsgHandleCb msgHandles[5]", buf.item, 5, true, true);
      this.addConstant("msgHandles", this.getArray("msgHandles", false).code, true);
      this.addEvent(block.id, "void", name, "String& message", true);
      this.addSetupMainTop("ns.registerMqttHandle", "ns.registerMqttHandle(msgHandles);", true);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MicroNaturalScience.prototype, "argument_reporter_string_numberaaa_eventHeadInner_", {value: function argument_reporter_string_numberaaa_eventHeadInner_(block, parameter) {
      this.addCode(["message", this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MicroNaturalScience.prototype, "IFTTTConnect", {value: function IFTTTConnect(block, parameter) {
      var event = parameter.EVENT.code;
      var key = parameter.PASSWORD.code;
      this.addInclude('DFRobot_MicroNaturalV2', '#include <DFRobot_MicroNaturalV2.h>');
      this.addObject('ns', "DFRobot_MicroNaturalV2", "ns;");
      this.addCode("ns.microIoT_http_IFTTT(".concat(event, ", ").concat(key, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MicroNaturalScience.prototype, "IFTTTSend", {value: function IFTTTSend(block, parameter) {
      var val1 = parameter.VAL1.code;
      var val2 = parameter.VAL2.code;
      var val3 = parameter.VAL3.code;
      this.addInclude('DFRobot_MicroNaturalV2', '#include <DFRobot_MicroNaturalV2.h>');
      this.addObject('ns', "DFRobot_MicroNaturalV2", "ns;");
      this.addCode("ns.microIoT_http_post(".concat(val1, ", ").concat(val2, ", ").concat(val3, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MicroNaturalScience.prototype, "ThingSpeakConfigure", {value: function ThingSpeakConfigure(block, parameter) {
      var key = parameter.SSID.code;
      this.addInclude('DFRobot_MicroNaturalV2', '#include <DFRobot_MicroNaturalV2.h>');
      this.addObject('ns', "DFRobot_MicroNaturalV2", "ns;");
      this.addCode("ns.microIoT_ThingSpeak_configura(".concat(key, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MicroNaturalScience.prototype, "ThingSpeakSend", {value: function ThingSpeakSend(block, parameter) {
      var val1 = parameter.VALUE1.code;
      var val2 = parameter.VALUE2.code;
      var val3 = parameter.VALUE3.code;
      var val4 = parameter.VALUE4.code;
      var val5 = parameter.VALUE5.code;
      var val6 = parameter.VALUE6.code;
      var val7 = parameter.VALUE7.code;
      var val8 = parameter.VALUE8.code;
      this.addInclude('DFRobot_MicroNaturalV2', '#include <DFRobot_MicroNaturalV2.h>');
      this.addObject('ns', "DFRobot_MicroNaturalV2", "ns;");
      this.addCode("ns.microIoT_http_TK_GET(".concat(val1, ",").concat(val2, ",").concat(val3, ",").concat(val4, ",").concat(val5, ",").concat(val6, ",").concat(val7, ",").concat(val8, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MicroNaturalScience.prototype, "ThingSpeakPrepareSend", {value: function ThingSpeakPrepareSend(block, parameter) {
      var val1 = parameter.VALUE1.code;
      var val2 = parameter.VALUE2.code;
      this.addInclude('DFRobot_MicroNaturalV2', '#include <DFRobot_MicroNaturalV2.h>');
      this.addObject('ns', "DFRobot_MicroNaturalV2", "ns;");
      this.addCode("ns.microIoT_http_Prep(".concat(val1, ",").concat(val2, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MicroNaturalScience.prototype, "ThingSpeakRealSend", {value: function ThingSpeakRealSend(block, parameter) {
      this.addInclude('DFRobot_MicroNaturalV2', '#include <DFRobot_MicroNaturalV2.h>');
      this.addObject('ns', "DFRobot_MicroNaturalV2", "ns;");
      this.addCode("ns.microIoT_http_send();");
    }, writable: true, enumerable: false, configurable: true});
export default MicroNaturalScience;
