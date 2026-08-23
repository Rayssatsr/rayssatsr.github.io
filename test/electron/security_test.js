import assert from "node:assert";
import { readFile } from "node:fs/promises";

const main = await readFile("electron/main.js", "utf8");
const pkg = JSON.parse(await readFile("package.json", "utf8"));

assert.match(main, /nodeIntegration:\s*false/);
assert.match(main, /contextIsolation:\s*true/);
assert.match(main, /sandbox:\s*true/);
assert.match(main, /webSecurity:\s*true/);
assert.match(main, /allowRunningInsecureContent:\s*false/);
assert.match(main, /webviewTag:\s*false/);
assert.match(main, /setWindowOpenHandler/);
assert.match(main, /will-navigate/);

assert.strictEqual(pkg.main, "electron/main.js");
assert.ok(pkg.devDependencies.electron);
assert.ok(pkg.devDependencies["electron-builder"]);
assert.ok(pkg.build.files.includes("_site/**"));

console.log("electron_security_test ok");
