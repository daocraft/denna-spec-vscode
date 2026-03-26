import { escapeHtml } from './escapeHtml';

function issueStatusClass(status: string): string {
  if (status === 'resolved') return 'spec-issue-status-resolved';
  if (status === 'open') return 'spec-issue-status-open';
  return 'spec-issue-status-other';
}

export function renderIssues(issues: Record<string, unknown>[]): string {
  if (!issues || issues.length === 0) return '';

  const items = issues.map((issue) => {
    const status = issue.status as string | undefined;
    const severity = issue.severity as string | undefined;
    const description = String(issue.description ?? 'No description');

    let badgesHtml = '';
    const badgeParts: string[] = [];
    if (status) {
      badgeParts.push(`<span class="spec-issue-status ${issueStatusClass(status)}">${escapeHtml(status)}</span>`);
    }
    if (severity) {
      badgeParts.push(`<span class="spec-issue-severity">${escapeHtml(severity)}</span>`);
    }
    if (badgeParts.length > 0) {
      badgesHtml = `<div class="spec-issue-badges">${badgeParts.join('')}</div>`;
    }

    return `
      <div class="spec-issue">
        <span class="spec-issue-icon">⚠</span>
        <div>
          ${badgesHtml}
          <div class="spec-issue-description">${escapeHtml(description)}</div>
        </div>
      </div>`;
  }).join('');

  return `
    <div>
      <div class="spec-section-title">Known Issues</div>
      <div class="spec-issues">${items}</div>
    </div>`;
}
