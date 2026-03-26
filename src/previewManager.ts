import * as vscode from 'vscode';
import type { DennaSpec } from './denna/types';
import { renderDocument, renderErrorDocument } from './html/previewHtml';
import { SchemaCache } from './schemaCache';
import { findJsonPathRange } from './jsonPathFinder';

export class PreviewManager {
  private panel: vscode.WebviewPanel | null = null;
  private currentDocument: vscode.TextDocument | null = null;
  private debounceTimer: ReturnType<typeof setTimeout> | null = null;
  private schemaCache = new SchemaCache();
  private disposables: vscode.Disposable[] = [];

  constructor(private context: vscode.ExtensionContext) {}

  async show(document: vscode.TextDocument): Promise<void> {
    this.currentDocument = document;

    if (this.panel) {
      this.panel.reveal(vscode.ViewColumn.Beside, true);
    } else {
      this.panel = vscode.window.createWebviewPanel(
        'dennaSpecPreview',
        this.getTitle(document),
        { viewColumn: vscode.ViewColumn.Beside, preserveFocus: true },
        { enableScripts: true, retainContextWhenHidden: true }
      );

      this.panel.onDidDispose(() => {
        this.panel = null;
        this.currentDocument = null;
      }, null, this.disposables);

      this.panel.webview.onDidReceiveMessage((msg) => {
        if (msg.type === 'revealPath') {
          this.revealJsonPath(msg.path);
        }
      }, null, this.disposables);
    }

    await this.updateContent(document);
  }

  async onDocumentChanged(document: vscode.TextDocument): Promise<void> {
    if (!this.panel) return;
    if (!this.currentDocument) return;
    if (document.uri.toString() !== this.currentDocument.uri.toString()) return;

    if (this.debounceTimer) clearTimeout(this.debounceTimer);
    this.debounceTimer = setTimeout(() => {
      this.updateContent(document);
    }, 300);
  }

  async onActiveEditorChanged(editor: vscode.TextEditor | undefined): Promise<void> {
    if (!this.panel) return;
    if (!editor) return;

    const doc = editor.document;
    if (!doc.fileName.endsWith('.denna-spec.json')) return;
    if (this.currentDocument && doc.uri.toString() === this.currentDocument.uri.toString()) return;

    this.currentDocument = doc;
    this.panel.title = this.getTitle(doc);
    await this.updateContent(doc);
  }

  private async revealJsonPath(path: string): Promise<void> {
    if (!this.currentDocument) return;

    const text = this.currentDocument.getText();
    const range = findJsonPathRange(text, path);
    if (!range) return;

    const startPos = this.currentDocument.positionAt(range.start);
    const endPos = this.currentDocument.positionAt(range.end);
    const vscodeRange = new vscode.Range(startPos, endPos);

    const editor = await vscode.window.showTextDocument(
      this.currentDocument,
      { viewColumn: vscode.ViewColumn.One, preserveFocus: false }
    );
    editor.selection = new vscode.Selection(startPos, endPos);
    editor.revealRange(vscodeRange, vscode.TextEditorRevealType.InCenter);
  }

  private async updateContent(document: vscode.TextDocument): Promise<void> {
    if (!this.panel) return;

    const text = document.getText();
    let spec: DennaSpec;
    try {
      spec = JSON.parse(text) as DennaSpec;
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Unknown error';
      this.panel.webview.html = renderErrorDocument('Invalid JSON', msg);
      return;
    }

    // Fetch domain schema if $schema is present
    const schemaUrl = (spec as Record<string, unknown>).$schema as string | undefined;
    const domainSchema = await this.schemaCache.get(schemaUrl);

    this.panel.webview.html = renderDocument(spec, domainSchema ?? undefined);
  }

  private getTitle(document: vscode.TextDocument): string {
    const fileName = document.fileName.split('/').pop() ?? document.fileName;
    return `Preview: ${fileName}`;
  }

  dispose(): void {
    if (this.debounceTimer) clearTimeout(this.debounceTimer);
    if (this.panel) this.panel.dispose();
    this.disposables.forEach((d) => d.dispose());
  }
}
