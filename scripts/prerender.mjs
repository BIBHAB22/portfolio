// Writes the rendered React markup into dist/index.html so the page has its
// full content before (or without) JavaScript.
import { readFile, rm, writeFile } from "node:fs/promises";

const { render } = await import("../dist-ssr/entry-server.js");
const file = new URL("../dist/index.html", import.meta.url);
const marker = "<!--app-html-->";

const template = await readFile(file, "utf8");
if (!template.includes(marker)) throw new Error(`Missing ${marker} in index.html`);

await writeFile(file, template.replace(marker, () => render()));
await rm(new URL("../dist-ssr", import.meta.url), { recursive: true });
console.log("Pre-rendered dist/index.html");
