import * as assert from 'assert';
import * as fs from 'fs';
import * as path from 'path';
import * as vscode from 'vscode';
import { parseMapHierarchy } from '../../utils/mapHierarchyParser';

const base = process.env.DITACRAFT_RESTRICTED_BASE!;
const file = (...parts: string[]) => vscode.Uri.file(path.join(base, 'ws', ...parts));

async function waitFor<T>(get: () => T | undefined | Promise<T | undefined>, what: string): Promise<T> {
    for (const end = Date.now() + 20000; Date.now() < end; await new Promise((r) => setTimeout(r, 150))) {
        const value = await get();
        if (value !== undefined) {
            return value;
        }
    }
    throw new Error(`Timed out waiting for ${what}`);
}

suite('Restricted Mode', () => {
    let extension: vscode.Extension<{ waitForLanguageClientReady(timeout: number): Promise<boolean> }>;

    suiteSetup(async () => {
        extension = vscode.extensions.getExtension('JeremyJeanne.ditacraft')!;
        const api = await extension.activate();
        assert.ok(await api.waitForLanguageClientReady(20000), 'the language server starts');
    });

    test('the window is in Restricted Mode and the extension is active', () => {
        assert.strictEqual(vscode.workspace.isTrusted, false);
        assert.strictEqual(extension.isActive, true);
    });

    test('the workspace cannot set the paths, URLs and folders', () => {
        const config = vscode.workspace.getConfiguration('ditacraft');
        assert.strictEqual(config.get('ditaOtPath'), '');
        assert.strictEqual(config.get('ai.provider.ollama.baseUrl'), 'http://localhost:11434');
        assert.strictEqual(config.get('imagePasteFolder'), 'images');
        // Every setting with a path, a URL or program arguments is restricted.
        const manifest = extension.packageJSON as {
            capabilities: { untrustedWorkspaces: { restrictedConfigurations: string[] } };
            contributes: { configuration: { properties: Record<string, unknown> } };
        };
        const restricted = new Set(manifest.capabilities.untrustedWorkspaces.restrictedConfigurations);
        const known = Object.keys(manifest.contributes.configuration.properties);
        const risky = known.filter((k) => /(Path|Dir|Directory|Url|Args|Css|File|Folder|Profiles)$/.test(k));
        assert.ok(risky.length > 8);
        assert.deepStrictEqual(risky.filter((k) => !restricted.has(k)), []);
        assert.deepStrictEqual([...restricted].filter((k) => !known.includes(k)), [], 'names an unknown setting');
    });

    test('validation works', async () => {
        await vscode.window.showTextDocument(file('topic.dita'));
        const duplicate = await waitFor(() => vscode.languages.getDiagnostics(file('topic.dita'))
            .find((d) => /same/.test(d.message)), 'the duplicate id diagnostic');
        assert.ok(duplicate);
    });

    test('the preview shows a topic without DITA-OT, whatever the preview engine', async () => {
        await vscode.commands.executeCommand('ditacraft.previewHTML5', file('topic.dita'));
        await waitFor(async () => {
            const state = await vscode.commands.executeCommand<{ uri?: string; pageElements?: number } | undefined>('ditacraft.visualPreview.debugState');
            return state?.uri === file('topic.dita').toString() && (state.pageElements ?? 0) > 0 || undefined;
        }, 'the visual preview');
    });

    test('the visual editor opens', async () => {
        await vscode.commands.executeCommand('ditacraft.openVisualEditor', file('topic.dita'));
        await waitFor(async () => {
            const editors = await vscode.commands.executeCommand<{ uri: string; ready: boolean }[]>('ditacraft.visualEditor.debugState');
            return editors?.some((e) => e.uri === file('topic.dita').toString() && e.ready) || undefined;
        }, 'the visual editor');
    });

    test('a map does not lead outside the workspace', async () => {
        const root = await parseMapHierarchy(file('root.ditamap').fsPath);
        const outside = root.children.find((n) => n.href === '../outside.ditamap');
        assert.strictEqual(outside?.exists, false);
        assert.deepStrictEqual(outside?.children, []);
        assert.strictEqual(root.children.find((n) => n.href === 'topic.dita')?.exists, true);
    });

    test('nothing runs DITA-OT, at startup or by a command', async () => {
        for (const command of ['publish', 'publishHTML5', 'managePublishingProfiles', 'previewDitaOt', 'startWatchMode', 'configureDitaOT',
            'installDitaOT', 'manageDitaOtPlugins', 'validateGuide', 'configureAI', 'restructureMap']) {
            // Returns at once: no dialog, no process.
            await Promise.race([
                vscode.commands.executeCommand(`ditacraft.${command}`, file('root.ditamap')),
                new Promise((_, reject) => setTimeout(() => reject(new Error(`${command} did not return`)), 3000)),
            ]);
        }
        await vscode.commands.executeCommand('ditacraft.previewHTML5', file('root.ditamap'));
        await new Promise((r) => setTimeout(r, 1500));
        assert.strictEqual(fs.existsSync(path.join(base, 'dita-was-run')), false);
    });
});
