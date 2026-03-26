import { describe, it, expect } from 'vitest';
import { renderAddressClassifications } from '../../src/html/addressClassifications';

describe('renderAddressClassifications', () => {
  it('returns empty string for null', () => {
    expect(renderAddressClassifications(null, '')).toBe('');
  });

  it('returns empty string for empty object', () => {
    expect(renderAddressClassifications({}, '')).toBe('');
  });

  it('renders category header', () => {
    const data = {
      wallets: [{ address: '0x1234567890abcdef1234567890abcdef12345678', label: 'Treasury' }],
    };
    const html = renderAddressClassifications(data, '');
    expect(html).toContain('wallets');
  });

  it('renders label and address', () => {
    const data = {
      contracts: [{ address: '0xabcdef1234567890abcdef1234567890abcdef12', label: 'Vault' }],
    };
    const html = renderAddressClassifications(data, '');
    expect(html).toContain('Vault');
    expect(html).toContain('0xabcdef1234567890abcdef1234567890abcdef12');
  });

  it('renders address object format', () => {
    const data = {
      contracts: [{
        address: { value: '0xdeadbeef12345678deadbeef12345678deadbeef', format: 'evm' },
        label: 'Proxy',
      }],
    };
    const html = renderAddressClassifications(data, '');
    expect(html).toContain('Proxy');
    expect(html).toContain('0xdeadbeef12345678deadbeef12345678deadbeef');
  });

  it('falls back to address when no label', () => {
    const data = {
      misc: [{ address: '0x1111111111111111111111111111111111111111' }],
    };
    const html = renderAddressClassifications(data, '');
    expect(html).toContain('0x1111111111111111111111111111111111111111');
  });
});
