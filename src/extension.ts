import * as vscode from 'vscode';
import { PreviewManager } from './previewManager';

let previewManager: PreviewManager | undefined;

export function activate(context: vscode.ExtensionContext) {
  previewManager = new PreviewManager(context);

  const openPreviewCommand = vscode.commands.registerCommand(
    'dennaSpec.openPreview',
    () => {
      const editor = vscode.window.activeTextEditor;
      if (!editor) return;
      if (!editor.document.fileName.endsWith('.denna-spec.json')) {
        vscode.window.showWarningMessage('Not a .denna-spec.json file');
        return;
      }
      previewManager!.show(editor.document);
    }
  );

  const onDocChange = vscode.workspace.onDidChangeTextDocument((e) => {
    if (e.document.fileName.endsWith('.denna-spec.json')) {
      previewManager!.onDocumentChanged(e.document);
    }
  });

  const onEditorChange = vscode.window.onDidChangeActiveTextEditor((editor) => {
    previewManager!.onActiveEditorChanged(editor);
  });

  context.subscriptions.push(openPreviewCommand, onDocChange, onEditorChange, {
    dispose: () => previewManager?.dispose(),
  });
}

export function deactivate() {
  previewManager?.dispose();
  previewManager = undefined;
}
