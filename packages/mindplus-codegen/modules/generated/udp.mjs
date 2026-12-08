// Pinned MindPlus 3833; original function expressions retained. See manifest.json and NOTICE.md.
class Udp {}
Object.defineProperty(Udp.prototype, "udpWhenServerRecvMsg", {value: function udpWhenServerRecvMsg(block, parameter) {
      if (this.board === "esp8266") {
        this.addInclude('DFRobot_Esp8266UDPServer', '#include <DFRobot_Esp8266UDPServer.h>');
        this.addObject('DFRobot_Esp8266UDPServer', 'DFRobot_Esp8266UDPServer', 'myserver;', false);
      } else {
        this.addInclude('DFRobot_UDPServer', '#include <DFRobot_UDPServer.h>');
        this.addObject('DFRobot_UDPServer', 'DFRobot_UDPServer', 'myserver;', false);
      }
      this.addEvent("onUdpServerRecvMsg", "void", "onUdpServerRecvMsg", "String message", true);
      this.addSetupTop("myserver.setCallback", "myserver.setCallback(onUdpServerRecvMsg);");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Udp.prototype, "udpSetServerPort", {value: function udpSetServerPort(block, parameter) {
      var port = parameter.PORT.code;
      if (this.board === "esp8266") {
        this.addInclude('DFRobot_Esp8266UDPServer', '#include <DFRobot_Esp8266UDPServer.h>');
        this.addObject('DFRobot_Esp8266UDPServer', 'DFRobot_Esp8266UDPServer', 'myserver;', false);
      } else {
        this.addInclude('DFRobot_UDPServer', '#include <DFRobot_UDPServer.h>');
        this.addObject('DFRobot_UDPServer', 'DFRobot_UDPServer', 'myserver;', false);
      }
      this.addCode("myserver.setPort(".concat(port, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Udp.prototype, "udpServerSendBroadcast", {value: function udpServerSendBroadcast(block, parameter) {
      var msg = parameter.MSGS.code;
      if (this.board === "esp8266") {
        this.addInclude('DFRobot_Esp8266UDPServer', '#include <DFRobot_Esp8266UDPServer.h>');
        this.addObject('DFRobot_Esp8266UDPServer', 'DFRobot_Esp8266UDPServer', 'myserver;', false);
      } else {
        this.addInclude('DFRobot_UDPServer', '#include <DFRobot_UDPServer.h>');
        this.addObject('DFRobot_UDPServer', 'DFRobot_UDPServer', 'myserver;', false);
      }
      this.addCode("myserver.sendUdpMsg(".concat(msg, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Udp.prototype, "udpWhenClientRecvMsg", {value: function udpWhenClientRecvMsg(block, parameter) {
      if (this.board === "esp8266") {
        this.addInclude('DFRobot_Esp8266UDPClient', '#include <DFRobot_Esp8266UDPClient.h>');
        this.addObject('DFRobot_Esp8266UDPClient', 'DFRobot_Esp8266UDPClient', 'myclient;', false);
      } else {
        this.addInclude('DFRobot_UDPClient', '#include <DFRobot_UDPClient.h>');
        this.addObject('DFRobot_UDPClient', 'DFRobot_UDPClient', 'myclient;', false);
      }
      this.addEvent("onUdpClientRecvMsg", "void", "onUdpClientRecvMsg", "String message", true);
      this.addSetupTop("myclient.setCallback", "myclient.setCallback(onUdpClientRecvMsg);");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Udp.prototype, "udpSetClientIpPort", {value: function udpSetClientIpPort(block, parameter) {
      var port = parameter.PORT.code;
      var ip = parameter.IPADDR.code;
      if (this.board === "esp8266") {
        this.addInclude('DFRobot_Esp8266UDPClient', '#include <DFRobot_Esp8266UDPClient.h>');
        this.addObject('DFRobot_Esp8266UDPClient', 'DFRobot_Esp8266UDPClient', 'myclient;', false);
      } else {
        this.addInclude('DFRobot_UDPClient', '#include <DFRobot_UDPClient.h>');
        this.addObject('DFRobot_UDPClient', 'DFRobot_UDPClient', 'myclient;', false);
      }
      this.addCode("myclient.connectToServer(".concat(ip, ",").concat(port, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Udp.prototype, "udpClientSendBroadcast", {value: function udpClientSendBroadcast(block, parameter) {
      var msg = parameter.MSGC.code;
      if (this.board === "esp8266") {
        this.addInclude('DFRobot_Esp8266UDPClient', '#include <DFRobot_Esp8266UDPClient.h>');
        this.addObject('DFRobot_Esp8266UDPClient', 'DFRobot_Esp8266UDPClient', 'myclient;', false);
      } else {
        this.addInclude('DFRobot_UDPClient', '#include <DFRobot_UDPClient.h>');
        this.addObject('DFRobot_UDPClient', 'DFRobot_UDPClient', 'myclient;', false);
      }
      this.addCode("myclient.sendUdpMsg(".concat(msg, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Udp.prototype, "udp_ServerRecvedMsg_eventHeadInner_", {value: function udp_ServerRecvedMsg_eventHeadInner_(block, parameter) {
      this.addCode(["message", this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default Udp;
