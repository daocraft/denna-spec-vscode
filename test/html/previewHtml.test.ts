import { describe, it, expect } from 'vitest';
import { renderPreviewBody, renderDocument } from '../../src/html/previewHtml';
import { readFileSync } from 'fs';
import { join } from 'path';
import type { DennaSpec } from '../../src/denna/types';

const protocolConfig = JSON.parse(
  readFileSync(join(__dirname, '../fixtures/protocol-config.denna-spec.json'), 'utf-8')
) as DennaSpec;

const ratesSpec = JSON.parse(
  readFileSync(join(__dirname, '../fixtures/rates.denna-spec.json'), 'utf-8')
) as DennaSpec;

describe('renderPreviewBody', () => {
  it('renders metadata section for protocol config', () => {
    const html = renderPreviewBody(protocolConfig);
    expect(html).toContain('Spark');
    expect(html).toContain('spark-protocol-config');
    expect(html).toContain('io.denna.defi.protocol-config');
  });

  it('renders chains section', () => {
    const html = renderPreviewBody(protocolConfig);
    expect(html).toContain('Ethereum');
    expect(html).toContain('Base');
    expect(html).toContain('Arbitrum');
  });

  it('renders allocations section', () => {
    const html = renderPreviewBody(protocolConfig);
    expect(html).toContain('Allocations');
    expect(html).toContain('SparkLend');
  });

  it('renders generic sections for rates spec', () => {
    const html = renderPreviewBody(ratesSpec);
    expect(html).toContain('Sky Shared Rates');
    expect(html).toContain('30 bps');
  });

  it('renders section titles for unknown keys', () => {
    const spec: DennaSpec = {
      metadata: { name: 'Test' },
      customSection: { key: 'value' },
    };
    const html = renderPreviewBody(spec);
    expect(html).toContain('Custom Section');
  });

  it('handles empty spec', () => {
    const html = renderPreviewBody({});
    expect(html).toContain('spec-sections');
  });
});

describe('renderDocument', () => {
  it('produces valid HTML document', () => {
    const html = renderDocument(protocolConfig);
    expect(html).toContain('<!DOCTYPE html>');
    expect(html).toContain('<html>');
    expect(html).toContain('</html>');
    expect(html).toContain('<style>');
    expect(html).toContain('Content-Security-Policy');
  });
});

describe('renderErrorDocument', () => {
  it('shows error message', async () => {
    const { renderErrorDocument } = await import('../../src/html/previewHtml');
    const html = renderErrorDocument('Invalid JSON', 'Unexpected token at line 5');
    expect(html).toContain('Invalid JSON');
    expect(html).toContain('Unexpected token at line 5');
    expect(html).toContain('spec-error');
  });
});
