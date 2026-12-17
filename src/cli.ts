#!/usr/bin/env node
import { createInterface } from "node:readline/promises";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { buildAiPrompt, renderStarter } from "./prompts.js";
import { createProfileContext, scanRepository } from "./scanner.js";
import { getTemplateSource, templatesFor } from "./templates.js";
import type { ProjectContext, Target } from "./types.js";

const rl = createInterface({ input: process.stdin, output: process.stdout });
const ask = (message: string) => rl.question(message);
async function choose<T>(message: string, choices: { label: string; value: T; description?: string }[]): Promise<T> {
  console.log("\n" + message);
  choices.forEach((choice, index) => console.log(`  ${index + 1}) ${choice.label}${choice.description ? " — " + choice.description : ""}`));
  while (true) {
    const answer = await ask("  Select an option: ");
    const index = Number(answer) - 1;
    if (Number.isInteger(index) && index >= 0 && index < choices.length) return choices[index]!.value;
    console.log("  Please enter a valid option number.");
  }
}
async function yesNo(message: string, defaultValue: boolean): Promise<boolean> {
  const answer = (await ask(`${message} [${defaultValue ? "Y/n" : "y/N"}] `)).trim().toLowerCase();
  if (!answer) return defaultValue;
  return answer === "y" || answer === "yes";
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  if (args.includes("--version") || args.includes("-v")) { console.log("0.1.0"); return; }
  if (args.includes("--help") || args.includes("-h")) {
    console.log("ReadmeForge — AI-assisted README generator\n\nUsage: readmeforge [--directory <path>] [--help] [--version]");
    return;
  }
  const directoryIndex = args.findIndex((arg) => arg === "--directory" || arg === "-d");
  const directory = resolve(directoryIndex >= 0 ? args[directoryIndex + 1] ?? process.cwd() : process.cwd());
  console.log("\n◆ READMEFORGE");
  console.log("  Forge a README that tells the right story.\n");
  const target = await choose<Target>("What would you like to create?", [
    { label: "Repository README", value: "repository", description: "Document a codebase, library, or application" },
    { label: "GitHub Profile README", value: "profile", description: "Build a personal developer introduction" }
  ]);
  let context: ProjectContext;
  if (target === "repository") {
    context = scanRepository(directory);
    console.log(`\n  Scanned: ${directory}\n  Project: ${context.projectName}`);
    if (context.missing.length) console.log(`  Needs input: ${context.missing.join(", ")}`);
  } else {
    context = createProfileContext(await ask("GitHub username or profile URL: "));
    console.log(`\n  Profile: ${context.profileUrl}`);
    console.log(`  Personal details need input: ${context.missing.join(", ")}`);
  }
  const template = await choose("Choose your template:", templatesFor(target).map((item) => ({
    label: item.name, description: item.description, value: item
  })));
  const templateSource = getTemplateSource(template);
  const action = await choose("How would you like to continue?", [
    { label: "Create AI prompt (recommended)", value: "prompt", description: "Export context, template, and instructions for your AI assistant" },
    { label: "Render a local starter README", value: "render", description: "Create a placeholder-filled Markdown draft without AI" }
  ]);
  const outputDirectory = target === "repository" ? directory : process.cwd();
  const artifactDirectory = resolve(outputDirectory, ".readmeforge");
  mkdirSync(artifactDirectory, { recursive: true });
  writeFileSync(resolve(artifactDirectory, "context.json"), JSON.stringify(context, null, 2) + "\n");
  writeFileSync(resolve(artifactDirectory, "template.md"), templateSource);
  if (action === "prompt") {
    const promptPath = resolve(artifactDirectory, "README-PROMPT.md");
    writeFileSync(promptPath, buildAiPrompt(template, templateSource, context) + "\n");
    writeFileSync(resolve(artifactDirectory, "AGENT-INSTRUCTIONS.md"), "Read README-PROMPT.md and inspect the relevant repository or profile context. Follow its accuracy rules, prepare the complete README, show a diff, and ask before writing or overwriting any file. Do not modify unrelated files.\n");
    console.log(`\n  AI prompt saved to ${promptPath}`);
    console.log("  Give this file to your preferred AI assistant or coding agent.");
    console.log("  No AI provider is called by ReadmeForge.");
    return;
  }
  const values: Record<string, string> = context.kind === "repository"
    ? {
      project_name: context.projectName, description: context.description ?? "[Add a verified project description]",
      overview: "[Describe the problem this project solves and how it works.]", features: "[List verified features.]",
      installation: "[Add verified installation instructions.]", usage: "[Add a verified usage example.]",
      configuration: "[Document verified configuration options.]",
      development: Object.entries(context.scripts).map(([name, command]) => `- npm run ${name}: ${command}`).join("\n") || "[Add development instructions.]",
      license: context.license ?? "[Add license information]"
    }
    : {
      display_name: context.username, tagline: "[Add a short professional tagline]",
      about: "[Introduce yourself and your interests]", technologies: "[List technologies you use]",
      featured_work: "[Add selected projects]", github_summary: context.profileUrl,
      contact: "[Add preferred contact links]", github_url: context.profileUrl
    };
  const draft = renderStarter(templateSource, values);
  console.log("\n--- README preview ---\n");
  console.log(draft);
  console.log("\n--- End preview ---\n");
  const outputPath = resolve(outputDirectory, "README.md");
  if (existsSync(outputPath)) {
    if (!await yesNo("README.md already exists. Replace it?", false)) {
      const draftPath = resolve(artifactDirectory, "README.draft.md");
      writeFileSync(draftPath, draft);
      console.log(`  Existing README preserved. Draft saved to ${draftPath}`);
      return;
    }
  } else if (!await yesNo("Write this README.md?", true)) {
    const draftPath = resolve(artifactDirectory, "README.draft.md");
    writeFileSync(draftPath, draft);
    console.log(`  No project files changed. Draft saved to ${draftPath}`);
    return;
  }
  writeFileSync(outputPath, draft);
  console.log(`  README written to ${outputPath}`);
}
main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}).finally(() => rl.close());
