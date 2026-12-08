// Read-only capability checks around the pinned native generator. No handler is
// installed, replaced or executed here; Blockly and the VM remain unchanged.
const notReady = '设备源码生成器尚未就绪，请等待主控扩展加载完成。';
function unsupported(block: any): string {
  if (block.type === 'event_whenflagclicked') return '“当绿旗被点击”用于编程模式，不能生成设备源码。请切换“编程模式”；如需上传，请选择主控并使用“当 Arduino 启动”积木。';
  const label = String(block.toString?.() || block.type || '此积木').slice(0, 120);
  return `“${label}”不支持生成当前主控的设备源码。请切换“编程模式”，或使用当前主控支持的积木。`;
}
export function arduinoBlockIssue(B: any, root: any): string | null {
  const generator = B?.Arduino;
  if (typeof generator?.workspaceToCode !== 'function') return notReady;
  const pending = root ? [root] : [], seen = new Set<any>();
  while (pending.length) {
    const block = pending.pop();
    if (!block || seen.has(block)) continue;
    seen.add(block);
    if (seen.size > 5000) return '当前积木过多，暂时无法生成设备源码。';
    const next = block.getNextBlock?.();
    if (next) pending.push(next);
    if (block.disabled || block.isEnabled?.() === false) continue;
    if (typeof generator[block.type] !== 'function') return unsupported(block);
    for (const input of block.inputList ?? []) {
      const child = input.connection?.targetBlock?.();
      if (child) pending.push(child);
    }
  }
  return null;
}
export function arduinoGenerationIssue(B: any, workspace: any): string | null {
  const generator = B?.Arduino;
  if (typeof generator?.workspaceToCode !== 'function') return notReady;
  for (const root of workspace.getTopBlocks?.(true) ?? []) {
    // The native generator intentionally ignores disconnected statement/reporters.
    // Templates use arduinoBlockIssue directly, so placement cannot hide a missing handler.
    if (typeof generator.check_ === 'function' && !generator.check_(root)) continue;
    const issue = arduinoBlockIssue(B, root);
    if (issue) return issue;
  }
  return null;
}
