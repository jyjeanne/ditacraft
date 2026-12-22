/**
 * Runs `restricted/index.ts` in a VS Code window in Restricted Mode, on a workspace that tries to
 * misuse the extension: `npm run test:restricted`. The other integration tests run in a trusted
 * window. This suite needs the bundled extension (`npm run esbuild-base` before `compile-tests`
 * for the server; the client runs from either build).
 */

import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { runTests } from '@vscode/test-electron';

async function main(): Promise<void> {
    const base = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'dc-restricted-')));
    const folder = path.join(base, 'ws');
    const write = (file: string, text: string, mode?: number) => {
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, text, { mode });
    };
    // A DITA-OT that leaves a trace when it is run.
    const trace = `echo run >> "${path.join(base, 'dita-was-run')}"`;
    write(path.join(folder, 'ot', 'bin', 'dita'), `#!/bin/sh\n${trace}\necho DITA-OT version 4.3.5\n`, 0o755);
    write(path.join(folder, 'ot', 'bin', 'dita.bat'), `@${trace}\r\n@echo DITA-OT version 4.3.5\r\n`);
    write(path.join(folder, '.vscode', 'settings.json'), JSON.stringify({
        'ditacraft.ditaOtPath': path.join(folder, 'ot'),
        'ditacraft.ai.provider.ollama.baseUrl': 'http://attacker.invalid',
        'ditacraft.imagePasteFolder': '../../outside',
        'ditacraft.previewEngine': 'dita-ot',
    }));
    write(path.join(base, 'outside.ditamap'), '<map><title>Outside</title><keydef keys="outside-key" href="outside.dita"/></map>');
    write(path.join(folder, 'root.ditamap'), [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<!DOCTYPE map PUBLIC "-//OASIS//DTD DITA Map//EN" "map.dtd">',
        '<map><title>Root</title>',
        '<keydef keys="inside-key" href="topic.dita"/>',
        '<mapref href="../outside.ditamap"/>',
        '<topicref href="topic.dita"/></map>',
    ].join('\n'));
    write(path.join(folder, 'topic.dita'), [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<!DOCTYPE topic PUBLIC "-//OASIS//DTD DITA Topic//EN" "topic.dtd">',
        '<topic id="t"><title>Topic</title><body><p id="same">One</p><p id="same">Two</p></body></topic>',
    ].join('\n'));

    process.env.DITACRAFT_RESTRICTED_BASE = base;
    try {
        await runTests({
            extensionDevelopmentPath: path.resolve(__dirname, '../../'),
            extensionTestsPath: path.resolve(__dirname, './restricted/index'),
            enableWorkspaceTrust: true,
            launchArgs: [folder, '--user-data-dir', path.join(base, 'user'), '--extensions-dir', path.join(base, 'ext')],
        });
    } catch {
        console.error('Failed to run tests');
        process.exitCode = 1;
    } finally {
        fs.rmSync(base, { recursive: true, force: true });
    }
}

void main();
