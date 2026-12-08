import { profileUnavailableReason } from './hardware-controller.ts';
import type { HardwareController } from './hardware-controller.ts';
import type { HardwareSnapshot } from './hardware-types.ts';
import { describeError } from './hardware-session.ts';
import { renderLocalService } from './local-service-view.ts';

type Configuration = Pick<HardwareSnapshot, 'deviceId' | 'profileId' | 'portId'>;
type Feedback = Configuration & { kind: 'upload' | 'compile' | 'configure'; reason: string };

// Startup feedback belongs to one attempted configuration, independently of real job diagnostics.
export class UploadProgressModel {
  readonly hardware: HardwareController;
  jobOnly = false;
  private feedback?: Feedback;
  private listeners = new Set<() => void>();
  constructor(hardware: HardwareController) {
    this.hardware = hardware;
    hardware.subscribe(() => { this.synchronize(); this.publish(); });
  }
  subscribe(fn: () => void) { this.listeners.add(fn); return () => { this.listeners.delete(fn); }; }
  private publish() { this.listeners.forEach(fn => fn()); }
  private synchronize() {
    const state = this.hardware.snapshot(), feedback = this.feedback;
    if (feedback && (feedback.deviceId !== state.deviceId || feedback.profileId !== state.profileId || feedback.portId !== state.portId ||
      (feedback.kind !== 'configure' && this.hardware.startDisabledReason(feedback.kind === 'upload') !== feedback.reason))) this.feedback = undefined;
  }
  get message() {
    this.synchronize();
    const feedback = this.feedback;
    return feedback ? ({ upload: '上次上传未开始：', compile: '上次编译未开始：', configure: '设置未完成：' }[feedback.kind] + feedback.reason) : '';
  }
  private failed(kind: Feedback['kind'], error: unknown) {
    const { deviceId, profileId, portId } = this.hardware.snapshot();
    this.feedback = { deviceId, profileId, portId, kind, reason: describeError(error) };
  }
  showSettings() { this.jobOnly = false; this.publish(); }
  configure(profileId: string, portId?: string) {
    try { this.hardware.configure(profileId, portId); this.feedback = undefined; }
    catch (e) { this.failed('configure', e); throw e; }
    finally { this.publish(); }
  }
  start(upload: boolean, jobOnly = this.jobOnly) {
    this.jobOnly = jobOnly;
    this.feedback = undefined;
    try {
      const result = this.hardware.start(upload);
      if (result instanceof Promise) return result.catch(e => { this.failed(upload ? 'upload' : 'compile', e); this.publish(); throw e; });
      return result;
    }
    catch (e) { this.failed(upload ? 'upload' : 'compile', e); throw e; }
    finally { this.publish(); }
  }
}

export function makeUploadProgressView(R: any, model: UploadProgressModel) {
  return function UploadProgress(props: UploadProgressProps) {
    const [, update] = R.useState(0);
    R.useEffect(() => {
      const stop = model.subscribe(() => update((version: number) => version + 1));
      update((version: number) => version + 1);
      if (!model.jobOnly) void model.hardware.refresh();
      return stop;
    }, []);
    return renderUploadProgress(R, model, props);
  };
}

interface UploadProgressProps { start: (upload: boolean) => unknown; onClose: () => void; downloadUrl?: string; openBoardLibrary?: () => void }

export function renderUploadProgress(R: any, model: UploadProgressModel, props: UploadProgressProps) {
  const hardware = model.hardware, state = hardware.snapshot();
  const profiles = state.profiles.filter(p => p.deviceId === state.deviceId);
  const profile = profiles.find(p => p.id === state.profileId);
  const canAutoPrepare = !!profile && hardware.canAutoPrepareProfile(profile);
  const compileReason = hardware.startDisabledReason(false), uploadReason = hardware.startDisabledReason(true);
  const configure = (profileId: string, portId?: string) => { try { model.configure(profileId, portId); } catch { /* The model presents the actual configuration failure. */ } };
  const run = (upload: boolean) => { try { void Promise.resolve(props.start(upload)).catch(() => undefined); } catch { /* The model presents the latest startup failure. */ } };
  const cancelDisabled = !state.busy || state.job?.state === 'cancelling' || (state.use === 'preparing' && state.toolchain.job?.state === 'cancelling');
  return R.createElement('div', { className: `cfzn-hardware cfzn-upload-progress${model.jobOnly ? ' cfzn-upload-job-only' : ''}`, 'data-testid': 'hardware-progress' },
    R.createElement('div', { className: 'cfzn-upload-body' },
      !model.jobOnly && !state.web && renderLocalService(R, hardware, state),
      !model.jobOnly && R.createElement('div', { className: 'cfzn-hardware-row' },
        state.web?R.createElement('label',null,'主控 ',state.web.resourceId):R.createElement('label', null, '主控 / Profile ', R.createElement('select', { value: state.profileId, disabled: state.busy,
          onChange: (e: any) => configure(e.target.value) },
        R.createElement('option', { value: '' }, '请选择主控 Profile'), ...profiles.map(p => R.createElement('option', { key: p.id, value: p.id }, `${p.label} · ${p.chip}`)))),
        R.createElement('button', { disabled: state.busy, onClick: () => { void hardware.refreshUploadPorts(true); } }, '刷新烧录端口')),
      !model.jobOnly && profile && (!profile.compileAvailable || !profile.uploadAvailable) && !canAutoPrepare && R.createElement('p', { role: 'alert', className: 'cfzn-hardware-error' },
        profileUnavailableReason(profile, true, false)),
      !model.jobOnly && !state.web && (state.toolchain.busy || canAutoPrepare || state.toolchain.support === 'legacy') && R.createElement('div', { className: 'cfzn-hardware-row' },
        props.openBoardLibrary && R.createElement('button', { type: 'button', onClick: props.openBoardLibrary }, '主控编译环境'),
        state.toolchain.support === 'legacy' && props.downloadUrl && R.createElement('a', { href: props.downloadUrl, download: 'CCraft-Link-Setup.exe' }, '下载新版 CCraft Link')),
      state.pendingAction && R.createElement('p', { role: 'status' }, state.pendingAction === 'upload' ? '编译环境准备完成后将自动开始编译并上传。' : '编译环境准备完成后将自动开始编译检查。'),
      !model.jobOnly && R.createElement('label', null, '本机烧录端口 ', R.createElement('select', { value: state.portId, disabled: state.busy,
        onChange: (e: any) => configure(state.profileId, e.target.value) }, R.createElement('option', { value: '' }, '请明确选择 OS 端口'),
      ...state.ports.map(p => R.createElement('option', { key: p.portId, value: p.portId }, p.displayName)))),
      !model.jobOnly && state.portError && R.createElement('p', { role: 'alert', className: 'cfzn-hardware-error' }, `烧录端口：${state.portError}`),
      (state.busy || state.job) && R.createElement('p', { role: 'status' }, state.busy ? `正在${({ preparing: '准备主控编译环境', build: '编译', releasing: '释放串口', upload: '上传', restoring: '恢复原终端' } as any)[state.use] || '等待工具退出'}${state.job?.state === 'cancelling' || (state.use === 'preparing' && state.toolchain.job?.state === 'cancelling') ? ' · 正在取消，等待进程退出' : ''}` : `${state.job!.kind === 'build' ? '编译' : '上传'}：${state.job!.state}`),
      !state.busy&&state.web&&state.web.state!=='idle'&&R.createElement('p',{role:'status'},(state.web.phase==='complete'?'作业：':'网页编译：')+state.web.state),
      model.message && R.createElement('p', { className: 'cfzn-hardware-error', role: 'alert' }, model.message),
      (state.error || state.job?.error?.message) && R.createElement('div', { className: 'cfzn-hardware-error', role: 'alert' }, state.error || state.job?.error?.message),
      state.restoreError && R.createElement('p', { className: 'cfzn-hardware-error' }, state.restoreError),
      state.logs.length > 0 && !(state.pendingAction && state.use === 'preparing') && R.createElement('pre', { className: 'cfzn-hardware-log', role: 'log' }, state.logs.map(line => line.text).join(''))),
    R.createElement('div', { className: 'cfzn-upload-actions' },
      R.createElement('div', { className: 'cfzn-hardware-row' },
        !model.jobOnly && R.createElement('button', { disabled: !!compileReason && compileReason !== hardware.selectionIssue(true), title: compileReason || undefined, onClick: () => run(false) }, '编译检查'),
        !model.jobOnly && R.createElement('button', { disabled: !!uploadReason && uploadReason !== hardware.selectionIssue(true), title: uploadReason || undefined, onClick: () => run(true) }, '编译并上传'),
        R.createElement('button', { disabled: cancelDisabled, onClick: () => { void hardware.cancel(); } }, '取消作业'),
        R.createElement('button', { onClick: props.onClose }, state.busy || state.toolchain.busy ? '隐藏（作业继续）' : '关闭'))));
}
