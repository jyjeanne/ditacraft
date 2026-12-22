/**
 * File access of the language server in Restricted Mode (an untrusted workspace).
 *
 * The paths the server reads come from documents: `href`, `conref`, key definitions, and also the
 * SYSTEM identifiers and external entities that the DTD parser follows on its own. In an untrusted
 * workspace such a path must not lead outside the workspace folders — on Windows, looking up
 * `\\server\share\x` is enough to send the user's credentials to that server.
 *
 * One guard on Node's `fs` covers every read, the libraries' included, so that a new feature cannot
 * forget the check. Outside the allowed folders a path is answered as a missing file, without
 * touching it. This module must be imported before the modules that use `fs` (first in server.ts).
 * The guard does nothing until `restrictFileAccess` is called.
 */

// The module object itself, whose functions are replaced (`import *` gives a copy).
// eslint-disable-next-line @typescript-eslint/no-require-imports
import fs = require('fs');
import * as path from 'path';
import { fileURLToPath } from 'url';

/** The original, for the guard's own look-ups. */
const realpathSync = fs.realpathSync;

/** Allowed folders with their canonical paths; undefined: no restriction. */
let allowed: { lexical: string; real: string }[] | undefined;

function canonical(file: string): string {
    // A missing file: its closest existing folder decides.
    let current = path.resolve(file);
    const rest: string[] = [];
    for (;;) {
        try {
            return path.join(realpathSync(current), ...rest);
        } catch {
            const parent = path.dirname(current);
            if (parent === current) {
                return path.resolve(file);
            }
            rest.unshift(path.basename(current));
            current = parent;
        }
    }
}

function isInside(child: string, parent: string): boolean {
    const relative = path.relative(parent, child);
    return relative === '' || (relative !== '..' && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative));
}

/** Allow file access only in `folders` (and the folders under them); undefined lifts the restriction. */
export function restrictFileAccess(folders: readonly string[] | undefined): void {
    allowed = folders?.map(folder => ({ lexical: path.resolve(folder), real: canonical(folder) }));
}

export function isFileAccessRestricted(): boolean {
    return allowed !== undefined;
}

/** Whether the server may access `file`. Symbolic links count as what they point to. */
export function isFileAccessAllowed(file: string): boolean {
    if (!allowed) {
        return true;
    }
    const resolved = path.resolve(file);
    // The path as written first: one that is outside is never looked up.
    if (!allowed.some(folder => isInside(resolved, folder.lexical) || isInside(resolved, folder.real))) {
        return false;
    }
    const real = canonical(resolved);
    return allowed.some(folder => isInside(real, folder.real));
}

/** The error for a refused path argument, undefined when it is allowed (or is a file descriptor). */
function refusal(target: unknown, syscall: string): NodeJS.ErrnoException | undefined {
    if (!allowed) {
        return undefined;
    }
    let file: string;
    if (typeof target === 'string') {
        file = target;
    } else if (Buffer.isBuffer(target)) {
        file = target.toString();
    } else if (target instanceof URL) {
        try {
            file = fileURLToPath(target);
        } catch {
            return undefined; // fs reports it
        }
    } else {
        return undefined;
    }
    if (isFileAccessAllowed(file)) {
        return undefined;
    }
    return Object.assign(new Error(`ENOENT: not read in Restricted Mode, ${syscall} '${file}'`), {
        code: 'ENOENT', syscall, path: file,
    });
}

type AnyFunction = (this: unknown, ...args: unknown[]) => unknown;

function replace(target: object, name: string, wrap: (original: AnyFunction) => AnyFunction): void {
    const functions = target as Record<string, AnyFunction>;
    const original = functions[name];
    // Keep what hangs on the function (`realpathSync.native`, `util.promisify.custom`).
    functions[name] = Object.defineProperties(wrap(original), Object.getOwnPropertyDescriptors(original)) as AnyFunction;
}

for (const name of ['readFileSync', 'openSync', 'readdirSync', 'opendirSync', 'accessSync', 'statSync', 'lstatSync', 'realpathSync', 'createReadStream']) {
    replace(fs, name, original => function (this: unknown, ...args) {
        const error = refusal(args[0], name);
        if (error) {
            if ((args[1] as { throwIfNoEntry?: boolean } | undefined)?.throwIfNoEntry === false) {
                return undefined;
            }
            throw error;
        }
        return original.apply(this, args);
    });
}
replace(fs, 'existsSync', original => function (this: unknown, ...args) {
    return refusal(args[0], 'exists') ? false : original.apply(this, args);
});
for (const name of ['readFile', 'open', 'readdir', 'opendir', 'access', 'stat', 'lstat', 'realpath']) {
    replace(fs, name, original => function (this: unknown, ...args) {
        const error = refusal(args[0], name);
        const callback = args[args.length - 1];
        if (error && typeof callback === 'function') {
            process.nextTick(callback as (e: Error) => void, error);
            return undefined;
        }
        return original.apply(this, args);
    });
    replace(fs.promises, name, original => function (this: unknown, ...args) {
        const error = refusal(args[0], name);
        return error ? Promise.reject(error) : original.apply(this, args);
    });
}
