import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

const [robots, sitemap, html, webmcp] = await Promise.all(
  ["robots.txt", "sitemap.xml", "index.html", "webmcp.js"].map((file) => readFile(`out/${file}`, "utf8")),
);
assert.match(robots, /Allow: \/\s/);
assert.match(robots, /Content-Signal: search=yes, ai-train=no/);
assert.match(robots, /Sitemap: https:\/\/crxsolution\.com\/sitemap\.xml/);
assert.match(sitemap, /<loc>https:\/\/crxsolution\.com\/<\/loc>/);
assert.match(sitemap, /<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/);
assert.match(html, /rel="canonical" href="https:\/\/crxsolution\.com\/"/);
assert.match(html, /href="mailto:info@crxsolution\.com"/);
assert.match(html, /href="\/about\/"/);
assert.doesNotMatch(html, /name="robots" content="noindex/);
let tool;
vm.runInNewContext(webmcp, { document: { modelContext: { registerTool(value) { tool = value; } } }, Promise });
assert.equal(tool.name, "get_crx_services");
assert.match((await tool.execute({})).content[0].text, /web design and development/i);
vm.runInNewContext(webmcp, { document: {} });
console.log("Production discovery files and read-only WebMCP registration passed.");
