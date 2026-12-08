import type { ProjectBinding, CompletionRequest, CompletionResponse } from '../../../contracts/completion.ts';
export const PROTOCOL = 'cfzn.blocksense';
export interface Gate { enabled: boolean; epoch: number; project: ProjectBinding; documentId: number; editVersion: number; textEngine?: 'fim-v3' | 'legacy-v2' | 'disabled' }
export interface BridgeMessage { protocol: typeof PROTOCOL; version: 1; editorInstanceId: string; type: string; payload?: unknown }
export const uuid = (value: unknown): value is string => typeof value === 'string' && /^[\da-f]{8}(-[\da-f]{4}){3}-[\da-f]{12}$/i.test(value);
export function message(editorInstanceId: string, type: string, payload?: unknown): BridgeMessage { return { protocol: PROTOCOL, version: 1, editorInstanceId, type, ...(payload === undefined ? {} : { payload }) }; }
export function isMessage(value: unknown): value is BridgeMessage {
  if (!value || typeof value !== 'object') return false;
  const item = value as BridgeMessage;
  return Object.keys(item).every(key => ['protocol', 'version', 'editorInstanceId', 'type', 'payload'].includes(key)) && item.protocol === PROTOCOL && item.version === 1 && uuid(item.editorInstanceId) && typeof item.type === 'string';
}
export function isGate(value: unknown): value is Gate {
  if (!value || typeof value !== 'object') return false;
  const gate = value as Gate, p = gate.project;
  return Object.keys(gate).every(key => ['enabled', 'epoch', 'project', 'documentId', 'editVersion', 'textEngine'].includes(key)) && (gate.textEngine === undefined || ['fim-v3', 'legacy-v2', 'disabled'].includes(gate.textEngine)) && typeof gate.enabled === 'boolean' && Number.isSafeInteger(gate.epoch) && gate.epoch >= 0 &&
    Number.isSafeInteger(gate.documentId) && gate.documentId >= 0 && Number.isSafeInteger(gate.editVersion) && gate.editVersion >= 0 &&
    !!p && typeof p === 'object' && (p.kind === 'draft' && Object.keys(p).length === 1 || p.kind === 'cloud' && Object.keys(p).length === 3 && typeof p.id === 'string' && !!p.id && p.id.length <= 128 && Number.isSafeInteger(p.baseRevision) && p.baseRevision > 0);
}
export type RequestPayload = { gateEpoch: number; request: CompletionRequest };
export type ResultPayload = { requestId: string; result?: CompletionResponse; error?: { code: string; message: string } };
