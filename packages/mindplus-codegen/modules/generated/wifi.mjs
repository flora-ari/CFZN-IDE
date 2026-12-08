// Pinned MindPlus 3831; original function expressions retained. See manifest.json and NOTICE.md.
class Wifi {}
Object.defineProperty(Wifi.prototype, "wifiConnectByPwd", {value: function wifiConnectByPwd(block, parameter) {
      var account = parameter.ACCOUNT.code;
      var password = parameter.PASSWORD.code;
      var type_account = parameter.ACCOUNT.parType;
      var type_password = parameter.PASSWORD.parType;
      // if (!this.checkWifiPwdIsLegal(password)) {
      // 	this.addErrorPrompt({
      // 		id: "gui.wifi.pwdNotLegal",
      // 		description: "Label for main header err prompt",
      // 		default: "#Error: The password is in the wrong format. The wifi password must be 8-20 digits or numbers"
      // 	});
      // }

      if (this.board === "esp8266") {
        this.addInclude('DFRobot_Esp8266WIFI', '#include <DFRobot_Esp8266WIFI.h>');
        this.addObject('mywifi', 'DFRobot_Esp8266WIFI', 'mywifi;');
        this.addCode("mywifi.wifiConnect(".concat(account, ", ").concat(password, ");"));
      } else {
        this.addInclude('DFRobot_Iot', '#include <DFRobot_Iot.h>');
        this.addObject('myIot', 'DFRobot_Iot', 'myIot;');
        this.addCode("myIot.wifiConnect(".concat(account, ", ").concat(password, ");"));
      }
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Wifi.prototype, "wifiConnected", {value: function wifiConnected(block, parameter) {
      if (this.board === "esp8266") {
        this.addInclude('DFRobot_Esp8266WIFI', '#include <DFRobot_Esp8266WIFI.h>');
        this.addObject('mywifi', 'DFRobot_Esp8266WIFI', 'mywifi;');
        this.addCode(["mywifi.wifiStatus()", this.ORDER_ATOMIC]);
      } else {
        this.addInclude('DFRobot_Iot', '#include <DFRobot_Iot.h>');
        this.addObject('myIot', 'DFRobot_Iot', 'myIot;');
        this.addCode(["myIot.wifiStatus()", this.ORDER_ATOMIC]);
      }
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Wifi.prototype, "wifiDisConnected", {value: function wifiDisConnected(block, parameter) {
      if (this.board === "esp8266") {
        this.addInclude('DFRobot_Esp8266WIFI', '#include <DFRobot_Esp8266WIFI.h>');
        this.addObject('mywifi', 'DFRobot_Esp8266WIFI', 'mywifi;');
        this.addCode("mywifi.wifiDisconnect();");
      } else {
        this.addInclude('DFRobot_Iot', '#include <DFRobot_Iot.h>');
        this.addObject('myIot', 'DFRobot_Iot', 'myIot;');
        this.addCode("myIot.wifiDisconnect();");
      }
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Wifi.prototype, "wifiGetLocalIP", {value: function wifiGetLocalIP(block, parameter) {
      var configurationType = parameter.CONFIGURATION.code;
      if (this.board === "esp8266") {
        this.addInclude('DFRobot_Esp8266WIFI', '#include <DFRobot_Esp8266WIFI.h>');
        this.addObject('mywifi', 'DFRobot_Esp8266WIFI', 'mywifi;');
        this.addCode(["mywifi.".concat(configurationType, "()"), this.ORDER_ATOMIC]);
      } else {
        this.addInclude('DFRobot_Iot', '#include <DFRobot_Iot.h>');
        this.addObject('myIot', 'DFRobot_Iot', 'myIot;');
        this.addCode(["myIot.".concat(configurationType, "()"), this.ORDER_ATOMIC]);
      }
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Wifi.prototype, "wifiSetSoftAP", {value: function wifiSetSoftAP(block, parameter) {
      var account = parameter.ACCOUNT2.code;
      var password = parameter.PASSWORD2.code;
      // if (!this.checkWifiPwdIsLegal(password)) {
      // 	this.addErrorPrompt({
      // 		id: "gui.wifi.pwdNotLegal",
      // 		description: "Label for main header err prompt",
      // 		default: "#Error: The password is in the wrong format. The wifi password must be 8-20 digits or numbers"
      // 	});
      // }
      if (this.board === "esp8266") {
        this.addInclude('DFRobot_Esp8266WIFI', '#include <DFRobot_Esp8266WIFI.h>');
        this.addObject('mywifi', 'DFRobot_Esp8266WIFI', 'mywifi;');
        this.addCode("mywifi.setSoftAP(".concat(account, ", ").concat(password, ");"));
      } else {
        this.addInclude('DFRobot_Iot', '#include <DFRobot_Iot.h>');
        this.addObject('myIot', 'DFRobot_Iot', 'myIot;');
        this.addCode("myIot.setSoftAP(".concat(account, ", ").concat(password, ");"));
      }
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Wifi.prototype, "wifiGetSoftAPIP", {value: function wifiGetSoftAPIP(block, parameter) {
      if (this.board === "esp8266") {
        this.addInclude('DFRobot_Esp8266WIFI', '#include <DFRobot_Esp8266WIFI.h>');
        this.addObject('mywifi', 'DFRobot_Esp8266WIFI', 'mywifi;');
        this.addCode(["mywifi.getWiFiSoftIP()", this.ORDER_ATOMIC]);
      } else {
        this.addInclude('DFRobot_Iot', '#include <DFRobot_Iot.h>');
        this.addObject('myIot', 'DFRobot_Iot', 'myIot;');
        this.addCode(["myIot.getWiFiSoftIP()", this.ORDER_ATOMIC]);
      }
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Wifi.prototype, "whenDebugInfo", {value: function whenDebugInfo(block, parameter) {
      if (this.board === "esp8266") {
        this.addInclude('DFRobot_Esp8266WIFI', '#include <DFRobot_Esp8266WIFI.h>');
        this.addObject('mywifi', 'DFRobot_Esp8266WIFI', 'mywifi;');
        this.addEvent("iotDebugEvent", "void", "iotDebugEvent", "String& debugMessage, int32_t errorCode", true);
        this.addSetupMainTop(block.id, "mywifi.setIotDebugCallback(iotDebugEvent);", true);
      } else {
        this.addInclude('DFRobot_Iot', '#include <DFRobot_Iot.h>');
        this.addObject('myIot', 'DFRobot_Iot', 'myIot;');
        this.addEvent("iotDebugEvent", "void", "iotDebugEvent", "String& debugMessage, int32_t errorCode", true);
        this.addSetupMainTop(block.id, "myIot.setIotDebugCallback(iotDebugEvent);", true);
      }
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Wifi.prototype, "wifi_whenDebugInfoDebug_eventHeadInner_", {value: function wifi_whenDebugInfoDebug_eventHeadInner_(block, parameter) {
      this.addCode(["debugMessage", this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Wifi.prototype, "wifi_whenDebugInfoError_eventHeadInner_", {value: function wifi_whenDebugInfoError_eventHeadInner_(block, parameter) {
      this.addCode(["errorCode", this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default Wifi;
