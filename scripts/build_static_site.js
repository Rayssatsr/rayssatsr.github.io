import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";

const siteDir = "_site";

const copyIntoSite = async (source, target) => {
  await cp(source, join(siteDir, target), { recursive: true });
};

const build = async () => {
  await rm(siteDir, { recursive: true, force: true });
  await mkdir(siteDir, { recursive: true });

  const html = await readFile("priv/static/index.html", "utf8");
  await writeFile(join(siteDir, "index.html"), html);
  await copyIntoSite("assets/css/style.css", "style.css");
  await copyIntoSite("assets/js/script.js", "script.js");
};

await build();
