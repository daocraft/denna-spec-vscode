import { describe, it, expect } from 'vitest';
import { renderMetadata } from '../../src/html/metadataCard';
import type { SpecMetadata } from '../../src/denna/types';

describe('renderMetadata', () => {
  it('renders name and id', () => {
    const meta: SpecMetadata = { name: 'Spark', id: 'spark-protocol-config' };
    const html = renderMetadata(meta);
    expect(html).toContain('Spark');
    expect(html).toContain('spark-protocol-config');
  });

  it('renders kind badge', () => {
    const meta: SpecMetadata = { name: 'Test', kind: 'io.denna.defi.rates' };
    const html = renderMetadata(meta);
    expect(html).toContain('spec-badge-kind');
    expect(html).toContain('io.denna.defi.rates');
  });

  it('renders version badge', () => {
    const meta: SpecMetadata = { name: 'Test', version: '1.0.0' };
    const html = renderMetadata(meta);
    expect(html).toContain('spec-badge-version');
    expect(html).toContain('v1.0.0');
  });

  it('renders description', () => {
    const meta: SpecMetadata = { name: 'Test', description: 'A test spec' };
    const html = renderMetadata(meta);
    expect(html).toContain('A test spec');
  });

  it('renders tags', () => {
    const meta: SpecMetadata = { name: 'Test', tags: ['defi', 'rates'] };
    const html = renderMetadata(meta);
    expect(html).toContain('defi');
    expect(html).toContain('rates');
    expect(html).toContain('spec-badge-tag');
  });

  it('renders date formatted', () => {
    const meta: SpecMetadata = { name: 'Test', lastUpdated: '2026-01-15' };
    const html = renderMetadata(meta);
    expect(html).toContain('Jan');
    expect(html).toContain('2026');
  });

  it('renders references as links when URLs', () => {
    const meta: SpecMetadata = {
      name: 'Test',
      source: { references: ['https://example.com/doc'] },
    };
    const html = renderMetadata(meta);
    expect(html).toContain('href="https://example.com/doc"');
    expect(html).toContain('spec-meta-ref-link');
  });

  it('renders references as text when not URLs', () => {
    const meta: SpecMetadata = {
      name: 'Test',
      source: { references: ['src/lib/constants.ts:17-22'] },
    };
    const html = renderMetadata(meta);
    expect(html).toContain('src/lib/constants.ts:17-22');
    expect(html).toContain('spec-meta-ref-text');
  });

  it('escapes HTML in name', () => {
    const meta: SpecMetadata = { name: '<script>alert("xss")</script>' };
    const html = renderMetadata(meta);
    expect(html).not.toContain('<script>');
    expect(html).toContain('&lt;script&gt;');
  });

  it('returns empty string for undefined metadata', () => {
    expect(renderMetadata(undefined as unknown as SpecMetadata)).toBe('');
  });
});
