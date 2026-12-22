/**
 * Restricted Mode (an untrusted workspace): what DITA Craft leaves out.
 *
 * Editing, validation, navigation and the visual preview work. Nothing runs a program (DITA-OT)
 * or sends content to an AI provider, and files are read only in the workspace folders. VS Code
 * ignores the workspace's values of the settings listed in package.json
 * (`capabilities.untrustedWorkspaces.restrictedConfigurations`).
 */

import * as vscode from 'vscode';
import { isReallyInside } from '../preview/paths';

export function needsTrustMessage(feature: string): string {
    return `DITA Craft: ${feature} is not available in Restricted Mode. Trust this workspace to use it.`;
}

/** Whether the workspace is trusted; if not, says that `feature` needs it, with a button to manage trust. */
export function requireTrust(feature: string): boolean {
    if (vscode.workspace.isTrusted) {
        return true;
    }
    const manage = 'Manage Workspace Trust';
    void vscode.window.showWarningMessage(needsTrustMessage(feature), manage).then((choice) => {
        if (choice === manage) {
            void vscode.commands.executeCommand('workbench.trust.manage');
        }
    });
    return false;
}

/** A command handler that runs only in a trusted workspace. */
export function whenTrusted<A extends unknown[], R>(feature: string, handler: (...args: A) => R): (...args: A) => R | undefined {
    return (...args) => requireTrust(feature) ? handler(...args) : undefined;
}

/** Whether a file named by a document may be read: any in a trusted workspace, else those in the workspace folders. */
export async function mayReadFile(filePath: string): Promise<boolean> {
    if (vscode.workspace.isTrusted) {
        return true;
    }
    for (const folder of vscode.workspace.workspaceFolders ?? []) {
        if (await isReallyInside(filePath, folder.uri.fsPath)) {
            return true;
        }
    }
    return false;
}
