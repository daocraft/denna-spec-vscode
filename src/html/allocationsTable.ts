import { isAddressObject } from '../denna/detect';
import { escapeHtml } from './escapeHtml';

function chainHue(name: string): number {
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) % 360;
  return h;
}

function getAddr(alloc: Record<string, unknown>): string | null {
  if (isAddressObject(alloc.contract)) {
    return (alloc.contract as { value: string; format: string }).value;
  }
  if (isAddressObject(alloc.vaultAddress)) {
    return (alloc.vaultAddress as { value: string; format: string }).value;
  }
  if (typeof alloc.address === 'string') {
    return alloc.address;
  }
  return null;
}

function protocolHue(name: string): number {
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) % 360;
  return h;
}

function renderAllocationTable(chain: string, allocs: unknown[], basePath: string): string {
  const hue = chainHue(chain);
  const count = allocs.length;
  const plural = count !== 1 ? 's' : '';

  const rows = allocs.map((rawAlloc, index) => {
    const alloc = rawAlloc as Record<string, unknown>;
    const protocol = String(alloc.protocol ?? '');
    const type = alloc.type as string | undefined;
    const underlying = alloc.underlying as string | undefined;
    const addr = getAddr(alloc);
    const notes = alloc.notes as string | undefined;
    const pHue = protocolHue(protocol || 'unknown');

    const protocolCell = protocol
      ? `<td data-json-path="${basePath}.${index}.protocol" style="font-weight:500"><span class="spec-table-protocol-dot" style="background:oklch(0.65 0.12 ${pHue})"></span>${escapeHtml(protocol)}</td>`
      : `<td><span class="spec-dash">&mdash;</span></td>`;
    const typeCell = type
      ? `<td data-json-path="${basePath}.${index}.type"><span class="spec-table-mono">${escapeHtml(type)}</span></td>`
      : `<td><span class="spec-dash">&mdash;</span></td>`;
    const underlyingCell = underlying
      ? `<td data-json-path="${basePath}.${index}.underlying"><span class="spec-table-asset">${escapeHtml(underlying)}</span></td>`
      : `<td><span class="spec-dash">&mdash;</span></td>`;
    const addrCell = addr
      ? `<td><span class="spec-table-addr">${escapeHtml(addr)}</span></td>`
      : `<td><span class="spec-dash">&mdash;</span></td>`;
    const notesCell = notes
      ? `<td class="spec-table-notes" data-json-path="${basePath}.${index}.notes">${escapeHtml(notes)}</td>`
      : `<td><span class="spec-dash">&mdash;</span></td>`;

    let extraRow = '';
    if (alloc.activeFromBlock !== undefined) {
      extraRow = `
        <tr class="spec-table-extra-row">
          <td colspan="5"><span class="spec-extra-label">active from block <strong>${escapeHtml(String(alloc.activeFromBlock))}</strong></span></td>
        </tr>`;
    }

    return `<tr data-json-path="${basePath}.${index}">${protocolCell}${typeCell}${underlyingCell}${addrCell}${notesCell}</tr>${extraRow}`;
  }).join('');

  return `
    <div class="spec-table-wrapper">
      <div class="spec-table-header" data-json-path="${basePath}">
        <div class="spec-table-header-accent" style="background:oklch(0.65 0.12 ${hue})"></div>
        <span class="spec-table-header-title">${escapeHtml(chain)}</span>
        <span class="spec-table-header-count">${count} allocation${plural}</span>
      </div>
      <table class="spec-table">
        <thead>
          <tr>
            <th>Protocol</th>
            <th>Type</th>
            <th>Underlying</th>
            <th>Address</th>
            <th>Notes</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>`;
}

export function renderAllocations(allocations: Record<string, unknown[]> | null, pathPrefix: string): string {
  if (!allocations || Object.keys(allocations).length === 0) return '';
  const allocBase = pathPrefix ? `${pathPrefix}.allocations` : 'allocations';

  const tables = Object.entries(allocations)
    .map(([chain, allocs]) => renderAllocationTable(chain, allocs, `${allocBase}.${chain}`))
    .join('');

  return `
    <div>
      <div class="spec-section-title" data-json-path="${allocBase}">Allocations</div>
      <div style="display:flex;flex-direction:column;gap:12px">${tables}</div>
    </div>`;
}
