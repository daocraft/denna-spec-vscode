import { escapeHtml } from './escapeHtml';

export function renderModules(modules: Record<string, unknown>[]): string {
  if (!modules || modules.length === 0) return '';

  const items = modules.map((mod) => {
    const enabled = mod.enabled as boolean | undefined;
    const name = String(mod.name ?? mod.id ?? 'Unknown Module');
    const notes = mod.notes as string | undefined;
    const icon = enabled ? '✓' : '✗';
    const nameClass = enabled ? '' : ' spec-module-name-disabled';

    return `
      <div class="spec-module">
        <span class="spec-module-icon">${icon}</span>
        <div>
          <div class="spec-module-name${nameClass}">${escapeHtml(name)}</div>
          ${notes ? `<div class="spec-module-notes">${escapeHtml(notes)}</div>` : ''}
        </div>
      </div>`;
  }).join('');

  return `
    <div>
      <div class="spec-section-title">Calculation Modules</div>
      <div class="spec-modules">${items}</div>
    </div>`;
}
