import type { DennaSpec } from '../denna/types';
import { schemaHasParametersWrapper } from '../denna/schema';
import { getStyles } from './styles';
import { renderMetadata } from './metadataCard';
import { renderChains } from './chainsSection';
import { renderAllocations } from './allocationsTable';
import { renderModules } from './modulesSection';
import { renderIssues } from './issuesSection';
import { renderAddressClassifications } from './addressClassifications';
import { renderJsonValue } from './jsonViewer';
import { escapeHtml } from './escapeHtml';

const DEDICATED_KEYS = new Set([
  'chains', 'allocations', 'calculationModules', 'knownIssues', 'addressClassifications',
]);

function sectionTitle(key: string): string {
  return key
    .replace(/([A-Z])/g, ' $1')
    .replace(/_/g, ' ')
    .trim()
    .replace(/^\w/, (c) => c.toUpperCase());
}

export function renderPreviewBody(spec: DennaSpec, domainSchema?: unknown): string {
  const raw = spec as Record<string, unknown>;
  const hasParamsWrapper = domainSchema
    ? schemaHasParametersWrapper(domainSchema)
    : typeof raw.parameters === 'object' && raw.parameters !== null && !Array.isArray(raw.parameters);
  const params = hasParamsWrapper ? (raw.parameters as Record<string, unknown>) : raw;

  const sections: string[] = [];

  // 1. Metadata
  if (spec.metadata) {
    sections.push(renderMetadata(spec.metadata));
  }

  // 2. Chains
  const chains = Array.isArray(params.chains) ? params.chains as Record<string, unknown>[] : [];
  if (chains.length > 0) {
    sections.push(renderChains(chains));
  }

  // 3. Allocations
  const allocations = params.allocations !== null &&
    typeof params.allocations === 'object' &&
    !Array.isArray(params.allocations)
    ? params.allocations as Record<string, unknown[]>
    : null;
  if (allocations && Object.keys(allocations).length > 0) {
    sections.push(renderAllocations(allocations));
  }

  // 4. Calculation Modules
  const modules = Array.isArray(params.calculationModules)
    ? params.calculationModules as Record<string, unknown>[]
    : [];
  if (modules.length > 0) {
    sections.push(renderModules(modules));
  }

  // 5. Known Issues
  const issues = Array.isArray(params.knownIssues)
    ? params.knownIssues as Record<string, unknown>[]
    : [];
  if (issues.length > 0) {
    sections.push(renderIssues(issues));
  }

  // 6. Address Classifications
  const addrClass = params.addressClassifications !== null &&
    typeof params.addressClassifications === 'object' &&
    !Array.isArray(params.addressClassifications)
    ? params.addressClassifications as Record<string, Record<string, unknown>[]>
    : null;
  if (addrClass && Object.keys(addrClass).length > 0) {
    sections.push(renderAddressClassifications(addrClass));
  }

  // 7. Generic sections
  const genericEntries = Object.entries(params).filter(
    ([k]) => !DEDICATED_KEYS.has(k) && k !== '$schema' && k !== 'metadata'
  );
  for (const [key, val] of genericEntries) {
    const schemaPath = hasParamsWrapper ? ['parameters', key] : [key];
    sections.push(`
      <div>
        <div class="spec-section-title">${escapeHtml(sectionTitle(key))}</div>
        <div class="spec-card"><div class="spec-card-body">
          ${renderJsonValue(val, 0, domainSchema, schemaPath)}
        </div></div>
      </div>`);
  }

  return `<div class="spec-sections">${sections.join('')}</div>`;
}

export function renderDocument(spec: DennaSpec, domainSchema?: unknown): string {
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline';">
  <style>${getStyles()}</style>
</head>
<body>${renderPreviewBody(spec, domainSchema)}</body>
</html>`;
}

export function renderErrorDocument(title: string, detail?: string): string {
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline';">
  <style>${getStyles()}</style>
</head>
<body>
  <div class="spec-error">
    <div>
      <div class="spec-error-title">${escapeHtml(title)}</div>
      ${detail ? `<div class="spec-error-detail">${escapeHtml(detail)}</div>` : ''}
    </div>
  </div>
</body>
</html>`;
}
