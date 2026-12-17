import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createProfileContext, scanRepository } from "../dist/scanner.js";
import { buildAiPrompt, renderStarter } from "../dist/prompts.js";
import { templates, templatesFor } from "../dist/templates.js";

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

test("template catalogue includes both targets", () => {
  assert.equal(templatesFor("repository").length, 2);
  assert.equal(templatesFor("profile").length, 2);
});

test("AI prompt carries template and anti-hallucination rules", () => {
  const context = createProfileContext("octocat");
  const template = templates.find((item) => item.id === "profile-minimal");
  const prompt = buildAiPrompt(template, "# {{display_name}}", context);
  assert.match(prompt, /Never invent features/);
  assert.match(prompt, /octocat/);
  assert.match(prompt, /# \{\{display_name\}\}/);
});

test("starter renderer replaces known tokens and marks unknown values", () => {
  assert.equal(renderStarter("# {{name}}\n{{unknown}}", { name: "Demo" }), "# Demo\n[Add unknown]");
});
