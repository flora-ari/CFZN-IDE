import { casesApi } from './cases-api.ts';
import type { CaseCatalog, CaseItem, CaseVariant } from './cases-api.ts';
import type { CaseOpenRequest, CaseOpenResult } from './editor-protocol.ts';

export class CaseLibraryModel {
  catalog: CaseCatalog | null = null;
  loading = false;
  pending = false;
  error = '';
  private request?: AbortController;
  private listeners = new Set<() => void>();
  private api: Pick<typeof casesApi, 'catalog'>;
  private openProject: (input: CaseOpenRequest) => Promise<CaseOpenResult>;
  constructor(api: Pick<typeof casesApi, 'catalog'>, openProject: (input: CaseOpenRequest) => Promise<CaseOpenResult>) {
    this.api = api; this.openProject = openProject;
  }
  subscribe(fn: () => void) { this.listeners.add(fn); return () => { this.listeners.delete(fn); }; }
  changed = () => { this.listeners.forEach(fn => fn()); };
  async refresh(clearError = true) {
    if (this.pending) return;
    this.request?.abort();
    const request = this.request = new AbortController();
    this.loading = true;
    if (clearError) this.error = '';
    this.changed();
    try {
      const catalog = await this.api.catalog(request.signal);
      if (this.request === request) this.catalog = catalog;
    } catch (error) {
      if (!request.signal.aborted && this.request === request) this.error = error instanceof Error ? error.message : String(error);
    } finally {
      if (this.request === request) { this.request = undefined; this.loading = false; this.changed(); }
    }
  }
  async open(item: CaseItem, variantId = item.defaultVariantId): Promise<CaseOpenResult> {
    if (this.pending || this.loading || !this.catalog) return { outcome: 'cancelled' };
    this.pending = true; this.error = ''; this.changed();
    let result: CaseOpenResult;
    try {
      result = await this.openProject({ caseId: item.id, variantId, version: this.catalog.version });
    } catch (error) { result = { outcome: 'failed', message: error instanceof Error ? error.message : String(error) }; }
    this.pending = false;
    if (result.outcome === 'failed') this.error = result.message || '案例打开失败。';
    this.changed();
    // A failed open may mean the index changed. Refresh metadata, never retry the project action.
    if (result.outcome === 'failed') void this.refresh(false);
    return result;
  }
}

export function makeCaseLibraryRenderer(model: CaseLibraryModel, busy: () => boolean) {
  let Component: any;
  return (R: any, Library: any, props: any) => {
    Component ??= function CaseLibrary({ nativeProps }: any) {
      const [, update] = R.useState(0);
      R.useEffect(() => {
        const stop = model.subscribe(() => update((version: number) => version + 1));
        void model.refresh(); return stop;
      }, []);
      return renderCaseLibrary(R, Library, nativeProps, model, busy());
    };
    return R.createElement(Component, { nativeProps: props });
  };
}

const ready = (item: CaseItem, variant?: CaseVariant) => item.availability === 'ready' && variant?.availability === 'ready' && !!variant.archive;
const linkUrl = (value: string | null) => value && /^https?:\/\//i.test(value) ? value : undefined;

export function renderCaseLibrary(R: any, Library: any, props: any, model: CaseLibraryModel, externalBusy = false) {
  const catalog = model.catalog, disabled = model.pending || model.loading || externalBusy;
  const open = async (item: CaseItem, variantId = item.defaultVariantId) => {
    if (disabled) return;
    const result = await model.open(item, variantId);
    if (result.outcome === 'opened') props.onRequestClose();
  };
  const categories = [...catalog?.categories ?? []].sort((a, b) => a.order - b.order);
  const data = (catalog?.items ?? []).map(item => {
    const variant = item.variants.find(entry => entry.id === item.defaultVariantId);
    const unavailable = !ready(item, variant);
    const reason = variant?.unavailableReason || item.unavailableReason;
    const footer = R.createElement('div', { className: 'cfzn-card-footer cfzn-case-footer', onClick: (event: any) => event.stopPropagation(), onKeyDown: (event: any) => event.stopPropagation() },
      item.variants.length > 1 && R.createElement('label', { className: 'cfzn-case-versions' }, '版本 ',
        R.createElement('select', { value: '', disabled, 'aria-label': item.title + '的版本',
          onChange: (event: any) => { void open(item, event.target.value); } },
        R.createElement('option', { value: '', disabled: true }, '选择版本…'),
        ...item.variants.map(entry => R.createElement('option', { key: entry.id, value: entry.id, disabled: !ready(item, entry) }, entry.label)))),
      R.createElement('details', null,
        R.createElement('summary', null, '详情与来源'),
        R.createElement('strong', { className: 'cfzn-case-full-title' }, item.title),
        item.description && R.createElement('p', { className: 'cfzn-case-full-description' }, item.description),
        unavailable && reason && R.createElement('p', { className: 'cfzn-case-error' }, reason),
        ...item.sources.map((source, index) => R.createElement('div', { key: index, className: 'cfzn-case-source' },
          R.createElement('a', { href: linkUrl(source.url), target: '_blank', rel: 'noopener noreferrer' }, source.title),
          ...source.authors.map((author, authorIndex) => R.createElement('a', { key: authorIndex, href: linkUrl(author.url), target: '_blank', rel: 'noopener noreferrer' }, author.name)),
          source.license.name && R.createElement('a', { href: linkUrl(source.license.url), target: '_blank', rel: 'noopener noreferrer' }, source.license.name),
          source.license.notice && R.createElement('span', null, source.license.notice)))));
    return { ...item, name: item.title, rawURL: item.coverUrl || '/branding/ccraft-icon.svg', featured: true,
      description: item.description,
      tags: [...item.categoryIds, ...categories.filter(category => item.categoryIds.includes(category.id)).map(category => category.name)],
      disabled: disabled || unavailable,
      cfznCard: { key: 'case-' + item.id, footer, select: R.createElement('button', { type: 'button', className: 'cfzn-card-select',
        'aria-label': '打开案例 ' + item.title, title: reason || item.title, disabled: disabled || unavailable, onClick: () => { void open(item); } }) } };
  });
  const status = (model.loading || model.pending || model.error) && R.createElement('div', { className: 'cfzn-case-status' },
    (model.loading || model.pending) && R.createElement('span', { role: 'status' }, model.pending ? '正在打开案例…' : '正在读取案例…'),
    model.error && R.createElement('span', { role: 'alert', className: 'cfzn-case-error' }, model.error),
    model.error && R.createElement('button', { type: 'button', disabled, onClick: () => { void model.refresh(); } }, '重新读取案例'));
  return R.createElement(Library, { id: 'tipsLibrary', title: props.intl.formatMessage({ id: 'gui.tipsLibrary.tutorials', defaultMessage: '选择一个案例' }),
    autoClose: false, data, filterable: data.length > 0,
    tags: data.length && categories.length ? categories.map(category => ({ tag: category.id, intlLabel: { id: `cfzn.cases.category.${category.id}`, defaultMessage: category.name } })) : undefined,
    categoryControls: status, renderEmpty: () => status || null, cfznResetKey: catalog?.version,
    onRequestClose: model.pending ? () => {} : props.onRequestClose,
    onItemSelected: (item: CaseItem) => { void open(item); } });
}
