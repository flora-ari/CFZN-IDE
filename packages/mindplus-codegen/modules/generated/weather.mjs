// Pinned MindPlus 3835; original function expressions retained. See manifest.json and NOTICE.md.
class Weather {}
Object.defineProperty(Weather.prototype, "weatherInit", {value: function weatherInit(block, parameter) {
      this.addInclude('Weather', '#include <mPython_Weather.h>');
      this.addObject('Weather', 'mPython_Weather', 'myWeather;');
      var serveraddr = parameter.SETTING.code.serverAddr;
      var appid = "";
      var appsecret = "";
      if (serveraddr === "tianqi api") {
        serveraddr = "www.tianqiapi.com";
        appid = parameter.SETTING.code.serverAddr_child.tianqi_api.weather_appid || "";
        appsecret = parameter.SETTING.code.serverAddr_child.tianqi_api.weather_appsecret || "";
      } else {
        serveraddr = "server.mindplus.top";
        appid = "31982666";
        appsecret = "E6MtBcxQ";
      }
      this.addCode("myWeather.init(\"".concat(serveraddr, "\", \"").concat(appid, "\", \"").concat(appsecret, "\");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Weather.prototype, "weatherGetWithCity", {value: function weatherGetWithCity(block, parameter) {
      var weather = parameter.WEATHER.code;
      var city = parameter.CITY.code;
      this.addInclude('Weather', '#include <mPython_Weather.h>');
      this.addObject('Weather', 'mPython_Weather', 'myWeather;');
      //this.addCode("myWeather.connectServer();");
      this.addCode(["myWeather.getWeather(\"".concat(weather, "\", \"").concat(city, "\")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Weather.prototype, "GetWeatherWithCityName", {value: function GetWeatherWithCityName(block, parameter) {
      var weather = parameter.WEATHER.code;
      var city = parameter.CITY.code;
      switch (city) {
        case '"巴中"':
          city = 101270901;
          break;
        case '"宜宾"':
          city = 101271101;
          break;
        case '"成都"':
          city = 101270101;
          break;
        case '"绵阳"':
          city = 101270401;
          break;
        case '"德阳"':
          city = 101272001;
          break;
        case '"攀枝花"':
          city = 101270201;
          break;
        case '"广元"':
          city = 101272101;
          break;
        case '"自贡"':
          city = 101270301;
          break;
        case '"乐山"':
          city = 101271401;
          break;
        case '"南充"':
          city = 101270501;
          break;
        case '"内江"':
          city = 101271201;
          break;
        case '"遂宁"':
          city = 101270701;
          break;
        case '"广安"':
          city = 101270801;
          break;
        case '"泸州"':
          city = 101271001;
          break;
        case '"达州"':
          city = 101270601;
          break;
        case '"眉山"':
          city = 101271501;
          break;
        case '"雅安"':
          city = 101271701;
          break;
        case '"资阳"':
          city = 101271301;
          break;
        case '"石家庄"':
          city = 101090101;
          break;
        case '"唐山"':
          city = 101090501;
          break;
        case '"邯郸"':
          city = 101091001;
          break;
        case '"秦皇岛"':
          city = 101091101;
          break;
        case '"保定"':
          city = 101090201;
          break;
        case '"张家口"':
          city = 101090301;
          break;
        case '"承德"':
          city = 101090402;
          break;
        case '"廊坊"':
          city = 101090601;
          break;
        case '"沧州"':
          city = 101090701;
          break;
        case '"衡水"':
          city = 101090801;
          break;
        case '"邢台"':
          city = 101090901;
          break;
        case '"济南"':
          city = 101120101;
          break;
        case '"青岛"':
          city = 101120201;
          break;
        case '"淄博"':
          city = 101120301;
          break;
        case '"枣庄"':
          city = 101121401;
          break;
        case '"东营"':
          city = 101121201;
          break;
        case '"烟台"':
          city = 101120501;
          break;
        case '"潍坊"':
          city = 101120601;
          break;
        case '"济宁"':
          city = 101120701;
          break;
        case '"泰安"':
          city = 101120801;
          break;
        case '"威海"':
          city = 101121301;
          break;
        case '"日照"':
          city = 101121501;
          break;
        case '"莱芜"':
          city = 101121601;
          break;
        case '"临沂"':
          city = 101120901;
          break;
        case '"德州"':
          city = 101120401;
          break;
        case '"聊城"':
          city = 101121701;
          break;
        case '"菏泽"':
          city = 101121001;
          break;
        case '"滨州"':
          city = 101121101;
          break;
        case '"南京"':
          city = 101190101;
          break;
        case '"南通"':
          city = 101190501;
          break;
        case '"泰州"':
          city = 101191201;
          break;
        case '"扬州"':
          city = 101190601;
          break;
        case '"盐城"':
          city = 101190701;
          break;
        case '"淮安"':
          city = 101190901;
          break;
        case '"连云港"':
          city = 101191001;
          break;
        case '"徐州"':
          city = 101190801;
          break;
        case '"苏州"':
          city = 101190401;
          break;
        case '"无锡"':
          city = 101190201;
          break;
        case '"常州"':
          city = 101191101;
          break;
        case '"镇江"':
          city = 101190301;
          break;
        case '"宿迁"':
          city = 101191301;
          break;
        case '"合肥"':
          city = 101220101;
          break;
        case '"蚌埠"':
          city = 101220201;
          break;
        case '"芜湖"':
          city = 101220301;
          break;
        case '"淮南"':
          city = 101220401;
          break;
        case '"亳州"':
          city = 101220901;
          break;
        case '"阜阳"':
          city = 101220801;
          break;
        case '"淮北"':
          city = 101221201;
          break;
        case '"宿州"':
          city = 101220701;
          break;
        case '"滁州"':
          city = 101221101;
          break;
        case '"安庆"':
          city = 101220601;
          break;
        case '"巢湖"':
          city = 101220105;
          break;
        case '"马鞍山"':
          city = 101220501;
          break;
        case '"宣城"':
          city = 101221401;
          break;
        case '"黄山市"':
          city = 101221008;
          break;
        case '"池州"':
          city = 101221701;
          break;
        case '"铜陵"':
          city = 101221301;
          break;
        case '"杭州"':
          city = 101210101;
          break;
        case '"嘉兴"':
          city = 101210301;
          break;
        case '"湖州"':
          city = 101210201;
          break;
        case '"宁波"':
          city = 101210401;
          break;
        case '"金华"':
          city = 101210901;
          break;
        case '"温州"':
          city = 101210701;
          break;
        case '"丽水"':
          city = 101210801;
          break;
        case '"绍兴"':
          city = 101210501;
          break;
        case '"衢州"':
          city = 101211001;
          break;
        case '"舟山"':
          city = 101211101;
          break;
        case '"台州"':
          city = 101210601;
          break;
        case '"福州"':
          city = 101230101;
          break;
        case '"厦门"':
          city = 101230201;
          break;
        case '"泉州"':
          city = 101230501;
          break;
        case '"三明"':
          city = 101230801;
          break;
        case '"南平"':
          city = 101230901;
          break;
        case '"漳州"':
          city = 101230601;
          break;
        case '"莆田"':
          city = 101230401;
          break;
        case '"宁德"':
          city = 101230301;
          break;
        case '"龙岩"':
          city = 101230701;
          break;
        case '"深圳"':
          city = 101280601;
          break;
        case '"广州"':
          city = 101280101;
          break;
        case '"汕头"':
          city = 101280501;
          break;
        case '"惠州"':
          city = 101280301;
          break;
        case '"珠海"':
          city = 101280701;
          break;
        case '"揭阳"':
          city = 101281901;
          break;
        case '"佛山"':
          city = 101280800;
          break;
        case '"河源"':
          city = 101281201;
          break;
        case '"阳江"':
          city = 101281801;
          break;
        case '"茂名"':
          city = 101282001;
          break;
        case '"湛江"':
          city = 101281001;
          break;
        case '"梅州"':
          city = 101280401;
          break;
        case '"肇庆"':
          city = 101280901;
          break;
        case '"韶关"':
          city = 101280201;
          break;
        case '"潮州"':
          city = 101281501;
          break;
        case '"东莞"':
          city = 101281601;
          break;
        case '"中山"':
          city = 101281701;
          break;
        case '"清远"':
          city = 101281301;
          break;
        case '"江门"':
          city = 101281101;
          break;
        case '"汕尾"':
          city = 101282101;
          break;
        case '"云浮"':
          city = 101281401;
          break;
        case '"海口"':
          city = 101310101;
          break;
        case '"三亚"':
          city = 101310201;
          break;
        case '"儋州"':
          city = 101310205;
          break;
        case '"昆明"':
          city = 101290101;
          break;
        case '"曲靖"':
          city = 101290401;
          break;
        case '"玉溪"':
          city = 101290701;
          break;
        case '"保山"':
          city = 101290501;
          break;
        case '"昭通"':
          city = 101291001;
          break;
        case '"丽江"':
          city = 101291401;
          break;
        case '"普洱"':
          city = 101290905;
          break;
        case '"临沧"':
          city = 101291101;
          break;
        case '"贵阳"':
          city = 101260101;
          break;
        case '"六盘水"':
          city = 101260801;
          break;
        case '"遵义"':
          city = 101260201;
          break;
        case '"安顺"':
          city = 101260301;
          break;
        case '"铜仁"':
          city = 101260601;
          break;
        case '"毕节"':
          city = 101260701;
          break;
        case '"长沙"':
          city = 101250101;
          break;
        case '"株洲"':
          city = 101250301;
          break;
        case '"湘潭"':
          city = 101250201;
          break;
        case '"衡阳"':
          city = 101250401;
          break;
        case '"岳阳"':
          city = 101251001;
          break;
        case '"郴州"':
          city = 101250501;
          break;
        case '"永州"':
          city = 101251401;
          break;
        case '"邵阳"':
          city = 101250901;
          break;
        case '"怀化"':
          city = 101251201;
          break;
        case '"常德"':
          city = 101250601;
          break;
        case '"益阳"':
          city = 101250700;
          break;
        case '"张家界"':
          city = 101251101;
          break;
        case '"娄底"':
          city = 101250801;
          break;
        case '"武汉"':
          city = 101200101;
          break;
        case '"襄阳"':
          city = 101200202;
          break;
        case '"宜昌"':
          city = 101200901;
          break;
        case '"黄石"':
          city = 101200601;
          break;
        case '"鄂州"':
          city = 101200301;
          break;
        case '"随州"':
          city = 101201301;
          break;
        case '"荆州"':
          city = 101200801;
          break;
        case '"荆门"':
          city = 101201401;
          break;
        case '"十堰"':
          city = 101201101;
          break;
        case '"恩施"':
          city = 101201001;
          break;
        case '"孝感"':
          city = 101200401;
          break;
        case '"黄冈"':
          city = 101200501;
          break;
        case '"咸宁"':
          city = 101200701;
          break;
        case '"郑州"':
          city = 101180101;
          break;
        case '"洛阳"':
          city = 101180901;
          break;
        case '"开封"':
          city = 101180801;
          break;
        case '"漯河"':
          city = 101181501;
          break;
        case '"安阳"':
          city = 101180201;
          break;
        case '"新乡"':
          city = 101180301;
          break;
        case '"周口"':
          city = 101181401;
          break;
        case '"三门峡"':
          city = 101181701;
          break;
        case '"焦作"':
          city = 101181101;
          break;
        case '"平顶山"':
          city = 101180501;
          break;
        case '"信阳"':
          city = 101180601;
          break;
        case '"南阳"':
          city = 101180701;
          break;
        case '"鹤壁"':
          city = 101181201;
          break;
        case '"濮阳"':
          city = 101181301;
          break;
        case '"许昌"':
          city = 101180401;
          break;
        case '"商丘"':
          city = 101181001;
          break;
        case '"驻马店"':
          city = 101181601;
          break;
        case '"太原"':
          city = 101100101;
          break;
        case '"大同"':
          city = 101100201;
          break;
        case '"忻州"':
          city = 101101001;
          break;
        case '"阳泉"':
          city = 101100301;
          break;
        case '"长治"':
          city = 101100501;
          break;
        case '"晋城"':
          city = 101100601;
          break;
        case '"朔州"':
          city = 101100901;
          break;
        case '"晋中"':
          city = 101100401;
          break;
        case '"运城"':
          city = 101100801;
          break;
        case '"临汾"':
          city = 101100701;
          break;
        case '"吕梁"':
          city = 101101100;
          break;
        case '"西安"':
          city = 101110101;
          break;
        case '"咸阳"':
          city = 101110200;
          break;
        case '"铜川"':
          city = 101111001;
          break;
        case '"延安"':
          city = 101110300;
          break;
        case '"宝鸡"':
          city = 101110901;
          break;
        case '"渭南"':
          city = 101110501;
          break;
        case '"汉中"':
          city = 101110801;
          break;
        case '"安康"':
          city = 101110701;
          break;
        case '"商洛"':
          city = 101110601;
          break;
        case '"榆林"':
          city = 101110401;
          break;
        case '"兰州"':
          city = 101160101;
          break;
        case '"天水"':
          city = 101160901;
          break;
        case '"平凉"':
          city = 101160301;
          break;
        case '"酒泉"':
          city = 101160801;
          break;
        case '"嘉峪关"':
          city = 101161401;
          break;
        case '"金昌"':
          city = 101160601;
          break;
        case '"白银"':
          city = 101161301;
          break;
        case '"武威"':
          city = 101160501;
          break;
        case '"张掖"':
          city = 101160701;
          break;
        case '"庆阳"':
          city = 101160401;
          break;
        case '"定西"':
          city = 101160201;
          break;
        case '"西宁"':
          city = 101150101;
          break;
        case '"海东"':
          city = 101150201;
          break;
        case '"南昌"':
          city = 101240101;
          break;
        case '"九江"':
          city = 101240201;
          break;
        case '"赣州"':
          city = 101240701;
          break;
        case '"吉安"':
          city = 101240601;
          break;
        case '"鹰潭"':
          city = 101241101;
          break;
        case '"上饶"':
          city = 101240301;
          break;
        case '"萍乡"':
          city = 101240901;
          break;
        case '"景德镇"':
          city = 101240801;
          break;
        case '"新余"':
          city = 101241001;
          break;
        case '"宜春"':
          city = 101240501;
          break;
        case '"抚州"':
          city = 101240401;
          break;
        case '"台北"':
          city = 101340102;
          break;
        case '"台中"':
          city = 101340401;
          break;
        case '"高雄"':
          city = 101340201;
          break;
        case '"台南"':
          city = 101340301;
          break;
        case '"新竹"':
          city = 101340103;
          break;
        case '"嘉义"':
          city = 101340901;
          break;
        case '"宜兰"':
          city = 101340104;
          break;
        case '"桃园"':
          city = 101340501;
          break;
        case '"苗栗"':
          city = 101340402;
          break;
        case '"南投"':
          city = 101340404;
          break;
        case '"沈阳"':
          city = 101070101;
          break;
        case '"大连"':
          city = 101070201;
          break;
        case '"鞍山"':
          city = 101070301;
          break;
        case '"抚顺"':
          city = 101070401;
          break;
        case '"本溪"':
          city = 101070501;
          break;
        case '"丹东"':
          city = 101070601;
          break;
        case '"锦州"':
          city = 101070701;
          break;
        case '"营口"':
          city = 101070801;
          break;
        case '"阜新"':
          city = 101070901;
          break;
        case '"辽阳"':
          city = 101071001;
          break;
        case '"盘锦"':
          city = 101071301;
          break;
        case '"铁岭"':
          city = 101071101;
          break;
        case '"朝阳"':
          city = 101071201;
          break;
        case '"葫芦岛"':
          city = 101071401;
          break;
        case '"长春"':
          city = 101060101;
          break;
        case '"吉林"':
          city = 101060201;
          break;
        case '"四平"':
          city = 101060401;
          break;
        case '"辽源"':
          city = 101060701;
          break;
        case '"通化"':
          city = 101060501;
          break;
        case '"白山"':
          city = 101060901;
          break;
        case '"松原"':
          city = 101060801;
          break;
        case '"白城"':
          city = 101060601;
          break;
        case '"哈尔滨"':
          city = 101050101;
          break;
        case '"大庆"':
          city = 101050901;
          break;
        case '"齐齐哈尔"':
          city = 101050201;
          break;
        case '"佳木斯"':
          city = 101050401;
          break;
        case '"鸡西"':
          city = 101051101;
          break;
        case '"鹤岗"':
          city = 101051201;
          break;
        case '"双鸭山"':
          city = 101051301;
          break;
        case '"牡丹江"':
          city = 101050301;
          break;
        case '"伊春"':
          city = 101050801;
          break;
        case '"七台河"':
          city = 101051002;
          break;
        case '"黑河"':
          city = 101050601;
          break;
        case '"绥化"':
          city = 101050501;
          break;
        case '"乌鲁木齐"':
          city = 101130101;
          break;
        case '"哈密"':
          city = 101131201;
          break;
        case '"吐鲁番"':
          city = 101130501;
          break;
        case '"克拉玛依"':
          city = 101130201;
          break;
        case '"拉萨"':
          city = 101140101;
          break;
        case '"日喀则"':
          city = 101140201;
          break;
        case '"昌都"':
          city = 101140501;
          break;
        case '"林芝"':
          city = 101140401;
          break;
        case '"山南"':
          city = 101140301;
          break;
        case '"银川"':
          city = 101170101;
          break;
        case '"石嘴山"':
          city = 101170201;
          break;
        case '"吴忠"':
          city = 101170301;
          break;
        case '"固原"':
          city = 101170401;
          break;
        case '"中卫"':
          city = 101170501;
          break;
        case '"呼和浩特"':
          city = 101080101;
          break;
        case '"包头"':
          city = 101080201;
          break;
        case '"乌海"':
          city = 101080301;
          break;
        case '"赤峰"':
          city = 101080601;
          break;
        case '"通辽"':
          city = 101080501;
          break;
        case '"鄂尔多斯"':
          city = 101080701;
          break;
        case '"呼伦贝尔"':
          city = 101081000;
          break;
        case '"南宁"':
          city = 101300101;
          break;
        case '"柳州"':
          city = 101300301;
          break;
        case '"桂林"':
          city = 101300501;
          break;
        case '"梧州"':
          city = 101300601;
          break;
        case '"北海"':
          city = 101301301;
          break;
        case '"崇左"':
          city = 101300201;
          break;
        case '"来宾"':
          city = 101300401;
          break;
        case '"贺州"':
          city = 101300701;
          break;
        case '"玉林"':
          city = 101300901;
          break;
        case '"百色"':
          city = 101301001;
          break;
        case '"河池"':
          city = 101301201;
          break;
        case '"钦州"':
          city = 101301101;
          break;
        case '"防城港"':
          city = 101301401;
          break;
        case '"贵港"':
          city = 101300801;
          break;
        case '"北京"':
          city = 101010100;
          break;
        case '"上海"':
          city = 101020100;
          break;
        case '"澳门"':
          city = 101330101;
          break;
        case '"重庆"':
          city = 101040100;
          break;
        case '"香港"':
          city = 101320101;
          break;
        default:
          city = "error";
          break;
      }
      this.addInclude('Weather', '#include <mPython_Weather.h>');
      this.addObject('Weather', 'mPython_Weather', 'myWeather;');
      //this.addCode("myWeather.connectServer();");
      this.addCode(["myWeather.getWeather(\"".concat(weather, "\", \"").concat(city, "\")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Weather.prototype, "weatherInitUserToken", {value: function weatherInitUserToken(block, parameter) {
      var id = parameter.MODAL.code.wea_id;
      var key = parameter.MODAL.code.wea_key;
      this.addInclude('Weather', '#include <mPython_Weather.h>');
      this.addObject('Weather', 'mPython_Weather', 'myWeather;');
      //this.addCode("myWeather.connectServer();");
      this.addCode(["myWeather.initWeather(\"".concat(id, "\", \"").concat(key, "\")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default Weather;
