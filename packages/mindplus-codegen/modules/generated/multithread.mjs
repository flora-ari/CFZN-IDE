// Pinned MindPlus 3827; original function expressions retained. See manifest.json and NOTICE.md.
class MultiThread {}
Object.defineProperty(MultiThread.prototype, "threadsCode", {value: function threadsCode(block, parameter) {
      this.addInclude('DFRobot_Task', '#include <DFRobot_Task.h>');
      this.addSetupMainTop("taskStart", "taskStart();");
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MultiThread.prototype, "startThread", {value: function startThread(block, parameter) {
      var threadName = parameter.THREAD.code;
      this.addInclude('DFRobot_Task', '#include <DFRobot_Task.h>');
      if (threadName === 'all') {
        threadName = '';
      } else {
        threadName = "".concat(threadName);
      }
      this.addSetupMainTop("taskStart", "", true);
      this.addCode("taskStart(".concat(threadName, ");"));
    }, writable: true, enumerable: false, configurable: true});

Object.defineProperty(MultiThread.prototype, "stopThread", {value: function stopThread(block, parameter) {
      var threadName = parameter.THREAD.code;
      this.addInclude('DFRobot_Task', '#include <DFRobot_Task.h>');
      if (threadName === 'all') {
        threadName = '';
      } else {
        threadName = "".concat(threadName);
      }
      this.addCode("taskFree(".concat(threadName, ");"));
    }, writable: true, enumerable: false, configurable: true});
export default MultiThread;
