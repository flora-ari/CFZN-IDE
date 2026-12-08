// Reviewed pure formatter methods from original application module586. See evidence/source-methods.json.
export class SourceFormatter {
formatCodeInBraces(code) {
      var arr = this.trimItem(code.split("\n"));
      var result = this.formatArrCode(arr);
      return result;
    }
trimItem(arr) {
      var temp = [];
      for (var i = 0; i < arr.length; i++) {
        if (arr[i]) {
          temp.push(arr[i].trim());
        }
      }
      return temp;
    }
formatArrCode(arr) {
      var symbol = "\n\t";
      var temp = arr.slice(0);
      var len = temp.length;
      for (var i = 0; i < len; i++) {
        if (temp[i].indexOf("{") !== -1 && temp[i].trim()[temp[i].length - 1] === "{") {
          symbol += "\t";
        }
        if (temp[i].indexOf("}") !== -1 && temp[i].length === 1) {
          temp[i - 1] = temp[i - 1].slice(0, temp[i - 1].length - 1);
          symbol = symbol.slice(0, symbol.length - 1);
        }
        if (symbol === "\n\t") {
          temp[i] = temp[i] + "\n\t";
        } else {
          temp[i] = temp[i] + symbol;
        }
      }
      if (len > 0) {
        temp[len - 1] = temp[len - 1].replace(/(\s*$)/g, "");
      }
      return temp.join("");
    }
}
