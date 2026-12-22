/**
 * DitaCraft Extension Entry Point
 *
 * This is the main entry point for the DitaCraft VS Code extension.
 * It handles extension activation, command registration, and lifecycle management.
 */

import * as vscode from 'vscode';
import { DitaOtWrapper } from './utils/ditaOtWrapper';
import { logger } from './utils/logger';
import { fireAndForget } from './utils/errorUtils';
import { configManager, ConfigurationChangeEvent } from './utils/configurationManager';
import { getGlobalKeySpaceResolver } from './providers/ditaLinkProvider';
import { registerElementNavigationCommand } from './utils/elementNavigator';
import {
    validateCommand,
    initializeValidator,
    publishCommand,
    publishHTML5Command,
    previewHTML5Command,
    previewDitaOtCommand,
    getActiveDitavalPath,
    onDidChangeActiveDitaval,
    followActiveDitavalMove,
    followDitavalMoves,
    initializePreview,
    shouldAutoRefreshPreview,
    pickPreviewFilterCommand,
    requestPreviewRefresh,
    isPreviewRefreshInFlight,
    newTopicCommand,
    newMapCommand,
    newBookmapCommand,
    configureDitaOTCommand,
    installDitaOtCommand,
    manageDitaOtPluginsCommand,
    setupCSpellCommand,
    validateGuideCommand,
    managePublishingProfilesCommand,
    insertImageCommand,
    insertTableCommand,
    initProjectCommand,
    findReplaceInFilesCommand,
    batchUpdateMetadataCommand,
    editDitavalConditionsCommand,
    extractTopicFromSectionCommand,
    startWatchModeCommand,
    stopWatchModeCommand,
    disposeWatchMode,
    inlineConrefCommand
} from './commands';
import { registerPreviewPanelSerializer, DitaPreviewPanel } from './providers/previewPanel';
import { VisualPreviewPanel } from './preview/visualPreviewPanel';
import type { EditorToHost, HostToEditor } from './editor/messages';
import { VisualEditorProvider } from './editor/visualEditorProvider';
import { PropertiesViewProvider, revealPropertiesView } from './properties/propertiesView';
import { MapContexts } from './preview/mapContexts';
import { registerConditionHighlighting } from './providers/ditavalDecorationProvider';
import { disposeDitaOtDiagnostics } from './utils/ditaOtErrorParser';
import { UI_TIMEOUTS } from './utils/constants';
import { followPathSettings } from './utils/pathSettings';
import { requireTrust, whenTrusted } from './utils/workspaceTrust';
import { getDitaOtOutputChannel, disposeDitaOtOutputChannel } from './utils/ditaOtOutputChannel';
import { MapVisualizerPanel } from './providers/mapVisualizerPanel';
import { ValidationReportPanel } from './providers/validationReportPanel';
import { DitavalConditionEditorPanel } from './providers/ditavalConditionEditorPanel';
import { DitaExplorerProvider, DitaExplorerItem } from './providers/ditaExplorerProvider';
import { DitaFileDecorationProvider } from './providers/ditaFileDecorationProvider';
import { KeySpaceViewProvider } from './providers/keySpaceViewProvider';
import { DiagnosticsViewProvider } from './providers/diagnosticsViewProvider';
import { startLanguageClient, stopLanguageClient, getLanguageClient, waitForLanguageClientReady } from './languageClient';
import { LLMRouterService, SecretManager, AIServiceOrchestrator, MetricsCollector, isAiEnabled, AI_ENABLED_SETTING, buildLLMConfig } from './llm';
import { configureAICommand, restructureMapCommand } from './commands';
import { createDitacraftParticipant } from './chat/ditacraftParticipant';
import { AIQuickFixProvider, AI_QUICKFIX_COMMAND, safeExecuteAiQuickFix } from './providers/aiQuickFixProvider';
import { registerAICompletionProvider } from './providers/aiCompletionProvider';

// Global extension state
let ditaOtWrapper: DitaOtWrapper;
let outputChannel: vscode.OutputChannel;
let rootMapStatusBarItem: vscode.StatusBarItem;
let llmRouterService: LLMRouterService;
let secretManager: SecretManager;
let aiOrchestrator: AIServiceOrchestrator;

/**
 * Extension activation function
 * Called when the extension is activated
 */
export function activate(context: vscode.ExtensionContext) {
    try {
        logger.info('DITA Craft extension activation started');

        // Create output channel for DITA-OT logs
        outputChannel = vscode.window.createOutputChannel('DITA Craft');
        context.subscriptions.push(outputChannel);
        outputChannel.appendLine('=== DITA Craft Activation Starting ===');

        // Initialize DITA-OT wrapper
        outputChannel.appendLine('Initializing DITA-OT wrapper...');
        ditaOtWrapper = new DitaOtWrapper();
        outputChannel.appendLine('DITA-OT wrapper initialized');

        // Initialize validator
        outputChannel.appendLine('Initializing validator...');
        initializeValidator(context);
        outputChannel.appendLine('Validator initialized');

        // Initialize preview panel
        outputChannel.appendLine('Initializing preview panel...');
        initializePreview(context);
        registerPreviewPanelSerializer(context);
        MapContexts.initialize(context); // before the preview and the editor, which follow it
        VisualPreviewPanel.initialize(context, { activePath: getActiveDitavalPath, onDidChange: onDidChangeActiveDitaval });
        context.subscriptions.push(VisualEditorProvider.register(context), PropertiesViewProvider.register(context));
        registerPreviewAutoRefresh(context);
        registerConditionHighlighting(context);
        outputChannel.appendLine('Preview panel initialized');

        // Note: Document links now provided by the LSP server (Phase 6)

        // Register element navigation command for same-file references
        outputChannel.appendLine('Registering element navigation command...');
        registerElementNavigationCommand(context);
        outputChannel.appendLine('Element navigation command registered');

        // Note: Key diagnostics now provided by the LSP server (crossRefValidation phase)

        // Register all commands
        outputChannel.appendLine('Registering commands...');
        registerCommands(context);
        outputChannel.appendLine('Commands registered');

        // Register configuration change listener
        outputChannel.appendLine('Registering configuration listener...');
        registerConfigurationListener(context);
        outputChannel.appendLine('Configuration listener registered');

        // Register logger commands
        outputChannel.appendLine('Registering logger commands...');
        registerLoggerCommands(context);
        outputChannel.appendLine('Logger commands registered');

        // Register open file command for tree views
        context.subscriptions.push(
            vscode.commands.registerCommand('ditacraft.openFile', async (uri: vscode.Uri) => {
                if (uri) {
                    try {
                        await vscode.window.showTextDocument(uri, { preview: false });
                    } catch {
                        vscode.window.showWarningMessage(`Could not open file: ${uri.fsPath}`);
                    }
                }
            })
        );

        // Register DITA Explorer tree view
        outputChannel.appendLine('Registering DITA Explorer...');
        const ditaExplorerProvider = new DitaExplorerProvider();
        const ditaExplorerView = vscode.window.createTreeView('ditacraft.ditaExplorer', {
            treeDataProvider: ditaExplorerProvider,
            showCollapseAll: true,
            canSelectMany: true
        });
        context.subscriptions.push(ditaExplorerView, ditaExplorerProvider);
        context.subscriptions.push(
            vscode.commands.registerCommand('ditacraft.refreshDitaExplorer', () => ditaExplorerProvider.refresh())
        );
        outputChannel.appendLine('DITA Explorer registered');

        // Register Key Space tree view
        outputChannel.appendLine('Registering Key Space view...');
        const keySpaceViewProvider = new KeySpaceViewProvider();
        const keySpaceView = vscode.window.createTreeView('ditacraft.keySpaceView', {
            treeDataProvider: keySpaceViewProvider,
            showCollapseAll: true
        });
        context.subscriptions.push(keySpaceView, keySpaceViewProvider);
        context.subscriptions.push(
            vscode.commands.registerCommand('ditacraft.refreshKeySpace', () => keySpaceViewProvider.refresh())
        );
        outputChannel.appendLine('Key Space view registered');

        // Register Diagnostics tree view
        outputChannel.appendLine('Registering Diagnostics view...');
        const diagnosticsViewProvider = new DiagnosticsViewProvider();
        const diagnosticsView = vscode.window.createTreeView('ditacraft.diagnosticsView', {
            treeDataProvider: diagnosticsViewProvider,
            showCollapseAll: true
        });
        context.subscriptions.push(diagnosticsView, diagnosticsViewProvider);
        context.subscriptions.push(
            vscode.commands.registerCommand('ditacraft.refreshDiagnosticsView', () => diagnosticsViewProvider.refresh()),
            vscode.commands.registerCommand('ditacraft.diagnosticsGroupByFile', () => diagnosticsViewProvider.setGroupMode('byFile')),
            vscode.commands.registerCommand('ditacraft.diagnosticsGroupByType', () => diagnosticsViewProvider.setGroupMode('byType'))
        );
        outputChannel.appendLine('Diagnostics view registered');

        // Register file decoration provider for validation badges
        const fileDecorationProvider = new DitaFileDecorationProvider();
        context.subscriptions.push(
            vscode.window.registerFileDecorationProvider(fileDecorationProvider),
            fileDecorationProvider
        );

        // Register root map commands and status bar
        registerRootMapFeature(context);

        // Register Move Topic — updates references when a DITA file is moved/renamed
        registerMoveTopicFeature(context);
        // ...and the paths kept outside the documents (path settings, publishing profiles, preview filter)
        registerPathFollowing(context);

        // Register Watch Mode — start/stop commands, no auto-start
        registerWatchModeFeature(context);

        // Start Language Server
        outputChannel.appendLine('Starting DITA Language Server...');
        startLanguageClient(context).then(() => {
            outputChannel.appendLine('DITA Language Server started');
            // Send initial root map setting to server if configured
            sendInitialRootMapSetting();
        }).catch((err) => {
            const msg = err instanceof Error ? err.message : 'Unknown error';
            logger.error('Failed to start DITA Language Server', err);
            outputChannel.appendLine(`Failed to start DITA Language Server: ${msg}`);
        });

        // Clean up old logs (keep 7 days)
        logger.clearOldLogs(7);

        // Initialize LLM router (non-blocking — gracefully degrades if no provider)
        outputChannel.appendLine('Initializing LLM router...');
        secretManager = new SecretManager(context.secrets);
        llmRouterService = new LLMRouterService();

        // Attach metrics collector to the router
        const metricsCollector = new MetricsCollector(outputChannel);
        llmRouterService.setMetrics(metricsCollector);

        // With DITA Craft AI turned off, no provider is probed (and no "no provider" warning shown)
        // until it is turned on.
        const initializeRouter = (options?: { quiet?: boolean }) =>
            buildLLMConfig(secretManager).then(aiConfig => llmRouterService.initialize(aiConfig, options));
        if (isAiEnabled()) {
            fireAndForget(initializeRouter(), 'LLMRouterService.initialize');
        }
        context.subscriptions.push(
            vscode.workspace.onDidChangeConfiguration(e => {
                if (!isAiEnabled()) { return; }
                if (e.affectsConfiguration(AI_ENABLED_SETTING)) {
                    fireAndForget(initializeRouter(), 'LLMRouterService.initialize');
                } else if (e.affectsConfiguration('ditacraft.ai.mode') || e.affectsConfiguration('ditacraft.ai.provider')) {
                    // A new mode, model or Ollama server is used at once, not after a restart.
                    fireAndForget(initializeRouter({ quiet: true }), 'LLMRouterService.initialize');
                }
            }),
            vscode.workspace.onDidGrantWorkspaceTrust(() => {
                if (isAiEnabled()) {
                    fireAndForget(initializeRouter({ quiet: true }), 'LLMRouterService.initialize');
                }
            })
        );
        // Register configureAI command (needs router + secretManager). It stays available with AI turned off.
        context.subscriptions.push(
            vscode.commands.registerCommand('ditacraft.configureAI', whenTrusted('AI', () =>
                configureAICommand(llmRouterService, secretManager)
            ))
        );

        // ── Phase 2: AI Orchestrator, Chat Participant, Commands ─────────
        aiOrchestrator = new AIServiceOrchestrator(llmRouterService, getLanguageClient);

        // Register @ditacraft Chat Participant
        if ('chat' in vscode) {
            const participant = createDitacraftParticipant(context, aiOrchestrator);
            context.subscriptions.push(participant);
        }

        // Restructure Map command (F2)
        context.subscriptions.push(
            vscode.commands.registerCommand('ditacraft.restructureMap', (uri?: vscode.Uri) =>
                restructureMapCommand(aiOrchestrator, uri)
            )
        );

        // AI Quick Fix command (F3) + Code Action Provider
        context.subscriptions.push(
            vscode.commands.registerCommand(
                AI_QUICKFIX_COMMAND,
                (documentUri: vscode.Uri, diagnostic: vscode.Diagnostic) =>
                    safeExecuteAiQuickFix(aiOrchestrator, documentUri, diagnostic)
            )
        );
        const DITA_SELECTOR: vscode.DocumentSelector = [
            { scheme: 'file', language: 'dita' },
            { scheme: 'file', pattern: '**/*.ditamap' },
            { scheme: 'file', pattern: '**/*.bookmap' },
        ];
        context.subscriptions.push(
            vscode.languages.registerCodeActionsProvider(
                DITA_SELECTOR,
                new AIQuickFixProvider(aiOrchestrator),
                { providedCodeActionKinds: AIQuickFixProvider.providedCodeActionKinds }
            )
        );

        // AI Completion Provider (F4 — Phase 3)
        context.subscriptions.push(
            registerAICompletionProvider(aiOrchestrator)
        );

        outputChannel.appendLine('LLM router and AI features initialized');

        // Verify DITA-OT installation on activation (async - don't wait)
        // In Restricted Mode DITA-OT does not run: it is verified once the workspace is trusted.
        if (vscode.workspace.isTrusted) {
            verifyDitaOtInstallation();
        } else {
            logger.info('Restricted Mode: DITA-OT and AI are off');
            context.subscriptions.push(vscode.workspace.onDidGrantWorkspaceTrust(() => {
                getGlobalKeySpaceResolver().clearCache(); // built without the maps outside the workspace
                ditaOtWrapper.reloadConfiguration();
                void verifyDitaOtInstallation();
            }));
        }

        // Show welcome message on first activation
        showWelcomeMessage(context);

        // Suggest cSpell DITA dictionary setup if needed
        suggestCSpellSetup(context);

        logger.info('DITA Craft extension activated successfully');
        outputChannel.appendLine('=== DITA Craft Activation Complete ===');

        // Expose API for tests — functions must come from THIS bundle so they
        // share the same module-level state (e.g. the language client reference).
        return { context, waitForLanguageClientReady };
    } catch (error) {
        const errorMsg = `Failed to activate DITA Craft: ${error instanceof Error ? error.message : 'Unknown error'}`;
        vscode.window.showErrorMessage(errorMsg);
        logger.error('Failed to activate DITA Craft extension', error);
        if (outputChannel) {
            outputChannel.appendLine('=== ACTIVATION ERROR ===');
            outputChannel.appendLine(errorMsg);
            outputChannel.show();
        }
        throw error;
    }
}

/**
 * Register the Set Root Map / Clear Root Map commands and status bar item.
 */
function registerRootMapFeature(context: vscode.ExtensionContext): void {
    // Status bar item showing current root map
    rootMapStatusBarItem = vscode.window.createStatusBarItem(
        vscode.StatusBarAlignment.Left,
        50
    );
    rootMapStatusBarItem.command = 'ditacraft.setRootMap';
    rootMapStatusBarItem.tooltip = 'Click to set DITA root map';
    updateRootMapStatusBar(null);
    context.subscriptions.push(rootMapStatusBarItem);

    // Only show status bar when a DITA file is active
    const updateVisibility = () => {
        const editor = vscode.window.activeTextEditor;
        if (editor && editor.document.languageId === 'dita') {
            rootMapStatusBarItem.show();
        } else {
            rootMapStatusBarItem.hide();
        }
    };
    updateVisibility();
    context.subscriptions.push(vscode.window.onDidChangeActiveTextEditor(updateVisibility));

    // Set Root Map command
    context.subscriptions.push(
        vscode.commands.registerCommand('ditacraft.setRootMap', async () => {
            const workspaceFolders = vscode.workspace.workspaceFolders;
            if (!workspaceFolders) {
                vscode.window.showWarningMessage('No workspace open');
                return;
            }

            // Find all .ditamap and .bookmap files in workspace
            const mapFiles = await vscode.workspace.findFiles(
                '**/*.{ditamap,bookmap}',
                '**/node_modules/**',
                100
            );

            if (mapFiles.length === 0) {
                vscode.window.showWarningMessage('No .ditamap or .bookmap files found in workspace');
                return;
            }

            const items = mapFiles.map(uri => {
                const relative = vscode.workspace.asRelativePath(uri);
                return { label: relative, description: uri.fsPath, uri };
            }).sort((a, b) => a.label.localeCompare(b.label));

            const selected = await vscode.window.showQuickPick(items, {
                placeHolder: 'Select the root map for key resolution and validation',
                title: 'Set DITA Root Map',
            });

            if (selected) {
                const rootMapPath = selected.uri.fsPath;
                // Save in workspace settings
                const config = vscode.workspace.getConfiguration('ditacraft');
                await config.update('rootMap', vscode.workspace.asRelativePath(selected.uri), vscode.ConfigurationTarget.Workspace);

                // Send to language server
                const client = getLanguageClient();
                if (client) {
                    await client.sendRequest('workspace/executeCommand', {
                        command: 'ditacraft.setRootMap',
                        arguments: [rootMapPath],
                    });
                }

                updateRootMapStatusBar(selected.label);
                logger.info(`Root map set to: ${rootMapPath}`);
            }
        })
    );

    // Clear Root Map command
    context.subscriptions.push(
        vscode.commands.registerCommand('ditacraft.clearRootMap', async () => {
            const config = vscode.workspace.getConfiguration('ditacraft');
            await config.update('rootMap', '', vscode.ConfigurationTarget.Workspace);

            const client = getLanguageClient();
            if (client) {
                await client.sendRequest('workspace/executeCommand', {
                    command: 'ditacraft.clearRootMap',
                    arguments: [],
                });
            }

            updateRootMapStatusBar(null);
            logger.info('Root map cleared — auto-discovery mode');
        })
    );

    // Validate Workspace command
    context.subscriptions.push(
        vscode.commands.registerCommand('ditacraft.validateWorkspace', async () => {
            const client = getLanguageClient();
            if (!client) {
                vscode.window.showWarningMessage('DITA Language Server is not running');
                return;
            }

            await vscode.window.withProgress(
                {
                    location: vscode.ProgressLocation.Notification,
                    title: 'DITA: Validating Workspace',
                    cancellable: false,
                },
                async () => {
                    await client.sendRequest('workspace/executeCommand', {
                        command: 'ditacraft.validateWorkspace',
                        arguments: [],
                    });
                    vscode.window.showInformationMessage('DITA workspace validation complete');
                }
            );
        })
    );
}

/**
 * Update the root map status bar item text.
 */
function updateRootMapStatusBar(rootMapName: string | null): void {
    if (rootMapStatusBarItem) {
        if (rootMapName) {
            rootMapStatusBarItem.text = `$(file-symlink-directory) ${rootMapName}`;
            rootMapStatusBarItem.tooltip = `Root map: ${rootMapName}\nClick to change`;
        } else {
            rootMapStatusBarItem.text = '$(file-symlink-directory) Root Map: Auto';
            rootMapStatusBarItem.tooltip = 'Root map: auto-discovery\nClick to set explicitly';
        }
    }
}

/**
 * Send initial root map setting to the server on startup.
 */
function sendInitialRootMapSetting(): void {
    const config = vscode.workspace.getConfiguration('ditacraft');
    const rootMap = config.get<string>('rootMap', '');
    if (rootMap) {
        const workspaceFolders = vscode.workspace.workspaceFolders;
        if (workspaceFolders) {
            const absolutePath = vscode.Uri.joinPath(workspaceFolders[0].uri, rootMap).fsPath;
            const client = getLanguageClient();
            if (client) {
                client.sendRequest('workspace/executeCommand', {
                    command: 'ditacraft.setRootMap',
                    arguments: [absolutePath],
                }).catch((error: unknown) => {
                    logger.error('Failed to send initial root map to server', error);
                });
            }
            updateRootMapStatusBar(rootMap);
        }
    }
}

/**
 * Extension deactivation function
 * Called when the extension is deactivated
 */
export async function deactivate(): Promise<void> {
    try {
        logger.info('DITA Craft extension deactivation started');
    } catch {
        // Logger may not be initialized if activation failed early
    }

    // Stop Language Server
    try {
        await stopLanguageClient();
    } catch (e) {
        // Language client may not have been started
        console.error('Error stopping language client:', e);
    }

    // Dispose of DITA-OT publishing diagnostics
    try { disposeDitaOtDiagnostics(); } catch { /* may not be initialized */ }

    // Dispose of DITA-OT output channel
    try { disposeDitaOtOutputChannel(); } catch { /* may not be initialized */ }

    // Dispose of Map Visualizer panel
    if (MapVisualizerPanel.currentPanel) {
        try { MapVisualizerPanel.currentPanel.dispose(); } catch { /* already disposed */ }
    }

    // Dispose of Validation Report panel
    if (ValidationReportPanel.currentPanel) {
        try { ValidationReportPanel.currentPanel.dispose(); } catch { /* already disposed */ }
    }

    // Dispose of DITAVAL Condition Editor panel
    if (DitavalConditionEditorPanel.currentPanel) {
        try { DitavalConditionEditorPanel.currentPanel.dispose(); } catch { /* already disposed */ }
    }

    if (outputChannel) {
        try {
            outputChannel.appendLine('DITA Craft extension deactivated');
            outputChannel.dispose();
        } catch { /* already disposed */ }
    }

    try { logger.dispose(); } catch { /* may not be initialized */ }
}

/** Debounce delay before a save triggers a preview re-publish (ms). */
const PREVIEW_AUTO_REFRESH_DEBOUNCE_MS = 500;

// Mirrors server/src/features/moveTopic.ts's WorkspaceEdit response shape
// (raw LSP protocol shape, before conversion to a vscode.WorkspaceEdit) —
// client and server can't share types across the package boundary this
// project maintains, so this is a parallel, hand-mirrored copy, matching
// the established pattern for every other custom `dita/*` request's types
// (see aiServiceOrchestrator.ts's own local copies of the context-snapshot/
// fragment-validation request/response shapes).
interface LspTextEdit {
    range: { start: { line: number; character: number }; end: { line: number; character: number } };
    newText: string;
}
interface LspWorkspaceEdit {
    changes?: { [uri: string]: LspTextEdit[] };
}

/**
 * Register the `onDidRenameFiles` listener behind "Move Topic with
 * Reference Updates": when a `.dita`/`.ditamap`/`.bookmap` file is moved
 * or renamed via VS Code (Explorer drag-and-drop, F2 rename, etc.), asks
 * the LSP server for every inbound `href`/`conref` that pointed at its old
 * path and rewrites them to the new location, then saves the affected
 * files — mirroring VS Code's own built-in "update imports on file move"
 * behavior for JS/TS, the closest established UX precedent for this exact
 * feature shape.
 *
 * Both directions: references to a moved file from the files that stayed,
 * and the moved file's own relative references (re-resolved from the folder
 * it was in). A moved folder — one event, not one per contained file — is
 * sent as is: the server moves everything it holds; any other renamed file
 * (an image, a `.ditaval`…) is sent too, for the references to it (see
 * `server/src/features/moveTopic.ts`'s doc comment).
 */
/**
 * Keep the paths stored outside the documents pointing at their file or
 * folder when it — or a folder holding it — is moved or renamed in VS Code:
 * the path settings (`ditacraft.rootMap`, `templatesPath`, `xmlCatalogPath`,
 * `previewCustomCss`, `customRulesFile`), the publishing profiles' DITAVAL
 * filter and the active preview filter. A followed root map is sent to the
 * language server as **DITA: Set Root Map** does. Independent of the
 * language server otherwise.
 */
function registerPathFollowing(context: vscode.ExtensionContext): void {
    context.subscriptions.push(
        vscode.workspace.onDidRenameFiles(async (event) => {
            const moves = event.files.map(f => ({ oldPath: f.oldUri.fsPath, newPath: f.newUri.fsPath }));
            try {
                followActiveDitavalMove(moves);
                const settings = await followPathSettings(moves);
                if (settings.includes('rootMap')) {
                    sendInitialRootMapSetting();
                }
                const profiles = await followDitavalMoves(moves);
                const updated = [
                    ...settings.map(key => `ditacraft.${key}`),
                    ...(profiles > 0 ? [`the DITAVAL filter of ${profiles} publishing profile(s)`] : []),
                ];
                if (updated.length > 0) {
                    logger.info('Settings followed their moved file', { settings, profiles });
                    const list = updated.length === 1 ? updated[0] : `${updated.slice(0, -1).join(', ')} and ${updated[updated.length - 1]}`;
                    vscode.window.showInformationMessage(`DITA Craft: Updated ${list} after the move.`);
                }
            } catch (error) {
                logger.error('Could not update settings after a move', error);
                vscode.window.showErrorMessage(
                    `DITA Craft: Could not update the settings after the move: ${error instanceof Error ? error.message : 'Unknown error'}`
                );
            }
        })
    );
}

function registerMoveTopicFeature(context: vscode.ExtensionContext): void {
    context.subscriptions.push(
        vscode.workspace.onDidRenameFiles(async (event) => {
            const client = getLanguageClient();
            if (!client) {
                return;
            }

            // Every move: a DITA file, a folder (one event: what it holds moved with it), or any
            // other file a topic or map may refer to (an image, a .ditaval…) — the server sorts them.
            const ditaMoves = event.files;
            if (ditaMoves.length === 0) {
                return;
            }

            try {
                const result = await client.sendRequest<LspWorkspaceEdit | null>('dita/computeMoveEdits', {
                    moves: ditaMoves.map(f => ({
                        oldUri: client.code2ProtocolConverter.asUri(f.oldUri),
                        newUri: client.code2ProtocolConverter.asUri(f.newUri)
                    }))
                });
                if (!result) {
                    return;
                }

                const edit = await client.protocol2CodeConverter.asWorkspaceEdit(result);
                const editedUris = edit.entries().map(([uri]) => uri);
                if (editedUris.length === 0) {
                    return;
                }

                const applied = await vscode.workspace.applyEdit(edit);
                if (!applied) {
                    logger.warn('Move Topic: failed to apply reference updates', { movedCount: ditaMoves.length });
                    vscode.window.showWarningMessage(
                        'DITA Craft: Could not update references after the move -- check for broken links.'
                    );
                    return;
                }

                // Through their documents: `workspace.save(uri)` saves an *editor*, and the
                // files a move edits are usually not open in one, so they stayed unsaved.
                const saved = await Promise.all(editedUris.map(async uri => {
                    const document = vscode.workspace.textDocuments.find(d => d.uri.toString() === uri.toString())
                        ?? await vscode.workspace.openTextDocument(uri);
                    return document.save();
                }));
                if (saved.includes(false)) {
                    logger.warn('Move Topic: some updated files could not be saved', { movedCount: ditaMoves.length });
                }

                logger.info('Move Topic: updated references after file move', {
                    movedCount: ditaMoves.length,
                    updatedFileCount: editedUris.length
                });
                vscode.window.showInformationMessage(
                    `DITA Craft: Updated references in ${editedUris.length} file(s) after the move.`
                );
            } catch (error) {
                // `/code-review` fix: this used to log only -- a failed
                // reference update after a move/rename gave the user no
                // visible signal at all, unlike every other Phase 3
                // command (findReplaceCommand.ts, batchMetadataCommand.ts,
                // ...), which all surface request/apply failures via
                // showErrorMessage. Broken hrefs/conrefs from a silently
                // failed update would only surface later, disconnected
                // from the move that caused them.
                logger.error('Move Topic: failed to compute/apply reference updates', error);
                vscode.window.showErrorMessage(
                    `DITA Craft: Could not update references after the move: ${error instanceof Error ? error.message : 'Unknown error'}`
                );
            }
        })
    );
}

/**
 * Register the `ditacraft.startWatchMode`/`ditacraft.stopWatchMode`
 * commands. No auto-start on activation — a workspace opting into watch
 * mode is a deliberate, session-scoped choice the user makes each time,
 * matching the root-map status bar item's own "click to act" model rather
 * than an always-on settings toggle (see `watchModeCommand.ts`'s own doc
 * comment for the full design).
 */
function registerWatchModeFeature(context: vscode.ExtensionContext): void {
    context.subscriptions.push(
        vscode.commands.registerCommand('ditacraft.startWatchMode', async (uri?: vscode.Uri) => {
            if (!requireTrust('Watch mode')) {
                return;
            }
            try {
                logger.info('Command invoked: ditacraft.startWatchMode');
                await startWatchModeCommand(uri);
            } catch (error) {
                logger.error('Unhandled error in startWatchModeCommand', error);
                vscode.window.showErrorMessage(`Error starting watch mode: ${error instanceof Error ? error.message : 'Unknown error'}`);
            }
        }),
        vscode.commands.registerCommand('ditacraft.stopWatchMode', () => {
            try {
                logger.info('Command invoked: ditacraft.stopWatchMode');
                stopWatchModeCommand();
            } catch (error) {
                logger.error('Unhandled error in stopWatchModeCommand', error);
                vscode.window.showErrorMessage(`Error stopping watch mode: ${error instanceof Error ? error.message : 'Unknown error'}`);
            }
        }),
        { dispose: () => disposeWatchMode() }
    );
}

/**
 * Register the save-triggered auto-refresh for the HTML5 preview.
 *
 * When `ditacraft.previewAutoRefresh` is enabled and the saved document is the
 * source file currently shown in the preview panel, re-run the preview command
 * so DITA-OT regenerates the output (the source is now newer than the cached
 * HTML) and the panel updates. Focus is preserved so the cursor stays in the
 * editor. Resolves issue #96.
 *
 * Rapid saves (auto-save, fast Ctrl+S) are coalesced by a short debounce here.
 * The actual publish is serialized through `requestPreviewRefresh` (shared
 * with the DITAVAL filter picker's own immediate re-publish in
 * previewCommand.ts) so at most one DITA-OT publish runs at a time against
 * the shared output directory, regardless of which of those two triggers
 * fires — a save landing while a filter change is still publishing (or vice
 * versa) queues rather than races it.
 *
 * A save that lands while a publish is already in flight skips the debounce
 * and queues immediately (`/code-review` regression fix): routing every save
 * through the debounce unconditionally means a burst of saves arriving
 * faster than the debounce interval keeps resetting the timer, so the
 * replay is never queued until the burst pauses for a full debounce window —
 * well after the in-flight publish already finished. `requestPreviewRefresh`
 * itself still only ever runs one publish at a time either way.
 */
function registerPreviewAutoRefresh(context: vscode.ExtensionContext): void {
    let debounceTimer: NodeJS.Timeout | undefined;

    const saveListener = vscode.workspace.onDidSaveTextDocument(document => {
        const panel = DitaPreviewPanel.currentPanel;
        if (!panel) {
            return;
        }

        if (!shouldAutoRefreshPreview(
            document.uri.fsPath,
            configManager.get('previewAutoRefresh'),
            panel.getSourceFile()
        )) {
            return;
        }

        const uri = document.uri;

        if (isPreviewRefreshInFlight()) {
            logger.debug('Preview publish already in flight — queuing this save immediately', { file: uri.fsPath });
            fireAndForget(requestPreviewRefresh(uri, /* preserveFocus */ true), 'preview-auto-refresh');
            return;
        }

        if (debounceTimer) {
            clearTimeout(debounceTimer);
        }
        debounceTimer = setTimeout(() => {
            debounceTimer = undefined;
            logger.debug('Auto-refreshing preview after save', { file: uri.fsPath });
            fireAndForget(requestPreviewRefresh(uri, /* preserveFocus */ true), 'preview-auto-refresh');
        }, PREVIEW_AUTO_REFRESH_DEBOUNCE_MS);
    });

    context.subscriptions.push(saveListener, {
        dispose: () => {
            if (debounceTimer) {
                clearTimeout(debounceTimer);
                debounceTimer = undefined;
            }
        }
    });
}

/**
 * Register all extension commands
 */
function registerCommands(context: vscode.ExtensionContext): void {
    // Publishing and validation commands
    // Wrapped to handle both vscode.Uri (from editor menus) and DitaExplorerItem (from tree context menus)
    context.subscriptions.push(
        vscode.commands.registerCommand('ditacraft.validate', (arg?: DitaExplorerItem | vscode.Uri) => {
            const uri = arg instanceof DitaExplorerItem
                ? (arg.mapNode.filePath ? vscode.Uri.file(arg.mapNode.filePath) : undefined)
                : arg;
            return validateCommand(uri);
        })
    );

    context.subscriptions.push(
        vscode.commands.registerCommand('ditacraft.publish', (arg?: DitaExplorerItem | vscode.Uri) => {
            const uri = arg instanceof DitaExplorerItem
                ? (arg.mapNode.filePath ? vscode.Uri.file(arg.mapNode.filePath) : undefined)
                : arg;
            return requireTrust('Publishing') ? publishCommand(uri) : undefined;
        })
    );

    context.subscriptions.push(
        vscode.commands.registerCommand('ditacraft.publishHTML5', whenTrusted('Publishing', publishHTML5Command))
    );

    context.subscriptions.push(
        vscode.commands.registerCommand('ditacraft.managePublishingProfiles', whenTrusted('Publishing', managePublishingProfilesCommand))
    );

    context.subscriptions.push(
        vscode.commands.registerCommand('ditacraft.previewHTML5', previewHTML5Command),
        vscode.commands.registerCommand('ditacraft.previewDitaOt', previewDitaOtCommand),
        vscode.commands.registerCommand('ditacraft.previewToggleMarkup', () => VisualPreviewPanel.instance?.toggleMarkup()),
        vscode.commands.registerCommand('ditacraft.previewOpenSource', () => VisualPreviewPanel.instance?.openSource()),
        vscode.commands.registerCommand('ditacraft.previewLock', () => VisualPreviewPanel.instance?.toggleLock()),
        // Internal (not contributed): state of the bundled panel, for integration tests.
        vscode.commands.registerCommand('ditacraft.visualPreview.debugState', () => VisualPreviewPanel.instance?.debugState()),
        vscode.commands.registerCommand('ditacraft.openVisualEditor', (uri?: vscode.Uri) => {
            const target = uri ?? vscode.window.activeTextEditor?.document.uri;
            if (!target) {
                return undefined;
            }
            // The page opens where the text cursor is.
            const active = vscode.window.activeTextEditor;
            const source = active?.document.uri.toString() === target.toString()
                ? active : vscode.window.visibleTextEditors.find((e) => e.document.uri.toString() === target.toString());
            if (source) {
                VisualEditorProvider.handoff(target, source.document.offsetAt(source.selection.active));
            }
            return vscode.commands.executeCommand('vscode.openWith', target, VisualEditorProvider.viewType);
        }),
        vscode.commands.registerCommand('ditacraft.openSourceEditor', async (uri?: vscode.Uri) => {
            const input = vscode.window.tabGroups.activeTabGroup.activeTab?.input;
            const target = uri ?? (input instanceof vscode.TabInputCustom ? input.uri : undefined);
            if (!target) {
                return undefined;
            }
            // The text opens where the page's cursor is.
            const offset = await VisualEditorProvider.cursorOffset(target);
            await vscode.commands.executeCommand('vscode.openWith', target, 'default');
            if (offset !== undefined) {
                const document = await vscode.workspace.openTextDocument(target);
                const position = document.positionAt(offset);
                await vscode.window.showTextDocument(document, {
                    viewColumn: vscode.ViewColumn.Active, selection: new vscode.Range(position, position), preview: false,
                });
            }
            return undefined;
        }),
        // Internal (not contributed): visual editor state and simulated page messages, for integration tests.
        vscode.commands.registerCommand('ditacraft.visualEditor.debugState', () => VisualEditorProvider.debugState()),
        vscode.commands.registerCommand('ditacraft.visualEditor.debugMessage', (uri: string, message: EditorToHost) => VisualEditorProvider.debugMessage(uri, message)),
        vscode.commands.registerCommand('ditacraft.visualEditor.debugPost', (uri: string, message: HostToEditor) => VisualEditorProvider.debugPost(uri, message)),
        vscode.commands.registerCommand('ditacraft.visualEditor.debugQueueDialog', (answer: { file?: string; text?: string; pick?: string }) => VisualEditorProvider.queueDialogAnswer(answer)),
        vscode.commands.registerCommand('ditacraft.showProperties', () => revealPropertiesView()),
        // The map a topic is shown in by the visual preview and editor (spec §13.8 M4).
        vscode.commands.registerCommand('ditacraft.chooseMapContext', async (uri?: vscode.Uri) => {
            const topic = uri ?? activeTopicUri();
            if (!topic) {
                void vscode.window.showInformationMessage('DITA Craft: open a DITA topic to choose its map context.');
                return;
            }
            await MapContexts.get()?.pick(topic.fsPath);
        }),
        // Internal (not contributed): the next map context pick's answer (an item index), for integration tests.
        vscode.commands.registerCommand('ditacraft.mapContext.debugAnswer', (index: number) => {
            const answers = [index];
            MapContexts.nextAnswer = () => answers.shift();
        }),
        // Internal (not contributed): Properties pane state and actions, for integration tests.
        vscode.commands.registerCommand('ditacraft.properties.debugState', () => PropertiesViewProvider.debugState()),
        vscode.commands.registerCommand('ditacraft.properties.debugAction', (action: Parameters<typeof PropertiesViewProvider.debugAction>[0]) => PropertiesViewProvider.debugAction(action))
    );

    context.subscriptions.push(
        vscode.commands.registerCommand('ditacraft.previewFilter', pickPreviewFilterCommand)
    );

    // File creation commands with error wrapping
    context.subscriptions.push(
        vscode.commands.registerCommand('ditacraft.newTopic', async () => {
            try {
                logger.info('Command invoked: ditacraft.newTopic');
                await newTopicCommand();
            } catch (error) {
                logger.error('Unhandled error in newTopicCommand', error);
                vscode.window.showErrorMessage(`Error creating topic: ${error instanceof Error ? error.message : 'Unknown error'}`);
            }
        })
    );

    context.subscriptions.push(
        vscode.commands.registerCommand('ditacraft.newMap', async () => {
            try {
                logger.info('Command invoked: ditacraft.newMap');
                await newMapCommand();
            } catch (error) {
                logger.error('Unhandled error in newMapCommand', error);
                vscode.window.showErrorMessage(`Error creating map: ${error instanceof Error ? error.message : 'Unknown error'}`);
            }
        })
    );

    context.subscriptions.push(
        vscode.commands.registerCommand('ditacraft.newBookmap', async () => {
            try {
                logger.info('Command invoked: ditacraft.newBookmap');
                await newBookmapCommand();
            } catch (error) {
                logger.error('Unhandled error in newBookmapCommand', error);
                vscode.window.showErrorMessage(`Error creating bookmap: ${error instanceof Error ? error.message : 'Unknown error'}`);
            }
        })
    );

    context.subscriptions.push(
        vscode.commands.registerCommand('ditacraft.insertImage', async () => {
            try {
                logger.info('Command invoked: ditacraft.insertImage');
                await insertImageCommand();
            } catch (error) {
                logger.error('Unhandled error in insertImageCommand', error);
                vscode.window.showErrorMessage(`Error inserting image: ${error instanceof Error ? error.message : 'Unknown error'}`);
            }
        })
    );

    context.subscriptions.push(
        vscode.commands.registerCommand('ditacraft.insertTable', async () => {
            try {
                logger.info('Command invoked: ditacraft.insertTable');
                await insertTableCommand();
            } catch (error) {
                logger.error('Unhandled error in insertTableCommand', error);
                vscode.window.showErrorMessage(`Error inserting table: ${error instanceof Error ? error.message : 'Unknown error'}`);
            }
        })
    );

    context.subscriptions.push(
        vscode.commands.registerCommand('ditacraft.initProject', async () => {
            try {
                logger.info('Command invoked: ditacraft.initProject');
                await initProjectCommand();
            } catch (error) {
                logger.error('Unhandled error in initProjectCommand', error);
                vscode.window.showErrorMessage(`Error initializing project: ${error instanceof Error ? error.message : 'Unknown error'}`);
            }
        })
    );

    context.subscriptions.push(
        vscode.commands.registerCommand('ditacraft.findReplaceInFiles', async () => {
            try {
                logger.info('Command invoked: ditacraft.findReplaceInFiles');
                await findReplaceInFilesCommand();
            } catch (error) {
                logger.error('Unhandled error in findReplaceInFilesCommand', error);
                vscode.window.showErrorMessage(`Error running Find & Replace: ${error instanceof Error ? error.message : 'Unknown error'}`);
            }
        })
    );

    context.subscriptions.push(
        vscode.commands.registerCommand('ditacraft.batchUpdateMetadata', async (item?: DitaExplorerItem, allSelected?: DitaExplorerItem[]) => {
            try {
                logger.info('Command invoked: ditacraft.batchUpdateMetadata');
                await batchUpdateMetadataCommand(item, allSelected);
            } catch (error) {
                logger.error('Unhandled error in batchUpdateMetadataCommand', error);
                vscode.window.showErrorMessage(`Error running batch metadata update: ${error instanceof Error ? error.message : 'Unknown error'}`);
            }
        })
    );

    // Command to open the Visual DITAVAL Condition Editor (accepts optional tree item or URI from context menus)
    context.subscriptions.push(
        vscode.commands.registerCommand('ditacraft.editDitavalConditions', async (arg?: DitaExplorerItem | vscode.Uri) => {
            try {
                logger.info('Command invoked: ditacraft.editDitavalConditions');
                await editDitavalConditionsCommand(arg);
            } catch (error) {
                logger.error('Unhandled error in editDitavalConditionsCommand', error);
                vscode.window.showErrorMessage(`Error opening DITAVAL condition editor: ${error instanceof Error ? error.message : 'Unknown error'}`);
            }
        })
    );

    // Command to extract the <section> at the cursor into a new standalone topic
    context.subscriptions.push(
        vscode.commands.registerCommand('ditacraft.extractTopicFromSection', async () => {
            try {
                logger.info('Command invoked: ditacraft.extractTopicFromSection');
                await extractTopicFromSectionCommand();
            } catch (error) {
                logger.error('Unhandled error in extractTopicFromSectionCommand', error);
                vscode.window.showErrorMessage(`Error extracting topic: ${error instanceof Error ? error.message : 'Unknown error'}`);
            }
        })
    );

    // Command to inline the conref/conkeyref target's content at the cursor
    context.subscriptions.push(
        vscode.commands.registerCommand('ditacraft.inlineConref', async () => {
            try {
                logger.info('Command invoked: ditacraft.inlineConref');
                await inlineConrefCommand();
            } catch (error) {
                logger.error('Unhandled error in inlineConrefCommand', error);
                vscode.window.showErrorMessage(`Error inlining conref: ${error instanceof Error ? error.message : 'Unknown error'}`);
            }
        })
    );

    // Configuration commands
    context.subscriptions.push(
        vscode.commands.registerCommand('ditacraft.configureDitaOT', whenTrusted('DITA-OT', configureDitaOTCommand))
    );

    context.subscriptions.push(
        vscode.commands.registerCommand('ditacraft.installDitaOT', whenTrusted('DITA-OT', installDitaOtCommand))
    );

    context.subscriptions.push(
        vscode.commands.registerCommand('ditacraft.manageDitaOtPlugins', whenTrusted('DITA-OT', manageDitaOtPluginsCommand))
    );

    context.subscriptions.push(
        vscode.commands.registerCommand('ditacraft.setupCSpell', () => setupCSpellCommand(context.extensionPath))
    );

    // Command to show DITA-OT build output
    context.subscriptions.push(
        vscode.commands.registerCommand('ditacraft.showBuildOutput', () => {
            const ditaOtOutput = getDitaOtOutputChannel();
            ditaOtOutput.show(false);
        })
    );

    // Command to show Map Visualizer (accepts optional tree item or URI from context menus)
    context.subscriptions.push(
        vscode.commands.registerCommand('ditacraft.showMapVisualizer', (arg?: DitaExplorerItem | vscode.Uri) => {
            let filePath: string | undefined;

            if (arg instanceof DitaExplorerItem) {
                filePath = arg.mapNode.filePath;
            } else if (arg instanceof vscode.Uri) {
                filePath = arg.fsPath;
            } else {
                const editor = vscode.window.activeTextEditor;
                if (!editor) {
                    vscode.window.showWarningMessage('No file is currently open');
                    return;
                }
                filePath = editor.document.uri.fsPath;
            }

            if (!filePath) {
                vscode.window.showWarningMessage('No file path available');
                return;
            }

            const ext = filePath.toLowerCase();
            if (!ext.endsWith('.ditamap') && !ext.endsWith('.bookmap')) {
                vscode.window.showWarningMessage('Map Visualizer requires a .ditamap or .bookmap file');
                return;
            }

            MapVisualizerPanel.createOrShow(context.extensionUri, filePath);
        })
    );

    // Validate Guide command (DITA-OT full guide validation)
    context.subscriptions.push(
        vscode.commands.registerCommand('ditacraft.validateGuide',
            whenTrusted('Guide validation with DITA-OT', () => validateGuideCommand(context)))
    );

    // Test command for debugging (intentionally throws error)
    context.subscriptions.push(
        vscode.commands.registerCommand('ditacraft.testLogger', async () => {
            logger.info('Test command invoked');
            logger.debug('This is a debug message', { test: 'data' });
            logger.warn('This is a warning message');
            logger.error('This is an intentional error for testing', new Error('Test error with stack trace'));
            vscode.window.showInformationMessage('Logger test complete. Check log file!');
        })
    );

    logger.info('All commands registered successfully');
    outputChannel.appendLine('All commands registered successfully');
}

/**
 * Register logger-specific commands
 */
function registerLoggerCommands(context: vscode.ExtensionContext): void {
    // Show log file location
    context.subscriptions.push(
        vscode.commands.registerCommand('ditacraft.showLogFile', () => {
            logger.showLogFileLocation();
        })
    );

    // Open log file
    context.subscriptions.push(
        vscode.commands.registerCommand('ditacraft.openLogFile', () => {
            logger.openLogFile();
        })
    );

    // Show output channel
    context.subscriptions.push(
        vscode.commands.registerCommand('ditacraft.showOutputChannel', () => {
            logger.show();
        })
    );

    // Clear output channel
    context.subscriptions.push(
        vscode.commands.registerCommand('ditacraft.clearOutputChannel', () => {
            logger.clear();
        })
    );

    logger.debug('Logger commands registered');
}

/**
 * Register configuration change listener
 * Dynamically propagates configuration changes to all components without requiring reload
 */
function registerConfigurationListener(context: vscode.ExtensionContext): void {
    // Set up error handler to use the logger (avoids circular dependency in configurationManager)
    configManager.setErrorHandler((error, source) => {
        logger.error(`Configuration error in ${source || 'unknown'}`, error);
    });

    // Use the centralized configuration manager for change notifications
    const configListener = configManager.onConfigurationChange((event: ConfigurationChangeEvent) => {
        handleConfigurationChange(event);
    });
    context.subscriptions.push(configListener);

    // Also add the configuration manager itself to subscriptions for cleanup
    context.subscriptions.push(configManager);
}

/**
 * Handle configuration changes and propagate to all components
 */
function handleConfigurationChange(event: ConfigurationChangeEvent): void {
    const changedKeys = event.affectedKeys;

    logger.info('Configuration changed', {
        changedSettings: changedKeys,
        changes: Object.fromEntries(
            changedKeys.map(key => [key, {
                from: event.previousValues.get(key),
                to: event.newValues.get(key)
            }])
        )
    });

    outputChannel.appendLine(`Configuration changed: ${changedKeys.join(', ')}`);

    // Logger configuration (logLevel, enableFileLogging, enableConsoleLogging)
    const loggerSettings = ['logLevel', 'enableFileLogging', 'enableConsoleLogging'];
    if (changedKeys.some(key => loggerSettings.includes(key))) {
        logger.reloadConfiguration();
        outputChannel.appendLine('  → Logger configuration reloaded');
    }

    // DITA-OT configuration (ditaOtPath, defaultTranstype, outputDirectory, ditaOtArgs, ditaOtTimeoutMinutes)
    const ditaOtSettings = ['ditaOtPath', 'defaultTranstype', 'outputDirectory', 'ditaOtArgs', 'ditaOtTimeoutMinutes'];
    if (changedKeys.some(key => ditaOtSettings.includes(key))) {
        ditaOtWrapper.reloadConfiguration();
        outputChannel.appendLine('  → DITA-OT wrapper configuration reloaded');

        // Verify installation if path changed
        if (changedKeys.includes('ditaOtPath') && vscode.workspace.isTrusted) {
            logger.debug('DITA-OT path changed, verifying installation');
            verifyDitaOtInstallation();
        }
    }

    // Key space resolver configuration (keySpaceCacheTtlMinutes)
    if (changedKeys.includes('keySpaceCacheTtlMinutes')) {
        const keySpaceResolver = getGlobalKeySpaceResolver();
        keySpaceResolver.reloadCacheConfig();
        outputChannel.appendLine('  → Key space resolver cache configuration reloaded');
    }

    // Show user-friendly notification for important changes
    const userVisibleChanges = changedKeys.filter(key =>
        ['logLevel', 'autoValidate', 'previewAutoRefresh', 'validationEngine', 'ditaOtPath'].includes(key)
    );

    if (userVisibleChanges.length > 0) {
        const changeDescriptions = userVisibleChanges.map(key => {
            const newValue = event.newValues.get(key);
            return `${key}: ${JSON.stringify(newValue)}`;
        });

        vscode.window.setStatusBarMessage(
            `DITA Craft: Settings updated (${changeDescriptions.join(', ')})`,
            UI_TIMEOUTS.STATUS_BAR_MESSAGE_MS
        );
    }
}

/**
 * Verify DITA-OT installation and show status
 */
async function verifyDitaOtInstallation(): Promise<void> {
    try {
        logger.debug('Verifying DITA-OT installation');
        const verification = await ditaOtWrapper.verifyInstallation();

        if (verification.installed) {
            logger.info('DITA-OT found', {
                version: verification.version,
                path: verification.path
            });
            outputChannel.appendLine(
                `DITA-OT found: Version ${verification.version} at ${verification.path}`
            );
        } else {
            logger.warn('DITA-OT not found or not configured', { problem: verification.problem });
            outputChannel.appendLine(verification.problem ?? 'DITA-OT not found or not configured');

            // Show notification with action
            const action = await vscode.window.showWarningMessage(
                verification.problem ?? 'DITA-OT is not installed or not configured. Publishing features will not work.',
                'Configure Now',
                'Dismiss'
            );

            if (action === 'Configure Now') {
                logger.debug('User chose to configure DITA-OT');
                fireAndForget(
                    vscode.commands.executeCommand('ditacraft.configureDitaOT'),
                    'configure-dita-ot'
                );
            }
        }
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        logger.error('Error verifying DITA-OT', error);
        outputChannel.appendLine(`Error verifying DITA-OT: ${errorMessage}`);
    }
}

/**
 * Show welcome message on first activation
 */
async function showWelcomeMessage(context: vscode.ExtensionContext): Promise<void> {
    const hasShownWelcome = context.globalState.get<boolean>('ditacraft.hasShownWelcome', false);

    if (!hasShownWelcome) {
        try {
            const action = await vscode.window.showInformationMessage(
                'Welcome to DITA Craft! The best way to edit and publish your DITA files.',
                'Get Started',
                'View Documentation'
            );

            if (action === 'Get Started') {
                // Show quick start guide
                await vscode.commands.executeCommand(
                    'vscode.open',
                    vscode.Uri.parse('https://github.com/jyjeanne/ditacraft#quick-start')
                );
            } else if (action === 'View Documentation') {
                // Open README
                const readmePath = vscode.Uri.joinPath(context.extensionUri, 'README.md');
                await vscode.commands.executeCommand('markdown.showPreview', readmePath);
            }

            // Mark welcome message as shown only after dialog interaction completes
            await context.globalState.update('ditacraft.hasShownWelcome', true);
        } catch (error) {
            logger.error('Error showing welcome message', error);
        }
    }
}

/**
 * Suggest cSpell DITA dictionary setup if cSpell is installed but no config exists
 */
async function suggestCSpellSetup(context: vscode.ExtensionContext): Promise<void> {
    // Check if auto-prompt is enabled (disabled by default since v0.6.2)
    const config = vscode.workspace.getConfiguration('ditacraft');
    if (!config.get<boolean>('cspellAutoPrompt', false)) {
        return;
    }

    const dismissed = context.globalState.get<boolean>('ditacraft.cspellPromptDismissed', false);
    if (dismissed) {
        return;
    }

    // Only prompt if cSpell extension is installed
    const cspellExt = vscode.extensions.getExtension('streetsidesoftware.code-spell-checker');
    if (!cspellExt) {
        return;
    }

    const workspaceFolders = vscode.workspace.workspaceFolders;
    if (!workspaceFolders) {
        return;
    }

    // Check if workspace already has a cSpell config
    const root = workspaceFolders[0].uri;
    const configNames = ['.cspellrc.json', 'cspell.json', '.cspell.json'];
    for (const name of configNames) {
        try {
            await vscode.workspace.fs.stat(vscode.Uri.joinPath(root, name));
            return; // Config exists, no need to prompt
        } catch {
            // Not found, continue checking
        }
    }

    try {
        const action = await vscode.window.showInformationMessage(
            'cSpell is installed but no DITA dictionary is configured. Set up DITA vocabulary to avoid false "unknown word" warnings?',
            'Setup DITA Dictionary',
            "Don't Show Again"
        );

        if (action === 'Setup DITA Dictionary') {
            await vscode.commands.executeCommand('ditacraft.setupCSpell');
        }

        if (action === 'Setup DITA Dictionary' || action === "Don't Show Again") {
            await context.globalState.update('ditacraft.cspellPromptDismissed', true);
        }
    } catch (error) {
        logger.error('Error suggesting cSpell setup', error);
    }
}

/**
 * Get the output channel (for use by commands)
 */
export function getOutputChannel(): vscode.OutputChannel {
    return outputChannel;
}

/**
 * Get the DITA-OT wrapper instance (for use by commands)
 */
export function getDitaOtWrapper(): DitaOtWrapper {
    return ditaOtWrapper;
}

/** The DITA topic the author is working on: in the visual editor, a text editor, or the visual preview. */
function activeTopicUri(): vscode.Uri | undefined {
    const isTopic = (u: vscode.Uri | undefined) => u !== undefined && u.scheme === 'file' && /\.(dita|xml)$/i.test(u.fsPath);
    const candidates = [VisualEditorProvider.active?.document.uri, vscode.window.activeTextEditor?.document.uri, VisualPreviewPanel.instance?.currentDocument?.uri];
    return candidates.find(isTopic);
}
