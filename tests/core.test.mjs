import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, mkdtempSync, mkdirSync, rmSync, writeFileSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createProfileContext, scanRepository } from "../dist/scanner.js";
import { buildAiPrompt, renderStarter } from "../dist/prompts.js";
import { templates, templatesFor, getTemplateSource } from "../dist/templates.js";

test("repository scanner extracts package metadata and scripts", () => {
  const dir = mkdtempSync(join(tmpdir(), "readmeforge-"));
  try {
    writeFileSync(join(dir, "package.json"), JSON.stringify({
      name: "sample-project", version: "1.2.3", description: "A sample project",
      license: "MIT", scripts: { test: "node --test" }
    }));
    mkdirSync(join(dir, "src"));
    const context = scanRepository(dir);
    assert.equal(context.projectName, "sample-project");
    assert.equal(context.description, "A sample project");
    assert.equal(context.version, "1.2.3");
    assert.equal(context.scripts.test, "node --test");
    assert.ok(context.files.includes("src"));
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test("profile context accepts a GitHub URL and rejects invalid input", () => {
  const context = createProfileContext("https://github.com/octocat/");
  assert.equal(context.username, "octocat");
  assert.equal(context.profileUrl, "https://github.com/octocat");
  assert.throws(() => createProfileContext("not a username!"));
});

test("catalogue contains exactly 100 templates split evenly by target", () => {
  assert.equal(templates.length, 100);
  assert.equal(templatesFor("repository").length, 50);
  assert.equal(templatesFor("profile").length, 50);
  assert.equal(new Set(templates.map((item) => item.id)).size, 100);
});

test("every catalogue entry has a unique, readable Markdown source", () => {
  for (const item of templates) {
    const source = getTemplateSource(item);
    assert.ok(source.length > 100, item.id + " should have a useful template body");
    assert.ok(source.includes(item.id), item.id + " should identify its source");
    assert.ok(source.startsWith("# "), item.id + " should begin with a Markdown title");
  }
});

test("AI prompt carries the selected template and anti-hallucination rules", () => {
  const context = createProfileContext("octocat");
  const template = templatesFor("profile")[0];
  const prompt = buildAiPrompt(template, getTemplateSource(template), context);
  assert.match(prompt, /Never invent features/);
  assert.match(prompt, /octocat/);
  assert.match(prompt, new RegExp(template.id));
});

test("starter renderer replaces known tokens and marks unknown values", () => {
  assert.equal(renderStarter("# {{name}}\n{{unknown}}", { name: "Demo" }), "# Demo\n[Add unknown]");
});

test("website catalogue mirrors the package catalogue", () => {
  const websiteCatalogue = JSON.parse(readFileSync("docs/catalog.json", "utf8"));
  assert.equal(websiteCatalogue.total, 100);
  assert.equal(websiteCatalogue.templates.length, templates.length);
  assert.ok(existsSync("docs/index.html"));
  assert.ok(existsSync("docs/templates/" + templates[0].id + ".md"));
});

test("proprietary license protects original materials while permitting generated README output", () => {
  const license = readFileSync("LICENSE", "utf8");
  assert.match(license, /Copyright © 2026 kathennn/);
  assert.match(license, /redistribute/);
  assert.match(license, /GENERATED OUTPUT/);
});
