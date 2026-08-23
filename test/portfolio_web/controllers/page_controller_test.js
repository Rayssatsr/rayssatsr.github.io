import assert from "node:assert";
import { readFile } from "node:fs/promises";
import { home, health } from "../../../lib/portfolio_web/controllers/page_controller.js";

const [sourceHtml, builtHtml, sourceCss, builtCss, sourceJs, builtJs] = await Promise.all([
  readFile("priv/static/index.html", "utf8"),
  readFile("_site/index.html", "utf8"),
  readFile("assets/css/style.css", "utf8"),
  readFile("_site/style.css", "utf8"),
  readFile("assets/js/script.js", "utf8"),
  readFile("_site/script.js", "utf8")
]);

assert.strictEqual(home().frozen, true);
assert.deepStrictEqual(home().assets, ["style.css", "script.js"]);
assert.deepStrictEqual(health(), { status: "ok" });
assert.strictEqual(builtHtml, sourceHtml);
assert.strictEqual(builtCss, sourceCss);
assert.strictEqual(builtJs, sourceJs);

console.log("page_controller_test ok");
