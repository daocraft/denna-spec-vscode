import { describe, it, expect } from 'vitest';
import { renderIssues } from '../../src/html/issuesSection';

describe('renderIssues', () => {
  it('returns empty string for empty array', () => {
    expect(renderIssues([], '')).toBe('');
  });

  it('renders issue with status badge', () => {
    const issues = [{ status: 'open', description: 'Bug found' }];
    const html = renderIssues(issues as Record<string, unknown>[], '');
    expect(html).toContain('open');
    expect(html).toContain('Bug found');
    expect(html).toContain('spec-issue-status-open');
  });

  it('renders resolved status', () => {
    const issues = [{ status: 'resolved', description: 'Fixed' }];
    const html = renderIssues(issues as Record<string, unknown>[], '');
    expect(html).toContain('spec-issue-status-resolved');
  });

  it('renders other status with warning style', () => {
    const issues = [{ status: 'investigating', description: 'Looking into it' }];
    const html = renderIssues(issues as Record<string, unknown>[], '');
    expect(html).toContain('spec-issue-status-other');
  });

  it('renders severity', () => {
    const issues = [{ status: 'open', severity: 'critical', description: 'Bad' }];
    const html = renderIssues(issues as Record<string, unknown>[], '');
    expect(html).toContain('critical');
  });

  it('shows fallback description', () => {
    const issues = [{ status: 'open' }];
    const html = renderIssues(issues as Record<string, unknown>[], '');
    expect(html).toContain('No description');
  });
});
