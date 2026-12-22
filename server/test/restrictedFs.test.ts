import '../src/utils/restrictedFs';
import * as assert from 'assert';
import * as fs from 'fs';
import * as fsp from 'fs/promises';
import * as os from 'os';
import * as path from 'path';
import { CatalogValidationService } from '../src/services/catalogValidationService';
import { getDocumentSettings, updateGlobalSettings } from '../src/settings';
import { isFileAccessAllowed, isFileAccessRestricted, restrictFileAccess } from '../src/utils/restrictedFs';

suite('Restricted Mode file access', () => {
    let base: string;
    let inside: string;
    let outside: string;

    suiteSetup(() => {
        base = fs.mkdtempSync(path.join(os.tmpdir(), 'ditacraft-restricted-'));
        inside = path.join(base, 'ws');
        outside = path.join(base, 'ws-other'); // same prefix as the workspace
        fs.mkdirSync(inside);
        fs.mkdirSync(outside);
        fs.writeFileSync(path.join(inside, 'a.dita'), 'inside');
        fs.writeFileSync(path.join(outside, 'b.dita'), 'outside');
    });
    setup(() => restrictFileAccess([inside]));
    teardown(() => restrictFileAccess(undefined));
    suiteTeardown(() => fs.rmSync(base, { recursive: true, force: true }));

    test('files in the workspace are read', async () => {
        const file = path.join(inside, 'a.dita');
        assert.strictEqual(fs.readFileSync(file, 'utf8'), 'inside');
        assert.strictEqual(await fsp.readFile(file, 'utf8'), 'inside');
        assert.ok(fs.existsSync(file));
        assert.deepStrictEqual(fs.readdirSync(inside).includes('a.dita'), true);
    });

    test('a file outside is missing, for every way to read it', async () => {
        const file = path.join(outside, 'b.dita');
        const missing = { code: 'ENOENT' };
        assert.strictEqual(fs.existsSync(file), false);
        assert.strictEqual(fs.statSync(file, { throwIfNoEntry: false }), undefined);
        for (const read of [
            () => fs.readFileSync(file), () => fs.openSync(file, 'r'), () => fs.statSync(file), () => fs.accessSync(file),
            () => fs.readdirSync(outside), () => fs.readFileSync(Buffer.from(file)), () => fs.createReadStream(file),
        ]) {
            assert.throws(read, missing);
        }
        for (const read of [() => fsp.readFile(file), () => fsp.access(file), () => fsp.stat(file), () => fsp.readdir(outside), () => fsp.open(file)]) {
            await assert.rejects(read, missing);
        }
        const error = await new Promise<NodeJS.ErrnoException | null>(resolve => fs.readFile(file, e => resolve(e)));
        assert.strictEqual(error?.code, 'ENOENT');
    });

    test('".." and symbolic links do not lead outside', function () {
        assert.strictEqual(isFileAccessAllowed(path.join(inside, '..', 'ws-other', 'b.dita')), false);
        const link = path.join(inside, 'link');
        try {
            fs.symlinkSync(outside, link, 'junction');
        } catch {
            this.skip();
        }
        assert.strictEqual(fs.existsSync(path.join(link, 'b.dita')), false);
        assert.throws(() => fs.readFileSync(path.join(link, 'b.dita')), { code: 'ENOENT' });
        assert.strictEqual(isFileAccessAllowed(path.join(link, 'not-there.dita')), false);
    });

    test('a missing file in the workspace is reported by fs itself', () => {
        assert.strictEqual(isFileAccessAllowed(path.join(inside, 'x', 'missing.dita')), true);
        assert.throws(() => fs.readFileSync(path.join(inside, 'missing.dita')), { code: 'ENOENT' });
    });

    test('the DTD parser does not read a DTD outside the workspace', () => {
        const dtd = path.join(outside, 'evil.dtd');
        fs.writeFileSync(dtd, '<!ELEMENT topic (#PCDATA)>\n<!ATTLIST topic secret CDATA #REQUIRED>');
        const root = path.resolve(__dirname, '..', '..', '..');
        const xml = `<?xml version="1.0"?>\n<!DOCTYPE topic SYSTEM "${dtd}">\n<topic>x</topic>`;
        const messages = () => {
            const service = new CatalogValidationService();
            service.initialize(root);
            assert.ok(service.isAvailable, service.error ?? '');
            return JSON.stringify(service.validate(xml));
        };
        restrictFileAccess(undefined);
        assert.match(messages(), /secret/, 'control: the DTD is read without the restriction');
        restrictFileAccess([inside, root]);
        assert.doesNotMatch(messages(), /secret/);
    });

    test('the catalog, schema and rules settings are off until the restriction is lifted', async () => {
        const paths = { xmlCatalogPath: '/c.xml', rngSchemaPath: '/rng', customRulesFile: '/r.json' };
        updateGlobalSettings(paths);
        try {
            const restricted = await getDocumentSettings('');
            assert.deepStrictEqual([restricted.xmlCatalogPath, restricted.rngSchemaPath, restricted.customRulesFile], ['', '', '']);
            restrictFileAccess(undefined);
            assert.strictEqual(isFileAccessRestricted(), false);
            const trusted = await getDocumentSettings('');
            assert.deepStrictEqual([trusted.xmlCatalogPath, trusted.rngSchemaPath, trusted.customRulesFile], ['/c.xml', '/rng', '/r.json']);
        } finally {
            updateGlobalSettings({});
        }
    });
});
