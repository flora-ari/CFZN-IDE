import { ApiError } from './api-error.ts';
import type { casesApi } from './cases-api.ts';
import type { CaseOpenRequest, CaseOpenResult, EditorSnapshot } from './editor-protocol.ts';

interface CaseOpenHost {
  api: Pick<typeof casesApi, 'catalog' | 'archive'>;
  maxBytes: number;
  state(): Promise<EditorSnapshot>;
  confirmReplacement(state: EditorSnapshot): Promise<boolean>;
  load(bytes: ArrayBuffer, title: string): Promise<EditorSnapshot>;
  commit(state: EditorSnapshot): void;
  signal: AbortSignal;
}

// The parent owns replacement and user-project identity. Reading a case never creates a cloud project.
export async function openCaseProject(input: CaseOpenRequest, host: CaseOpenHost): Promise<CaseOpenResult> {
  host.signal.throwIfAborted();
  const captured = await host.state();
  if (!await host.confirmReplacement(captured)) return { outcome: 'cancelled' };
  const catalog = await host.api.catalog(host.signal);
  if (catalog.version !== input.version) throw new ApiError('CASE_CATALOG_CHANGED', '案例目录已更新，请重新选择。', 409);
  const item = catalog.items.find(entry => entry.id === input.caseId);
  const variant = item?.variants.find(entry => entry.id === input.variantId);
  if (!item || !variant) throw new ApiError('CASE_NOT_FOUND', '未找到所选案例版本。', 404);
  const bytes = await host.api.archive(item, variant, catalog.version, host.maxBytes, host.signal);
  host.signal.throwIfAborted();
  const current = await host.state();
  if (current.documentId !== captured.documentId || current.editVersion !== captured.editVersion) {
    throw new Error('下载期间当前项目已变化，请重新打开案例。');
  }
  host.signal.throwIfAborted();
  const loaded = await host.load(bytes, item.title);
  host.commit(loaded);
  return { outcome: 'opened' };
}
