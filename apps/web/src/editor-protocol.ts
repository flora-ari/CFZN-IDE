export const PROTOCOL = 'cfzn.openblock';
export const VERSION = 1;
export const ARCHIVE_MIME = 'application/x.openblock.ob';

import type { DocumentSummary, PageId } from './mindplus-document/types.ts';
export interface WebImportRequest { fileName: string; pageId: PageId; mode: 'upload' | 'realtime' }
export function isWebImportRequest(value: unknown): value is WebImportRequest {
  if (!value || typeof value !== 'object') return false;
  const input = value as Partial<WebImportRequest>;
  return Object.keys(value).length === 3 && typeof input.fileName === 'string' && input.fileName.length <= 255 &&
    !/[\\/\x00-\x1f]/.test(input.fileName) && /\.(mp|mpcode|sb3)$/i.test(input.fileName) &&
    ['project','page0','page1','page2'].includes(input.pageId ?? '') && (input.mode === 'upload' || input.mode === 'realtime');
}
export interface EditorSnapshot {
  title: string;
  editVersion: number;
  documentId: number;
  dirty: boolean;
  running: boolean;
  document?: DocumentSummary;
}

export interface ProjectArchive {
  bytes: ArrayBuffer;
  mimeType: typeof ARCHIVE_MIME;
  title: string;
  fileName: string;
  editVersion: number;
  documentId: number;
}

export interface CaseOpenRequest { caseId: string; variantId: string; version: string }
export interface CaseOpenResult { outcome: 'opened' | 'cancelled' | 'failed'; message?: string }
export function isCaseOpenRequest(value: unknown): value is CaseOpenRequest {
  if (!value || typeof value !== 'object') return false;
  const input = value as Partial<CaseOpenRequest>;
  return Object.keys(value).length === 3 && typeof input.caseId === 'string' && /^[a-z0-9][a-z0-9_-]{0,95}$/.test(input.caseId) &&
    typeof input.variantId === 'string' && /^[a-z0-9][a-z0-9_-]{0,95}$/.test(input.variantId) &&
    typeof input.version === 'string' && /^[a-f0-9]{64}$/.test(input.version);
}
export function isCaseOpenResult(value: unknown): value is CaseOpenResult {
  if (!value || typeof value !== 'object') return false;
  const result = value as Partial<CaseOpenResult>;
  return ['opened', 'cancelled', 'failed'].includes(result.outcome ?? '') && (result.message === undefined || typeof result.message === 'string');
}

export interface ProjectToolbarState {
  statusText: string;
  statusKind: 'pending' | 'dirty' | 'saved' | 'unsaved';
  documentActionsDisabled: boolean;
  drawer: 'projects' | null;
  account?: AccountToolbarState;
}
export interface AccountToolbarState {
  name: string;
  session: 'active' | 'expired' | 'changed';
  busy: boolean;
  checking: boolean;
  guest?: boolean;
}
export type ProjectToolbarAction = 'projects' | 'new' | 'export' | 'save' | 'verify-session' | 'leave-account' | 'login-account';
export function isProjectToolbarState(value: unknown): value is ProjectToolbarState {
  if (!value || typeof value !== 'object') return false;
  const view = value as Partial<ProjectToolbarState>;
  const account = view.account;
  return typeof view.statusText === 'string' && ['pending', 'dirty', 'saved', 'unsaved'].includes(view.statusKind ?? '') &&
    typeof view.documentActionsDisabled === 'boolean' && (view.drawer === null || view.drawer === 'projects') &&
    (account === undefined || (!!account && typeof account.name === 'string' &&
      ['active', 'expired', 'changed'].includes(account.session) && typeof account.busy === 'boolean' &&
      typeof account.checking === 'boolean' && (account.guest === undefined || typeof account.guest === 'boolean')));
}
export function isProjectToolbarAction(value: unknown): value is { action: ProjectToolbarAction } {
  if (!value || typeof value !== 'object' || Object.keys(value).length !== 1) return false;
  return ['projects', 'new', 'export', 'save', 'verify-session', 'leave-account', 'login-account'].includes((value as { action?: string }).action ?? '');
}
export function projectToolbarState(snapshot: EditorSnapshot | null, revision: number | null, busy: string,
  drawer: ProjectToolbarState['drawer']): ProjectToolbarState {
  return {
    statusText: busy || (!snapshot ? '正在启动…' : snapshot.dirty ? '未保存的更改' : revision !== null ? '已保存' : '未保存项目'),
    statusKind: busy || !snapshot ? 'pending' : snapshot.dirty ? 'dirty' : revision !== null ? 'saved' : 'unsaved',
    documentActionsDisabled: !!busy || !snapshot,
    drawer,
  };
}

export interface EditorRequests {
  GET_HARDWARE_STATE: { input: undefined; result: HardwareSnapshot };
  OPEN_HARDWARE_CONNECT: { input: undefined; result: HardwareSnapshot };
  DISCONNECT_HARDWARE: { input: undefined; result: HardwareSnapshot };
  HARDWARE_COMPILE: { input: { profileId?: string }; result: HardwareSnapshot };
  HARDWARE_UPLOAD: { input: { profileId?: string; portId?: string }; result: HardwareSnapshot };
  HARDWARE_CANCEL: { input: undefined; result: HardwareSnapshot };
  GET_STATE: { input: undefined; result: EditorSnapshot };
  NEW_PROJECT: { input: undefined; result: EditorSnapshot };
  LOAD_PROJECT: { input: { bytes: ArrayBuffer; title: string; dirty?: boolean; import?: WebImportRequest }; result: EditorSnapshot };
  SWITCH_DOCUMENT_PAGE: { input: { documentId: number; editVersion: number; pageId: PageId }; result: EditorSnapshot };
  EXPORT_PROJECT: { input: undefined; result: ProjectArchive };
  SET_TITLE: { input: { title: string; persisted?: boolean }; result: EditorSnapshot };
  MARK_SAVED: { input: { documentId: number; editVersion: number }; result: EditorSnapshot };
  GET_PROJECT_JSON: { input: undefined; result: { json: string } };
  RUN: { input: undefined; result: EditorSnapshot };
  STOP: { input: undefined; result: EditorSnapshot };
}

export interface Envelope {
  protocol: typeof PROTOCOL;
  version: typeof VERSION;
  requestId?: string;
  type: string;
  payload?: unknown;
}

export function envelope(type: string, payload?: unknown, requestId?: string): Envelope {
  return { protocol: PROTOCOL, version: VERSION, type, payload, requestId };
}

export function isEnvelope(value: unknown): value is Envelope {
  if (typeof value !== 'object' || value === null) return false;
  const message = value as Partial<Envelope>;
  return message.protocol === PROTOCOL && message.version === VERSION && typeof message.type === 'string';
}

export function archiveName(title: string) {
  return `${title.replace(/[<>:"/\\|?*\x00-\x1f]/g, '_').replace(/[. ]+$/, '') || 'CCraft'}.ob`;
}
import type { HardwareSnapshot } from './hardware-types';
