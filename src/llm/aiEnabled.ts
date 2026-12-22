/**
 * `ditacraft.ai.enabled` — the master switch of DITA Craft AI.
 *
 * Off, every AI feature stays silent: no provider probing or "no provider" warning at startup,
 * no AI completions or quick fixes, and the @ditacraft chat participant and the Restructure Map
 * command answer that AI is turned off. The Configure AI Settings panel stays available.
 *
 * In Restricted Mode (an untrusted workspace) AI is off too: a document written by someone else
 * would be sent to a provider, and could carry instructions for it.
 */

import * as vscode from 'vscode';
import { needsTrustMessage, requireTrust } from '../utils/workspaceTrust';

export const AI_ENABLED_SETTING = 'ditacraft.ai.enabled';

export const AI_DISABLED_MESSAGE =
    `DITA Craft AI is turned off. Turn on the ${AI_ENABLED_SETTING} setting to use it.`;

export function isAiEnabled(): boolean {
    return vscode.workspace.isTrusted && vscode.workspace.getConfiguration('ditacraft.ai').get<boolean>('enabled', true);
}

/** Why AI is off, for a chat answer: the setting, or Restricted Mode. */
export function aiDisabledReason(): string {
    return vscode.workspace.isTrusted ? AI_DISABLED_MESSAGE : needsTrustMessage('AI');
}

/** Says that AI is turned off, with a button to the setting (or to the workspace trust). */
export async function showAiDisabledMessage(): Promise<void> {
    if (!requireTrust('AI')) {
        return;
    }
    const openSetting = 'Open Setting';
    if (await vscode.window.showInformationMessage(AI_DISABLED_MESSAGE, openSetting) === openSetting) {
        await vscode.commands.executeCommand('workbench.action.openSettings', AI_ENABLED_SETTING);
    }
}
