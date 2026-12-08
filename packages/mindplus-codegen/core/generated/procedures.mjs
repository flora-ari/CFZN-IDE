// Generated from pinned MindPlus 3039; see manifest.json and NOTICE.md.
// Method bodies and parameter text are preserved verbatim. No original factory is executed.
export class Procedures {
procedures_definition(block, parameter) {
      var funcInfo = Procedures.getFuncInfo(this, block);
      var func = this.getUserCustomFunction(funcInfo.id);
      if (func) {
        func.funcInfo.argArrys = funcInfo.argArrys;
        this.addUserCustomFunction(func.funcInfo, this.currentHeader, true);
      } else {
        this.addUserCustomFunction(funcInfo, this.currentHeader);
      }
      this.addCode("");
    }

procedures_call(block, parameter) {
      var funcName;
      if (block.procCode_.indexOf("%") !== -1) {
        funcName = block.procCode_.slice(0, block.procCode_.indexOf("%")).trim();
      } else {
        funcName = block.procCode_;
      }
      funcName = "DF_".concat(this.transTextForVar(funcName));
      var pt = [];
      for (var _i = 0; _i < block.procCode_.length; _i++) {
        if (block.procCode_[_i] === '%' && block.procCode_[_i + 1] === "s") {
          pt.push("%s");
        } else if (block.procCode_[_i] === '%' && block.procCode_[_i + 1] === "b") {
          pt.push("%b");
        } else if (block.procCode_[_i] === '%' && block.procCode_[_i + 1] === "n") {
          pt.push("%n");
        }
      }
      var id = funcName;
      var typeArrys = [];
      var part = [];
      var i = 0;
      for (var index in parameter) {
        if (parameter[index] && parameter[index].code !== "") {
          part.push(parameter[index].code);
          // let type = Procedures.typeJudgment(parameter[index].checkType || ['']);
          // if (pt[i] === "%b") {
          //     id += 'bool';
          // }
          // if (type !== "") {
          //     typeArrys.push(type);
          //     if (pt[i] !== "%b") id += 'String';
          // }else{
          //     if(pt[i] === "%b"){
          //         typeArrys.push('bool');
          //     }else{
          //         typeArrys.push('String');
          //     }
          //     if (pt[i] !== "%b") id += 'String';
          // }
          if (pt[i] === "%b") {
            id += 'bool';
            typeArrys.push('bool');
          } else if (pt[i] === "%n") {
            id += 'float';
            typeArrys.push('float');
          } else {
            id += 'String';
            typeArrys.push('String');
          }
          i++;
        }
      }
      var func = this.getUserCustomFunction(id);
      if (func) {
        func.funcInfo.argTypeArrys = typeArrys;
        this.addUserCustomFunction(func.funcInfo, func.header, true);
      } else {
        func = Object.create(null);
        func['name'] = funcName;
        func['id'] = id;
        func['argTypeArrys'] = typeArrys;
        func['argArrys'] = [];
        func['type'] = "void";
        this.addUserCustomFunction(func, null, true);
      }
      this.addCode("".concat(funcName, "(").concat(part.join(", "), ");"));
    }

static typeJudgment(typeArrys) {
      if (typeArrys.indexOf('int32_t') != -1 || typeArrys.indexOf('uint32_t') != -1 || typeArrys.indexOf('float') != -1) {
        return 'float';
      }
      if (typeArrys.indexOf('bool') != -1) {
        return 'bool';
      }
      if (typeArrys.indexOf('string') != -1) {
        return 'String';
      }
      return "";
    }

static getFuncInfo(self, block) {
      var info = Object.create(null);
      var customBlock = block.getInputTargetBlock("custom_block");
      var funcName;
      if (customBlock.procCode_.indexOf("%") !== -1) {
        funcName = customBlock.procCode_.slice(0, customBlock.procCode_.indexOf("%")).trim();
      } else {
        funcName = customBlock.procCode_;
      }
      info['name'] = "DF_".concat(self.transTextForVar(funcName));
      var typeArrys = Procedures.getFuncArgsTypeArray(customBlock.procCode_);
      var argArrys = customBlock.displayNames_.map(function (item, index) {
        var prefix = Procedures.getVariablePrefix(typeArrys[index]);
        item = prefix + self.transTextForVar(item);
        return item;
      });
      info['id'] = info.name;
      for (var index in typeArrys) {
        info['id'] += typeArrys[index];
      }
      info['argTypeArrys'] = typeArrys;
      info['argArrys'] = argArrys;
      info['type'] = "void";
      return info;
    }

static getFuncArgsTypeArray(procCode_) {
      var temp = [];
      while (procCode_.indexOf("%") !== -1) {
        var index = procCode_.indexOf("%");
        if (procCode_[index + 1] === "s") {
          temp.push("String");
        }
        if (procCode_[index + 1] === "n") {
          temp.push("float");
        }
        if (procCode_[index + 1] === "b") {
          temp.push("bool");
        }
        procCode_ = procCode_.slice(index + 1);
      }
      return temp;
    }

static getVariablePrefix(type) {
      var prefix = '';
      if (type === "argument_reporter_string_number" || type === 'String') {
        prefix = 'mind_s_';
      } else if (type === "argument_reporter_number" || type === 'float') {
        prefix = 'mind_n_';
      } else if (type === "argument_reporter_boolean" || type === 'bool') {
        prefix = 'mind_b_';
      }
      return prefix;
    }
}
