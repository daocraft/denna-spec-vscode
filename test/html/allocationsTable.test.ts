import { describe, it, expect } from 'vitest';
import { renderAllocations } from '../../src/html/allocationsTable';

describe('renderAllocations', () => {
  it('returns empty string for null', () => {
    expect(renderAllocations(null, '')).toBe('');
  });

  it('returns empty string for empty object', () => {
    expect(renderAllocations({}, '')).toBe('');
  });

  it('renders table with chain name and count', () => {
    const allocs = {
      ethereum: [{ protocol: 'SparkLend', type: 'atoken', underlying: 'DAI' }],
    };
    const html = renderAllocations(allocs, '');
    expect(html).toContain('ethereum');
    expect(html).toContain('1 allocation');
    expect(html).toContain('SparkLend');
    expect(html).toContain('atoken');
    expect(html).toContain('DAI');
  });

  it('renders address from contract address object', () => {
    const allocs = {
      ethereum: [{
        protocol: 'Morpho',
        contract: { value: '0xabcdef1234567890abcdef1234567890abcdef12', format: 'evm' },
      }],
    };
    const html = renderAllocations(allocs, '');
    expect(html).toContain('0xabcdef1234567890abcdef1234567890abcdef12');
  });

  it('renders address from plain address string', () => {
    const allocs = {
      ethereum: [{
        protocol: 'Test',
        address: '0x1234567890abcdef1234567890abcdef12345678',
      }],
    };
    const html = renderAllocations(allocs, '');
    expect(html).toContain('0x1234567890abcdef1234567890abcdef12345678');
  });

  it('renders notes', () => {
    const allocs = {
      base: [{ protocol: 'Test', notes: 'Some important note' }],
    };
    const html = renderAllocations(allocs, '');
    expect(html).toContain('Some important note');
  });

  it('renders activeFromBlock extra row', () => {
    const allocs = {
      ethereum: [{ protocol: 'Test', activeFromBlock: 12345678 }],
    };
    const html = renderAllocations(allocs, '');
    expect(html).toContain('active from block');
    expect(html).toContain('12345678');
  });

  it('renders dash for missing fields', () => {
    const allocs = { ethereum: [{ protocol: 'Test' }] };
    const html = renderAllocations(allocs, '');
    // Type, Underlying, Address columns should show dashes
    const dashCount = (html.match(/spec-dash/g) || []).length;
    expect(dashCount).toBeGreaterThanOrEqual(3);
  });

  it('pluralizes allocation count', () => {
    const allocs = {
      ethereum: [{ protocol: 'A' }, { protocol: 'B' }],
    };
    const html = renderAllocations(allocs, '');
    expect(html).toContain('2 allocations');
  });

  it('applies unique color per chain', () => {
    const allocs = {
      ethereum: [{ protocol: 'A' }],
      base: [{ protocol: 'B' }],
    };
    const html = renderAllocations(allocs, '');
    const hueMatches = html.match(/oklch\(0\.65 0\.12 (\d+)\)/g);
    expect(hueMatches).not.toBeNull();
    expect(hueMatches!.length).toBeGreaterThanOrEqual(2);
  });
});
