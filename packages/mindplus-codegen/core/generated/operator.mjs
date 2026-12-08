// Generated from pinned MindPlus 3037; see manifest.json and NOTICE.md.
// Method bodies and parameter text are preserved verbatim. No original factory is executed.
export class Operator {
operator_add(block, parameter) {
      var code = parameter.NUM1.code + " + " + parameter.NUM2.code;
      this.addCode([code, this.ORDER_ADDITIVE]);
    }

operator_subtract(block, parameter) {
      var code = parameter.NUM1.code + " - " + parameter.NUM2.code;
      this.addCode([code, this.ORDER_ADDITIVE]);
    }

operator_multiply(block, parameter) {
      var code = parameter.NUM1.code + " * " + parameter.NUM2.code;
      this.addCode([code, this.ORDER_ADDITIVE]);
    }

operator_divide(block, parameter) {
      var code = parameter.NUM1.code + " / " + parameter.NUM2.code;
      this.addCode([code, this.ORDER_ADDITIVE]);
    }

operator_random(block, parameter) {
      var code = "random(".concat(parameter.FROM.code, ", ").concat(parameter.TO.code, "+1)");
      if (this.board != 'esp8266' && this.board != 'pico' && this.board != 'esp32s3bit') {
        this.addSetupMainTop("dfrobotRandomSeed", "dfrobotRandomSeed();");
      }
      this.addCode([code, this.ORDER_UNARY_POSTFIX]);
    }

operator_lt(block, parameter) {
      var p1 = parameter.OPERAND1.code;
      var p2 = parameter.OPERAND2.code;
      var par = Operator.getOpParameters(p1, p2, parameter.OPERAND1.parType, parameter.OPERAND2.parType);
      var code = par[0] + "<" + par[1];
      this.addCode([code, this.ORDER_RELATIONAL]);
    }

operator_equals(block, parameter) {
      var p1 = parameter.OPERAND1.code;
      var p2 = parameter.OPERAND2.code;
      var par = Operator.getOpParameters2(p1, p2, parameter.OPERAND1.parType, parameter.OPERAND2.parType);
      var code = par[0] + "==" + par[1];
      this.addCode([code, this.ORDER_EQUALITY]);
    }

operator_lt_equals(block, parameter) {
      var p1 = parameter.OPERAND1.code;
      var p2 = parameter.OPERAND2.code;
      var par = Operator.getOpParameters(p1, p2, parameter.OPERAND1.parType, parameter.OPERAND2.parType);
      var code = par[0] + "<=" + par[1];
      this.addCode([code, this.ORDER_RELATIONAL]);
    }

operator_gt(block, parameter) {
      var p1 = parameter.OPERAND1.code;
      var p2 = parameter.OPERAND2.code;
      var par = Operator.getOpParameters(p1, p2, parameter.OPERAND1.parType, parameter.OPERAND2.parType);
      var code = par[0] + ">" + par[1];
      this.addCode([code, this.ORDER_RELATIONAL]);
    }

operator_gt_equals(block, parameter) {
      var p1 = parameter.OPERAND1.code;
      var p2 = parameter.OPERAND2.code;
      var par = Operator.getOpParameters(p1, p2, parameter.OPERAND1.parType, parameter.OPERAND2.parType);
      var code = par[0] + ">=" + par[1];
      this.addCode([code, this.ORDER_RELATIONAL]);
    }

operator_and(block, parameter) {
      var code = parameter.OPERAND1.code + " && " + parameter.OPERAND2.code;
      this.addCode([code, this.ORDER_LOGICAL_AND]);
    }

operator_or(block, parameter) {
      var code = parameter.OPERAND1.code + " || " + parameter.OPERAND2.code;
      this.addCode([code, this.ORDER_LOGICAL_OR]);
    }

operator_not(block, parameter) {
      var code = '!' + parameter.OPERAND.code + '';
      this.addCode([code, this.ORDER_UNARY_PREFIX]);
    }

operator_join(block, parameter) {
      var code = "String(".concat(parameter.STRING1.code, ") + String(").concat(parameter.STRING2.code, ")");
      this.addCode([code, this.ORDER_UNARY_POSTFIX]);
    }

operator_letter_of(block, parameter) {
      var code = "String(String(".concat(parameter.STRING.code, ").charAt(").concat(parameter.LETTER.code, "-1))");
      this.addCode([code, this.ORDER_UNARY_POSTFIX]);
    }

operator_length(block, parameter) {
      var code = "String(".concat(parameter.STRING.code, ").length()");
      this.addCode([code, this.ORDER_UNARY_POSTFIX]);
    }

operator_contains(block, parameter) {
      var code = "(String(".concat(parameter.STRING1.code, ").indexOf(String(").concat(parameter.STRING2.code, ")) != -1)");
      this.addCode([code, this.ORDER_UNARY_POSTFIX]);
    }

operator_textsrobotseven(block, parameter) {
      var str2 = parameter.STRING2.code;
      var str3 = parameter.STRING3.code;
      var title1 = parameter.LIST1.code; //forward+ reverse-
      var title2 = parameter.LIST2.code;
      var strEnd = parameter.STRING1.code;
      var code;
      this.addInclude("DFString", '#include <DFString.h>');
      if (title1 === 'first' && title2 === 'first') {
        code = "dfstring.substring(".concat(strEnd, ",0,").concat(str2, ",0,").concat(str3, ")");
      } else if (title1 === 'first' && title2 === 'last') {
        code = "dfstring.substring(".concat(strEnd, ",0,").concat(str2, ",1,").concat(str3, ")");
      } else if (title1 === 'last' && title2 === 'first') {
        code = "dfstring.substring(".concat(strEnd, ",1,").concat(str2, ",0,").concat(str3, ")");
      } else {
        code = "dfstring.substring(".concat(strEnd, ",1,").concat(str2, ",1,").concat(str3, ")");
      }
      this.addCode([code, this.ORDER_UNARY_POSTFIX]);
    }

operator_textsrobotsevenNew(block, parameter) {
      this.addInclude('DFString', '#include <DFString.h>');
      var string1 = typeof parameter.STRING1.code == "number" ? "\"".concat(parameter.STRING1.code, "\"") : parameter.STRING1.code;
      var string2 = typeof parameter.STRING2.code == "number" ? "\"".concat(parameter.STRING2.code, "\"") : parameter.STRING2.code;
      var code;
      if (parameter.LIST1.code === 'first') {
        code = "dfstring.indexOf(String(".concat(string1, "), String(").concat(string2, "))");
      } else {
        code = "dfstring.lastIndexOf(String(".concat(string1, "), String(").concat(string2, "))");
      }
      this.addCode([code, this.ORDER_UNARY_POSTFIX]);
    }

operator_mod(block, parameter) {
      var code = "(int32_t(".concat(parameter.NUM1.code, ")) % (int32_t(").concat(parameter.NUM2.code, "))");
      this.addCode([code, this.ORDER_MULTIPLICATIVE]);
    }

operator_round(block, parameter) {
      var code = "round(".concat(parameter.NUM.code, ")");
      this.addCode([code, this.ORDER_UNARY_POSTFIX]);
    }

operator_mathop(block, parameter) {
      var operator = parameter.OPERATOR.code;
      var num = parameter.NUM.code;
      var args = Operator.getOpCode(operator, num, this.ORDER_UNARY_POSTFIX, this.ORDER_MULTIPLICATIVE);
      this.addCode([args[0], args[1]]);
    }

operator_stringToNum(block, parameter) {
      var code;
      if (parameter.TYPE.code == 'Integer') {
        code = "String(".concat(parameter.STRING.code, ").toInt()");
      } else {
        code = "String(".concat(parameter.STRING.code, ").toFloat()");
      }
      this.addCode([code, this.ORDER_UNARY_POSTFIX]);
    }

operator_numToASCII(block, parameter) {
      var code = "String(char(".concat(parameter.NUM.code, "))");
      this.addCode([code, this.ORDER_UNARY_POSTFIX]);
    }

operator_stringToASCII(block, parameter) {
      var code = "";
      if (parameter.STRING.parType !== "text") {
        code = "toascii(".concat(parameter.STRING.code, ".charAt(0))");
      } else {
        if (parameter.STRING.codeType === "string") {
          parameter.STRING.code = parameter.STRING.code[1];
        } else {
          parameter.STRING.code = String(parameter.STRING.code)[0];
        }
        code = "toascii('".concat(parameter.STRING.code, "')");
      }
      this.addCode([code, this.ORDER_UNARY_POSTFIX]);
    }

operator_numToString(block, parameter) {
      var code = "String(".concat(parameter.NUM.code, ")");
      this.addCode([code, this.ORDER_UNARY_POSTFIX]);
    }

operator_map(block, parameter) {
      var fromhigh = parameter.FROMHIGH.code;
      var fromlow = parameter.FROMLOW.code;
      var tohigh = parameter.TOHIGH.code;
      var tolow = parameter.TOLOW.code;
      var value = parameter.VALUE.code;
      var code = "map(".concat(value, ", ").concat(fromlow, ", ").concat(fromhigh, ", ").concat(tolow, ", ").concat(tohigh, ")");
      this.addCode([code, this.ORDER_UNARY_POSTFIX]);
    }

operator_constrain(block, parameter) {
      var max = parameter.MAX.code;
      var min = parameter.MIN.code;
      var value = parameter.VALUE.code;
      var code = "constrain(".concat(value, ", ").concat(min, ", ").concat(max, ")");
      this.addCode([code, this.ORDER_UNARY_POSTFIX]);
    }

static getOpCode(op, num, order1, order2) {
      var args = [];
      switch (op) {
        case 'abs':
          args[0] = "abs(".concat(num, ")");
          args[1] = order1;
          break;
        case 'floor':
          args[0] = "floor(".concat(num, ")");
          args[1] = order1;
          break;
        case 'ceiling':
          args[0] = "ceil(".concat(num, ")");
          args[1] = order1;
          break;
        case 'sqrt':
          args[0] = "sqrt(".concat(num, ")");
          args[1] = order1;
          break;
        case 'sin':
          args[0] = "sin((float)".concat(num, " / 180 * PI)");
          args[1] = order1;
          break;
        case 'cos':
          args[0] = "cos((float)".concat(num, " / 180 * PI)");
          args[1] = order1;
          break;
        case 'tan':
          args[0] = "tan((float)".concat(num, " / 180 * PI)");
          args[1] = order1;
          break;
        case 'asin':
          args[0] = "asin(".concat(num, ") / PI * 180");
          args[1] = order2;
          break;
        case 'acos':
          args[0] = "acos(".concat(num, ") / PI * 180");
          args[1] = order2;
          break;
        case 'atan':
          args[0] = "atan(".concat(num, ") / PI * 180");
          args[1] = order2;
          break;
        case 'ln':
          args[0] = "log(".concat(num, ")");
          args[1] = order1;
          break;
        case 'log':
          args[0] = "log10(".concat(num, ")");
          args[1] = order2;
          break;
        case 'e ^':
          args[0] = "exp(".concat(num, ")");
          args[1] = order1;
          break;
        case '10 ^':
          args[0] = "pow(10, ".concat(num, ")");
          args[1] = order1;
          break;
        default:
          args[0] = "abs(".concat(num, ")");
          args[1] = order1;
          break;
      }
      return args;
    }

static getOpParameters(p1, p2, type1, type2) {
      if (type1 === "text") {
        p1 = p1.substr(1, p1.length - 2);
        p1 = p1 === "" ? 0 : p1;
        if (!isNaN(Number(p1))) {
          p1 = Number(p1);
        } else {
          if (p1[0] === "\\" && p1[p1.length - 1] === "\"") {
            p1 = p1.substr(1, p1.length - 3) + "\"";
          } else {
            p1 = "\"".concat(p1, "\"");
          }
        }
      }
      if (type2 === "text") {
        p2 = p2.substr(1, p2.length - 2);
        p2 = p2 === "" ? 0 : p2;
        if (!isNaN(Number(p2))) {
          p2 = Number(p2);
        } else {
          if (p2[0] === "\\" && p2[p2.length - 1] === "\"") {
            p2 = p2.substr(1, p2.length - 3) + "\"";
          } else {
            p2 = "\"".concat(p2, "\"");
          }
        }
      }
      return [p1, p2];
    }

static getOpParameters2(p1, p2, type1, type2) {
      if (type1 === "text") {
        p1 = p1.substr(1, p1.length - 2);
        p1 = p1 === "" ? 0 : p1;
        if (!isNaN(Number(p1))) {
          p1 = Number(p1);
        } else {
          if (p1[0] === "\\" && p1[p1.length - 1] === "\"") {
            p1 = p1.substr(1, p1.length - 3) + "\"";
          } else {
            p1 = "String(\"".concat(p1, "\")");
          }
        }
      }
      if (type2 === "text") {
        p2 = p2.substr(1, p2.length - 2);
        p2 = p2 === "" ? 0 : p2;
        if (!isNaN(Number(p2))) {
          p2 = Number(p2);
        } else {
          if (p2[0] === "\\" && p2[p2.length - 1] === "\"") {
            p2 = p2.substr(1, p2.length - 3) + "\"";
          } else {
            p2 = "String(\"".concat(p2, "\")");
          }
        }
      }
      return [p1, p2];
    }
}
