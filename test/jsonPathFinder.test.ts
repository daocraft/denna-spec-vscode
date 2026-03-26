import { describe, it, expect } from 'vitest';
import { findJsonPathRange } from '../src/jsonPathFinder';

const SIMPLE = JSON.stringify({
  metadata: { name: 'Spark', id: 'spark-config' },
  chains: [
    { name: 'Ethereum', enabled: true },
    { name: 'Base', enabled: false },
  ],
  rates: { ssr: { value: 30, unit: 'bps' } },
}, null, 2);

describe('findJsonPathRange', () => {
  it('finds a top-level key', () => {
    const range = findJsonPathRange(SIMPLE, 'metadata');
    expect(range).not.toBeNull();
    const slice = SIMPLE.slice(range!.start, range!.end);
    expect(slice).toContain('"metadata"');
  });

  it('finds a nested key', () => {
    const range = findJsonPathRange(SIMPLE, 'metadata.name');
    expect(range).not.toBeNull();
    const slice = SIMPLE.slice(range!.start, range!.end);
    expect(slice).toContain('"name"');
    expect(slice).toContain('Spark');
  });

  it('finds an array element by index', () => {
    const range = findJsonPathRange(SIMPLE, 'chains.0');
    expect(range).not.toBeNull();
    const slice = SIMPLE.slice(range!.start, range!.end);
    expect(slice).toContain('Ethereum');
  });

  it('finds a key inside an array element', () => {
    const range = findJsonPathRange(SIMPLE, 'chains.1.name');
    expect(range).not.toBeNull();
    const slice = SIMPLE.slice(range!.start, range!.end);
    expect(slice).toContain('"name"');
    expect(slice).toContain('Base');
  });

  it('finds deeply nested key', () => {
    const range = findJsonPathRange(SIMPLE, 'rates.ssr.unit');
    expect(range).not.toBeNull();
    const slice = SIMPLE.slice(range!.start, range!.end);
    expect(slice).toContain('"unit"');
    expect(slice).toContain('bps');
  });

  it('returns null for nonexistent path', () => {
    expect(findJsonPathRange(SIMPLE, 'nonexistent')).toBeNull();
  });

  it('returns null for empty path', () => {
    expect(findJsonPathRange(SIMPLE, '')).toBeNull();
  });

  it('returns null for malformed JSON', () => {
    expect(findJsonPathRange('{bad json', 'metadata')).toBeNull();
  });

  it('finds key in parameters wrapper', () => {
    const wrapped = JSON.stringify({
      metadata: { name: 'Test' },
      parameters: { chains: [{ name: 'Eth' }] },
    }, null, 2);
    const range = findJsonPathRange(wrapped, 'parameters.chains.0.name');
    expect(range).not.toBeNull();
    const slice = wrapped.slice(range!.start, range!.end);
    expect(slice).toContain('"name"');
    expect(slice).toContain('Eth');
  });
});
