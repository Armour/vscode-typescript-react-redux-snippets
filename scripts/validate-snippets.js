"use strict";

const assert = require("assert");
const fs = require("fs");
const path = require("path");

const pkgPath = path.resolve(__dirname, "../package.json");
const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));

assert.ok(Array.isArray(pkg.contributes?.snippets) && pkg.contributes.snippets.length > 0, "Missing snippet contributions");

const seenFiles = new Set();
let totalSnippets = 0;

for (const entry of pkg.contributes.snippets) {
  const snippetPath = path.resolve(__dirname, "..", entry.path);
  assert.ok(fs.existsSync(snippetPath), `Snippet file not found: ${entry.path}`);
  if (seenFiles.has(snippetPath)) continue;
  seenFiles.add(snippetPath);

  const raw = fs.readFileSync(snippetPath, "utf8");
  const data = JSON.parse(raw);
  const prefixes = new Set();

  for (const [name, def] of Object.entries(data)) {
    assert.ok(typeof def.prefix === "string" && def.prefix.trim().length > 0, `Invalid prefix in "${name}"`);
    assert.ok(!prefixes.has(def.prefix), `Duplicate prefix "${def.prefix}" in "${name}"`);
    prefixes.add(def.prefix);

    const validBody =
      (typeof def.body === "string" && def.body.length > 0) ||
      (Array.isArray(def.body) && def.body.length > 0 && def.body.every((l) => typeof l === "string"));
    assert.ok(validBody, `Invalid body in "${name}"`);
    assert.ok(typeof def.description === "string" && def.description.trim().length > 0, `Missing description in "${name}"`);
    totalSnippets++;
  }
}

console.log(`Validated ${totalSnippets} snippets across ${seenFiles.size} file(s) with 0 errors!`);
