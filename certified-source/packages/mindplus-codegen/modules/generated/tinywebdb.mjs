// Pinned MindPlus 3836; original function expressions retained. See manifest.json and NOTICE.md.
class Tinywebdb {}
Object.defineProperty(Tinywebdb.prototype, "tinywebdbSetServerParameter", {value: function tinywebdbSetServerParameter(block, parameter) {
      var user = parameter.TINYWEBDBINIT.code;
      this.addInclude('Tinywebdb', '#include <mPython_tinywebdb.h>');
      this.addObject('Tinywebdb', 'mPython_TinyWebDB', 'mydb;');
      this.addCode("mydb.setServerParameter(\"".concat(user.api, "\", \"").concat(user.username, "\",\"").concat(user.pwd, "\");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Tinywebdb.prototype, "tinywebdbUpdateTag", {value: function tinywebdbUpdateTag(block, parameter) {
      var tag = parameter.TAG.code;
      var value = parameter.VALUE.code;
      this.addCode("mydb.updateTagValue(".concat(tag, ", ").concat(value, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Tinywebdb.prototype, "tinywebdbReadTag", {value: function tinywebdbReadTag(block, parameter) {
      var tag = parameter.TAG.code;
      this.addCode(["mydb.getTag(".concat(tag, ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Tinywebdb.prototype, "tinywebdbDeleteTag", {value: function tinywebdbDeleteTag(block, parameter) {
      var tag = parameter.TAG.code;
      this.addCode("mydb.deleteTag(".concat(tag, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Tinywebdb.prototype, "tinywebdbCount", {value: function tinywebdbCount(block, parameter) {
      this.addCode(["mydb.count()", this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Tinywebdb.prototype, "tinywebdbTestConnect", {value: function tinywebdbTestConnect(block, parameter) {
      this.addCode(["mydb.testInternetConnect()", this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Tinywebdb.prototype, "tinywebdbSearchTag", {value: function tinywebdbSearchTag(block, parameter) {
      var start = parameter.NUMS.code;
      var num = parameter.NUMV.code;
      var tag = parameter.TAG.code;
      var type = parameter.TAGTYPE.code;
      this.addCode(["mydb.searchTags(".concat(start, ", ").concat(num, ", ").concat(tag, ", \"").concat(type, "\")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default Tinywebdb;
