# DITA Craft Roadmap

This document outlines the planned features, improvements, and future direction for DITA Craft. It's designed to help users and contributors understand where the project is heading and find opportunities to contribute.

## Current Status (v0.12.1)

DITA Craft is a production-ready VS Code extension for DITA editing and publishing with the following complete features. The **visual preview** and the **visual editor** (Milestone 8 below) shipped in v0.10.0.

| Feature | Status | Completeness |
|---------|--------|--------------|
| Syntax Highlighting | Complete | 100% |
| Smart Navigation (Ctrl+Click) | Complete | 100% |
| **TypesXML DTD Validation** | Complete | 100% |
| **Modular Validation Engines** | Complete | 100% |
| DTD Validation (DITA 1.3) | Complete | 100% |
| OASIS XML Catalog Support | Complete | 100% |
| Key Space Resolution | Complete | 100% |
| Real-time Validation | Complete | 100% |
| **Rate Limiting (DoS Protection)** | Complete | 100% |
| DITA-OT Publishing | Complete | 100% |
| Live HTML5 Preview | Complete | 100% |
| **MCP Server (6 tools, 3 resources)** | Complete | 100% |
| **Standalone LSP Server (distributable)** | Complete | 100% |
| Preview Theme Support | Complete | 100% |
| Preview Custom CSS | Complete | 100% |
| Preview Scroll Sync | Complete | 100% |
| Preview Print Mode | Complete | 100% |
| DITA-OT Output Highlighting | Complete | 100% |
| DITA-OT Error Diagnostics | Complete | 100% |
| DITA Map Visualizer | Complete | 100% |
| Code Snippets (21) | Complete | 100% |
| Security (XXE, Path Traversal) | Complete | 100% |
| cSpell Integration | Complete | 100% |
| Dynamic Configuration | Complete | 100% |
| CI Security Audit | Complete | 100% |
| Error Handling Utilities | Complete | 100% |
| Code Coverage (c8) | Complete | 100% |
| Architecture Documentation | Complete | 100% |
| DITA User Guide | Complete | 100% |
| **LSP: Diagnostics** | Complete | 100% |
| **LSP: IntelliSense (Completion)** | Complete | 100% |
| **LSP: Hover Documentation** | Complete | 100% |
| **LSP: Document Symbols** | Complete | 100% |
| **LSP: Workspace Symbols** | Complete | 100% |
| **LSP: Go to Definition** | Complete | 100% |
| **LSP: Find References** | Complete | 100% |
| **LSP: Rename** | Complete | 100% |
| **LSP: Formatting** | Complete | 100% |
| **LSP: Code Actions** | Complete | 100% |
| **LSP: Linked Editing** | Complete | 100% |
| **LSP: Folding Ranges** | Complete | 100% |
| **LSP: Document Links** | Complete | 100% |
| **LSP: Key Space Resolution** | Complete | 100% |
| **DITAVAL Support** | Complete | 100% |
| **cSpell Auto-Prompt** | Complete | 100% |
| **LSP: Cross-Reference Validation** | Complete | 100% |
| **LSP: DITA Rules Engine (43 rules + custom)** | Complete | 100% |
| **LSP: Profiling/Subject Scheme Validation** | Complete | 100% |
| **LSP: Subject Scheme Service** | Complete | 100% |
| **LSP: Error-Tolerant XML Tokenizer** | Complete | 100% |
| **LSP: DITA Version Detection** | Complete | 100% |
| **LSP: 12 Code Actions** | Complete | 100% |
| **12 LSP Settings** | Complete | 100% |
| **Glossref Element Support** | Complete | 100% |
| **Glossentry/Troubleshooting Validation** | Complete | 100% |
| **Server Test Suite (895+ tests)** | Complete | 100% |
| **LSP Architecture Documentation** | Complete | 100% |
| **Activity Bar: DITA Explorer** | Complete | 100% |
| **Activity Bar: Key Space View** | Complete | 100% |
| **Activity Bar: Diagnostics View** | Complete | 100% |
| **File Decoration Provider** | Complete | 100% |
| **Shared Map Parser** | Complete | 100% |
| **Key Usage Scanner** | Complete | 100% |
| **LSP: Localization (i18n)** | Complete | 100% |
| **LSP: DITA 2.0 Rules (10 rules)** | Complete | 100% |
| **LSP: Conref/Key Preview on Hover** | Complete | 100% |
| **LSP: RNG Validation Service** | Complete | 100% |
| **LSP: Catalog Validation Service** | Complete | 100% |
| **Root Map Management** | Complete | 100% |
| **Key Scope Support** | Complete | 100% |
| **Subject Scheme Hierarchy Grouping** | Complete | 100% |
| **Smart Debouncing** | Complete | 100% |
| **DITA Specialization Support** | Complete | 100% |
| **New Extension Logo** | Complete | 100% |
| **Validation Deduplication** | Complete | 100% |
| **Diagnostics View Dedup** | Complete | 100% |
| **cSpell Auto-Prompt Setting** | Complete | 100% |
| **Stale Diagnostics Cleanup** | Complete | 100% |
| **LSP: Bookmap Validation** | Complete | 100% |
| **LSP: Topicref Validation** | Complete | 100% |
| **LSP: Single-Quote ID Support** | Complete | 100% |
| **Improved Error Ranges** | Complete | 100% |
| **Multi-Version DTD Support (1.2/1.3/2.0)** | Complete | 100% |
| **External XML Catalog Support** | Complete | 100% |
| **Scope Validation (DITA-SCOPE-001/002/003)** | Complete | 100% |
| **Circular Reference Detection (DITA-CYCLE-001)** | Complete | 100% |
| **Workspace Validation Command** | Complete | 100% |
| **Cross-File Duplicate ID Detection (DITA-ID-003)** | Complete | 100% |
| **Unused Topic Detection (DITA-ORPHAN-001)** | Complete | 100% |
| **ValidationPipeline (13-phase orchestrator)** | Complete | 100% |
| **Shared Utilities (textUtils, patterns)** | Complete | 100% |
| **DITA-OT Guide Validation** | Complete | 100% |
| **DITA-OT Error Code Catalog (160+ codes)** | Complete | 100% |
| **Validation Report WebView** | Complete | 100% |
| **Per-Rule Severity Overrides** | Complete | 100% |
| **Comment-Based Rule Suppression** | Complete | 100% |
| **Custom Regex Rules Validator** | Complete | 100% |
| **Large File Optimization** | Complete | 100% |
| **3 Additional Quick Fixes (12 total)** | Complete | 100% |
| **DITA 2.0 Test Coverage (25 tests)** | Complete | 100% |
| **SuppressionEngine Extraction** | Complete | 100% |
| **Service Interfaces (IKeySpace, ISubjectScheme, ICatalog)** | Complete | 100% |
| **Central Diagnostic Code Registry (78 codes)** | Complete | 100% |
| **Shared Types (types.ts — circular dep fix)** | Complete | 100% |
| **Canonical offsetToPosition (dedup)** | Complete | 100% |
| **SubjectSchemeService Cache Bug Fix** | Complete | 100% |
| **Robust Extension Deactivation** | Complete | 100% |
| **cSpell Lean Config (regex-based)** | Complete | 100% |
| **LSP Async File I/O (hover.ts)** | Complete | 100% |
| **DOCTYPE Subset ]> Bypass Fix** | Complete | 100% |
| **Key Space: Keyref Chains (multi-hop)** | Complete | 100% |
| **Key Space: Keyscope PushDown Inheritance** | Complete | 100% |
| **Key Space: Inline Scope Branches (@keyscope on topicrefs)** | Complete | 100% |
| **Key Space: Provenance Tracking (sourceLine)** | Complete | 100% |
| **Key Space: Scope Explosion Cap (50 k entries)** | Complete | 100% |
| **Key Space: Resolution Reporting (explainKey, reportKeySpace)** | Complete | 100% |
| **DITA 1.3 Conformance (test book, 126 requirements, checked against DITA-OT 4.3.5)** | Complete | 100% |
| **DITA-OT Install from VS Code (GitHub releases, safe extraction, verification)** | Complete | 100% |
| **DITA-OT Plugin Management (list, install from the registry, safe uninstall)** | Complete | 100% |
| **Windows: DITA-OT from Deep Folders (short path launch, command line check)** | Complete | 100% |
| **Validation Pipeline Budget (pipelineBudgetMs)** | Complete | 100% |
| **ReDoS Protection (custom rules)** | Complete | 100% |
| **LSP 3.17 Conformance (executeCommandProvider, serverInfo)** | Complete | 100% |
| **Range Formatting Safety (structural reflow fallback)** | Complete | 100% |
| **TypesXML 2.0.0** | Complete | 100% |
| **TypeScript 6.0 Support** | Complete | 100% |
| **AI: LLMRouterService (provider cascade)** | Complete | 100% |
| **AI: AIServiceOrchestrator** | Complete | 100% |
| **AI: CircuitBreaker (per-provider resilience)** | Complete | 100% |
| **AI: MetricsCollector (request/latency/error tracking)** | Complete | 100% |
| **AI: SecretManager (OS keychain via vscode.SecretStorage)** | Complete | 100% |
| **AI: CopilotLLMProvider (vscode.lm API)** | Complete | 100% |
| **AI: AnthropicLLMProvider** | Complete | 100% |
| **AI: OpenAILLMProvider** | Complete | 100% |
| **AI: OllamaLLMProvider (local/air-gapped)** | Complete | 100% |
| **AI: @ditacraft Chat Participant (/restructure, /validate, /explain, /suggest-reuse)** | Complete | 100% |
| **AI: F2 Restructure Map Command** | Complete | 100% |
| **AI: F3 AI Quick Fix Provider (12 diagnostic codes)** | Complete | 100% |
| **AI: F4 AI Completion Provider** | Complete | 100% |
| **AI: Configure AI WebView Command** | Complete | 100% |
| **LSP: contextGraph Handler** | Complete | 100% |
| **LSP: fragmentValidator Handler** | Complete | 100% |
| **LSP: contextSnapshot Handler (Levels 1/2/3)** | Complete | 100% |
| **Knowledge Graph (graphify)** | Complete | 100% |
| **Shared isPathWithinWorkspace() Guard (all LSP handlers)** | Complete | 100% |
| **Key Space: Diamond-Scope Revisit Fix** | Complete | 100% |
| **Windows Path Case-Fold Normalization** | Complete | 100% |
| **Conkeyref-Verified Rename/Find-References** | Complete | 100% |
| **Validation Cache-Poisoning Fixes (timeout/cancel/race)** | Complete | 100% |
| **Per-Document Subject-Scheme Snapshot Isolation** | Complete | 100% |
| **AI Quick Fix Stale-Edit Guard** | Complete | 100% |
| **Shared resyncStackToMatch() Tag-Desync Fix** | Complete | 100% |
| **Rename Key Across All Usages** | Complete | 100% |
| **Publishing Profiles (save/reuse)** | Complete | 100% |
| **Image Insertion (`<fig>` wrapper)** | Complete | 100% |
| **Custom Topic Templates** | Complete | 100% |
| **Project Initialization Wizard** | Complete | 100% |
| **Table Insertion (CALS/simple)** | Complete | 100% |
| **Move Topic with Reference Updates** | Complete | 100% |
| **DITAVAL: Preview with Conditions Applied** | Complete | 100% |
| **DITAVAL: Condition Highlighting in Editor** | Complete | 100% |
| **Multi-File DITA-Aware Find & Replace** | Complete | 100% |
| **Batch Metadata Update** | Complete | 100% |
| **Visual DITAVAL Condition Editor** | Complete | 100% |
| **Extract Topic from Section** | Complete | 100% |
| **Inline Conref** | Complete | 100% |
| **Watch Mode (auto-republish on change)** | Complete | 100% |
| **OKF Knowledge Base (okf-rs)** | Complete | 100% |
| **Visual Preview (live page, no DITA-OT)** | Complete | 100% |
| **Visual Preview: keys, reuse, link titles, DITAVAL, problems, scroll sync** | Complete | 100% |
| **Grammar Compiler (DTD → grammar JSON, DITA 1.2/1.3/2.0 + catalogs)** | Complete | 100% |
| **Visual Editor (lossless, DTD-aware)** | Complete | 100% |
| **Visual Editor: Tables on the CALS Grid + Column Widths** | Complete | 100% |
| **Visual Editor: Reused Content (shown, Open Source, Replace with Copy)** | Complete | 100% |
| **Visual Editor: Keys, Link Titles and Keyed Images Resolved** | Complete | 100% |
| **Visual Editor: Images (insert, paste, drop, resize) and Link Picker** | Complete | 100% |
| **Visual Editor: Right-Click Menu (DTD-aware, by domain)** | Complete | 100% |
| **Visual Editor: Problems and Quick Fixes on the Page** | Complete | 100% |
| **Visual Editor: Cursor and Scroll Sync with the Text Editor** | Complete | 100% |
| **Properties View (visual and text editor)** | Complete | 100% |

### Recent Changes (v0.12.1)

**Maintenance:** updated dependencies (`vscode-languageclient` 12, `@anthropic-ai/sdk` 1.23, `openai` 7.79, ProseMirror), type checking on TypeScript 7 for the client, the server, the MCP server and the webviews, and steadier integration tests on macOS. No feature or setting changes.

### Previous Changes (v0.12.0)

**DITA-OT from VS Code:**

- **DITA: Install DITA-OT** downloads a DITA-OT release from GitHub, extracts it without path traversal or symbolic links, verifies it with `dita --version` and sets `ditacraft.ditaOtPath` ([specification](docs/SPEC_DITA_OT_INSTALL_AND_PLUGIN_MANAGEMENT.md)).
- **DITA: Manage DITA-OT Plugins** lists the installed plugins, installs plugins from the DITA-OT registry, and uninstalls plugins. `dita uninstall` deletes a plugin before it integrates DITA-OT again and leaves DITA-OT broken when another plugin needs it; DITA Craft checks the dependencies first, protects DITA-OT's own plugins, and rolls back a failed removal ([study](docs/STUDY_DITA_OT_PLUGIN_UNINSTALL.md)).
- **Windows:** `dita.bat` puts every plugin library on one command line, which Windows limits to 8,191 characters: DITA-OT 4.3.5 stopped working from a folder path of 97 characters. DITA Craft launches it through the short name of its folder, and explains when the line would still be too long.

### Previous Changes (v0.11.0)

**DITA 1.3 conformance:** the language server was checked against the DITA 1.3 standard, requirement by requirement, and against DITA-OT 4.3.5. The [conformance test book](docs/DITA_1.3_CONFORMANCE_TEST_BOOK.md) traces 126 requirements to their tests, and the README states the conformance (DITA 1.3 §4.1). The [action plan](docs/DITA_1.3_CONFORMANCE_ACTION_PLAN.md) fixed the deviations in five phases, and keeps one check stricter than the standard on purpose (`DITA-KEY-002`, a reference to a key with neither a target nor text):

- **Keys:** key precedence between key scopes, scope-qualified names and peer maps as §2.3.4 says; key reference chains of any length, each resolved in the scope of its definition; a key defined twice in one map reported.
- **References:** DITA-OT's severities for missing targets; content reference compatibility decided by `@class`, specializations included; `@conrefend` ranges checked (`DITA-XREF-006`, `DITA-XREF-007`) and rendered through a key in the visual preview and editor; `@scope` inherited.
- **Values and documents:** subject schemes on every bound attribute, nested categories, empty enumerations; DITAVAL grouped values; ids in any script; `<?xml-model?>` without a DOCTYPE.
- **Out of scope:** branch filtering with `<ditavalref>`.

### Previous Changes (v0.10.0)

**Added — Visual preview** (`DITA: Preview`, the new default engine): a live, formatted page of the topic rendered by DITA Craft itself — no DITA-OT, no Java, no save. Grammars are compiled from the bundled OASIS DTDs (or your catalog), so specializations render like what they specialize; keys, reuse (ranges, nested and chained), link titles, glossary terms, DITAVAL filtering and flags, problems and exact scroll sync. DITA-OT HTML5 class names keep `previewCustomCss` working; `DITA: Preview with DITA-OT` keeps the previous preview.

**Added — Visual editor** (`DITA: Open in Visual Editor`, an alternative editor for `.dita` files): ProseMirror over a format-preserving XML tree, with a lossless writer — every change reaches the document as one minimal text edit, unchanged XML byte for byte. DTD-aware styles, Insert menu and right-click menu; tables on the CALS grid with draggable column widths; reused content shown, opened and copied; keys, link titles and keyed images resolved; images inserted, pasted, dropped and resized; a link target picker; problems and quick fixes on the page; cursor and scroll sync with the text editor; the **Properties** view for the visual and the text editor. Maps and bookmaps open in it as rows: each reference with its target's title, kind and keys; fold, keyboard, Open target, insert/move/delete (Phase 3, M1); references added and retargeted from the link picker, labels edited on the row, rows nested with Tab and dragged (M2); relationship tables edited as grids (M3); topics shown in their map's context — keys, key scope, language, filtering (M4). Specification: `DITACRAFT_VISUAL_PREVIEW_SPEC.md` (Draft 2.19); user documentation: [docs/VISUAL_EDITOR.md](docs/VISUAL_EDITOR.md), [docs/VISUAL_PREVIEW.md](docs/VISUAL_PREVIEW.md) and the DITA user guide.

**Changed and fixed:** the extension is displayed as **DITA Craft** (ID, settings and commands unchanged); DITAVAL filtering follows DITA's rules and condition highlighting shows flags; F2 renames from a usage; moving files and folders keeps every reference working, and the settings and publishing profiles that name them; Find and Replace in Files searches text only and, with Batch Update Metadata, confirms before applying; Inline Conref keeps attributes and rebases the copied references; the AI features work again — Configure AI Settings (every provider's status, the AI mode, a real connection Test), the AI quick fix, the `ditacraft.ai.enabled` switch, the AI modes, current default models (`claude-sonnet-5-5`, `gpt-6.1-sol`). See the [CHANGELOG](CHANGELOG.md).

### Previous Changes (v0.9.0)

The full [v0.9.0 implementation plan](docs/V0.9-IMPLEMENTATION-PLAN.md) — every prioritized item shipped, plus two of three Backlog items taken on as natural follow-ons (Import from Markdown/HTML deferred as the one item genuinely needing a design spike first). See Milestone 6/7 below for the per-item checklist.

**Added — Refactoring Tools (§3.1, §4.4, §5.4, §6.1):**
- Rename key across all usages, with `conkeyref` matches verified against the key space before rewriting
- Move topic with reference updates (rewrites inbound `href`/`conref` on file move/rename)
- Extract topic from section (into a new standalone topic + `xref`)
- Inline conref (splice a `conref`/`conkeyref` target's content in place, stripping nested descendant ids to avoid duplicate-id violations)

**Added — Templates, Scaffolding & Publishing (§3.2, §3.3, §4.1, §4.2, §4.3):**
- Custom topic templates, project initialization wizard
- Publishing profiles (save/reuse transtype + output-dir + DITAVAL + extra-args, remembers last-used)
- Image insertion and table insertion (CALS/simple) helpers

**Added — Productivity & DITAVAL (§4.5, §5.1, §5.2, §5.3):**
- Multi-file DITA-aware find & replace and batch metadata update, both previewed via VS Code's native refactor-preview UI
- Visual DITAVAL condition editor, live preview with conditions applied, condition highlighting in the editor
- Watch mode (§6.2) — auto-republish on file change, quiet status-bar feedback (watch+rerun, not incremental)

**Added — Knowledge Tooling:**
- OKF Knowledge Base (`npm run okf`, `docs/okf-knowledge/`) via [okf-rs](https://github.com/jyjeanne/okf-rs) — a `git diff`-able, per-concept bundle complementing graphify's `docs/graph/graph.json`, plus change-impact analysis, a PR-review report generator, and call-cycle detection graphify doesn't have. `okf-mcp` exposes it as an MCP tool for agent queries — see `CLAUDE.md`.
- `docs/graph/studio/assets/` (graphify's own vendored, minified viewer bundle) excluded from `.gitignore`-aware code-scanning tools — it isn't source code, and being un-excluded once caused an okf-rs scan to extract thousands of garbage concepts from the minified JS

**Fixed (found via a deep code-review pass using both graphify's and okf-rs's knowledge graphs):**
- Client-side `KeySpaceResolver` had zero `@keyscope` (DITA 1.3 nested/scoped keys) support, unlike the server's `KeySpaceService` — a keyref inside a scoped branch could resolve to a *different file* via a clickable document link than via LSP-backed Go to Definition on the exact same reference. Ported the server's scope-prefix BFS, PushDown inheritance, inline scope blocks, and deferred peer-map resolution into the client resolver
- `hover.ts`'s conref/conkeyref content preview carried its own buggy copy of an element-span algorithm (missing self-closing-element check, no comment-stripping before scanning) that could leak unrelated document content into the preview; now delegates to the already-hardened shared `elementExtent.ts` helper

**2183+ Total Tests** — Client (966) + Server (1,134) + MCP (83)

### Previous Changes (v0.8.2)

**Security & Path Traversal:**
- Extracted a shared `isPathWithinWorkspace()` guard and applied it at every previously-unguarded `href`-resolution site: hover, completion, definition, cross-reference validation, circular-reference detection, document links, and the MCP `dita_map_structure`/context-graph handler
- Documents opened outside every configured workspace folder no longer have workspace-boundary checks incorrectly applied to their same-directory sibling references (new `effectiveWorkspaceFolders()` permissive fallback)

**Key Space & Cross-File References:**
- Diamond-shaped `@keyscope` map graphs (a submap reached twice via different scope chains) no longer lose keys defined further down the re-visited submap's tree
- Fixed Windows case-mismatch in key-space path comparisons (`resolveKey`, `explainKey`, BFS visited-set, cache invalidation) via consistent `normalizeFsPath()` usage
- Rename and Find All References now verify `conkeyref` matches actually resolve to the target file via the key space before rewriting/reporting, instead of matching on element-ID text alone across the workspace
- `resolveKey` calls in cross-file reference/rename loops now run in parallel via `Promise.all`

**Validation Pipeline Race & Cache Fixes (deep code review, 2 passes):**
- A timed-out or cancelled async validation phase (cross-reference, circular-reference, RNG) no longer caches its empty fallback as a valid result — previously could mask broken links for up to 5 minutes
- Cancellation/budget-exceeded early exits now still apply severity overrides, comment suppression, and the diagnostics cap via a single `finalizeDiagnostics` path
- Profiling validation now validates against an immutable per-document subject-scheme snapshot (`SubjectSchemeService.snapshotFor()`, memoized) instead of shared, possibly cross-document, service state
- A key-space build racing with invalidation no longer re-caches stale data; `rootMapCache` writes respect the same generation guard as the key space cache
- AI Quick Fix now records `document.version` (and checks `isClosed`) before a multi-second LLM call and refuses to apply a stale edit
- `getDocumentSettings()` no longer permanently poisons a document's settings cache after a single transient configuration-fetch failure
- Saving a `.dita` topic file now correctly invalidates cached cross-reference diagnostics in other open documents, not just when a map file changes
- `findRootMap` bounded to 3 levels for files outside every workspace folder (was walking to the filesystem root)

**Editing / Navigation:**
- Consolidated a recurring mismatched-closing-tag stack-desync bug — independently found and fixed across `contentModelValidation.ts`, `symbols.ts` (Outline + workspace symbols), `folding.ts`, and `completion.ts` — into a shared `resyncStackToMatch()` primitive in `utils/tagStack.ts`
- Fixed the DITA-SCH-011 quick fix rewriting the wrong `<image>` element's `alt` attribute
- Added missing `parml`, `screen`, `syntaxdiagram` to the `body`/`conbody`/`section` content models
- Fixed `workspaceValidation.ts` root-ID extraction matching a nested child's `id` instead of the topic's actual root element
- DITA-OT progress percentages (absolute) no longer misapplied as cumulative increments in publish/preview/validate-guide

**Added — Knowledge Graph:**
- `@sentropic/graphify` devDependency (local tree-sitter AST extraction, no LLM/API keys); `npm run graph` publishes `graph.json`, `GRAPH_REPORT.md`, `graph.svg`, an interactive studio viewer, and `flows.json` to `docs/graph/`
- Auto-regenerates via `watch:graph` (included in `npm run watch`) and the `knowledge-graph` GitHub Actions workflow on every push to `main`

**Hygiene:**
- Removed 41 stale compiled `.js`/`.js.map` files committed alongside their TypeScript sources; `.gitignore` now guards against recommitting them
- Deduplicated `isDitaUri()` into `src/utils/constants.ts`

**Dependencies:** `@anthropic-ai/sdk` 0.105.0 → 0.112.4, `openai` → 6.48.0, `vscode-languageclient` 10.0.0 → 10.0.1, `fast-xml-parser` → 5.10.1, `typesxml` 2.2.0 → 2.2.1, `c8` 11.0.0 → 12.0.0, plus dev-dependency group bumps and `actions/setup-node` 6 → 7

**1770+ Total Tests** — Client (710) + Server (977) + MCP (83)

### Previous Changes (v0.8.1)

- **Preview auto-refresh on save** (#96) — `ditacraft.previewAutoRefresh` was read from configuration but never wired to a save event; the preview now re-renders when the previewed source file is saved. Rapid saves are debounced (500ms) and refreshes are serialized so only one DITA-OT publish runs at a time; refresh preserves editor focus and updates the panel without pulling it to the foreground. Path matching is case-insensitive on Windows/macOS.
- **CommonJS test build fix** — `tsc -p ./` now emits CommonJS again (Node16 module resolution), fixing a `MODULE_TYPELESS_PACKAGE_JSON` failure in the test runner
- **vscode-languageclient 10 resolution fix** — switched TypeScript `moduleResolution` so the client's `exports`-based `vscode-languageclient/node` entrypoint resolves under the new package layout
- **Minimum VS Code version raised to 1.125.0** (`engines.vscode`) to match the bumped `@types/vscode`, restoring `vsce package`
- **Dependencies** — `vscode-languageclient` 9.0.1 → 10.0.0, `@vscode/test-electron` 2.5.2 → 3.0.0, `@types/node` 25.9.3 → 26.0.0, `actions/checkout` 6 → 7

### Previous Changes (v0.8.0)

**MCP Server & Standalone Distribution:**
- **MCP Server** — Standalone process exposing 6 MCP tools (`dita_validate`, `dita_context_snapshot`, `dita_key_space`, `dita_map_structure`, `dita_resolve_reference`, `dita_explain_key`) and 3 MCP resources (`dita://workspace/maps`, `dita://workspace/diagnostics`, `dita://workspace/keys`) over stdio JSON-RPC. No VS Code dependency — agents spawn `node dist/mcp-server.js`.
- **Standalone LSP Server** — Distributable LSP bundle (`dist/lsp-server.js`) runnable with `node dist/lsp-server.js --stdio`. Embeddable in any Node.js project via `child_process.spawn`.
- **Standalone Build** — New `npm run build-standalone` script producing `dist/lsp-server.js` (2.0 MB) and `dist/mcp-server.js` (3.2 MB). Both are self-contained bundles with zero `node_modules` dependency.
- **Workspace Isolation** — Path validation rejects traversal (>8 levels), URLs, UNC paths, null bytes. All file access confined to `WORKSPACE` env var.
- **DiagnosticsStore** — In-memory diagnostics accumulator with severity/glob/limit filtering.
- **Key Space Explain** — `dita_explain_key` tool exposes full `KeyResolutionReport` with step-by-step resolution trace.
- **67 MCP Tests** — 26 infrastructure + 30 tool integration + 11 smoke tests; all pass via `cd mcp && npx tsc && npx mocha`.
- **Client Config** — opencode, Claude Desktop, Cursor, and Continue integrations documented.
- **1591+ Total Tests** — Client (640) + Server (895) + MCP (56)

### Previous Changes (v0.7.4)

**AI Integration (Phase 1–3 complete):**
- **LLMRouterService** — Provider cascade with automatic fallback: Copilot → Anthropic → OpenAI → Ollama; supports `auto`, `copilot-only`, `byok-only`, and `local-only` modes
- **CircuitBreaker** — Per-provider resilience proxy: 3 failures in 5 min opens the breaker (10 min cooldown); user cancellations (AbortError) never count as failures
- **MetricsCollector** — Rolling buffer (1000 entries, 25% eviction) tracking request count, latency, and error rate per provider
- **SecretManager** — API keys stored via `vscode.SecretStorage` (OS keychain); zero plaintext settings
- **AI Providers** — CopilotLLMProvider (`vscode.lm` API, no npm dependency), AnthropicLLMProvider, OpenAILLMProvider, OllamaLLMProvider (`http://localhost:11434`, llama3 default)
- **AIServiceOrchestrator** — ContextBuilder + PromptAssembler + ResponseValidator pipeline
- **@ditacraft Chat Participant** — 4 slash commands: `/restructure`, `/validate`, `/explain`, `/suggest-reuse`
- **F2: Restructure Map** — AI proposes restructured map hierarchy; diff review with user confirmation before writing
- **F3: AI Quick Fix** — Code Actions "Fix with AI" for 12 diagnostic codes (CM-001/002/003, XREF-001/003/004, STRUCT-003/004/005/008, DTD-001, XML-001)
- **F4: AI Completion** — Enriched IntelliSense with AI-generated element content and attribute value suggestions
- **Configure AI WebView** — Guided provider setup with live provider status and metrics dashboard
- **LSP: contextGraph/fragmentValidator/contextSnapshot** — 3 new server-side handlers for AI context assembly with Level 1/2/3 sliding window
- **9 New AI Settings** — `ditacraft.ai.enabled`, `ai.mode`, `ai.provider.anthropic.model`, `ai.provider.openai.model`, `ai.provider.ollama.baseUrl`, `ai.provider.ollama.model`, `ai.context.maxTokens`, `ai.quickfix.enabled`, `ai.streaming.enabled`
- **Documentation** — New `docs/user-guide/topics/features/ai-features.dita`, updated `ARCHITECTURE.md` (AI layer, vscode.lm API), updated `.github/skills/README.md`, end-to-end `docs/ai-test-plan.md`
- **1537+ Total Tests** — Client (642) + Server (895)

### Previous Changes (v0.7.3)

**Key Space (7-gap improvement plan complete):**
- **Keyref Chains** — Multi-hop keyref resolution across nested key scopes; chain scope prefix bug fixed so chains inside scoped peer maps resolve against the correct namespace
- **Keyscope PushDown Inheritance** — `@keyscope` correctly pushes scope down to descendant keys; inline scope branches (`@keyscope` on non-map topicrefs) treated as anonymous scope branches per DITA 1.3 spec; three additional spec improvements (cascade algorithm, peer map handling, fallback key definitions)
- **Provenance Tracking** — `sourceLine` (1-based) added to `KeyDefinition` via monotone forward XML scan; qualified scope aliases inherit `sourceLine` from their origin
- **Scope Explosion Cap** — `MAX_KEY_SPACE_ENTRIES` (50,000) guards all 6 qualified-alias insertion sites; `scopeExplosionWarning` set on `KeySpace` when cap is hit
- **Resolution Reporting** — `explainKey()` returns `KeyResolutionReport` with full lookup trace and keyref chain steps; `reportKeySpace()` / `formatResolutionReport()` expose human-readable summaries
- **4 Bug Fixes** — XMLParser is now a class-level singleton (was re-instantiated per `extractKeyDefinitions` call), topicmeta array guard for duplicate `<topicmeta>`, `?xml` PI pseudo-node skipping in `collectXmlElements`

**Validation Pipeline:**
- **Pipeline Budget** — Configurable `pipelineBudgetMs` (default 30 s) with early-exit before each major phase; prevents runaway validation on large or complex files
- **ReDoS Protection** — Custom regex rules screened for nested-quantifier patterns; per-rule 10,000-match iteration cap and 2 s timeout
- **LSP 3.17 Conformance** — `executeCommandProvider`, `serverInfo` (name + version from `server/package.json`), and `interFileDependencies: true` in `InitializeResult`
- **Range Formatting Fix** — Falls back to full-document replacement on structural reflow (was silently dropping content)
- **DITA-OT Error Parsing** — Severity-first format (`[ERROR] [DOTJ013E]`) now recognized alongside legacy `[DOTJ013E][ERROR]`

**Dependencies:**
- **TypesXML 2.0.0** — Bumped from 1.19.0
- **TypeScript 6.0** — Upgraded from 5.9.3; `moduleResolution: node` + `ignoreDeprecations: "6.0"`; explicit `typeRoots` in all tsconfig files

**Earlier 0.7.3 changes:**
- **cSpell Simplification** — Replaced 350-term DITA word list with two regex patterns (`ignoreRegExpList`); `DITA: Setup cSpell Configuration` command deprecated
- **LSP Async File I/O** — All sync `fs` calls in `hover.ts` converted to `fs/promises`; `[object Promise]` hover bug fixed
- **Security: DOCTYPE `]>` Bypass Fix** — Quote-aware regex prevents `]>` inside quoted entity values from terminating internal-subset scan early
- **Security: `ENTITY_ANY_RE` Hardening** — Quote-aware alternation prevents early `>` termination in `SYSTEM` identifiers
- **1537+ Total Tests** — Client (683) + Server (881); key space service tests expanded from 7 to 100+

### Recent Changes (v0.7.2)
- **Per-Rule Severity Override** — `ditacraft.validationSeverityOverrides` setting: map any diagnostic code to error/warning/information/hint/off; applied as post-processing in the validation pipeline
- **Comment-Based Rule Suppression** — `<!-- ditacraft-disable CODE -->` / `<!-- ditacraft-enable CODE -->` for range-based suppression; `<!-- ditacraft-disable-file CODE -->` for whole-file suppression; CRLF-aware line counting with exclusive endLine semantics
- **Custom Regex Rules** — `ditacraft.customRulesFile` points to a JSON file defining regex patterns with fileType filtering (topic, concept, task, reference, glossentry, troubleshooting, map, bookmap), severity mapping, and mtime-based cache invalidation
- **Large File Optimization** — `ditacraft.largeFileThresholdKB` (default 500): files exceeding threshold skip phases 7–13 for performance; shows DITA-PERF-001 informational diagnostic
- **3 New Quick Fixes** — Sanitize invalid ID (DITA-ID-002), insert missing `<booktitle>` (DITA-STRUCT-006), insert missing `<mainbooktitle>` (DITA-STRUCT-007); total now 12 code actions
- **43 DITA Rules** — Corrected rule count from 35 to 43 (29 SCH + 4 ATTR + 4 TABLE + 6 additional authoring rules)
- **DITA 2.0 Test Coverage** — 25 new tests for all 10 DITA 2.0 rules (SCH-050 through SCH-059) including self-closing audio/video element handling
- **Architecture Improvements:**
  - Extracted `SuppressionEngine` from ValidationPipeline (reduces pipeline from 779 to ~680 lines)
  - Central `diagnosticCodes.ts` registry consolidating all 78 diagnostic codes
  - Service interfaces (`IKeySpaceService`, `ISubjectSchemeService`, `ICatalogValidationService`) for testability
  - Shared `utils/types.ts` eliminates circular dependency between settings and features
  - Canonical `offsetToPosition` in textUtils — deduplicated from 3 implementations to 1
  - SubjectSchemeService cache bug fix (`this.cache.clear()` on scheme change)
  - Robust `deactivate()` with per-operation error handling for partial initialization
  - Logging added to custom rules validator catch blocks
- **Bug Fixes** — CRLF handling in suppression comment parsing, exclusive endLine for suppression ranges, large file threshold boundary (`>=`), self-closing audio/video regex (SCH-054/055), SubjectSchemeService stale cache
- **Test Coverage Boost** — 559→697 server tests (+138), new test files (customRulesValidator, expanded ditaRulesValidator/validationPipeline/codeActions)
- **1375+ Total Tests** — Client (678) + Server (697)

### Previous Changes (v0.7.1)
- **Validate Entire Guide** — New `DITA: Validate Entire Guide Using DITA-OT` command runs DITA-OT against root map; WebView report with severity filtering, search, grouping (by file/severity/module), JSON export, and DITA-OT build output link
- **DITA-OT Error Code Catalog** — 160+ error codes with human-readable descriptions and module categorization (Core, Processing, Transform, Indexing, PDF, XEP); enriches validation report with tooltips and module badges
- **Error Parser Enhancement** — Parser now captures PDFJ, PDFX, INDX, and XEPJ error code prefixes in addition to DOT* codes
- **ValidationPipeline Extraction** — Refactored 111-line monolithic validation handler into a 10-phase orchestrator class with per-phase error isolation (try/catch + logging)
- **Shared Utilities** — Extracted `textUtils.ts` (stripCommentsAndCDATA, stripCommentsAndCodeContent, offsetToRange, escapeRegex) and `patterns.ts` (TAG_ATTRS), eliminating 15 duplicate function definitions
- **Two-Variant Comment Stripping** — Basic `stripCommentsAndCDATA` vs `stripCommentsAndCodeContent` (also blanks codeblock/pre/screen/msgblock content)
- **Bug Fixes** — Profiling validation lastIndexOf positioning, code action single-quote ID handling, completion startPos negative clamping, XML tokenizer CRLF handling, openFile error handling
- **Test Coverage Boost** — 461→559 server tests (+98), 6 new test files (textUtils, validationPipeline, workspaceValidation, i18n, definition, workspaceScanner), 85% statement coverage
- **Specification Updates** — ARCHITECTURE.md, DITA_LSP_ARCHITECTURE.md, VALIDATION-SPECIFICATION.md all updated for 10-phase pipeline
- **Dependency Update** — fast-xml-parser ^5.3.4 → ^5.4.2
- **1242+ Total Tests** — Client (683) + Server (559)

### Previous Changes (v0.7.0)
- **Multi-Version DTD Support** — Bundled DITA 1.2, 1.3, and 2.0 DTDs with master OASIS XML Catalog chaining via `<nextCatalog>`
- **External XML Catalog** — New `ditacraft.xmlCatalogPath` setting for custom DTD specializations; hot-reloads on config change
- **Scope Validation** — Validates `scope="local|peer|external"` consistency with href format (DITA-SCOPE-001/002/003)
- **Circular Reference Detection** — DFS traversal detects structural map reference cycles (DITA-CYCLE-001); only follows topicref/mapref/chapter/etc., excludes keydef/xref/link hrefs and `.xml` files
- **Workspace Validation** — `DITA: Validate Workspace` command with progress notification
- **Cross-File Duplicate ID** — Workspace-wide root ID uniqueness detection (DITA-ID-003)
- **Unused Topic Detection** — Finds .dita files not referenced by any map (DITA-ORPHAN-001)
- **Glossref Element** — Full support across schema, autocompletion, explorer, map visualizer, content model, and hierarchy parser
- **Glossentry/Troubleshooting Topics** — Recognized as valid root elements with proper structure validation
- **Bug Fixes** — Bookmap in .ditamap false positive, SCH-023 section title false positive (depth-tracking), SCH-040 self-closing xref false positive, glossentry title validation, bookmap title boundary checks, circular ref false positives, and more
- **1087+ Total Tests** — Client (652) + Server (435)

### Previous Changes (v0.6.2)
- **Bookmap Validation** — LSP warns on missing `<booktitle>` and `<mainbooktitle>` elements (DITA-STRUCT-006, DITA-STRUCT-007)
- **Topicref Validation** — LSP flags `<topicref>` without target attributes (`href`, `keyref`, `keys`, `conref`, `conkeyref`); self-closing containers skipped (DITA-STRUCT-008)
- **Single-Quote ID Support** — `validateIDs` now handles `id='value'` via backreference regex `\bid=(["'])([^"']*)\1`
- **Improved Error Ranges** — Diagnostic underlines span full line (`col + 1000`, clamped by VS Code) or exact match bounds via `offsetToRange()`, replacing barely-visible 1-char squiggles
- **Validation Deduplication** — Disabled client-side on-save auto-validation; LSP server is now the sole real-time diagnostics provider, eliminating duplicate `dita` vs `dita-lsp` entries
- **Diagnostics View Dedup** — Identical diagnostics from multiple sources (e.g., `dita` and `dita-lsp`) are filtered by file/line/severity/message key
- **Stale Diagnostics Cleanup** — Client-side `dita` diagnostics from manual validation are cleared on save so they don't persist alongside fresh LSP `dita-lsp` diagnostics
- **cSpell Auto-Prompt** — Disabled by default via new `ditacraft.cspellAutoPrompt` setting; `DITA: Setup cSpell Configuration` command remains available
- **Bug Fixes** — Code action single-quote ID handling, DITA Explorer error handling, completion position clamping, XML tokenizer CRLF, `openFile` command declaration
- **Test Suite Rewrite** — Real-time validation tests updated for LSP-driven architecture; 11 new server tests for bookmap/topicref validation
- **1082 Total Tests** — Client (652) + Server (430)

### Previous Changes (v0.6.1)
- **Localization (i18n)** — All 67 diagnostic messages localized in English and French, auto-detected from VS Code display language
- **DITA 2.0 Rules** — 10 new rules (SCH-050 to SCH-059) for removed elements (`<boolean>`, `<indextermref>`, `<object>`, learning specializations) and removed attributes (`@print`, `@copy-to`, `@navtitle`, `@query`), plus `<audio>`/`<video>` accessibility rules
- **DITA Rules Engine Expansion** — Total rules increased from 18 to 43, adding nested `<xref>` detection, deprecated role values, `<abstract>` structure, `<pre>` forbidden elements, `@id` recommendations, single-paragraph body detection
- **Root Map Management** — Explicit root map selection via `DITA: Set Root Map` / `DITA: Clear Root Map` commands with status bar indicator and workspace persistence
- **RNG Validation Service** — Optional RelaxNG schema validation using `salve-annos` + `saxes` with grammar caching (up to 20 schemas) and parser pool
- **Catalog Validation Service** — DTD validation via TypesXML with OASIS XML Catalog resolution and parser pool (3 instances) for efficient reuse
- **Conref/Key Preview on Hover** — Hover over `keyref`/`conkeyref` to see resolved content inline (target file, navtitle, shortdesc, XML preview)
- **Subject Scheme Enhancements** — Hierarchy grouping in completions (e.g., `Platform > Linux > Ubuntu`), default value preselection, lazy merged scheme data
- **Key Scope Support** — Full `@keyscope` attribute handling with scope-qualified key references
- **Smart Debouncing** — Per-document cancellation with type-aware delays (300ms topics, 1000ms maps)
- **DITA Specialization** — `@class` attribute matching for accurate element identification across DITA specializations
- **3 New Settings** — `ditacraft.ditaVersion`, `ditacraft.schemaFormat`, `ditacraft.rngSchemaPath`
- **2 New Commands** — `DITA: Set Root Map`, `DITA: Clear Root Map (Auto-Discover)`
- **New Extension Logo** — Updated branding with phoenix-rising-from-book icon
- **User Guide Update** — 17 files updated + 8 new DITA topics (localization, root map, 6 glossary entries)
- **Bug Fixes** — Code action single-quote ID handling, DITA Explorer error handling, completion position clamping, XML tokenizer CRLF support, `openFile` command declaration
- **1040+ Total Tests** — Client (620) + Server (419)

### Previous Changes (v0.6.0)
- **Activity Bar Views** — Dedicated DITA Craft sidebar with DITA Explorer, Key Space, and Diagnostics views
- **DITA Explorer** — Tree showing all workspace maps with hierarchy, type icons, context menus, auto-refresh
- **Key Space View** — Defined/undefined/unused keys with usage navigation, debounced refresh
- **Diagnostics View** — Aggregated issues with group-by-file/severity, auto-refresh on diagnostics changes
- **File Decorations** — Error/warning badges on tree items from validation diagnostics
- **Shared Utilities** — Extracted `mapHierarchyParser.ts`, created `keyUsageScanner.ts`, shared `isDitaFilePath()`
- **Cross-Reference Validation** — Validates href, conref, keyref, conkeyref targets across files (6 diagnostic codes: DITA-XREF-001..003, DITA-KEY-001..003)
- **DITA Rules Engine** — 22 Schematron-equivalent rules in 4 categories (mandatory, recommendation, authoring, accessibility), filtered by DITA version
- **Profiling Validation** — Subject scheme controlled value validation (DITA-PROF-001)
- **Subject Scheme Service** — Parses subject scheme maps for controlled vocabularies with per-file caching and TTL
- **Error-Tolerant XML Tokenizer** — State-machine tokenizer (8 states, 22 token types) with error recovery for malformed XML
- **DITA Version Detection** — Auto-detects DITA version from `@DITAArchVersion` attribute or DOCTYPE declaration
- **4 New Code Actions** — Add `otherrole`, remove deprecated `<indextermref>`, convert `alt` attribute to `<alt>` element, add missing `<alt>` to `<image>`
- **5 New Settings** — `maxNumberOfProblems`, `ditaRulesEnabled`, `ditaRulesCategories`, `crossRefValidationEnabled`, `subjectSchemeValidationEnabled`
- **LSP Architecture Documentation** — Comprehensive `DITA_LSP_ARCHITECTURE.md` describing server internals, patterns, and dependency graph
- **1010+ Total Tests** — Client (620) + Server (398)

### Previous Changes (v0.5.0)
- **DITA Language Server** - Full LSP implementation with 14 language features in a dedicated process
- **IntelliSense** - Context-aware element, attribute, and value completions (364 DITA elements)
- **DITAVAL Support** - Full IntelliSense, validation, and hover for `.ditaval` files (7 elements)
- **Hover Documentation** - Element docs from DITA schema with children fallback
- **Document & Workspace Symbols** - Hierarchical outline (Ctrl+Shift+O) and cross-file search (Ctrl+T)
- **Go to Definition** - Navigate href/conref/keyref/conkeyref with server-side key space resolution
- **Find References & Rename** - Cross-file ID reference search and rename with updates
- **Formatting** - Token-based XML formatter with inline/block/preformatted handling
- **Code Actions** - 5 quick fixes: missing DOCTYPE, missing ID, missing title, empty elements, duplicate IDs
- **Linked Editing** - Simultaneous open/close XML tag name editing with depth-aware nesting
- **Folding Ranges & Document Links** - Collapsible elements/comments/CDATA and clickable references
- **Key Space Resolution Fix** - Improved root map discovery (searches all the way to workspace root)
- **cSpell Auto-Prompt** - Suggests cSpell configuration setup when extension detected
- **cSpell Setup Fix** - Fixed path resolution bug in bundled extension
- **TypeScript Project References** - Proper multi-project TypeScript setup for client + server
- **Server Test Suite** - 190 standalone Mocha tests across 10 files
- **CI Integration** - Server tests + type-checking in GitHub Actions (ci.yml + release.yml)
- **737+ Total Tests** - Client (547) + Server (190)

### Previous Changes (v0.4.2)
- **Modular Validation Engine** - Refactored to pluggable architecture with Strategy pattern
- **Rate Limiting** - DoS protection for validation (10 req/sec per file)
- **Architecture Documentation** - Comprehensive ARCHITECTURE.md with data flow diagrams
- **DITA User Guide** - Complete ~80-file documentation in DITA format
- **547+ Tests** - Expanded test suite with security and edge case coverage

---

## Milestone 1: Developer Experience & Quality (v0.3.0) ✅ COMPLETE

**Focus:** Improve code quality, test coverage, and developer experience.

### Testing & CI/CD
- [x] Add code coverage reporting with c8 (nyc doesn't work with VS Code extensions)
- [x] Add coverage threshold enforcement (gradual: 62% lines, 65% functions, 73% branches)
- [x] Add security scanning (npm audit) to CI pipeline with weekly schedule
- [x] Test DITA-OT integration (currently untested)
- [x] Test publish/preview/file creation commands
- [x] Test cSpell setup command
- [x] Add Windows and macOS to CI test matrix
- [x] Add error handling utility tests (fireAndForget, getErrorMessage, tryAsync)

### Code Quality
- [x] Remove unused `xml2js` dependency
- [x] Consolidate file reading in validator (eliminate duplicate reads)
- [x] Create utility function for safe error message extraction
- [x] Standardize async/await patterns (remove Promise chains)

### Configuration Flexibility
- [x] Make validation debounce configurable (100-2000ms)
- [x] Make key space cache TTL configurable (1-30 minutes)
- [x] Make DITA-OT process timeout configurable (5-30 minutes)
- [x] Add `ditacraft.maxLinkMatches` setting (currently hardcoded at 10,000)
- [x] Implement dynamic configuration reloading (no extension reload required)
- [x] Add centralized ConfigurationManager with change notifications
- [x] Add dynamic auto-validate toggle (effective immediately)

### Navigation Improvements
- [x] Implement precise element navigation for same-file conref (`#element`)
- [x] Add element navigation for cross-file references with fragments
- [x] Support element navigation in xref and link elements

**Good First Issues:**
- ~~Remove `xml2js` from package.json~~ (Done)
- ~~Add npm audit to CI workflow~~ (Done)
- ~~Create error message utility function~~ (Done)

---

## Milestone 2: Enhanced Preview & Build Output (v0.4.0) ✅ COMPLETE

**Focus:** Complete the preview feature and enhance build output.

### WebView Preview ✅
- [x] Implement full WebView panel for HTML5 preview
- [x] Add preview synchronization (scroll sync between source and preview)
- [x] Add preview theme support (light/dark/auto)
- [x] Add print preview mode with print button
- [x] Support custom CSS for preview styling

### Output Panel Improvements ✅
- [x] Add syntax highlighting to DITA-OT output (LogOutputChannel)
- [x] Automatic log level detection (error, warn, info, debug, trace)
- [x] Parse errors and link back to source files
- [x] Add problem matcher for DITA-OT errors in Problems panel
- [x] Build timestamps and duration display

### Test Coverage ✅
- [x] 60+ tests for DitaOtOutputChannel (log level detection, patterns)
- [x] Tests for preview configuration settings
- [x] Tests for file creation commands (validate, generate content)
- [x] Tests for preview command (validateFilePath, findMainHtmlFile)
- [x] Rate limiter integration tests
- [x] Security and edge case tests
- [x] Total: 547+ passing tests

---

## Milestone 2.1: DITA Map Visualizer (v0.4.0) ✅ COMPLETE

**Focus:** Add visual tools for DITA map navigation.

### DITA Map Visualizer ✅
- [x] Create WebView showing visual hierarchy of maps and topics
- [x] Display topic relationships and references
- [x] Add interactive navigation from visualization to source
- [x] Show validation status on nodes (missing files highlighted)
- [x] Circular reference detection and warning
- [x] Element type icons (map, chapter, appendix, part, topic, key)
- [x] Expand/collapse all controls
- [x] Real-time refresh capability

---

## Milestone 3: IntelliSense & Content Assistance (v0.5.0) ✅ COMPLETE

**Focus:** Add intelligent editing features via a DITA Language Server (LSP).

### Language Server Foundation ✅
- [x] LSP server skeleton with JSON-RPC over IPC
- [x] Client wiring and capability negotiation
- [x] Server-side key space resolution with BFS, caching (TTL + LRU), debounced invalidation

### Diagnostics ✅
- [x] XML well-formedness validation (fast-xml-parser)
- [x] DITA structure validation (DOCTYPE, root element, ID, title, empty elements)
- [x] ID validation (duplicates, format, comment exclusion)
- [x] Map and bookmap validation

### Hover Provider ✅
- [x] Display element documentation from DITA schema on hover
- [x] Show children list for elements without full docs
- [x] Hover on opening and closing tag names

### Completion Provider ✅
- [x] Context-aware element completions (children of parent element)
- [x] Attribute completions (element-specific + common attributes)
- [x] Attribute value completions (enumerations from schema)
- [x] Snippet format with tab stops and closing tags

### Code Actions (Quick Fixes) ✅
- [x] Add missing DOCTYPE declaration (auto-detects root type)
- [x] Add missing ID to root element (derived from filename)
- [x] Add missing title element
- [x] Remove empty elements
- [x] Rename duplicate IDs to make unique

### Symbol Provider ✅
- [x] Document symbols - hierarchical outline with title extraction (Ctrl+Shift+O)
- [x] Workspace symbols - cross-file search with query matching (Ctrl+T)

### Navigation ✅
- [x] Go to definition for href/conref (same-file and cross-file)
- [x] Go to definition for keyref/conkeyref (via key space resolution)
- [x] Find references for element IDs across workspace
- [x] Cross-file rename with reference updates

### Editing Features ✅
- [x] XML formatting with inline/block/preformatted element handling
- [x] Linked editing ranges (simultaneous open/close tag name editing)
- [x] Folding ranges for elements, comments, and CDATA
- [x] Document links for href/conref/keyref with key resolution

### DITAVAL Support ✅
- [x] `.ditaval` language registration and LSP integration
- [x] 7 DITAVAL elements with IntelliSense, hover, and validation
- [x] DITAVAL-specific attributes (excludes DITA common attributes)
- [x] Root element validation (`<val>` required)

### Server Test Suite ✅
- [x] 190 standalone Mocha tests across 10 files (94.3% statement coverage)
- [x] No VS Code dependency (runs via `cd server && npm test`)
- [x] Integrated into GitHub Actions CI pipeline

---

## Milestone 4: Project Management & Views (v0.6.0) ✅ COMPLETE

**Focus:** Add VS Code sidebar views for better project navigation.

### DITA Explorer View ✅
- [x] Tree view showing all DITA maps in workspace
- [x] Expandable map hierarchy showing topic references
- [x] Icons indicating topic types (map, chapter, topic, keydef, appendix, part)
- [x] Validation status badges (errors, warnings) via file decorations
- [x] Context menu actions (open, validate, publish, show map visualizer)
- [x] Auto-refresh on file changes (debounced 500ms)

### Key Space View ✅
- [x] List all defined keys with their targets
- [x] Show key usage across documents
- [x] Navigate to key definitions and usages
- [x] Highlight undefined/unused keys (three groups: defined, undefined, unused)
- [x] Auto-refresh on file changes (debounced 1000ms)

### Diagnostics View ✅
- [x] Centralized view of all DITA validation issues
- [x] Filter by severity (error, warning, info, hint)
- [x] Group by file or by issue type
- [x] Quick navigation to issue location
- [x] Auto-refresh on diagnostics changes (debounced 300ms)

### Welcome View ✅
- [x] Show getting started actions when no DITA files open
- [x] Quick links to create new topic/map/bookmap
- [x] Separate welcome content for each view

### Test Coverage ✅
- [x] 72 new client tests across 5 test files
- [x] Total: 620+ client tests, 810+ combined with server

---

## Milestone 5: Advanced Validation & DTD Support (v0.7.0) ✅ COMPLETE

**Focus:** Multi-version DTD support, workspace-level analysis, and deeper validation.

### Validation Architecture
- [x] TypesXML integration for pure TypeScript DTD validation
- [x] OASIS XML Catalog support for DITA public identifier resolution
- [x] 100% W3C XML Conformance Test Suite compliance
- [x] Three validation engines: TypesXML (default), built-in, xmllint
- [x] 13-phase LSP validation pipeline with per-phase error isolation (XML → Structure → IDs → Content Model → DTD/RNG → Cross-refs → Subject Scheme → Profiling → DITA Rules → Circular Refs → Workspace → Severity Overrides/Suppression → Custom Rules)
- [x] Validation architecture documented (`docs/VALIDATION-SPECIFICATION.md` v2.0)
- [x] Smart debouncing (300ms topics, 1000ms maps) with per-document cancellation

### Phase A — Multi-Version DTD Support
- [x] Support custom specializations (via `@class` attribute matching)
- [x] Auto-detect DITA version from content (`@DITAArchVersion` and DOCTYPE)
- [x] RNG (RelaxNG) validation service with grammar caching
- [x] Bundle DITA 1.2 DTDs — copied from `docs/dita.v1_2/dtd/`, chained via master catalog
- [x] Bundle DITA 2.0 DTDs + RNG schemas — copied from `docs/dita.v2_0/`, chained via master catalog
- [x] Master catalog with `<nextCatalog>` chaining — auto-resolves PUBLIC IDs for all DITA versions (1.2, 1.3, 2.0)
- [x] External XML catalog setting (`ditacraft.xmlCatalogPath`) — user-configurable catalog for custom DTD specializations

### Phase B — Enhanced Validation
- [x] Cross-file reference validation (href, conref, keyref, conkeyref targets — 6 diagnostic codes)
- [x] Schematron-equivalent rule engine (43 rules in 5 categories, version-filtered, including 10 DITA 2.0 rules) + custom regex rules from user JSON file
- [x] Conref/keyref target validation
- [x] Subject scheme / profiling attribute validation
- [x] Scope validation — validates `scope="local|peer|external"` consistency with href format (DITA-SCOPE-001/002/003)
- [x] Circular reference detection — DFS traversal with depth limiting detects href/conref/mapref cycles (DITA-CYCLE-001)

### Phase C — Workspace-Level Analysis
- [x] Workspace scanner utility — discovers all DITA files across workspace folders
- [x] Validate entire workspace command (`DITA: Validate Workspace`) with progress reporting
- [x] Cross-file duplicate ID detection — workspace-wide root ID uniqueness (DITA-ID-003)
- [x] Unused topic detection — finds topics not referenced by any map (DITA-ORPHAN-001)

---

## Milestone 6: MCP Server & Standalone Distribution (v0.8.0) ✅ COMPLETE

**Focus:** Expose DITA intelligence to external AI agents and enable standalone distribution.

### MCP Server
- [x] 6 MCP tools — dita_validate, dita_context_snapshot, dita_key_space, dita_map_structure, dita_resolve_reference, dita_explain_key
- [x] 3 MCP resources — workspace/maps, workspace/diagnostics, workspace/keys
- [x] stdio transport via @modelcontextprotocol/sdk
- [x] Zod-validated input schemas
- [x] Direct import of server/src/ modules (no LSP IPC, no VS Code)
- [x] Workspace path isolation (traversal, URL, UNC, null byte rejection)
- [x] DiagnosticsStore for in-memory diagnostic aggregation
- [x] opencode / Claude Desktop / Cursor / Continue integration examples
- [x] 67 MCP tests (26 unit + 30 tool integration + 11 smoke)

### Standalone LSP Server
- [x] Distributable bundle (dist/lsp-server.js, 2.0 MB)
- [x] --stdio flag for headless LSP transport
- [x] DITACRAFT_EXTENSION_ROOT env var for DTD discovery
- [x] npm run build-standalone command
- [x] LSP smoke test via stdio

### Refactoring Tools (shipped in v0.9.0) — see [docs/V0.9-IMPLEMENTATION-PLAN.md](docs/V0.9-IMPLEMENTATION-PLAN.md)
- [x] Rename key across all usages (§3.1)
- [x] Rename element ID with reference updates (pre-existing baseline feature, verified still in place)
- [x] Move topic with reference updates (§4.4)
- [x] Extract topic from section (§5.4)
- [x] Inline conref (replace reference with content) — §6.1

### Templates & Scaffolding
- [x] Custom topic templates (§4.1)
- [x] Project initialization wizard (§4.2)
- [ ] Map scaffolding from outline
- [ ] Import from Markdown/HTML — Backlog, needs a design spike

### Productivity Features
- [x] Multi-file find and replace (DITA-aware) (§5.1)
- [x] Batch insert/update metadata (§5.2)
- [x] Table editor (visual table manipulation) — v0.9.0 delivered a scoped-down **insertion wizard** (§4.3: prompts for rows/columns/type, inserts a correctly-structured skeleton); the full visual table editor ships with the visual editor (Milestone 8: rows, columns, merge/split on the CALS grid, column widths dragged on the page)
- [x] Image insertion with automatic figure wrapper (§3.3)

**Good First Issues:**
- Add custom template support for new topics
- Create simple table insertion command

---

## Milestone 7: Publishing Enhancements (v0.9.0) — Publishing Profiles & DITAVAL Integration ✅ COMPLETE

**Focus:** Enhance publishing capabilities and workflow. See
[docs/V0.9-IMPLEMENTATION-PLAN.md](docs/V0.9-IMPLEMENTATION-PLAN.md) for the
detailed design/status of every shipped item below — Build System
Integration and Output Formats were never part of that plan's actual v0.9.0
scope (see its §7) and remain open for a future milestone.

### Publishing Profiles ✅
- [x] Save and reuse publishing configurations (§3.2)
- [x] Profile management UI — `DITA: Manage Publishing Profiles`, a QuickPick-driven add/edit/delete flow rather than a WebView (§3.2)
- [x] Quick switch between profiles (§3.2)
- [x] Share profiles via settings (`ditacraft.publishingProfiles` in `.vscode/settings.json`) (§3.2)

### DITAVAL Integration ✅
- [x] DITAVAL IntelliSense, validation, and hover (completed in v0.5.0)
- [x] Visual condition editor (§5.3)
- [x] Preview with conditions applied (§4.5 Piece 1)
- [x] Condition highlighting in editor (§4.5 Piece 2)

### Build System Integration (not scoped into v0.9.0 — open for a future milestone)
- [ ] VS Code task definitions for DITA workflows
- [x] Watch mode for continuous publishing — §6.2 (watch + rerun the full publish only, not true incremental — see below)
- [ ] Incremental publishing (only changed files) — DITA-OT has no incremental build mode; would need DITA Craft-side dependency-graph tracking, a meaningfully larger project — see Backlog in the v0.9.0 plan
- [x] DITA-OT plugin management: list, install from the registry, uninstall (v0.12.0)

### Output Formats (not scoped into v0.9.0 — open for a future milestone)
- [ ] Markdown output support
- [ ] Custom transformation configurations
- [ ] Post-processing hooks
- [ ] Output comparison (diff between versions)

**Good First Issues:**
- ~~Add DITAVAL syntax highlighting~~ (Done in v0.5.0)
- Create publishing profile save/load

---

## Milestone 8: Visual Preview & Visual Editor (v0.10.0) ✅ COMPLETE

**Focus:** see and edit DITA on a page that looks like the output, without giving up clean XML. Design and decisions: `DITACRAFT_VISUAL_PREVIEW_SPEC.md` (Draft 2.19, with implementation notes per item).

### Phase 0–1: Visual Preview ✅
- [x] Format-preserving XML tree (CST) with a round-trip gate over every DITA file of the repository
- [x] Grammar compiler: DTD shells → grammar JSON (DITA 1.2/1.3/2.0, OASIS catalogs, `ditacraft.xmlCatalogPath`)
- [x] Renderer with the DITA-OT HTML5 class contract (custom CSS keeps working)
- [x] References resolved: keys, conref/conkeyref (ranges, nested, chained), link titles, glossary terms, coderef, mathmlref/svgref, keyed images
- [x] DITAVAL filtering and flags; problems on the page; exact scroll sync both ways; Show markup; themes; lock to a topic
- [x] Hardened: MathML/SVG allowlist sanitizer, bounded entity expansion, strict CSP, Restricted Mode

### Phase 2: Visual Editor ✅
- [x] Custom editor `ditacraft.visualEditor` (alternative to the text editor), Open in Visual Editor / Open Source at the other's cursor
- [x] Lossless writer: one minimal text edit per change, unchanged XML byte for byte (fuzzed over the corpus)
- [x] DTD-aware schema: styles, Insert menu, phrases and Enter follow the document type (mixed-content child sets)
- [x] Right-click menu (common elements first, others by domain; select, move, remove tags, delete), full keyboard support
- [x] Tables on the CALS grid (rows, columns, merge/split, header row), column widths dragged on the page
- [x] Reused content shown in its box, Open source, Replace with copy (DITA conref attribute rules, references rebased)
- [x] Keys' texts, link targets' titles and keyed images resolved on the page
- [x] Images: insert (inline, own line, figure), paste, drop, replace, alt text, resize by dragging
- [x] Links: target picker (`Ctrl+K`), change, open, remove
- [x] Problems on the page; quick fixes (`Ctrl+.`) made on the page and undoable there
- [x] Cursor and scroll sync with a text editor beside
- [x] Properties view (attributes from the DTD; visual and text editor)

### Phase 3: Maps in the visual editor ✅
- [x] M1 — maps and bookmaps open in the visual editor: one row per reference with its target's title (resolved by the host), kind and keys; fold/unfold; select a row (Properties); open its target (double-click, Ctrl+click, Enter, Open target); row keyboard; problems on rows; insert, move and delete rows
- [x] M2 — editing rows: Add reference and Change target from the link picker (map mode), labels edited on the row (navtitle, locktitle), Tab/Shift+Tab and dragging where the DTD allows (moved XML re-indented)
- [x] M3 — relationship tables: shown as tables (column types, references in cells); rows and columns inserted, moved and deleted as a grid; cells selected and navigated with the keyboard; references added or dragged into cells
- [x] M4 — map context: a topic shown in a place of a map (first found, chosen, or opened from a row) — its keys in that map and key scope, the language and filtering its map gives it, on the status line

### Phase 3: Candidates (not scheduled)
- [ ] RelaxNG grammars in the visual editor and preview
- [ ] Oxygen-compatible comments and tracked changes (processing instructions)
- [ ] Rendered Git compare of two versions of a topic
- [ ] MathML editing

---

## Long-term Vision (v1.0.0+)

### AI-Powered Features
- [ ] AI-assisted content suggestions
- [ ] Automatic metadata generation
- [ ] Content quality scoring
- [ ] Translation assistance

### Performance
- [ ] Large workspace optimization (10,000+ files)
- [ ] Streaming validation for large documents
- [ ] Background indexing
- [ ] Memory usage optimization

### Ecosystem
- [ ] Plugin/extension API for custom features
- [ ] Theme marketplace for preview styles
- [ ] Community snippet library
- [ ] Integration with documentation platforms

---

## Contributing

We welcome contributions! Here's how to get started:

### Finding Work

1. **Good First Issues**: Look for issues labeled `good first issue`
2. **Help Wanted**: Check issues labeled `help wanted`
3. **Roadmap Items**: Pick unchecked items from milestones above
4. **Bug Fixes**: Check the [issues page](https://github.com/jyjeanne/ditacraft/issues)

### Contribution Guidelines

1. **Discuss First**: For large features, open an issue to discuss before implementing
2. **Follow Patterns**: Match existing code style and patterns
3. **Add Tests**: All new features should include tests
4. **Update Docs**: Update README/CHANGELOG as needed
5. **One PR Per Feature**: Keep pull requests focused

### Development Setup

```bash
git clone https://github.com/jyjeanne/ditacraft.git
cd ditacraft
npm install
npm run compile
# Press F5 in VS Code to run extension in debug mode
```

### Areas Needing Help

| Area | Difficulty | Skills Needed |
|------|------------|---------------|
| Test Coverage | Easy-Medium | TypeScript, Mocha |
| Documentation | Easy | Markdown, DITA knowledge |
| WebView Preview | Medium | TypeScript, HTML/CSS |
| IntelliSense Providers | Medium-Hard | VS Code API |
| DITAVAL Editor | Medium | VS Code WebView API |
| DTD Support | Hard | XML, DTD, DITA specifications |

---

## Feedback

Have ideas for features not listed here? We'd love to hear from you!

- **Feature Requests**: [Open an issue](https://github.com/jyjeanne/ditacraft/issues/new)
- **Discussions**: [GitHub Discussions](https://github.com/jyjeanne/ditacraft/discussions)
- **Questions**: Tag issues with `question` label

---

## Version History

| Version | Focus | Status |
|---------|-------|--------|
| v0.1.x | Initial release, basic features | Released |
| v0.2.x | Key space, navigation, security, CI security audit | Released |
| v0.3.0 | Developer experience & quality | Released |
| v0.4.0 | Preview, build output & Map Visualizer | Released |
| v0.4.1 | TypesXML DTD Validation | Released |
| v0.4.2 | Architecture, Rate Limiting, 547+ Tests | Released |
| v0.5.0 | LSP with 14 features, DITAVAL, 737+ Tests | Released |
| v0.6.0 | Activity bar views, advanced LSP, 1010+ Tests | Released |
| v0.6.1 | i18n, DITA 2.0 rules, root map, RNG/catalog, 1040+ Tests | Released |
| v0.6.2 | Bookmap/topicref validation, error ranges, dedup, 1082 Tests | Released |
| v0.7.0 | Multi-version DTD (1.2/1.3/2.0), scope/cycle validation, workspace analysis, glossref, 1087+ Tests | Released |
| v0.7.1 | Guide validation, error catalog, ValidationPipeline, bug fixes, 1242+ Tests | Released |
| v0.7.2 | Severity overrides, custom rules, architecture improvements, 1375+ Tests | Released |
| v0.7.3 | Key space algorithm completion (all 7 gaps), pipeline budget/ReDoS, TS 6.0, TypesXML 2.0, 1537+ Tests | Released |
| v0.7.4 | AI integration (Phases 1-3): LLM router, circuit breaker, @ditacraft chat, F2/F3/F4 AI features, 1537+ Tests | Released |
| v0.8.0 | MCP server (6 tools, 3 resources), standalone LSP distribution, 1591+ Tests | Released |
| v0.8.1 | Preview auto-refresh fix, build/dependency tooling fixes | Released |
| v0.8.2 | Security hardening, key space/validation race fixes, knowledge graph, 1770+ Tests | Released |
| v0.9.0 | Refactoring tools, templates & scaffolding, productivity & publishing enhancements, 2183+ Tests | Released |
| v0.9.1 | Maintenance release | Released |
| v0.10.0 | Visual preview, visual editor (topics and maps), Properties view, DITA Craft name, 2,900+ Tests | Released |
| v0.10.1 | Maintenance release: root map discovery keeps the map that references the topic | Released |
| v0.10.2 | Maintenance release: explicit root map, topics in no map, web address and keytext keys, examples in text, same-topic links | Released |
| v0.10.3 | Maintenance release: DITA-OT parity checks on every platform | Released |
| v0.10.4 | Maintenance release: subject scheme maps without a DOCTYPE, no known vulnerability in the dependencies | Released |
| v0.11.0 | DITA 1.3 conformance: key scopes, reference severities and content references as the standard and DITA-OT 4.3.5, conformance test book and statement | Released |
| v0.12.0 | DITA-OT from VS Code: install DITA-OT, list, install and uninstall plugins; DITA-OT from deep folders on Windows | Released |
| v0.12.1 | Maintenance release: dependency updates, type checking on TypeScript 7 | **Current** |

---

*Last updated: December 2026 (v0.12.1: maintenance release)*
