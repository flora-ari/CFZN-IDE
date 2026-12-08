import type { CompletionRequest, CompletionResponse, PresentationStateRequest } from '../../../contracts/completion.ts';
import { assertPresentationRequest } from '../../../packages/sdk/src/index.ts';
export function releasePresentation(request: CompletionRequest, response: CompletionResponse, event: 'hide' | 'invalidate', accountId: string) {
  if (!response.cache.key) return;
  const input: PresentationStateRequest = { schemaVersion: '2', project: request.project, editorInstanceId: request.snapshot.editorInstanceId,
    viewSeq: request.cache.viewSeq, codeHash: request.cache.codeHash, cacheKey: response.cache.key, event };
  assertPresentationRequest(input);
  void fetch('/api/v1/blocksense/state', { method: 'POST', credentials: 'same-origin', redirect: 'error', cache: 'no-store', keepalive: true,
    headers: { 'Content-Type': 'application/json', 'X-IDE-Account-ID': encodeURIComponent(accountId) }, body: JSON.stringify(input) }).catch(() => undefined);
}
