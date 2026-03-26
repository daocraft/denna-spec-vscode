import { describe, it, expect } from 'vitest';
import { renderModules } from '../../src/html/modulesSection';

describe('renderModules', () => {
  it('returns empty string for empty array', () => {
    expect(renderModules([], '')).toBe('');
  });

  it('renders enabled module with check icon', () => {
    const modules = [{ name: 'Interest Calculator', enabled: true }];
    const html = renderModules(modules as Record<string, unknown>[], '');
    expect(html).toContain('Interest Calculator');
    expect(html).toContain('✓');
  });

  it('renders disabled module with x icon', () => {
    const modules = [{ name: 'Legacy Module', enabled: false }];
    const html = renderModules(modules as Record<string, unknown>[], '');
    expect(html).toContain('Legacy Module');
    expect(html).toContain('✗');
    expect(html).toContain('spec-module-name-disabled');
  });

  it('renders notes', () => {
    const modules = [{ name: 'Mod', enabled: true, notes: 'Important note' }];
    const html = renderModules(modules as Record<string, unknown>[], '');
    expect(html).toContain('Important note');
  });

  it('falls back to id when name is missing', () => {
    const modules = [{ id: 'mod-1', enabled: true }];
    const html = renderModules(modules as Record<string, unknown>[], '');
    expect(html).toContain('mod-1');
  });
});
