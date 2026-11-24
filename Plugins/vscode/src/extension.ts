import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
	console.log('Congratulations, your extension "helloworld-sample" is now active!');

	const disposable = vscode.commands.registerCommand('extension.helloWorld', () => {
		vscode.window.showInformationMessage('Hello World!');
	});

	const bingbong = vscode.commands.registerCommand('extension.BINGBING', () => {
		vscode.window.showInformationMessage('FML BING BONG');
	});

	context.subscriptions.push(disposable, bingbong);
}