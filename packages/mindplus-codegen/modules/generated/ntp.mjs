// Pinned MindPlus 3832; original function expressions retained. See manifest.json and NOTICE.md.
class Ntp {}
Object.defineProperty(Ntp.prototype, "ntpSetNetworkTime", {value: function ntpSetNetworkTime(block, parameter) {
      this.addInclude('MPython_NtpTime', '#include <MPython_NtpTime.h>');
      this.addObject('MPython_NtpTime', "MPython_NtpTime", "ntptime;");
      var timezone = parameter.TIMEZONE.code;
      var timeserver = parameter.TIMESERVER.code;
      this.addCode("ntptime.setNtpTime(ntptime.".concat(timezone, ", ").concat(timeserver, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Ntp.prototype, "ntpGetLocalTime", {value: function ntpGetLocalTime(block, parameter) {
      this.addInclude('MPython_NtpTime', '#include <MPython_NtpTime.h>');
      this.addObject('MPython_NtpTime', "MPython_NtpTime", "ntptime;");
      var type = parameter.TYPE.code;
      switch (type) {
        case 'year':
          type = "ntptime.Year";
          break;
        case 'month':
          type = "ntptime.Month";
          break;
        case 'date':
          type = "ntptime.Date";
          break;
        case 'hour':
          type = "ntptime.Hour";
          break;
        case 'minute':
          type = "ntptime.Minute";
          break;
        case 'second':
          type = "ntptime.Second";
          break;
        case 'week':
          type = "ntptime.Week";
          break;
        default:
          type = "year";
          type = "ntptime.Year";
          break;
      }
      this.addCode(["ntptime.localTime(".concat(type, ")"), this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Ntp.prototype, "ntpGetDate", {value: function ntpGetDate(block, parameter) {
      this.addInclude('MPython_NtpTime', '#include <MPython_NtpTime.h>');
      this.addObject('MPython_NtpTime', "MPython_NtpTime", "ntptime;");
      this.addCode(["ntptime.getDate()", this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(Ntp.prototype, "ntpGetTime", {value: function ntpGetTime(block, parameter) {
      this.addInclude('MPython_NtpTime', '#include <MPython_NtpTime.h>');
      this.addObject('MPython_NtpTime', "MPython_NtpTime", "ntptime;");
      this.addCode(["ntptime.getTime()", this.ORDER_ATOMIC]);
    }, writable: true, enumerable: false, configurable: true});
export default Ntp;
