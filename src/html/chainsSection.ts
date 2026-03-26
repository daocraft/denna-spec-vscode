import { isAddressObject } from '../denna/detect';
import { escapeHtml } from './escapeHtml';

function chainHue(name: string): number {
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) % 360;
  return h;
}

export function renderChains(chains: Record<string, unknown>[], pathPrefix: string): string {
  if (!chains || chains.length === 0) return '';
  const basePath = pathPrefix ? `${pathPrefix}.chains` : 'chains';

  const cards = chains.map((chain, index) => {
    const name = String(chain.name ?? chain.id ?? 'Unknown');
    const chainId = chain.id as string | undefined;
    const features = chain.features as Record<string, boolean> | undefined;
    const hue = chainHue(name);

    // Address fields: any key whose value is an address object, excluding known non-address keys
    const skipKeys = new Set(['id', 'name', 'features', 'chainId', 'enabled', 'notes']);
    const addrFields = Object.entries(chain).filter(
      ([k, v]) => !skipKeys.has(k) && isAddressObject(v)
    );

    let enabledBadge = '';
    if (chain.enabled !== undefined) {
      const isEnabled = chain.enabled as boolean;
      enabledBadge = `<span class="spec-chain-enabled spec-chain-enabled-${isEnabled}" data-json-path="${basePath}.${index}.enabled">${isEnabled ? 'Enabled' : 'Disabled'}</span>`;
    }

    let idHtml = '';
    if (chainId && chainId !== name) {
      idHtml = `<span class="spec-chain-id" data-json-path="${basePath}.${index}.id">${escapeHtml(chainId)}</span>`;
    }

    const addrHtml = addrFields.map(([key, addrObj]) => {
      const addr = addrObj as { value: string; format: string };
      return `
        <div class="spec-chain-addr-row" data-json-path="${basePath}.${index}.${key}">
          <span class="spec-chain-addr-label">${escapeHtml(key)}</span>
          <span class="spec-chain-addr-value">${escapeHtml(addr.value)}</span>
        </div>`;
    }).join('');

    let featuresHtml = '';
    if (features) {
      const items = Object.entries(features).map(([feat, enabled]) =>
        `<span class="spec-chain-feature spec-chain-feature-${enabled ? 'on' : 'off'}" data-json-path="${basePath}.${index}.features.${feat}">${escapeHtml(feat)}</span>`
      ).join('');
      featuresHtml = `<div class="spec-chain-features">${items}</div>`;
    }

    return `
      <div class="spec-chain-card" data-json-path="${basePath}.${index}" style="border-left: 3px solid oklch(0.65 0.12 ${hue} / 0.6)">
        <div class="spec-chain-header">
          <div style="display:flex;align-items:baseline;gap:8px;min-width:0">
            <span class="spec-chain-name" data-json-path="${basePath}.${index}.name">${escapeHtml(name)}</span>
            ${idHtml}
          </div>
          ${enabledBadge}
        </div>
        ${addrHtml}
        ${featuresHtml}
      </div>`;
  }).join('');

  return `
    <div>
      <div class="spec-section-title" data-json-path="${basePath}">Chains</div>
      <div class="spec-chains-grid">${cards}</div>
    </div>`;
}
