// Generated from pinned MindPlus 3036; see manifest.json and NOTICE.md.
// Method bodies and parameter text are preserved verbatim. No original factory is executed.
export class Control {
control_wait(block, parameter) {
      var time = parameter.DURATION.code;
      // 判断是否为十进制数
      var regx = /(^-?\d+$)|(^(-?\d+)(\.\d+)?$)/;
      if (regx.test(time)) {
        time = Number(time) * 1000;
      } else {
        time = "".concat(time, " * 1000");
      }
      this.addCode("delay(".concat(time, ");"));
    }

control_repeat(block, parameter) {
      var count = parameter.TIMES.code;
      var code;
      var yieldCode = Control.getYieldCode(this);
      if (parameter.SUBSTACK.code) {
        code = 'for (int index = 0; ' + 'index < ' + count + '; ' + 'index++) {\n\t' + parameter.SUBSTACK.code + (yieldCode === "" ? yieldCode : "\n\t".concat(yieldCode)) + '\n\t}';
      } else {
        code = 'for (int index = 0; ' + 'index < ' + count + '; ' + 'index++) {\n\t' + yieldCode + '\n\t}';
      }
      this.addCode(this.formatCodeInBraces(code));
    }

control_if(block, parameter) {
      var argument0 = parameter.CONDITION.code;
      argument0 = "".concat(argument0);
      var code;
      if (parameter.SUBSTACK.code) {
        code = 'if (' + argument0 + ') {\n\t' + parameter.SUBSTACK.code + '\n\t}';
      } else {
        code = 'if (' + argument0 + ') {\n\t\n\t}';
      }
      this.addCode(this.formatCodeInBraces(code));
    }

control_if_else(block, parameter) {
      var argument0 = parameter.CONDITION.code;
      argument0 = "".concat(argument0);
      var code;
      if (parameter.SUBSTACK.code) {
        code = "if (" + argument0 + ") {\n" + parameter.SUBSTACK.code + "\n}\n";
      } else {
        code = "if (" + argument0 + ") {\n}\n";
      }
      if (parameter.SUBSTACK2.code) {
        code += "  else {\n" + parameter.SUBSTACK2.code + "\n}";
      } else {
        code += "  else {\n}";
      }
      this.addCode(this.formatCodeInBraces(code));
    }

control_if_else_special(block, parameter) {
      var code;
      var len = block.count ? parseInt((block.count + '').replace(/e/, '')) : 1;
      var count_type = block.count ? (block.count + '').match(/e/, '') : false;
      for (var i = 0; i < len; i++) {
        var index = i > 0 ? i + 1 : '';
        var condition = parameter["CONDITION" + index] ? parameter["CONDITION" + index].code : false;
        var substack = parameter["SUBSTACK" + index] ? parameter["SUBSTACK" + index].code || "" : "";
        // if(i == 0 && parameter["CONDITION"+index]){
        if (i == 0 || i < len - 1) {
          if (i == 0) {
            code = "if (" + condition + ") {\n" + substack + "\n}";
          } else {
            code += "\n else if (" + condition + ") {\n" + substack + "\n}";
          }
        }
        if (i == 1 && len == 2 || i >= 1 && i == len - 1) {
          if (count_type) {
            // code += "\n else {\n" + substack + "\n}";
            code += "\n else if (" + condition + ") {\n" + substack + "\n}";
          } else {
            code += "\n else {\n" + substack + "\n}";
          }
        } else if (i == 1 && len == 1) {
          code += "\n";
        }
      }
      this.addCode(this.formatCodeInBraces(code));
      /*if (parameter.SUBSTACK.code) {
        code = "if (" + argument0 + ") {\n" + parameter.SUBSTACK.code + "\n}\n";
      } else {
        code = "if (" + argument0 + ") {\n}\n";
      }
      if (parameter.SUBSTACK2.code) {
        code += "  else {\n" + parameter.SUBSTACK2.code + "\n}";
      } else {
        code += "  else {\n}";
      }*/
      // this.addCode(this.formatCodeInBraces(code));
    }

control_wait_until(block, parameter) {
      var argument0 = parameter.CONDITION.code;
      argument0 = "!".concat(argument0);
      var yieldCode = Control.getYieldCode(this);
      var code = 'while (' + argument0 + ') {' + yieldCode + '}';
      this.addCode(code);
    }

control_repeat_until(block, parameter) {
      var argument0 = parameter.CONDITION.code;
      argument0 = "!".concat(argument0);
      var code;
      var yieldCode = Control.getYieldCode(this);
      if (parameter.SUBSTACK.code) {
        code = 'while (' + argument0 + ') {\n\t' + parameter.SUBSTACK.code + (yieldCode === "" ? yieldCode : "\n\t".concat(yieldCode)) + '\n\t}';
      } else {
        code = 'while (' + argument0 + ') {\n\t' + yieldCode + '\n\t}';
      }
      this.addCode(this.formatCodeInBraces(code));
    }

control_loop(block, parameter) {
      var code;
      var yieldCode = Control.getYieldCode(this);
      if (parameter.SUBSTACK.code) {
        code = 'while (1) {\n\t' + parameter.SUBSTACK.code + (yieldCode === "" ? yieldCode : "\n\t".concat(yieldCode)) + '\n\t}';
      } else {
        code = 'while (1) {\n\t' + yieldCode + '\n\t}';
      }
      this.addCode(this.formatCodeInBraces(code));
    }

static getYieldCode(self) {
      if (self.getBoardSeries(self.board) === 'microbitSeries' || self.getBoardSeries(self.board) === 'mega2560Series' || self.getBoardSeries(self.board) === 'mpythonSeries') {
        return "yield();";
      }
      return "";
    }
}
