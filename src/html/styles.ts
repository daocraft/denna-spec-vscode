export function getStyles(): string {
  return `
    * { margin: 0; padding: 0; box-sizing: border-box; }

    body {
      font-family: var(--vscode-font-family, sans-serif);
      font-size: var(--vscode-font-size, 13px);
      color: var(--vscode-editor-foreground);
      background: var(--vscode-editor-background);
      padding: 24px;
      line-height: 1.5;
    }

    /* Layout */
    .spec-sections { display: flex; flex-direction: column; gap: 24px; }

    /* Section headers */
    .spec-section-title {
      font-size: 11px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--vscode-descriptionForeground);
      margin-bottom: 12px;
    }

    /* Cards */
    .spec-card {
      border: 1px solid var(--vscode-editorWidget-border, var(--vscode-panel-border));
      border-radius: 6px;
      background: var(--vscode-editorWidget-background, var(--vscode-editor-background));
      overflow: hidden;
    }
    .spec-card-body { padding: 16px; }
    .spec-card-accent { height: 3px; background: linear-gradient(90deg, var(--vscode-textLink-foreground), transparent); }

    /* Metadata */
    .spec-meta-header { display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: space-between; gap: 12px; margin-bottom: 12px; }
    .spec-meta-name { font-size: 18px; font-weight: 700; letter-spacing: -0.025em; }
    .spec-meta-id { font-size: 11px; font-family: var(--vscode-editor-font-family); color: var(--vscode-descriptionForeground); margin-top: 2px; }
    .spec-meta-description { font-size: 13px; color: var(--vscode-foreground); opacity: 0.8; line-height: 1.6; margin-bottom: 16px; }
    .spec-meta-row { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; font-size: 12px; color: var(--vscode-descriptionForeground); }
    .spec-meta-date { font-weight: 500; }
    .spec-meta-refs { margin-top: 16px; padding-top: 16px; border-top: 1px solid var(--vscode-editorWidget-border, var(--vscode-panel-border)); }
    .spec-meta-refs-title { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: var(--vscode-descriptionForeground); margin-bottom: 8px; }
    .spec-meta-ref-link { font-size: 12px; color: var(--vscode-textLink-foreground); text-decoration: none; }
    .spec-meta-ref-link:hover { text-decoration: underline; }
    .spec-meta-ref-text { font-size: 12px; font-family: var(--vscode-editor-font-family); color: var(--vscode-descriptionForeground); }

    /* Badges */
    .spec-badges { display: flex; flex-wrap: wrap; gap: 6px; }
    .spec-badge {
      display: inline-block;
      padding: 4px 10px;
      border-radius: 4px;
      font-size: 11px;
      font-weight: 600;
    }
    .spec-badge-kind {
      text-transform: uppercase;
      letter-spacing: 0.04em;
      background: color-mix(in srgb, var(--vscode-textLink-foreground) 15%, transparent);
      color: var(--vscode-textLink-foreground);
      border: 1px solid color-mix(in srgb, var(--vscode-textLink-foreground) 25%, transparent);
    }
    .spec-badge-version {
      font-family: var(--vscode-editor-font-family);
      color: var(--vscode-descriptionForeground);
      background: var(--vscode-badge-background);
      border: 1px solid var(--vscode-editorWidget-border, var(--vscode-panel-border));
    }
    .spec-badge-tag {
      padding: 2px 8px;
      border-radius: 4px;
      font-size: 11px;
      font-weight: 500;
      background: var(--vscode-badge-background);
      color: var(--vscode-badge-foreground);
    }

    /* Chains grid */
    .spec-chains-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 12px; }
    .spec-chain-card {
      border: 1px solid var(--vscode-editorWidget-border, var(--vscode-panel-border));
      border-radius: 6px;
      padding: 14px;
      background: var(--vscode-editorWidget-background, var(--vscode-editor-background));
      overflow: hidden;
    }
    .spec-chain-header { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 8px; }
    .spec-chain-name { font-size: 13px; font-weight: 600; }
    .spec-chain-id { font-size: 10px; font-family: var(--vscode-editor-font-family); color: var(--vscode-descriptionForeground); opacity: 0.5; }
    .spec-chain-enabled {
      font-size: 10px;
      padding: 2px 6px;
      border-radius: 9999px;
    }
    .spec-chain-enabled-true {
      background: color-mix(in srgb, var(--vscode-testing-iconPassed, var(--vscode-editorInfo-foreground)) 15%, transparent);
      color: var(--vscode-testing-iconPassed, var(--vscode-editorInfo-foreground));
    }
    .spec-chain-enabled-false { background: var(--vscode-badge-background); color: var(--vscode-descriptionForeground); }
    .spec-chain-addr-row { display: flex; align-items: center; gap: 8px; margin-top: 6px; }
    .spec-chain-addr-label { font-size: 10px; font-family: var(--vscode-editor-font-family); color: var(--vscode-descriptionForeground); opacity: 0.6; width: 80px; flex-shrink: 0; }
    .spec-chain-addr-value { font-size: 12px; font-family: var(--vscode-editor-font-family); color: var(--vscode-descriptionForeground); word-break: break-all; }
    .spec-chain-features { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 12px; }
    .spec-chain-feature {
      font-size: 10px;
      padding: 2px 6px;
      border-radius: 9999px;
    }
    .spec-chain-feature-on {
      background: color-mix(in srgb, var(--vscode-textLink-foreground) 15%, transparent);
      color: var(--vscode-textLink-foreground);
      font-weight: 600;
      border: 1px solid color-mix(in srgb, var(--vscode-textLink-foreground) 25%, transparent);
    }
    .spec-chain-feature-off { background: var(--vscode-badge-background); color: var(--vscode-descriptionForeground); opacity: 0.5; }

    /* Tables */
    .spec-table-wrapper {
      border: 1px solid var(--vscode-editorWidget-border, var(--vscode-panel-border));
      border-radius: 6px;
      overflow: hidden;
    }
    .spec-table-header {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 16px;
      border-bottom: 1px solid var(--vscode-editorWidget-border, var(--vscode-panel-border));
      background: color-mix(in srgb, var(--vscode-badge-background) 30%, transparent);
    }
    .spec-table-header-accent { width: 2px; align-self: stretch; flex-shrink: 0; }
    .spec-table-header-title { font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; }
    .spec-table-header-count { font-size: 10px; color: var(--vscode-descriptionForeground); opacity: 0.6; }
    table.spec-table { width: 100%; border-collapse: collapse; font-size: 12px; }
    .spec-table th {
      text-align: left;
      padding: 8px 16px;
      font-weight: 600;
      font-size: 11px;
      color: var(--vscode-descriptionForeground);
      background: color-mix(in srgb, var(--vscode-badge-background) 40%, transparent);
      border-bottom: 1px solid var(--vscode-editorWidget-border, var(--vscode-panel-border));
    }
    .spec-table td {
      padding: 8px 16px;
      border-bottom: 1px solid color-mix(in srgb, var(--vscode-editorWidget-border, var(--vscode-panel-border)) 40%, transparent);
      vertical-align: top;
    }
    .spec-table tr:last-child td { border-bottom: none; }
    .spec-table-mono { font-family: var(--vscode-editor-font-family); font-size: 10px; padding: 2px 6px; background: var(--vscode-badge-background); border-radius: 3px; color: var(--vscode-descriptionForeground); }
    .spec-table-asset {
      font-size: 10px; padding: 2px 6px; border-radius: 3px; font-weight: 600;
      background: color-mix(in srgb, var(--vscode-textLink-foreground) 12%, transparent);
      color: var(--vscode-textLink-foreground);
    }
    .spec-table-addr { font-family: var(--vscode-editor-font-family); font-size: 11px; color: var(--vscode-descriptionForeground); word-break: break-all; }
    .spec-table-notes { color: var(--vscode-descriptionForeground); max-width: 240px; }
    .spec-table-extra-row td { padding: 4px 16px; }
    .spec-table-extra-row .spec-extra-label { font-size: 10px; font-family: var(--vscode-editor-font-family); color: var(--vscode-descriptionForeground); opacity: 0.5; }
    .spec-table-protocol-dot { display: inline-block; width: 6px; height: 6px; border-radius: 50%; margin-right: 6px; vertical-align: middle; }

    /* Modules */
    .spec-modules { display: flex; flex-direction: column; gap: 6px; }
    .spec-module {
      display: flex; align-items: flex-start; gap: 12px;
      padding: 12px 16px;
      border: 1px solid var(--vscode-editorWidget-border, var(--vscode-panel-border));
      border-radius: 6px;
      background: var(--vscode-editorWidget-background, var(--vscode-editor-background));
    }
    .spec-module-icon { font-size: 14px; margin-top: 1px; flex-shrink: 0; }
    .spec-module-name { font-size: 13px; font-weight: 500; }
    .spec-module-name-disabled { color: var(--vscode-descriptionForeground); }
    .spec-module-notes { font-size: 12px; color: var(--vscode-descriptionForeground); margin-top: 2px; }

    /* Issues */
    .spec-issues { display: flex; flex-direction: column; gap: 8px; }
    .spec-issue {
      display: flex; align-items: flex-start; gap: 12px;
      padding: 12px 16px;
      border: 1px solid var(--vscode-editorWidget-border, var(--vscode-panel-border));
      border-radius: 6px;
      background: var(--vscode-editorWidget-background, var(--vscode-editor-background));
    }
    .spec-issue-icon { font-size: 14px; margin-top: 1px; flex-shrink: 0; }
    .spec-issue-badges { display: flex; align-items: center; gap: 8px; margin-bottom: 4px; }
    .spec-issue-status {
      font-size: 11px; padding: 2px 8px; border-radius: 9999px; font-weight: 500;
    }
    .spec-issue-status-resolved {
      background: color-mix(in srgb, var(--vscode-testing-iconPassed, var(--vscode-editorInfo-foreground)) 15%, transparent);
      color: var(--vscode-testing-iconPassed, var(--vscode-editorInfo-foreground));
    }
    .spec-issue-status-open {
      background: color-mix(in srgb, var(--vscode-editorError-foreground) 12%, transparent);
      color: var(--vscode-editorError-foreground);
    }
    .spec-issue-status-other {
      background: color-mix(in srgb, var(--vscode-editorWarning-foreground) 15%, transparent);
      color: var(--vscode-editorWarning-foreground);
    }
    .spec-issue-severity { font-size: 12px; color: var(--vscode-descriptionForeground); }
    .spec-issue-description { font-size: 13px; }

    /* Address classifications */
    .spec-addr-class-group { margin-bottom: 12px; }
    .spec-addr-class-group:last-child { margin-bottom: 0; }
    .spec-addr-class-category {
      padding: 8px 16px;
      font-size: 12px; font-weight: 500;
      color: var(--vscode-descriptionForeground);
      text-transform: capitalize;
      background: var(--vscode-badge-background);
      border-bottom: 1px solid var(--vscode-editorWidget-border, var(--vscode-panel-border));
    }
    .spec-addr-class-entry {
      display: flex; align-items: center; justify-content: space-between;
      padding: 8px 16px;
      border-bottom: 1px solid color-mix(in srgb, var(--vscode-editorWidget-border, var(--vscode-panel-border)) 40%, transparent);
    }
    .spec-addr-class-entry:last-child { border-bottom: none; }
    .spec-addr-class-label { font-size: 12px; }
    .spec-addr-class-addr { font-size: 12px; font-family: var(--vscode-editor-font-family); color: var(--vscode-descriptionForeground); word-break: break-all; }

    /* JSON viewer */
    .json-section { }
    .json-key-value { display: flex; align-items: flex-start; gap: 12px; margin-bottom: 8px; }
    .json-key {
      font-size: 12px; font-family: var(--vscode-editor-font-family);
      font-weight: 600; color: var(--vscode-descriptionForeground);
      flex-shrink: 0; min-width: 100px; padding-top: 2px;
    }
    .json-value { flex: 1; min-width: 0; }
    .json-string { font-size: 13px; }
    .json-string-long { white-space: pre-wrap; word-break: break-word; line-height: 1.6; }
    .json-number { font-family: var(--vscode-editor-font-family); font-size: 13px; }
    .json-bool-true {
      font-size: 12px; font-weight: 500; padding: 2px 6px; border-radius: 3px;
      background: color-mix(in srgb, var(--vscode-testing-iconPassed, var(--vscode-editorInfo-foreground)) 15%, transparent);
      color: var(--vscode-testing-iconPassed, var(--vscode-editorInfo-foreground));
    }
    .json-bool-false {
      font-size: 12px; font-weight: 500; padding: 2px 6px; border-radius: 3px;
      background: var(--vscode-badge-background); color: var(--vscode-descriptionForeground);
    }
    .json-null { font-size: 12px; font-style: italic; color: var(--vscode-descriptionForeground); opacity: 0.4; }
    .json-date { font-size: 13px; }
    .json-rate { font-family: var(--vscode-editor-font-family); font-size: 13px; font-weight: 600; }
    .json-amount { font-family: var(--vscode-editor-font-family); font-size: 13px; font-weight: 600; }
    .json-duration { font-family: var(--vscode-editor-font-family); font-size: 13px; }
    .json-address { font-family: var(--vscode-editor-font-family); font-size: 12px; color: var(--vscode-descriptionForeground); }
    .json-address-format { opacity: 0.4; }
    .json-primitive-array { display: flex; flex-wrap: wrap; gap: 6px; }
    .json-primitive-item {
      padding: 2px 8px; border-radius: 9999px; font-size: 12px;
      font-family: var(--vscode-editor-font-family);
      background: var(--vscode-badge-background); color: var(--vscode-descriptionForeground);
    }
    .json-empty { font-size: 12px; font-style: italic; color: var(--vscode-descriptionForeground); opacity: 0.4; }
    .json-nested { padding-left: 12px; border-left: 1px solid color-mix(in srgb, var(--vscode-editorWidget-border, var(--vscode-panel-border)) 40%, transparent); margin-top: 4px; }
    .json-array-index { font-size: 11px; font-family: var(--vscode-editor-font-family); color: var(--vscode-descriptionForeground); opacity: 0.4; width: 20px; text-align: right; flex-shrink: 0; padding-top: 2px; user-select: none; }

    /* Denna type-specific */
    .denna-rate { font-family: var(--vscode-editor-font-family); font-size: 13px; font-weight: 600; }
    .denna-amount { font-family: var(--vscode-editor-font-family); font-size: 13px; font-weight: 600; }
    .denna-duration { font-family: var(--vscode-editor-font-family); font-size: 13px; }

    /* Error state */
    .spec-error {
      display: flex; align-items: center; justify-content: center;
      height: 100vh; text-align: center;
      color: var(--vscode-descriptionForeground);
    }
    .spec-error-title { font-size: 14px; font-weight: 500; margin-bottom: 4px; }
    .spec-error-detail { font-size: 12px; font-family: var(--vscode-editor-font-family); opacity: 0.7; }

    /* Dash placeholder */
    .spec-dash { color: var(--vscode-descriptionForeground); opacity: 0.4; }

    /* Click-to-source navigation */
    [data-json-path] {
      cursor: pointer;
      transition: background 0.15s;
    }
    [data-json-path]:hover {
      background: color-mix(in srgb, var(--vscode-textLink-foreground) 8%, transparent);
      border-radius: 3px;
    }
    .spec-section-title[data-json-path]:hover,
    .json-key[data-json-path]:hover {
      text-decoration: underline;
      text-decoration-color: var(--vscode-textLink-foreground);
      text-underline-offset: 2px;
    }
  `;
}
