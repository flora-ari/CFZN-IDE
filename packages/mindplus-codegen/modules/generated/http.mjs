// Pinned MindPlus 3834; original function expressions retained. See manifest.json and NOTICE.md.
class Http {}
Object.defineProperty(Http.prototype, "paramHeader", {value: function paramHeader(block, parameter) {
      var param = parameter.PARAMHEADER.code;
      var key = parameter.KEY.code;
      var value = parameter.VALUE.code;
      var code = param === "PARAM" ? "http.addParam(".concat(key, ", ").concat(value, ");") : "http.addHeader(".concat(key, ", ").concat(value, ");");
      this.addInclude('DFRobot_HTTPClient', '#include <DFRobot_HTTPClient.h>');
      this.addObject('http', 'DFRobot_HTTPClient', 'http;');
      this.addSetup("http.init", "http.init();");
      this.addCode(code);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Http.prototype, "requestHeader", {value: function requestHeader(block, parameter) {
      var text = parameter.TEXT.code;
      this.addInclude('DFRobot_HTTPClient', '#include <DFRobot_HTTPClient.h>');
      this.addObject('http', 'DFRobot_HTTPClient', 'http;');
      this.addSetup("http.init", "http.init();");
      this.addCode("http.addString(".concat(text, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Http.prototype, "getPost", {value: function getPost(block, parameter) {
      var getpost = parameter.GETPOST.code;
      var url = parameter.URL.code;
      var timeout = parameter.TIMEOUT.code;
      this.addInclude('DFRobot_HTTPClient', '#include <DFRobot_HTTPClient.h>');
      this.addObject('http', 'DFRobot_HTTPClient', 'http;');
      this.addSetup("http.init", "http.init();");
      this.addCode("http.".concat(getpost, "(").concat(url, ", ").concat(timeout, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Http.prototype, "readMessage", {value: function readMessage(block, parameter) {
      var line = parameter.LINE.code;
      line = line === "ONE" ? "getLine" : "getString";
      this.addInclude('DFRobot_HTTPClient', '#include <DFRobot_HTTPClient.h>');
      this.addObject('http', 'DFRobot_HTTPClient', 'http;');
      this.addSetup("http.init", "http.init();");
      this.addCode(["http.".concat(line, "()"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default Http;
