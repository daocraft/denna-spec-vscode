import type { SpecMetadata } from '../denna/types';
import { escapeHtml } from './escapeHtml';

function formatDate(date: string): string {
  try {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return date;
  }
}

export function renderMetadata(metadata: SpecMetadata): string {
  if (!metadata) return '';
  const p = 'metadata';

  const name = escapeHtml(metadata.name ?? 'Untitled Spec');
  const id = metadata.id ? `<p class="spec-meta-id" data-json-path="${p}.id">${escapeHtml(metadata.id)}</p>` : '';

  const badges: string[] = [];
  if (metadata.kind) {
    badges.push(`<span class="spec-badge spec-badge-kind" data-json-path="${p}.kind">${escapeHtml(metadata.kind)}</span>`);
  }
  if (metadata.version) {
    badges.push(`<span class="spec-badge spec-badge-version" data-json-path="${p}.version">v${escapeHtml(metadata.version)}</span>`);
  }
  const badgesHtml = badges.length > 0 ? `<div class="spec-badges">${badges.join('')}</div>` : '';

  const description = metadata.description
    ? `<p class="spec-meta-description" data-json-path="${p}.description">${escapeHtml(metadata.description)}</p>`
    : '';

  const metaItems: string[] = [];
  if (metadata.lastUpdated) {
    metaItems.push(`<span class="spec-meta-date" data-json-path="${p}.lastUpdated">${escapeHtml(formatDate(metadata.lastUpdated))}</span>`);
  }
  if (metadata.tags && metadata.tags.length > 0) {
    const tagHtml = metadata.tags
      .map((tag, i) => `<span class="spec-badge-tag" data-json-path="${p}.tags.${i}">${escapeHtml(tag)}</span>`)
      .join('');
    metaItems.push(`<div class="spec-badges">${tagHtml}</div>`);
  }
  const metaRow = metaItems.length > 0 ? `<div class="spec-meta-row">${metaItems.join('')}</div>` : '';

  let refsHtml = '';
  if (metadata.source?.references && metadata.source.references.length > 0) {
    const refItems = metadata.source.references.map((ref, i) => {
      if (ref.startsWith('http')) {
        const display = escapeHtml(ref.replace(/^https?:\/\//, ''));
        return `<a href="${escapeHtml(ref)}" class="spec-meta-ref-link" data-json-path="${p}.source.references.${i}">${display}</a>`;
      }
      return `<span class="spec-meta-ref-text" data-json-path="${p}.source.references.${i}">${escapeHtml(ref)}</span>`;
    });
    refsHtml = `
      <div class="spec-meta-refs">
        <p class="spec-meta-refs-title">References</p>
        <div style="display:flex;flex-wrap:wrap;gap:8px 16px;">${refItems.join('')}</div>
      </div>`;
  }

  return `
    <div class="spec-card" data-json-path="${p}">
      <div class="spec-card-accent"></div>
      <div class="spec-card-body">
        <div class="spec-meta-header">
          <div>
            <div class="spec-meta-name" data-json-path="${p}.name">${name}</div>
            ${id}
          </div>
          ${badgesHtml}
        </div>
        ${description}
        ${metaRow}
        ${refsHtml}
      </div>
    </div>`;
}
