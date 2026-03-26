import { isRate, isAmount, isDuration, isAddressObject } from '../denna/detect';
import { formatRate, formatAmount, formatDuration } from '../denna/render';
import { getSchemaTypeHint } from '../denna/schema';
import type { Rate, Amount, Duration } from '../denna/types';
import { escapeHtml } from './escapeHtml';

function pathAttr(schemaPath: (string | number)[]): string {
  if (schemaPath.length === 0) return '';
  return ` data-json-path="${escapeHtml(schemaPath.join('.'))}"`;
}

type NodeType =
  | 'null' | 'boolean' | 'number' | 'string' | 'date'
  | 'rate' | 'amount' | 'duration' | 'address'
  | 'primitive-array' | 'uniform-object-array' | 'array' | 'object';

function isPrimitive(v: unknown): boolean {
  return v === null || v === undefined || typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean';
}

function getType(v: unknown, schema?: unknown, schemaPath?: (string | number)[]): NodeType {
  if (v === null || v === undefined) return 'null';
  if (typeof v === 'boolean') return 'boolean';
  if (typeof v === 'number') return 'number';

  if (schema && schemaPath && schemaPath.length > 0) {
    const hint = getSchemaTypeHint(schema, schemaPath);
    if (hint === 'rate') return 'rate';
    if (hint === 'amount') return 'amount';
    if (hint === 'duration') return 'duration';
    if (hint === 'address') return 'address';
    if (hint === 'date') return 'date';
  }

  if (typeof v === 'string') {
    if (/^\d{4}-\d{2}-\d{2}$/.test(v)) return 'date';
    return 'string';
  }
  if (isRate(v)) return 'rate';
  if (isAmount(v)) return 'amount';
  if (isDuration(v)) return 'duration';
  if (isAddressObject(v)) return 'address';
  if (Array.isArray(v)) {
    if (v.length === 0) return 'array';
    if (v.every(isPrimitive)) return 'primitive-array';
    if (v.every(item => item !== null && typeof item === 'object' && !Array.isArray(item))) return 'uniform-object-array';
    return 'array';
  }
  if (typeof v === 'object') return 'object';
  return 'string';
}

function getTableColumns(arr: unknown[]): string[] {
  const keys = new Set<string>();
  for (const item of arr) {
    if (item && typeof item === 'object' && !Array.isArray(item)) {
      for (const k of Object.keys(item as Record<string, unknown>)) {
        keys.add(k);
      }
    }
  }
  return Array.from(keys);
}

export function renderJsonValue(
  value: unknown,
  depth: number = 0,
  schema?: unknown,
  schemaPath: (string | number)[] = []
): string {
  const type = getType(value, schema, schemaPath);

  switch (type) {
    case 'null':
      return `<span class="json-null"${pathAttr(schemaPath)}>null</span>`;

    case 'boolean':
      return value
        ? `<span class="json-bool-true"${pathAttr(schemaPath)}>true</span>`
        : `<span class="json-bool-false"${pathAttr(schemaPath)}>false</span>`;

    case 'number':
      return `<span class="json-number"${pathAttr(schemaPath)}>${value as number}</span>`;

    case 'date': {
      const dateStr = value as string;
      let formatted: string;
      try {
        formatted = new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', {
          year: 'numeric', month: 'short', day: 'numeric',
        });
      } catch {
        formatted = dateStr;
      }
      return `<span class="json-date"${pathAttr(schemaPath)}>${escapeHtml(formatted)}</span>`;
    }

    case 'string': {
      const str = value as string;
      if (str.length > 100 || str.includes('\n')) {
        return `<span class="json-string json-string-long"${pathAttr(schemaPath)}>${escapeHtml(str)}</span>`;
      }
      return `<span class="json-string"${pathAttr(schemaPath)}>${escapeHtml(str)}</span>`;
    }

    case 'rate':
      return `<span class="denna-rate"${pathAttr(schemaPath)}>${escapeHtml(formatRate(value as Rate))}</span>`;

    case 'amount':
      return `<span class="denna-amount"${pathAttr(schemaPath)}>${escapeHtml(formatAmount(value as Amount))}</span>`;

    case 'duration':
      return `<span class="denna-duration"${pathAttr(schemaPath)}>${escapeHtml(formatDuration(value as Duration))}</span>`;

    case 'address': {
      const addr = value as { value: string; format: string };
      return `<span class="json-address"${pathAttr(schemaPath)}><span class="json-address-format">${escapeHtml(addr.format)}:</span> ${escapeHtml(addr.value)}</span>`;
    }

    case 'primitive-array': {
      const arr = value as unknown[];
      if (arr.length === 0) return `<span class="json-empty">empty</span>`;
      const items = arr.map((item, i) =>
        `<span class="json-primitive-item"${pathAttr([...schemaPath, i])}>${item === null ? 'null' : escapeHtml(String(item))}</span>`
      ).join('');
      return `<div class="json-primitive-array">${items}</div>`;
    }

    case 'uniform-object-array': {
      const arr = value as unknown[];
      const columns = getTableColumns(arr);
      const headerCells = columns.map((col) => `<th>${escapeHtml(col)}</th>`).join('');
      const rows = arr.map((row, rowIdx) => {
        const rowObj = row as Record<string, unknown>;
        const cells = columns.map((col) =>
          `<td>${renderJsonValue(rowObj[col] ?? null, 2, schema, [...schemaPath, rowIdx, col])}</td>`
        ).join('');
        return `<tr${pathAttr([...schemaPath, rowIdx])}>${cells}</tr>`;
      }).join('');
      return `
        <div class="spec-table-wrapper" style="margin-top:4px">
          <table class="spec-table">
            <thead><tr>${headerCells}</tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>`;
    }

    case 'array': {
      const arr = value as unknown[];
      if (arr.length === 0) return `<span class="json-empty">empty</span>`;
      const items = arr.map((item, i) => `
        <div class="json-key-value">
          <span class="json-array-index">${i}</span>
          <div class="json-value">${renderJsonValue(item, depth + 1, schema, [...schemaPath, i])}</div>
        </div>`
      ).join('');
      const nested = depth > 0 ? ' json-nested' : '';
      return `<div class="${nested}">${items}</div>`;
    }

    case 'object': {
      const entries = Object.entries(value as Record<string, unknown>);
      if (entries.length === 0) return `<span class="json-empty">{}</span>`;
      const items = entries.map(([k, v]) => `
        <div class="json-key-value">
          <span class="json-key"${pathAttr([...schemaPath, k])}>${escapeHtml(k)}</span>
          <div class="json-value">${renderJsonValue(v, depth + 1, schema, [...schemaPath, k])}</div>
        </div>`
      ).join('');
      const nested = depth > 0 ? ' json-nested' : '';
      return `<div class="${nested}">${items}</div>`;
    }

    default:
      return `<span class="json-string">${escapeHtml(String(value))}</span>`;
  }
}
