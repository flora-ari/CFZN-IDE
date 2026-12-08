// Pinned MindPlus 608; original function expressions retained. See manifest.json and NOTICE.md.
class Obloq {}
Object.defineProperty(Obloq.prototype, "whenDebugInfo", {value: function whenDebugInfo(block, parameter) {
      this.addEvent("obloqDebugEvent", "void", "obloqDebugEvent", "const char *debugMessage, int8_t errorCode", true);
      this.addSetupMainTop(block.id, "olq.registerDebugHandle(obloqDebugEvent);", true);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Obloq.prototype, "whenDebugInfoArgumentDebug_eventHeadInner_", {value: function whenDebugInfoArgumentDebug_eventHeadInner_(block, parameter) {
      this.addCode(["String(debugMessage)", this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Obloq.prototype, "whenDebugInfoArgumentError_eventHeadInner_", {value: function whenDebugInfoArgumentError_eventHeadInner_(block, parameter) {
      this.addCode(["errorCode", this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Obloq.prototype, "whenReceivedData", {value: function whenReceivedData(block, parameter) {
      var topic = parameter.TOPIC.code.replace(/[^0-9]/ig, "");
      var name = "obloqMqttEventT" + topic;
      var buf = this.getArray("msgHandles", true);
      for (var index = 0; index < 5; index++) {
        if (Number(topic) === index) {
          buf.item[index] = name;
        } else if (!buf.item[index]) {
          buf.item[index] = "NULL";
        }
      }
      this.pushArray("msgHandles", "const MqttHandle msgHandles[5]", buf.item, 5, true, true);
      this.addConstant("msgHandles", this.getArray("msgHandles", false).code, true);
      this.addEvent(block.id, "void", name, "const char *obloq_message", true);
      this.addSetupMainTop("olq.registerMqttHandle", "olq.registerMqttHandle(msgHandles);", true);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Obloq.prototype, "argument_reporter_string_numberaaa_eventHeadInner_", {value: function argument_reporter_string_numberaaa_eventHeadInner_(block, parameter) {
      this.addCode(["String(obloq_message)", this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Obloq.prototype, "obloq_initialParameter", {value: function obloq_initialParameter(block, parameter) {
      var rx = parameter.PINR.code;
      var tx = parameter.PINT.code;
      if (this.board === 'pico') {
        rx = this.getPin(rx);
        tx = this.getPin(tx);
      } else {
        rx = rx.replace(/P/g, "");
        tx = tx.replace(/P/g, "");
      }
      var loginInfo = parameter.PARAMETER.code;
      var serial = parameter.SERIALPORT.code;
      this.addInclude('DFRobot_WiFi_IoT_Module', '#include <DFRobot_WiFi_IoT_Module.h>');
      this.addObject('DFRobot_WiFi_IoT_Module_UART olq', "DFRobot_WiFi_IoT_Module_UART", "olq;", true);
      if (serial === 'Software Serial') {
        this.addInclude('SoftwareSerial', '#include <SoftwareSerial.h>');
        this.addObject('SoftwareSerial', "SoftwareSerial", "softSerial(".concat(rx, ", ").concat(tx, ");"), true);
      }
      if (!loginInfo.iot) return;
      var topic0 = loginInfo.iot.topic || "";
      var topic1 = loginInfo.iot.topic1 || "";
      var topic2 = loginInfo.iot.topic2 || "";
      var topic3 = loginInfo.iot.topic3 || "";
      var topic4 = loginInfo.iot.topic4 || "";
      var topicArr = ["\"".concat(topic0, "\""), "\"".concat(topic1, "\""), "\"".concat(topic2, "\""), "\"".concat(topic3, "\""), "\"".concat(topic4, "\"")];
      var topicStr = "const String topics[5] = {".concat(topicArr.join(','), "};");
      this.addConstant("topics", topicStr, true);
      if (!loginInfo.server) loginInfo.server = "China";
      var setupCode;
      var server;
      var port = 1883;
      if (loginInfo.server == "siot") {
        server = loginInfo.iot.ip ? loginInfo.iot.ip : "192.168.";
        if (server.indexOf(":") !== -1) {
          var _port = server.substring(server.indexOf(":") + 1, server.length);
          _port = _port.replace(" ", "");
          if (!isNaN(Number(_port))) {
            port = Number(_port);
          }
          server = server.substring(0, server.indexOf(":"));
        }
      } else {
        server = Obloq.getServer(loginInfo.server);
      }
      if (serial === 'Software Serial') {
        setupCode = "softSerial.begin(9600);\n  olq.startConnect(&softSerial, \"".concat(loginInfo.wifi.username, "\", \"").concat(loginInfo.wifi.pwd, "\", \"").concat(loginInfo.iot.id, "\", \"").concat(loginInfo.iot.pwd, "\", topics, \"").concat(server, "\", ").concat(port, ");");
      } else {
        setupCode = "olq.startConnect(".concat(rx, ", ").concat(tx, ", \"").concat(loginInfo.wifi.username, "\", \"").concat(loginInfo.wifi.pwd, "\", \"").concat(loginInfo.iot.id, "\", \"").concat(loginInfo.iot.pwd, "\", topics, \"").concat(server, "\", ").concat(port, ");");
      }
      this.addCode(setupCode);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Obloq.prototype, "obloq_initialI2CParameter", {value: function obloq_initialI2CParameter(block, parameter) {
      var loginInfo = parameter.PARAMETER.code;
      this.addInclude('DFRobot_WiFi_IoT_Module', '#include <DFRobot_WiFi_IoT_Module.h>');
      this.addObject('DFRobot_WiFi_IoT_Module_I2C olq', "DFRobot_WiFi_IoT_Module_I2C", "olq;", true);
      if (!loginInfo.iot) return;
      var topic0 = loginInfo.iot.topic || "";
      var topic1 = loginInfo.iot.topic1 || "";
      var topic2 = loginInfo.iot.topic2 || "";
      var topic3 = loginInfo.iot.topic3 || "";
      var topic4 = loginInfo.iot.topic4 || "";
      var topicArr = ["\"".concat(topic0, "\""), "\"".concat(topic1, "\""), "\"".concat(topic2, "\""), "\"".concat(topic3, "\""), "\"".concat(topic4, "\"")];
      var topicStr = "const String topics[5] = {".concat(topicArr.join(','), "};");
      this.addConstant("topics", topicStr, true);
      if (!loginInfo.server) loginInfo.server = "China";
      var server;
      var port = 1883;
      if (loginInfo.server == "siot") {
        server = loginInfo.iot.ip ? loginInfo.iot.ip : "192.168.";
        if (server.indexOf(":") !== -1) {
          var _port = server.substring(server.indexOf(":") + 1, server.length);
          _port = _port.replace(" ", "");
          if (!isNaN(Number(_port))) {
            port = Number(_port);
          }
          server = server.substring(0, server.indexOf(":"));
        }
      } else {
        server = Obloq.getServer(loginInfo.server);
      }
      var code = "olq.startConnect(\"".concat(loginInfo.wifi.username, "\", \"").concat(loginInfo.wifi.pwd, "\", \"").concat(loginInfo.iot.id, "\", \"").concat(loginInfo.iot.pwd, "\", topics, \"").concat(server, "\", ").concat(port, ");");
      this.addCode(code);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Obloq.prototype, "obloq_sendmsgToCloudPlatform", {value: function obloq_sendmsgToCloudPlatform(block, parameter) {
      var msg = parameter.MSG.code;
      var topic = parameter.TOPIC.code.toLowerCase();
      this.addCode("olq.publish(olq.".concat(topic, ", ").concat(msg, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Obloq.prototype, "obloq_sendmsgSaveToCloudPlatform", {value: function obloq_sendmsgSaveToCloudPlatform(block, parameter) {
      var msg = parameter.MSG.code;
      var topic = parameter.TOPIC.code.toLowerCase();
      this.addCode("olq.publish(olq.".concat(topic, ", ").concat(msg.startsWith("\"") ? "\"->" + msg.slice(1) : "\"->\"+String(" + msg + ")", ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Obloq.prototype, "httpInitialParameter", {value: function httpInitialParameter(block, parameter) {
      var rx = parameter.PINR.code;
      var tx = parameter.PINT.code;
      if (this.board === 'pico') {
        rx = this.getPin(rx);
        tx = this.getPin(tx);
      } else {
        rx = rx.replace(/P/g, "");
        tx = tx.replace(/P/g, "");
      }
      var loginInfo = parameter.PARAMETER.code;
      var serial = parameter.SERIALPORT.code;
      this.addInclude('DFRobot_WiFi_IoT_Module', '#include <DFRobot_WiFi_IoT_Module.h>');
      this.addObject('DFRobot_WiFi_IoT_Module_UART olq', "DFRobot_WiFi_IoT_Module_UART", "olq;", true);
      if (serial === 'Software Serial') {
        this.addInclude('SoftwareSerial', '#include <SoftwareSerial.h>');
        this.addObject('SoftwareSerial', "SoftwareSerial", "softSerial(".concat(rx, ", ").concat(tx, ");"), true);
      }
      if (!loginInfo.wifi && !loginInfo.http) return;
      var setupCode;
      if (serial === 'Software Serial') {
        setupCode = "softSerial.begin(9600);\n  olq.startConnect(&softSerial, \"".concat(loginInfo.wifi.username, "\", \"").concat(loginInfo.wifi.pwd, "\", \"").concat(loginInfo.http.ip, "\", ").concat(loginInfo.http.port || 0, ");");
      } else {
        setupCode = "olq.startConnect(".concat(rx, ", ").concat(tx, ", \"").concat(loginInfo.wifi.username, "\", \"").concat(loginInfo.wifi.pwd, "\", \"").concat(loginInfo.http.ip, "\", ").concat(loginInfo.http.port || 0, ");");
      }
      this.addCode(setupCode);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Obloq.prototype, "httpInitialI2CParameter", {value: function httpInitialI2CParameter(block, parameter) {
      var loginInfo = parameter.PARAMETER.code;
      this.addInclude('DFRobot_WiFi_IoT_Module', '#include <DFRobot_WiFi_IoT_Module.h>');
      this.addObject('DFRobot_WiFi_IoT_Module_I2C olq', "DFRobot_WiFi_IoT_Module_I2C", "olq;", true);
      if (!loginInfo.wifi && !loginInfo.http) return;
      var code = "olq.startConnect(\"".concat(loginInfo.wifi.username, "\", \"").concat(loginInfo.wifi.pwd, "\", \"").concat(loginInfo.http.ip, "\", ").concat(loginInfo.http.port, ");");
      this.addCode(code);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Obloq.prototype, "httpGet", {value: function httpGet(block, parameter) {
      var url = parameter.URL.code;
      var timeout = parameter.TIMEOUT.code;
      this.addCode(["olq.get(".concat(url, ", ").concat(timeout, ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Obloq.prototype, "httpPost", {value: function httpPost(block, parameter) {
      var url = parameter.URL.code;
      var content = parameter.CONTENT.code;
      var timeout = parameter.TIMEOUT.code;
      this.addCode(["olq.post(".concat(url, ", ").concat(content, ", ").concat(timeout, ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Obloq.prototype, "httpPut", {value: function httpPut(block, parameter) {
      var url = parameter.URL.code;
      var content = parameter.CONTENT.code;
      var timeout = parameter.TIMEOUT.code;
      this.addCode(["olq.put(".concat(url, ", ").concat(content, ", ").concat(timeout, ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Obloq.prototype, "wifiGetLocalIP", {value: function wifiGetLocalIP(block, parameter) {
      var configuration = parameter.CONFIGURATION.code;
      this.addCode(["(char *)olq.".concat(configuration), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Obloq, "getServer", {value: function getServer(platform) {
      var Server = "iot.dfrobot.com.cn";
      switch (platform) {
        case "China":
          Server = "iot.dfrobot.com.cn";
          break;
        case "Global":
          Server = "iot.dfrobot.com";
          break;
        default:
          Server = "iot.dfrobot.com.cn";
          break;
      }
      return Server;
    }, writable: true, enumerable: false, configurable: true});
export default Obloq;
