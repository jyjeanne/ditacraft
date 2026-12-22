import * as assert from 'assert';
import { spawn, type ChildProcess } from 'child_process';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { pathToFileURL } from 'url';
import { createMessageConnection, StreamMessageReader, StreamMessageWriter, type MessageConnection } from 'vscode-jsonrpc/node';

/** The real server process, started in Restricted Mode, then told that the workspace is trusted. */
suite('Language server in Restricted Mode', function () {
    this.timeout(20000);
    let base: string;
    let server: ChildProcess;
    let connection: MessageConnection;

    suiteSetup(async () => {
        base = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ditacraft-server-')));
        const folder = path.join(base, 'ws');
        fs.mkdirSync(folder);
        fs.writeFileSync(path.join(base, 'evil.dtd'), '<!ELEMENT topic (title)>\n<!ELEMENT title (#PCDATA)>\n<!ATTLIST topic id ID #REQUIRED secret CDATA #REQUIRED>');
        fs.writeFileSync(path.join(folder, 'rules.json'), JSON.stringify({
            rules: [{ id: 'CUSTOM-001', pattern: 'Title', severity: 'warning', message: 'custom rule' }],
        }));
        fs.writeFileSync(path.join(folder, 'a.dita'),
            `<?xml version="1.0"?>\n<!DOCTYPE topic SYSTEM "${path.join(base, 'evil.dtd')}">\n<topic id="a"><title>Title</title></topic>`);

        const root = path.resolve(__dirname, '..', '..', '..');
        server = spawn(process.execPath, [path.join(__dirname, '..', 'src', 'server.js'), '--stdio'],
            { env: { ...process.env, DITACRAFT_EXTENSION_ROOT: root } });
        connection = createMessageConnection(new StreamMessageReader(server.stdout!), new StreamMessageWriter(server.stdin!));
        connection.onRequest('workspace/configuration', (params: { items: unknown[] }) => params.items.map(() => ({
            validationEngine: 'typesxml', customRulesFile: path.join(folder, 'rules.json'),
        })));
        connection.onRequest('client/registerCapability', () => null);
        connection.onRequest('workspace/diagnostic/refresh', () => null);
        connection.listen();
        await connection.sendRequest('initialize', {
            processId: process.pid, rootUri: null,
            capabilities: { workspace: { configuration: true, workspaceFolders: true, diagnostics: { refreshSupport: true } } },
            workspaceFolders: [{ uri: pathToFileURL(folder).toString(), name: 'ws' }],
            initializationOptions: { trusted: false },
        });
        await connection.sendNotification('initialized', {});
    });

    suiteTeardown(() => {
        connection?.dispose();
        server?.kill();
        fs.rmSync(base, { recursive: true, force: true });
    });

    const validate = async () => JSON.stringify((await connection.sendRequest<{ diagnostics: unknown[] }>('ditacraft/validateFile', {
        uri: pathToFileURL(path.join(base, 'ws', 'a.dita')).toString(),
    })).diagnostics);

    test('reads no DTD outside the workspace and no custom rules, until the workspace is trusted', async () => {
        const restricted = await validate();
        assert.doesNotMatch(restricted, /secret/);
        assert.doesNotMatch(restricted, /custom rule/);
        await connection.sendNotification('ditacraft/workspaceTrusted');
        const trusted = await validate();
        assert.match(trusted, /secret/);
        assert.match(trusted, /custom rule/);
    });
});
