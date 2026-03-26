import { escapeHtml } from './escapeHtml';

export function renderModules(modules: Record<string, unknown>[], pathPrefix: string): string {
  if (!modules || modules.length === 0) return '';
  const basePath = pathPrefix ? `${pathPrefix}.calculationModules` : 'calculationModules';

  const items = modules.map((mod, index) => {
    const enabled = mod.enabled as boolean | undefined;
    const name = String(mod.name ?? mod.id ?? 'Unknown Module');
    const notes = mod.notes as string | undefined;
    const icon = enabled ? '✓' : '✗';
    const nameClass = enabled ? '' : ' spec-module-name-disabled';

    return `
      <div class="spec-module" data-json-path="${basePath}.${index}">
        <span class="spec-module-icon">${icon}</span>
        <div>
          <div class="spec-module-name${nameClass}" data-json-path="${basePath}.${index}.name">${escapeHtml(name)}</div>
          ${notes ? `<div class="spec-module-notes" data-json-path="${basePath}.${index}.notes">${escapeHtml(notes)}</div>` : ''}
        </div>
      </div>`;
  }).join('');

  return `
    <div>
      <div class="spec-section-title" data-json-path="${basePath}">Calculation Modules</div>
      <div class="spec-modules">${items}</div>
    </div>`;
}
