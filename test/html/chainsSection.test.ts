import { describe, it, expect } from 'vitest';
import { renderChains } from '../../src/html/chainsSection';

describe('renderChains', () => {
  it('returns empty string for empty array', () => {
    expect(renderChains([], '')).toBe('');
  });

  it('renders chain name and id', () => {
    const chains = [{ name: 'Ethereum', id: 'ethereum' }];
    const html = renderChains(chains as Record<string, unknown>[], '');
    expect(html).toContain('Ethereum');
    expect(html).toContain('ethereum');
  });

  it('renders enabled/disabled badge', () => {
    const chains = [
      { name: 'Ethereum', enabled: true },
      { name: 'Avalanche', enabled: false },
    ];
    const html = renderChains(chains as Record<string, unknown>[], '');
    expect(html).toContain('Enabled');
    expect(html).toContain('Disabled');
    expect(html).toContain('spec-chain-enabled-true');
    expect(html).toContain('spec-chain-enabled-false');
  });

  it('renders address objects', () => {
    const chains = [{
      name: 'Ethereum',
      almProxy: { value: '0x1601843c5e9bc251a3272907010afa41fa18347e', format: 'evm' },
    }];
    const html = renderChains(chains as Record<string, unknown>[], '');
    expect(html).toContain('almProxy');
    expect(html).toContain('0x1601843c5e9bc251a3272907010afa41fa18347e');
  });

  it('renders features', () => {
    const chains = [{
      name: 'Base',
      features: { alm: true, psm3: true, lending: false },
    }];
    const html = renderChains(chains as Record<string, unknown>[], '');
    expect(html).toContain('alm');
    expect(html).toContain('psm3');
    expect(html).toContain('lending');
    expect(html).toContain('spec-chain-feature-on');
    expect(html).toContain('spec-chain-feature-off');
  });

  it('applies unique border color per chain', () => {
    const chains = [{ name: 'Ethereum' }, { name: 'Base' }];
    const html = renderChains(chains as Record<string, unknown>[], '');
    // Both should have border-left-color with oklch but different hues
    const hueMatches = html.match(/oklch\(0\.65 0\.12 (\d+)/g);
    expect(hueMatches).not.toBeNull();
    expect(hueMatches!.length).toBe(2);
    expect(hueMatches![0]).not.toBe(hueMatches![1]);
  });

  it('escapes HTML in chain name', () => {
    const chains = [{ name: '<b>Evil</b>' }];
    const html = renderChains(chains as Record<string, unknown>[], '');
    expect(html).not.toContain('<b>Evil</b>');
    expect(html).toContain('&lt;b&gt;');
  });
});
