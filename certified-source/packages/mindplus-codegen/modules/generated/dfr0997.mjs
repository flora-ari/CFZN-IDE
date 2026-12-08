// Pinned MindPlus 3814; original function expressions retained. See manifest.json and NOTICE.md.
class DFR0997 {}
Object.defineProperty(DFR0997.prototype, "initIIC", {value: function initIIC(block, parameter) {
      this.addInclude('DFRobot_LcdDisplay.h', '#include "DFRobot_LcdDisplay.h"');
      this.addObject('DFRobot_LcdDisplay', 'DFRobot_Lcd_IIC', 'lcd;', true);
      this.addSetup("lcd.begin();", "lcd.begin();");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0997.prototype, "initSerial", {value: function initSerial(block, parameter) {
      var rx = parameter.RX.code;
      var tx = parameter.TX.code;
      var serial = parameter.SERIALPORT.code;
      switch (serial) {
        case 'Hardware Serial':
          serial = 'Serial';
          break;
        case 'Hardware Serial1':
          serial = 'Serial1';
          break;
        case 'Hardware Serial2':
          serial = 'Serial2';
          break;
        case 'Hardware Serial3':
          serial = 'Serial3';
          break;
        case 'Software Serial':
          serial = 'softSerial';
          break;
        default:
          serial = 'Serial';
          break;
      }
      if (this.board === 'microbit') {
        rx = rx.replace(/P/g, "");
        tx = tx.replace(/P/g, "");
        this.addInclude('DFRobot_LcdDisplay.h', '#include "DFRobot_LcdDisplay.h"');
        this.addInclude('#include <SoftwareSerial.h>', '#include <SoftwareSerial.h>');
        this.addObject("softSerialLcd();", "SoftwareSerial", "softSerialLcd(".concat(rx, ", ").concat(tx, ");"));
        this.addObject('DFRobot_LcdDisplay', 'DFRobot_Lcd_UART', 'lcd(softSerialLcd);', true);
        this.addSetup("softSerialLcd.begin(9600)", "softSerialLcd.begin(9600);");
        this.addSetup("lcd.begin();", "lcd.begin();");
      }
      if (this.board === 'esp32') {
        if (serial === 'softSerial') {
          this.addInclude('DFRobot_LcdDisplay.h', '#include "DFRobot_LcdDisplay.h"');
          this.addInclude('#include <SoftwareSerial.h>', '#include <SoftwareSerial.h>');
          this.addObject("softSerialLcd();", "SoftwareSerial", "softSerialLcd(".concat(rx, ", ").concat(tx, ");"));
          this.addObject('DFRobot_LcdDisplay', 'DFRobot_Lcd_UART', 'lcd(softSerialLcd);', true);
          this.addSetup("softSerialLcd.begin(9600)", "softSerialLcd.begin(9600);");
          this.addSetup("lcd.begin();", "lcd.begin();");
        } else {
          this.addInclude('DFRobot_LcdDisplay.h', '#include "DFRobot_LcdDisplay.h"');
          this.addObject('DFRobot_LcdDisplay', 'DFRobot_Lcd_UART', "lcd(".concat(serial, ");"), true);
          this.addSetup("".concat(serial, "Lcd.begin(9600)"), "".concat(serial, ".begin(9600, ").concat(rx, ", ").concat(tx, ");"));
          this.addSetup("lcd.begin();", "lcd.begin();");
        }
      }
      if (this.board === 'arduino') {
        this.addInclude('DFRobot_LcdDisplay.h', '#include "DFRobot_LcdDisplay.h"');
        this.addInclude('#include <SoftwareSerial.h>', '#include <SoftwareSerial.h>');
        this.addObject("softSerialLcd();", "SoftwareSerial", "softSerialLcd(".concat(rx, ", ").concat(tx, ");"));
        this.addObject('DFRobot_LcdDisplay', 'DFRobot_Lcd_UART', 'lcd(softSerialLcd);', true);
        this.addSetup("softSerialLcd.begin(9600)", "softSerialLcd.begin(9600);");
        this.addSetup("lcd.begin();", "lcd.begin();");
      }
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0997.prototype, "clearScreen", {value: function clearScreen(block, parameter) {
      this.addInclude('DFRobot_LcdDisplay.h', '#include "DFRobot_LcdDisplay.h"');
      this.addObject('DFRobot_LcdDisplay', 'DFRobot_Lcd_IIC', 'lcd;', false);
      this.addSetup("lcd.begin();", "lcd.begin();");
      this.addCode("lcd.cleanScreen();");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0997.prototype, "setBgColor", {value: function setBgColor(block, parameter) {
      var color = parameter.COLOR.code;
      this.addInclude('DFRobot_LcdDisplay.h', '#include "DFRobot_LcdDisplay.h"');
      this.addObject('DFRobot_LcdDisplay', 'DFRobot_Lcd_IIC', 'lcd;', false);
      this.addSetup("lcd.begin();", "lcd.begin();");
      this.addCode("lcd.setBackgroundColor(".concat(color, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0997.prototype, "rgbToColor", {value: function rgbToColor(block, parameter) {
      var red = parameter.RED.code;
      var green = parameter.GREEN.code;
      var blue = parameter.BLUE.code;
      var func = ['uint32_t rgbToColor(uint8_t r, uint8_t g, uint8_t b)', '{', '  return (uint32_t)((((uint32_t)r<<16) | ((uint32_t)g<<8)) | (uint32_t)b);', '}'];
      this.addFunction("rgbToColor", "uint32_t", "rgbToColor", "uint8_t r, uint8_t g, uint8_t b", func);
      this.addCode(["rgbToColor(round(".concat(red, "), round(").concat(green, "), round(").concat(blue, "))"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0997.prototype, "setBgImage", {value: function setBgImage(block, parameter) {
      var image = parameter.IMAGE.code;
      this.addInclude('DFRobot_LcdDisplay.h', '#include "DFRobot_LcdDisplay.h"');
      this.addObject('DFRobot_LcdDisplay', 'DFRobot_Lcd_IIC', 'lcd;', false);
      this.addSetup("lcd.begin();", "lcd.begin();");
      this.addCode("lcd.setBackgroundImg(1, ".concat(image, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0997.prototype, "displayText", {value: function displayText(block, parameter) {
      var text = parameter.TEXT.code;
      var num = parameter.NUM.code;
      var x = parameter.X.code;
      var y = parameter.Y.code;
      var size = parameter.SIZE.code;
      var color = parameter.COLOR.code;
      size = size === 'big' ? 1 : 2;
      this.addInclude('DFRobot_LcdDisplay.h', '#include "DFRobot_LcdDisplay.h"');
      this.addObject('DFRobot_LcdDisplay', 'DFRobot_Lcd_IIC', 'lcd;', false);
      this.addSetup("lcd.begin();", "lcd.begin();");
      this.addCode("lcd.updateString(".concat(num, ", ").concat(x, ", ").concat(y, ", ").concat(text, ", ").concat(size, ", ").concat(color, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0997.prototype, "getTime", {value: function getTime(block, parameter) {
      var hour = parameter.HOUR.code;
      var min = parameter.MIN.code;
      var sec = parameter.SEC.code;
      if (parameter.HOUR.parType === "data_variable") {
        hour = "(".concat(hour, " < 10 ? String(\"0\") + String((int)").concat(hour, ") : String((int)").concat(hour, "))");
      } else {
        hour = "String(\"".concat(hour < 10 ? "0" + hour : "" + hour, "\")");
      }
      if (parameter.MIN.parType === "data_variable") {
        min = "(".concat(min, " < 10 ? String(\"0\") + String((int)").concat(min, ") : String((int)").concat(min, "))");
      } else {
        min = "String(\"".concat(min < 10 ? "0" + min : "" + min, "\")");
      }
      if (parameter.SEC.parType === "data_variable") {
        sec = "(".concat(sec, " < 10 ? String(\"0\") + String((int)").concat(sec, ") : String((int)").concat(sec, "))");
      } else {
        sec = "String(\"".concat(sec < 10 ? "0" + sec : "" + sec, "\")");
      }
      this.addInclude('DFRobot_LcdDisplay.h', '#include "DFRobot_LcdDisplay.h"');
      this.addObject('DFRobot_LcdDisplay', 'DFRobot_Lcd_IIC', 'lcd;', false);
      this.addSetup("lcd.begin();", "lcd.begin();");
      this.addCode("".concat(hour, " + \":\" + ").concat(min, " + \":\" + ").concat(sec));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0997.prototype, "displayImage", {value: function displayImage(block, parameter) {
      var num = parameter.NUM.code;
      var name = parameter.NAME.code;
      var x = parameter.X.code;
      var y = parameter.Y.code;
      var size = parameter.SIZE.code;
      this.addInclude('DFRobot_LcdDisplay.h', '#include "DFRobot_LcdDisplay.h"');
      this.addObject('DFRobot_LcdDisplay', 'DFRobot_Lcd_IIC', 'lcd;', false);
      this.addSetup("lcd.begin();", "lcd.begin();");
      this.addCode("lcd.updateIcon(".concat(num, ", ").concat(x, ", ").concat(y, ", ").concat(name, ", ").concat(size, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0997.prototype, "rotateImage", {value: function rotateImage(block, parameter) {
      var num = parameter.NUM.code;
      var angle = parameter.ANGLE.code;
      this.addInclude('DFRobot_LcdDisplay.h', '#include "DFRobot_LcdDisplay.h"');
      this.addObject('DFRobot_LcdDisplay', 'DFRobot_Lcd_IIC', 'lcd;', false);
      this.addSetup("lcd.begin();", "lcd.begin();");
      this.addCode("lcd.setAngleIcon(".concat(num, ", ").concat(angle, " * 10);"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0997.prototype, "displayGif", {value: function displayGif(block, parameter) {
      var num = parameter.NUM.code;
      var name = parameter.NAME.code;
      var x = parameter.X.code;
      var y = parameter.Y.code;
      this.addInclude('DFRobot_LcdDisplay.h', '#include "DFRobot_LcdDisplay.h"');
      this.addObject('DFRobot_LcdDisplay', 'DFRobot_Lcd_IIC', 'lcd;', false);
      this.addSetup("lcd.begin();", "lcd.begin();");
      this.addCode("lcd.updateGif(".concat(num, ", ").concat(x, ", ").concat(y, ", ").concat(name, ", 64);"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0997.prototype, "deleteWidget", {value: function deleteWidget(block, parameter) {
      var widget = parameter.WIDGET.code;
      var num = parameter.NUM.code;
      this.addInclude('DFRobot_LcdDisplay.h', '#include "DFRobot_LcdDisplay.h"');
      this.addObject('DFRobot_LcdDisplay', 'DFRobot_Lcd_IIC', 'lcd;', false);
      this.addSetup("lcd.begin();", "lcd.begin();");
      if (parameter.WIDGET.parType !== 'dfr0997.menu.widgetAllMenu') {
        this.addCode("lcd.deleteWidget(".concat(widget, ", ").concat(num, ");"));
        return;
      }
      switch (widget) {
        case 'Slider':
          this.addCode("lcd.deleteSlider(".concat(num, ");"));
          break;
        case 'Bar':
          this.addCode("lcd.deleteBar(".concat(num, ");"));
          break;
        case 'Compass':
          this.addCode("lcd.deleteCompass(".concat(num, ");"));
          break;
        case 'Gauge':
          this.addCode("lcd.deleteGauge(".concat(num, ");"));
          break;
        case 'LineMeter':
          this.addCode("lcd.deleteLineMeter(".concat(num, ");"));
          break;
        case 'Chart':
          this.addCode("lcd.deleteChart(".concat(num, ");"));
          break;
        case 'Text':
          this.addCode("lcd.deleteString(".concat(num, ");"));
          break;
        case 'Line':
          this.addCode("lcd.deleteLine(".concat(num, ");"));
          break;
        case 'Rectangle':
          this.addCode("lcd.deleteRect(".concat(num, ");"));
          break;
        case 'Circle':
          this.addCode("lcd.deleteCircle(".concat(num, ");"));
          break;
        case 'Triangle':
          this.addCode("lcd.deleteTriangle(".concat(num, ");"));
          break;
        case 'Icon':
          this.addCode("lcd.deleteIcon(".concat(num, ");"));
          break;
        case 'Gif':
          this.addCode("lcd.deleteGif(".concat(num, ");"));
          break;
        default:
          break;
      }
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0997.prototype, "drawLine", {value: function drawLine(block, parameter) {
      var num = parameter.NUM.code;
      var x1 = parameter.X1.code;
      var y1 = parameter.Y1.code;
      var x2 = parameter.X2.code;
      var y2 = parameter.Y2.code;
      var w = parameter.WIDTH.code;
      var color = parameter.COLOR.code;
      this.addInclude('DFRobot_LcdDisplay.h', '#include "DFRobot_LcdDisplay.h"');
      this.addObject('DFRobot_LcdDisplay', 'DFRobot_Lcd_IIC', 'lcd;', false);
      this.addSetup("lcd.begin();", "lcd.begin();");
      this.addCode("lcd.updateLine(".concat(num, ", ").concat(x1, ", ").concat(y1, ", ").concat(x2, ", ").concat(y2, ", ").concat(w, ", ").concat(color, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0997.prototype, "drawRectangle", {value: function drawRectangle(block, parameter) {
      var num = parameter.NUM.code;
      var x = parameter.X.code;
      var y = parameter.Y.code;
      var w = parameter.W.code;
      var h = parameter.H.code;
      var lineW = parameter.WIDTH.code;
      var boColor = parameter.BOCOLOR.code;
      var fill = parameter.FILL.code;
      var fColor = parameter.FCOLOR.code;
      var round = parameter.ROUND.code;
      fill = fill === 'true' ? 1 : 0;
      round = round === 'true' ? 1 : 0;
      this.addInclude('DFRobot_LcdDisplay.h', '#include "DFRobot_LcdDisplay.h"');
      this.addObject('DFRobot_LcdDisplay', 'DFRobot_Lcd_IIC', 'lcd;', false);
      this.addSetup("lcd.begin();", "lcd.begin();");
      this.addCode("lcd.updateRect(".concat(num, ", ").concat(x, ", ").concat(y, ", ").concat(w, ", ").concat(h, ", ").concat(lineW, ", ").concat(boColor, ", ").concat(fill, ", ").concat(fColor, ", ").concat(round, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0997.prototype, "drawCircle", {value: function drawCircle(block, parameter) {
      var num = parameter.NUM.code;
      var x = parameter.X.code;
      var y = parameter.Y.code;
      var r = parameter.RADIUS.code;
      var lineW = parameter.WIDTH.code;
      var boColor = parameter.BOCOLOR.code;
      var fill = parameter.FILL.code;
      var fColor = parameter.FCOLOR.code;
      fill = fill === 'true' ? 1 : 0;
      this.addInclude('DFRobot_LcdDisplay.h', '#include "DFRobot_LcdDisplay.h"');
      this.addObject('DFRobot_LcdDisplay', 'DFRobot_Lcd_IIC', 'lcd;', false);
      this.addSetup("lcd.begin();", "lcd.begin();");
      this.addCode("lcd.updateCircle(".concat(num, ", ").concat(x, ", ").concat(y, ", ").concat(r, ", ").concat(lineW, ", ").concat(boColor, ", ").concat(fill, ", ").concat(fColor, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0997.prototype, "drawTriangle", {value: function drawTriangle(block, parameter) {
      var num = parameter.NUM.code;
      var x1 = parameter.X1.code;
      var y1 = parameter.Y1.code;
      var x2 = parameter.X2.code;
      var y2 = parameter.Y2.code;
      var x3 = parameter.X3.code;
      var y3 = parameter.Y3.code;
      var lineW = parameter.WIDTH.code;
      var boColor = parameter.BOCOLOR.code;
      var fill = parameter.FILL.code;
      var fColor = parameter.FCOLOR.code;
      fill = fill === 'true' ? 1 : 0;
      this.addInclude('DFRobot_LcdDisplay.h', '#include "DFRobot_LcdDisplay.h"');
      this.addObject('DFRobot_LcdDisplay', 'DFRobot_Lcd_IIC', 'lcd;', false);
      this.addSetup("lcd.begin();", "lcd.begin();");
      this.addCode("lcd.updateTriangle(".concat(num, ", ").concat(x1, ", ").concat(y1, ", ").concat(x2, ", ").concat(y2, ", ").concat(x3, ", ").concat(y3, ", ").concat(lineW, ", ").concat(boColor, ", ").concat(fill, ", ").concat(fColor, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0997.prototype, "drawSlider", {value: function drawSlider(block, parameter) {
      var num = parameter.NUM.code;
      var x = parameter.X.code;
      var y = parameter.Y.code;
      var w = parameter.W.code;
      var h = parameter.H.code;
      var color = parameter.COLOR.code;
      this.addInclude('DFRobot_LcdDisplay.h', '#include "DFRobot_LcdDisplay.h"');
      this.addObject('DFRobot_LcdDisplay', 'DFRobot_Lcd_IIC', 'lcd;', false);
      this.addSetup("lcd.begin();", "lcd.begin();");
      this.addCode("lcd.updateSlider(".concat(num, ", ").concat(x, ", ").concat(y, ", ").concat(w, ", ").concat(h, ", ").concat(color, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0997.prototype, "drawBar", {value: function drawBar(block, parameter) {
      var num = parameter.NUM.code;
      var x = parameter.X.code;
      var y = parameter.Y.code;
      var w = parameter.W.code;
      var h = parameter.H.code;
      var color = parameter.COLOR.code;
      this.addInclude('DFRobot_LcdDisplay.h', '#include "DFRobot_LcdDisplay.h"');
      this.addObject('DFRobot_LcdDisplay', 'DFRobot_Lcd_IIC', 'lcd;', false);
      this.addSetup("lcd.begin();", "lcd.begin();");
      this.addCode("lcd.updateBar(".concat(num, ", ").concat(x, ", ").concat(y, ", ").concat(w, ", ").concat(h, ", ").concat(color, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0997.prototype, "drawCompass", {value: function drawCompass(block, parameter) {
      var num = parameter.NUM.code;
      var x = parameter.X.code;
      var y = parameter.Y.code;
      var r = parameter.R.code;
      this.addInclude('DFRobot_LcdDisplay.h', '#include "DFRobot_LcdDisplay.h"');
      this.addObject('DFRobot_LcdDisplay', 'DFRobot_Lcd_IIC', 'lcd;', false);
      this.addSetup("lcd.begin();", "lcd.begin();");
      this.addCode("lcd.updateCompass(".concat(num, ", ").concat(x, ", ").concat(y, ", ").concat(r, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0997.prototype, "drawGauge", {value: function drawGauge(block, parameter) {
      var num = parameter.NUM.code;
      var x = parameter.X.code;
      var y = parameter.Y.code;
      var r = parameter.R.code;
      var start = parameter.START.code;
      var end = parameter.END.code;
      var color = parameter.COLOR.code;
      var dcolor = parameter.DCOLOR.code;
      this.addInclude('DFRobot_LcdDisplay.h', '#include "DFRobot_LcdDisplay.h"');
      this.addObject('DFRobot_LcdDisplay', 'DFRobot_Lcd_IIC', 'lcd;', false);
      this.addSetup("lcd.begin();", "lcd.begin();");
      this.addCode("lcd.updateGauge(".concat(num, ", ").concat(x, ", ").concat(y, ", ").concat(r, ", ").concat(start, ", ").concat(end, ", ").concat(color, ", ").concat(dcolor, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0997.prototype, "drawLineMeter", {value: function drawLineMeter(block, parameter) {
      var num = parameter.NUM.code;
      var x = parameter.X.code;
      var y = parameter.Y.code;
      var r = parameter.R.code;
      var start = parameter.START.code;
      var end = parameter.END.code;
      var color = parameter.COLOR.code;
      var dcolor = parameter.DCOLOR.code;
      this.addInclude('DFRobot_LcdDisplay.h', '#include "DFRobot_LcdDisplay.h"');
      this.addObject('DFRobot_LcdDisplay', 'DFRobot_Lcd_IIC', 'lcd;', false);
      this.addSetup("lcd.begin();", "lcd.begin();");
      this.addCode("lcd.updateLineMeter(".concat(num, ", ").concat(x, ", ").concat(y, ", ").concat(r, ", ").concat(start, ", ").concat(end, ", ").concat(color, ", ").concat(dcolor, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0997.prototype, "setWidgetData", {value: function setWidgetData(block, parameter) {
      var widget = parameter.WIDGET.code;
      var num = parameter.NUM.code;
      var data = parameter.DATA.code;
      this.addInclude('DFRobot_LcdDisplay.h', '#include "DFRobot_LcdDisplay.h"');
      this.addObject('DFRobot_LcdDisplay', 'DFRobot_Lcd_IIC', 'lcd;', false);
      this.addSetup("lcd.begin();", "lcd.begin();");
      if (parameter.WIDGET.parType !== "dfr0997.menu.widgetMenu") {
        this.addCode("lcd.setWidgetValue(".concat(widget, ", ").concat(num, ", ").concat(data, ");"));
        return;
      }
      switch (widget) {
        case 'Slider':
          this.addCode("lcd.setSliderValue(".concat(num, ", ").concat(data, ");"));
          break;
        case 'Bar':
          this.addCode("lcd.setBarValue(".concat(num, ", ").concat(data, ");"));
          break;
        case 'Compass':
          this.addCode("lcd.setCompassScale(".concat(num, ", (").concat(data, " / 360.0) * 3600);"));
          break;
        case 'Gauge':
          this.addCode("lcd.setGaugeValue(".concat(num, ", ").concat(data, ");"));
          break;
        case 'LineMeter':
          this.addCode("lcd.setMeterValue(".concat(num, ", ").concat(data, ");"));
          break;
        default:
          break;
      }
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0997.prototype, "drawChart", {value: function drawChart(block, parameter) {
      var num = parameter.NUM.code;
      var xaxis = parameter.XAXIS.code;
      var yaxis = parameter.YAXIS.code;
      var color = parameter.COLOR.code;
      var styles = parameter.STYLES.code;
      this.ChartWidgetID = num;
      styles = styles === "LineChart" ? 3 : styles === "BarChart" ? 2 : 1;
      this.addInclude('DFRobot_LcdDisplay.h', '#include "DFRobot_LcdDisplay.h"');
      this.addObject('DFRobot_LcdDisplay', 'DFRobot_Lcd_IIC', 'lcd;', false);
      this.addSetup("lcd.begin();", "lcd.begin();");
      this.addCode("lcd.creatChart(".concat(this.ChartWidgetID, ", ").concat(xaxis, ", ").concat(yaxis, ", ").concat(color, ", ").concat(styles, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0997.prototype, "addChartData", {value: function addChartData(block, parameter) {
      var num = parameter.NUM.code;
      var color = parameter.COLOR.code;
      this.addInclude('DFRobot_LcdDisplay.h', '#include "DFRobot_LcdDisplay.h"');
      this.addObject('DFRobot_LcdDisplay', 'DFRobot_Lcd_IIC', 'lcd;', false);
      this.addSetup("lcd.begin();", "lcd.begin();");
      this.addCode("lcd.updateChartSeries(".concat(this.ChartWidgetID, ", ").concat(num, ", ").concat(color, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0997.prototype, "setChartData", {value: function setChartData(block, parameter) {
      var num = parameter.NUM.code;
      var xaxis = parameter.XAXIS.code;
      var data = parameter.DATA.code;
      this.addInclude('DFRobot_LcdDisplay.h', '#include "DFRobot_LcdDisplay.h"');
      this.addObject('DFRobot_LcdDisplay', 'DFRobot_Lcd_IIC', 'lcd;', false);
      this.addSetup("lcd.begin();", "lcd.begin();");
      this.addCode("lcd.updateChartPoint(".concat(this.ChartWidgetID, ", ").concat(num, ", ").concat(xaxis, ", ").concat(data, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(DFR0997.prototype, "updateChart", {value: function updateChart(block, parameter) {
      var num = parameter.NUM.code;
      var color = parameter.COLOR.code;
      var styles = parameter.STYLES.code;
      styles = styles === "LineChart" ? 3 : styles === "BarChart" ? 2 : 1;
      this.addInclude('DFRobot_LcdDisplay.h', '#include "DFRobot_LcdDisplay.h"');
      this.addObject('DFRobot_LcdDisplay', 'DFRobot_Lcd_IIC', 'lcd;', false);
      this.addSetup("lcd.begin();", "lcd.begin();");
      this.addCode("lcd.updateChart(".concat(num, ", ").concat(color, ", ").concat(styles, ");"));
    }, writable: true, enumerable: false, configurable: true});
export default DFR0997;
