import * as vscode from 'vscode';
import {tokenize} from "./tokenizer";

export function activate(context: vscode.ExtensionContext) {
	vscode.window.showInformationMessage("Extension activated");

	const tokenListener = vscode.workspace.onDidSaveTextDocument( document =>{
		const count = tokenize(document.getText());
		console.log(`Tokens: ${count.total}`)
	}
	);

	context.subscriptions.push(tokenListener);
}