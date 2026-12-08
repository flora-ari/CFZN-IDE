// Original pure collector functions; no factory/Babel bootstrap is executed.
const _typeof2={default:value=>typeof value};
const _blockHat={"unoSeries":["arduino","vortex","romeo","arduinounor3","max"],"microbitSeries":["microbit","maxbot","maqueen"],"mpythonSeries":["esp32","firebeetleesp32","telloesp32","boson","pico","fireBeetleEsp32E","esp8266"],"nanoSeries":["arduinonano"],"leonardoSeries":["leonardo"],"mega2560Series":["mega2560"]};
export class SourceMethods {}
Object.defineProperty(SourceMethods.prototype,"addObject",{value:function addObject(id, type, code, coverage) {
      id = this.getCodeId(id);
      if (code.indexOf(';') === -1) {
        code = code + ';';
      }
      var complete = false;
      if (coverage) {
        if (!this.object[id]) {
          this.object[id] = {};
        }
        this.object[id].type = type;
        this.object[id].code = code;
        complete = true;
      } else {
        if (this.object[id] !== undefined) {
          complete = false;
        } else {
          if (!this.object[id]) {
            this.object[id] = {};
          }
          this.object[id].type = type;
          this.object[id].code = code;
          complete = true;
        }
      }
      return complete;
    },writable:true,configurable:true});
Object.defineProperty(SourceMethods.prototype,"addSetup",{value:function addSetup(id, code, coverage) {
      id = this.getCodeId(id);
      var complete = false;
      var header;
      if (this.threadNames.indexOf(this.currentHeader) !== -1) {
        header = this.currentHeader;
      } else {
        header = 'main';
      }
      if (coverage) {
        this.thread[header].setupInitCode[id] = code;
        complete = true;
      } else {
        if (this.thread[header].setupInitCode[id] !== undefined) {
          complete = false;
        } else {
          this.thread[header].setupInitCode[id] = code;
          complete = true;
        }
      }
      return complete;
    },writable:true,configurable:true});
Object.defineProperty(SourceMethods.prototype,"addSetupTop",{value:function addSetupTop(id, code, coverage) {
      id = this.getCodeId(id);
      var complete = false;
      var header;
      if (this.threadNames.indexOf(this.currentHeader) !== -1) {
        header = this.currentHeader;
      } else {
        header = 'main';
      }
      if (coverage) {
        this.thread[header].setupTopCode[id] = code;
        complete = true;
      } else {
        if (this.thread[header].setupTopCode[id] !== undefined) {
          complete = false;
        } else {
          this.thread[header].setupTopCode[id] = code;
          complete = true;
        }
      }
      return complete;
    },writable:true,configurable:true});
Object.defineProperty(SourceMethods.prototype,"addSetupMain",{value:function addSetupMain(id, code, coverage) {
      id = this.getCodeId(id);
      var complete = false;
      if (coverage) {
        this.thread['main'].setupInitCode[id] = code;
        complete = true;
      } else {
        if (this.thread['main'].setupInitCode[id] !== undefined) {
          complete = false;
        } else {
          this.thread['main'].setupInitCode[id] = code;
          complete = true;
        }
      }
      return complete;
    },writable:true,configurable:true});
Object.defineProperty(SourceMethods.prototype,"addSetupMainTop",{value:function addSetupMainTop(id, code, coverage) {
      id = this.getCodeId(id);
      var complete = false;
      if (coverage) {
        this.thread['main'].setupTopCode[id] = code;
        complete = true;
      } else {
        if (this.thread['main'].setupTopCode[id] !== undefined) {
          complete = false;
        } else {
          this.thread['main'].setupTopCode[id] = code;
          complete = true;
        }
      }
      return complete;
    },writable:true,configurable:true});
Object.defineProperty(SourceMethods.prototype,"addEvent",{value:function addEvent(id, type, name, args, coverage) {
      id = this.getCodeId(id);
      if (coverage || !this.function[this.currentHeader].func || this.function[this.currentHeader].func === "") {
        this.function[this.currentHeader].func = "".concat(type, " ").concat(name, "(").concat(args, ") {");
        if (!this.funcDeclaration[id]) {
          this.funcDeclaration[id] = {};
        }
        this.funcDeclaration[id].type = "".concat(type);
        this.funcDeclaration[id].code = "".concat(name, "(").concat(args, ");");
        this.function[this.currentHeader].type = "event";
        return true;
      }
      return false;
    },writable:true,configurable:true});
Object.defineProperty(SourceMethods.prototype,"addFunction",{value:function addFunction(id, type, name, args, code, coverage) {
      id = this.getCodeId(id);
      if ((0, _typeof2.default)(code) !== "object") {
        return false;
      }
      if (coverage || !this.constantFunction[id]) {
        this.constantFunction[id] = code;
        if (!this.funcDeclaration[id]) {
          this.funcDeclaration[id] = {};
        }
        this.funcDeclaration[id].type = "".concat(type);
        this.funcDeclaration[id].code = "".concat(name, "(").concat(args, ");");
        return true;
      }
      return false;
    },writable:true,configurable:true});
Object.defineProperty(SourceMethods.prototype,"addConstant",{value:function addConstant(id, code, coverage) {
      id = this.getCodeId(id);
      var complete = false;
      if (coverage) {
        this.constant[id] = code;
        complete = true;
      } else {
        if (this.constant[id] !== undefined) {
          complete = false;
        } else {
          this.constant[id] = code;
          complete = true;
        }
      }
      return complete;
    },writable:true,configurable:true});
Object.defineProperty(SourceMethods.prototype,"pushArray",{value:function pushArray(id, name, item, length, repeat, coverage) {
      id = this.getCodeId(id);
      if (coverage || !this.array[id]) {
        if (!this.array[id]) {
          this.array[id] = {};
          this.array[id].item = "";
          this.array[id].length = 0;
          this.array[id].name = "";
          this.array[id].item = [];
        }
        this.array[id].name = name;
        if (typeof item === 'string') {
          this.array[id].item = [item];
        } else if ((0, _typeof2.default)(item) === 'object') {
          if (repeat) {
            this.array[id].item = item;
          } else {
            this.array[id].item = this.removeRepeatArray(item);
          }
        } else {
          this.array[id].item = [""];
        }
      } else {
        this.array[id].name = name;
        if (repeat) {
          this.array[id].item = this.array[id].item.concat(item);
        } else {
          this.array[id].item = this.array[id].item.concat(item);
          this.array[id].item = this.removeRepeatArray(this.array[id].item);
        }
      }
      this.array[id].length = length;
    },writable:true,configurable:true});
Object.defineProperty(SourceMethods.prototype,"getArray",{value:function getArray(id, lineFeeds) {
      id = this.getCodeId(id);
      if (this.array[id]) {
        if (lineFeeds) {
          return {
            code: this.array[id].name + " = {\n\t" + this.array[id].item.join(",\n\t") + "\n};",
            name: this.array[id].name,
            item: this.array[id].item,
            length: this.array[id].length
          };
        } else {
          return {
            code: this.array[id].name + " = {" + this.array[id].item.join(",") + "};",
            name: this.array[id].name,
            item: this.array[id].item,
            length: this.array[id].length
          };
        }
      }
      return {
        code: "",
        name: "",
        item: [],
        length: 0
      };
    },writable:true,configurable:true});
Object.defineProperty(SourceMethods.prototype,"removeRepeatArray",{value:function removeRepeatArray(arr) {
      return arr.filter(function (item, index, self) {
        return self.indexOf(item) === index;
      });
    },writable:true,configurable:true});
Object.defineProperty(SourceMethods.prototype,"addInclude",{value:function addInclude(id, code, coverage) {
      id = this.getCodeId(id);
      var complete = false;
      if (coverage) {
        this.include[id] = code;
        complete = true;
      } else {
        if (this.include[id] !== undefined) {
          complete = false;
        } else {
          this.include[id] = code;
          complete = true;
        }
      }
      return complete;
    },writable:true,configurable:true});
Object.defineProperty(SourceMethods.prototype,"addCode",{value:function addCode(code) {
      // this.currentCode = code;
      if ((0, _typeof2.default)(code) === "object") {
        if (!this.currentCode) {
          this.currentCode = code;
        } else if ((0, _typeof2.default)(this.currentCode) === "object") {
          this.currentCode[0] = this.currentCode[0] + "\n\t" + code[0];
          this.currentCode[1] = code[1];
        } else if (typeof this.currentCode === "string") {
          this.currentCode = [this.currentCode + "\n\t" + code[0], code[1]];
        }
      } else if (typeof code === "string" || typeof code === "number") {
        if (!this.currentCode) {
          this.currentCode = String(code);
        } else if ((0, _typeof2.default)(this.currentCode) === "object") {
          this.currentCode = this.currentCode[0] + "\n\t" + String(code);
        } else if (typeof this.currentCode === "string") {
          this.currentCode = this.currentCode + "\n\t" + String(code);
        }
      } else {}
    },writable:true,configurable:true});
Object.defineProperty(SourceMethods.prototype,"getBoardName",{value:function getBoardName(board) {
      var _board = '';
      switch (board) {
        case 'arduinounor3':
          _board = 'unor3';
          break;
        case 'arduino':
          _board = 'uno';
          break;
        case 'arduinonano':
          _board = 'nano';
          break;
        case 'esp32':
          _board = 'mpython';
          break;
        case 'fireBeetleEsp32E':
          _board = 'firebeetleesp32e';
          break;
        default:
          _board = board;
      }
      return _board;
    },writable:true,configurable:true});
Object.defineProperty(SourceMethods.prototype,"getPin",{value:function getPin(pin) {
      if (this.board === "esp32") {
        switch (pin) {
          case 'P':
            pin = 27;
            break;
          case 'Y':
            pin = 14;
            break;
          case 'T':
            pin = 12;
            break;
          case 'H':
            pin = 13;
            break;
          case 'O':
            pin = 15;
            break;
          case 'N':
            pin = 4;
            break;
          default:
            pin = pin;
            break;
        }
      } else if (this.board === "telloesp32") {
        switch (pin) {
          case 'IO2':
            pin = 2;
            break;
          case 'IO4':
            pin = 4;
            break;
          case 'IO5':
            pin = 5;
            break;
          case 'IO12':
            pin = 12;
            break;
          case 'IO13':
            pin = 13;
            break;
          case 'IO14':
            pin = 14;
            break;
          case 'IO15':
            pin = 15;
            break;
          case 'IO21':
            pin = 21;
            break;
          case 'IO26':
            pin = 26;
            break;
          case 'IO27':
            pin = 27;
            break;
          case 'IO34':
            pin = 34;
            break;
          default:
            pin = pin;
            break;
        }
      } else if (this.board === "pico") {
        switch (pin) {
          case 'GP0':
            pin = 0;
            break;
          case 'GP1':
            pin = 1;
            break;
          case 'GP2':
            pin = 2;
            break;
          case 'GP3':
            pin = 3;
            break;
          case 'GP4':
            pin = 4;
            break;
          case 'GP5':
            pin = 5;
            break;
          case 'GP6':
            pin = 6;
            break;
          case 'GP7':
            pin = 7;
            break;
          case 'GP8':
            pin = 8;
            break;
          case 'GP9':
            pin = 9;
            break;
          case 'GP10':
            pin = 10;
            break;
          case 'GP11':
            pin = 11;
            break;
          case 'GP12':
            pin = 12;
            break;
          case 'GP13':
            pin = 13;
            break;
          case 'GP14':
            pin = 14;
            break;
          case 'GP15':
            pin = 15;
            break;
          case 'GP16':
            pin = 16;
            break;
          case 'GP17':
            pin = 17;
            break;
          case 'GP18':
            pin = 18;
            break;
          case 'GP19':
            pin = 19;
            break;
          case 'GP20':
            pin = 20;
            break;
          case 'GP21':
            pin = 21;
            break;
          case 'GP22':
            pin = 22;
            break;
          case 'GP23':
            pin = 23;
            break;
          case 'GP24':
            pin = 24;
            break;
          case 'GP25':
            pin = 25;
            break;
          case 'GP26':
            pin = 26;
            break;
          case 'GP27':
            pin = 27;
            break;
          case 'GP28':
            pin = 28;
            break;
          default:
            pin = pin;
            break;
        }
      } else if (this.board === "esp32s3bit") {
        switch (pin) {
          case 'P3':
            pin = "eP3";
            break;
          case 'P4':
            pin = "eP4";
            break;
          // case 'P5': pin = "eP5_KeyA"; break;
          case 'P6':
            pin = "eP6";
            break;
          case 'P8':
            pin = "eP8";
            break;
          case 'P9':
            pin = "eP9";
            break;
          case 'P10':
            pin = "eP10";
            break;
          // case 'P11': pin = "eP11_KeyB"; break;
          case 'P12':
            pin = "eP12";
            break;
          case 'P13':
            pin = "eP13";
            break;
          case 'P14':
            pin = "eP14";
            break;
          case 'P15':
            pin = "eP15";
            break;
          case 'P2':
            pin = "eP2";
            break;
          default:
            pin = pin;
            break;
        }
      } else {
        pin = pin.replace(/P/g, "");
      }
      return pin;
    },writable:true,configurable:true});
Object.defineProperty(SourceMethods.prototype,"getBoardSeries",{value:function getBoardSeries(board) {
      if (_blockHat.microbitSeries.indexOf(board) !== -1) {
        return "microbitSeries";
      } else if (_blockHat.leonardoSeries.indexOf(board) !== -1) {
        return "leonardoSeries";
      } else if (_blockHat.mega2560Series.indexOf(board) !== -1) {
        return "mega2560Series";
      } else if (_blockHat.mpythonSeries.indexOf(board) !== -1) {
        return "mpythonSeries";
      } else if (_blockHat.nanoSeries.indexOf(board) !== -1) {
        return "nanoSeries";
      } else if (_blockHat.unoSeries.indexOf(board) !== -1) {
        return "unoSeries";
      } else {
        return null;
      }
    },writable:true,configurable:true});
Object.defineProperty(SourceMethods.prototype,"addVariable",{value:function addVariable(id, name, type, coverage) {
      if (!name || name === "") {
        return "";
      }
      switch (type) {
        case 'number':
          name = "mind_n_" + name;
          break;
        case 'string':
          name = "mind_s_" + name;
          break;
        case 'list':
          name = "mind_l_" + name;
          break;
        default:
          name = "mind_n_" + name;
          break;
      }
      id = this.getCodeId(name);
      if (coverage || !this.variable[id]) {
        this.variable[id] = {};
        this.variable[id].name = name;
        this.variable[id].type = type;
      }
      return this.variable[id].name;
    },writable:true,configurable:true});
Object.defineProperty(SourceMethods.prototype,"addUserCustomFunction",{value:function addUserCustomFunction(funcInfo, header, coverage) {
      if (header) {
        if (funcInfo !== undefined && (coverage || !this.function[header].func || this.function[header].func === "")) {
          this.function[header].func = "".concat(funcInfo.type, " ").concat(funcInfo.name, "(").concat(this.getFuncArgs(funcInfo.argTypeArrys, funcInfo.argArrys), ") {");
          if (!this.funcDeclaration[funcInfo.id]) {
            this.funcDeclaration[funcInfo.id] = {};
          }
          this.funcDeclaration[funcInfo.id].type = "".concat(funcInfo.type);
          this.funcDeclaration[funcInfo.id].code = "".concat(funcInfo.name, "(").concat(this.getFuncArgs(funcInfo.argTypeArrys, funcInfo.argArrys), ");");
          this.function[header].type = "custom";
        }
      }
      if (!this.userCustomFunction[funcInfo.id]) {
        this.userCustomFunction[funcInfo.id] = {};
      }
      this.userCustomFunction[funcInfo.id].funcInfo = funcInfo;
      this.userCustomFunction[funcInfo.id].header = header;
    },writable:true,configurable:true});
Object.defineProperty(SourceMethods.prototype,"getUserCustomFunction",{value:function getUserCustomFunction(id) {
      id = this.getCodeId(id);
      return this.userCustomFunction[id];
    },writable:true,configurable:true});
Object.defineProperty(SourceMethods.prototype,"getFuncArgs",{value:function getFuncArgs(typesArray, variableArray) {
      if (variableArray) {
        var args = typesArray.map(function (item, index) {
          return item + " " + variableArray[index];
        });
        return args.join(", ");
      } else {
        return '';
      }
    },writable:true,configurable:true});
Object.defineProperty(SourceMethods.prototype,"getSetupCode",{value:function getSetupCode() {
      var code = "void setup() {\t\n\n}\n";
      var _codeArray = [];
      for (var id in this.thread['main'].setupTopCode) {
        if (this.thread['main'].setupTopCode[id]) {
          _codeArray.push(this.thread['main'].setupTopCode[id]);
        }
      }
      for (var _id2 in this.thread['main'].setupInitCode) {
        if (this.thread['main'].setupInitCode[_id2]) {
          _codeArray.push(this.thread['main'].setupInitCode[_id2]);
        }
      }
      _codeArray = _codeArray.concat(this.thread['main'].setupCode);
      if (_codeArray.length > 0) {
        code = "void setup() {\n\t" + _codeArray.join("\n\t") + "\n}\n";
        _codeArray = [];
      }
      if (code !== "") {
        var message = this.getFormatMessage({
          id: "gui.codeLabel.mainProgramStart",
          description: 'Code split label',
          default: 'Main program start'
        });
        code = "\n\n// " + message + "\n" + code;
      }
      return code;
    },writable:true,configurable:true});
Object.defineProperty(SourceMethods.prototype,"getLoopCode",{value:function getLoopCode() {
      var code = "void loop() {\t\n\n}\n";
      if (this.thread['main'].loopCode.length > 0) {
        code = "void loop() {\n\t" + this.thread['main'].loopCode.join("\n\t") + "\n}\n\n";
      }
      return code;
    },writable:true,configurable:true});
Object.defineProperty(SourceMethods.prototype,"getCustomFuncCode",{value:function getCustomFuncCode() {
      var code = "";
      for (var id in this.function) {
        if (this.function[id].func && this.function[id].func !== "" && this.function[id].type === "custom") {
          code += this.function[id].func + "\n\t" + this.function[id].code.join("\n\t") + "\n}\n";
        }
      }
      if (code !== "") {
        var message = this.getFormatMessage({
          id: "gui.codeLabel.customFunction",
          description: 'Code split label',
          default: 'Custom function'
        });
        code = "\n// " + message + "\n" + code;
      }
      return code;
    },writable:true,configurable:true});
Object.defineProperty(SourceMethods.prototype,"getEventFuncCode",{value:function getEventFuncCode() {
      var code = "";
      for (var id in this.function) {
        if (this.function[id].func && this.function[id].func !== "" && this.function[id].type === "event") {
          code += this.function[id].func + "\n\t" + this.function[id].code.join("\n\t") + "\n}\n";
        }
      }
      if (code !== "") {
        var message = this.getFormatMessage({
          id: "gui.codeLabel.eventCallbackFunction",
          description: 'Code split label',
          default: 'Event callback function'
        });
        code = "\n// " + message + "\n" + code;
      }
      return code;
    },writable:true,configurable:true});
Object.defineProperty(SourceMethods.prototype,"getConstantFunctionCode",{value:function getConstantFunctionCode() {
      var code = "";
      for (var id in this.constantFunction) {
        if (this.constantFunction[id]) {
          code += this.constantFunction[id].join("\n") + "\n";
        }
      }
      if (code !== "") {
        var message = this.getFormatMessage({
          id: "gui.codeLabel.staticFunctions",
          description: 'Code split label',
          default: 'Static functions'
        });
        code = "\n// " + message + "\n" + code;
      }
      return code;
    },writable:true,configurable:true});
Object.defineProperty(SourceMethods.prototype,"getIncludeCode",{value:function getIncludeCode() {
      var code = "";
      var _codeArray = [];
      for (var id in this.include) {
        if (this.include[id]) {
          _codeArray.push(this.include[id]);
        }
      }
      if (_codeArray.length > 0) {
        _codeArray.sort(function (a, b) {
          return a.length - b.length;
        });
        code = _codeArray.join("\n") + "\n";
      }
      return code;
    },writable:true,configurable:true});
Object.defineProperty(SourceMethods.prototype,"getDefineCode",{value:function getDefineCode() {
      var _this4 = this;
      var code = Object.keys(this.defineCode).map(function (item) {
        return _this4.defineCode[item];
      });
      if (code.length) {
        code.unshift('');
        code.push('');
      }
      return code.join('\n');
    },writable:true,configurable:true});
Object.defineProperty(SourceMethods.prototype,"getVariableCode",{value:function getVariableCode() {
      var numberArray = [];
      var stringArray = [];
      var listArray = [];
      var code = "";
      for (var id in this.variable) {
        if (this.variable[id] && this.variable[id].type) {
          var type = this.variable[id].type;
          if (type === 'number') {
            numberArray.push(this.variable[id].name);
          } else if (type === 'string') {
            stringArray.push(this.variable[id].name);
          } else if (type === 'list') {
            listArray.push(this.variable[id].name);
          } else {
            // console.log("======Unknown variable data type======")
          }
        }
      }
      var typeNameLength;
      if (stringArray.length > 0) {
        typeNameLength = "String".length;
      }
      if (numberArray.length > 0) {
        typeNameLength = "volatile float".length;
      }
      if (listArray.length > 0) {
        typeNameLength = "SimpleList<String>".length;
      }
      if (stringArray.length > 0) {
        code += this.variableAlign(typeNameLength, "String", stringArray, 80);
      }
      if (numberArray.length > 0) {
        code += this.variableAlign(typeNameLength, "volatile float", numberArray, 80);
      }
      if (listArray.length > 0) {
        code += this.variableAlign(typeNameLength, "SimpleList<String>", listArray, 80);
      }
      if (code !== "") {
        var message = this.getFormatMessage({
          id: "gui.codeLabel.dynamicVariables",
          description: 'Code split label',
          default: 'Dynamic variables'
        });
        code = "\n// " + message + "\n" + code;
      }
      return code;
    },writable:true,configurable:true});
Object.defineProperty(SourceMethods.prototype,"variableAlign",{value:function variableAlign(typeNameLength, typeName, tiem, codeWidth) {
      var typeNameStr = typeName;
      var code = "";
      for (var i = 0; i < typeNameLength - typeName.length + 1; i++) {
        typeNameStr += " ";
      }
      for (var _i2 = 0; _i2 < tiem.length; _i2++) {
        typeNameStr = typeNameStr + tiem[_i2];
        if (_i2 >= tiem.length - 1) {
          typeNameStr += ";\n";
          code += typeNameStr;
          break;
        } else {
          typeNameStr += ", ";
        }
        if (typeNameStr.length >= codeWidth) {
          code = code + typeNameStr + "\n";
          typeNameStr = "";
          for (var j = 0; j < typeNameLength + 1; j++) {
            typeNameStr += " ";
          }
        }
      }
      return code;
    },writable:true,configurable:true});
Object.defineProperty(SourceMethods.prototype,"codeAlign",{value:function codeAlign(typeArray, CodeArray) {
      var length = 0;
      var array = [];
      for (var i in typeArray) {
        if (typeArray[i].length > length) {
          length = typeArray[i].length;
        }
      }
      for (var _i in typeArray) {
        var str = typeArray[_i];
        for (var j = 0; j < length - typeArray[_i].length; j++) {
          str += " ";
        }
        str = str + " " + CodeArray[_i];
        array.push(str);
      }
      return array.join("\n") + "\n";
    },writable:true,configurable:true});
Object.defineProperty(SourceMethods.prototype,"getFuncDeclarationCode",{value:function getFuncDeclarationCode() {
      var code = "";
      var typeArray = [];
      var codeArray = [];
      for (var id in this.funcDeclaration) {
        if (this.funcDeclaration[id].type && this.funcDeclaration[id].code && this.funcDeclaration[id].type !== "" && this.funcDeclaration[id].code !== "") {
          typeArray.push(this.funcDeclaration[id].type);
          codeArray.push(this.funcDeclaration[id].code);
        }
      }
      if (typeArray.length > 0 && codeArray.length > 0) {
        code = this.codeAlign(typeArray, codeArray);
      }
      if (code !== "") {
        var message = this.getFormatMessage({
          id: "gui.codeLabel.functionDeclaration",
          description: 'Code split label',
          default: 'Function declaration'
        });
        code = "// " + message + "\n" + code;
      }
      return code;
    },writable:true,configurable:true});
Object.defineProperty(SourceMethods.prototype,"getThreadDeclarationCode",{value:function getThreadDeclarationCode() {
      var code = "";
      var _codeArray = [];
      for (var id in this.newTask) {
        if (this.newTask[id]) {
          _codeArray.push(this.newTask[id]);
        }
      }
      if (_codeArray.length > 0) {
        code = _codeArray.join("\n") + "\n";
        _codeArray = [];
      }
      return code;
    },writable:true,configurable:true});
Object.defineProperty(SourceMethods.prototype,"getThreadCode",{value:function getThreadCode() {
      var code = "";
      var codeArray = [];
      for (var id in this.thread) {
        if (id !== 'main' && this.thread[id]) {
          for (var index in this.thread[id].setupTopCode) {
            if (this.thread[id].setupTopCode[index]) {
              codeArray.push(this.thread[id].setupTopCode[index]);
            }
          }
          for (var _index in this.thread[id].setupInitCode) {
            if (this.thread[id].setupInitCode[_index]) {
              codeArray.push(this.thread[id].setupInitCode[_index]);
            }
          }
          codeArray = codeArray.concat(this.thread[id].setupCode);
          var message = this.getFormatMessage({
            id: "gui.codeLabel.SubthreadProgramStarts",
            description: 'Code split label',
            default: 'Subthread %1 program starts'
          }, [id.replace(/[^\d]/g, '')]);
          code += "// ".concat(message, "\nvoid ").concat(id, "::setup() {\n\t").concat(codeArray.join("\n\t"), "\n}\nvoid ").concat(id, "::loop() {\n\t").concat(this.thread[id].loopCode.join("\n\t"), "\n}\n");
          codeArray = [];
        }
      }
      if (code !== "") {
        code = "\n" + code;
      }
      return code;
    },writable:true,configurable:true});
Object.defineProperty(SourceMethods.prototype,"getConstantCode",{value:function getConstantCode() {
      var code = "";
      var _codeArray = [];
      for (var id in this.constant) {
        if (this.constant[id]) {
          _codeArray.push(this.constant[id]);
        }
      }
      if (_codeArray.length > 0) {
        code = _codeArray.join("\n") + "\n";
        _codeArray = [];
      }
      if (code !== "") {
        var message = this.getFormatMessage({
          id: "gui.codeLabel.staticConstants",
          description: 'Code split label',
          default: 'Static constants'
        });
        code = "// " + message + "\n" + code;
      }
      return code;
    },writable:true,configurable:true});
Object.defineProperty(SourceMethods.prototype,"getObjectCode",{value:function getObjectCode() {
      var code = "";
      var typeArray = [];
      var codeArray = [];
      for (var id in this.object) {
        if (this.object[id].type && this.object[id].code && this.object[id].type !== "" && this.object[id].code !== "") {
          typeArray.push(this.object[id].type);
          codeArray.push(this.object[id].code);
        }
      }
      if (typeArray.length > 0 && codeArray.length > 0) {
        code = this.codeAlign(typeArray, codeArray);
      }
      if (code !== "") {
        var message = this.getFormatMessage({
          id: "gui.codeLabel.createObject",
          description: 'Code split label',
          default: 'Create an object'
        });
        code = "// " + message + "\n" + code;
      }
      return code;
    },writable:true,configurable:true});
Object.defineProperty(SourceMethods.prototype,"getLableCode",{value:function getLableCode() {
      var lables = [];
      if (this.codeLable.length > 0) {
        lables.push("/*!");
        for (var index in this.codeLable) {
          lables.push(this.prefixLines(this.codeLable[index], " * "));
        }
        lables.push(" */");
        return lables.join('\n') + '\n';
      } else {
        return "";
      }
    },writable:true,configurable:true});
Object.defineProperty(SourceMethods.prototype,"prefixLines",{value:function prefixLines(text, prefix) {
      return prefix + text.replace(/\n(.)/g, '\n' + prefix + '$1');
    },writable:true,configurable:true});
Object.defineProperty(SourceMethods.prototype,"getPromptsCode",{value:function getPromptsCode() {
      var code = "";
      if (this.errPrompts.length > 0) {
        code = this.errPrompts.join("\n") + "\n";
      }
      if (this.helpPrompts.length > 0) {
        code += this.helpPrompts.join("\n") + "\n";
      }
      return code;
    },writable:true,configurable:true});
