import { isAddressObject } from '../denna/detect';
import { escapeHtml } from './escapeHtml';

export function renderAddressClassifications(
  classifications: Record<string, Record<string, unknown>[]> | null,
  pathPrefix: string
): string {
  if (!classifications || Object.keys(classifications).length === 0) return '';
  const basePath = pathPrefix ? `${pathPrefix}.addressClassifications` : 'addressClassifications';

  const groups = Object.entries(classifications).map(([category, entries]) => {
    const rows = entries.map((entry, entryIndex) => {
      const rawAddr = entry.address;
      const address = isAddressObject(rawAddr)
        ? (rawAddr as { value: string; format: string }).value
        : String(rawAddr);
      const label = entry.label as string | undefined;

      return `
        <div class="spec-addr-class-entry" data-json-path="${basePath}.${category}.${entryIndex}">
          <span class="spec-addr-class-label">${escapeHtml(label ?? address)}</span>
          <span class="spec-addr-class-addr">${escapeHtml(address)}</span>
        </div>`;
    }).join('');

    return `
      <div class="spec-addr-class-group spec-table-wrapper">
        <div class="spec-addr-class-category" data-json-path="${basePath}.${category}">${escapeHtml(category.replace(/_/g, ' '))}</div>
        ${rows}
      </div>`;
  }).join('');

  return `
    <div>
      <div class="spec-section-title" data-json-path="${basePath}">Address Classifications</div>
      ${groups}
    </div>`;
}
