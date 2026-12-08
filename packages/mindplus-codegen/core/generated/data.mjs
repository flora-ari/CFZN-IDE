// Generated from pinned MindPlus 3038; see manifest.json and NOTICE.md.
// Method bodies and parameter text are preserved verbatim. No original factory is executed.
export class Data {
data_variable(block, parameter) {
      var name = Data.getVariableName(this, block, "VARIABLE");
      name = this.addVariable(name, name, 'number');
      this.addCode([name, this.ORDER_ATOMIC]);
    }

data_setvariableto(block, parameter) {
      var name = Data.getVariableName(this, block, "VARIABLE");
      name = this.addVariable(name, name, 'number');
      this.addCode("".concat(name, " = ").concat(parameter.VALUE.code, ";"));
    }

data_changevariableby(block, parameter) {
      var name = Data.getVariableName(this, block, "VARIABLE");
      name = this.addVariable(name, name, 'number');
      if (Number(parameter.VALUE.code) < 0) {
        this.addCode("".concat(name, " -= ").concat(Math.abs(Number(parameter.VALUE.code)), ";"));
      } else {
        this.addCode("".concat(name, " += ").concat(parameter.VALUE.code, ";"));
      }
    }

data_string(block, parameter) {
      var name = Data.getVariableName(this, block, "STRING");
      name = this.addVariable(name, name, 'string');
      this.addCode([name, this.ORDER_ATOMIC]);
    }

data_setStringto(block, parameter) {
      var name = Data.getVariableName(this, block, "STRING");
      name = this.addVariable(name, name, 'string');
      this.addCode("".concat(name, " = ").concat(parameter.VALUE.code, ";"));
    }

data_stringStartWith(block, parameter) {
      var name = Data.getVariableName(this, block, "STRING");
      name = this.addVariable(name, name, 'string');
      this.addCode(["".concat(name, ".startsWith(").concat(parameter.VALUE.code, ")"), this.ORDER_ATOMIC]);
    }

data_listcontents(block, parameter) {
      var name = Data.getVariableName(this, block, "LIST");
      name = this.addVariable(name, name, 'list');
      this.addInclude('SimpleList', '#include <SimpleList.h>');
      this.addCode([name, this.ORDER_ATOMIC]);
    }

data_addtolist(block, parameter) {
      var name = Data.getVariableName(this, block, "LIST");
      name = this.addVariable(name, name, 'list');
      this.addInclude('SimpleList', '#include <SimpleList.h>');
      this.addCode("".concat(name, ".push_back(").concat(parameter.ITEM.code, ");"));
    }

data_deleteoflist(block, parameter) {
      var name = Data.getVariableName(this, block, "LIST");
      name = this.addVariable(name, name, 'list');
      this.addInclude('SimpleList', '#include <SimpleList.h>');
      this.addCode("".concat(name, ".remove(").concat(parameter.INDEX.code, "-1);"));
    }

data_deletealloflist(block, parameter) {
      var name = Data.getVariableName(this, block, "LIST");
      name = this.addVariable(name, name, 'list');
      this.addInclude('SimpleList', '#include <SimpleList.h>');
      this.addCode("".concat(name, ".clear();"));
    }

data_insertatlist(block, parameter) {
      var name = Data.getVariableName(this, block, "LIST");
      var index = parameter.INDEX.code < 1 ? 1 : parameter.INDEX.code;
      name = this.addVariable(name, name, 'list');
      this.addInclude('SimpleList', '#include <SimpleList.h>');
      this.addCode("".concat(name, ".insert(").concat(index, "-1, ").concat(parameter.ITEM.code, ");"));
    }

data_replaceitemoflist(block, parameter) {
      var name = Data.getVariableName(this, block, "LIST");
      var index = parameter.INDEX.code < 1 ? 1 : parameter.INDEX.code;
      name = this.addVariable(name, name, 'list');
      this.addInclude('SimpleList', '#include <SimpleList.h>');
      this.addCode("".concat(name, ".replace(").concat(index, "-1, ").concat(parameter.ITEM.code, ");"));
    }

data_itemoflist(block, parameter) {
      var name = Data.getVariableName(this, block, "LIST");
      var index = parameter.INDEX.code < 1 ? 1 : parameter.INDEX.code;
      name = this.addVariable(name, name, 'list');
      this.addInclude('SimpleList', '#include <SimpleList.h>');
      this.addCode(["".concat(name, "[").concat(index, "-1]"), this.ORDER_ATOMIC]);
    }

data_itemnumoflist(block, parameter) {
      var name = Data.getVariableName(this, block, "LIST");
      name = this.addVariable(name, name, 'list');
      this.addInclude('SimpleList', '#include <SimpleList.h>');
      this.addCode(["".concat(name, ".indexOf(").concat(parameter.ITEM.code, ")"), this.ORDER_ATOMIC]);
    }

data_lengthoflist(block, parameter) {
      var name = Data.getVariableName(this, block, "LIST");
      name = this.addVariable(name, name, 'list');
      this.addInclude('SimpleList', '#include <SimpleList.h>');
      this.addCode(["".concat(name, ".size()"), this.ORDER_ATOMIC]);
    }

data_listcontainsitem(block, parameter) {
      var name = Data.getVariableName(this, block, "LIST");
      name = this.addVariable(name, name, 'list');
      this.addInclude('SimpleList', '#include <SimpleList.h>');
      this.addCode(["".concat(name, ".contains(").concat(parameter.ITEM.code, ")"), this.ORDER_ATOMIC]);
    }

static getVariableName(self, block, type) {
      var name = block.getField(type).text_;
      return self.transTextForVar(name);
    }
}
