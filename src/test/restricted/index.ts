import * as path from 'path';
import Mocha from 'mocha';

/** Not named `*.test.ts`: the main runner must not pick it up (its window is trusted). */
export function run(): Promise<void> {
    const mocha = new Mocha({ ui: 'tdd', color: true, timeout: 30000 });
    mocha.addFile(path.resolve(__dirname, 'restrictedMode.js'));
    return new Promise((resolve, reject) => {
        mocha.run((failures) => failures > 0 ? reject(new Error(`${failures} tests failed.`)) : resolve());
    });
}
