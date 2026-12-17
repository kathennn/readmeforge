#!/usr/bin/env node
import { createInterface } from "node:readline/promises";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { buildAiPrompt, renderStarter } from "./prompts.js";
import { createProfileContext, scanRepository } from "./scanner.js";
import { categoriesFor, getTemplateSource, templates, templatesFor } from "./templates.js";
import type { ProjectContext, Target, TemplateDefinition } from "./types.js";

const rl = createInterface({ input: process.stdin, output: process.stdout });
const ask = (message: string) => rl.question(message);
async function choose<T>(message: string, choices: { label: string; value: T; description?: string }[]): Promise<T> {
  console.log("\n┌─ " + message + " " + "─".repeat(Math.max(2, 46-message.length)));
  choices.forEach((choice, index) => {
    const number=String(index+1).padStart(2,"0");
    console.log("│  "+number+"  "+choice.label+(choice.description ? " — "+choice.description : ""));
  });
  console.log("└" + "─".repeat(54));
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
function help(): void {
  console.log(`ReadmeForge 0.1.0 — Forge a README that tells the right story.

Usage:
  readmeforge                         Start the interactive menu
  readmeforge --directory <path>      Scan a repository directory
  readmeforge --list-templates        List all 100 templates
  readmeforge --version               Print version
  readmeforge --help                  Show this help

Targets: repository README (50 templates), GitHub profile README (50 templates).
AI handoff: exports a prompt; no AI provider is called by ReadmeForge.`);
}
async function main(): Promise<void> {
  const args = process.argv.slice(2);
  if (args.includes("--version") || args.includes("-v")) { console.log("0.1.0"); return; }
  if (args.includes("--help") || args.includes("-h")) { help(); return; }
  if (args.includes("--list-templates")) {
    for (const target of ["repository","profile"] as const) {
      console.log("\n"+target.toUpperCase()+" ("+templatesFor(target).length+")");
      templatesFor(target).forEach((item,index)=>console.log(String(index+1).padStart(2,"0")+". "+item.id+" — "+item.name+" — "+item.description));
    }
    return;
  }
  const directoryIndex = args.findIndex((arg) => arg === "--directory" || arg === "-d");
  const directory = resolve(directoryIndex >= 0 ? args[directoryIndex + 1] ?? process.cwd() : process.cwd());
  console.log("\n╔══════════════════════════════════════════════════════════╗");
  console.log("║  READMEFORGE                                             ║");
  console.log("║  Forge a README that tells the right story.              ║");
  console.log("║  100 curated layouts · Repository + GitHub profile      ║");
  console.log("╚══════════════════════════════════════════════════════════╝");
  const target = await choose<Target>("01 / Choose your README", [
    { label: "Repository README", value: "repository", description: "Document a codebase, library, API, or application" },
    { label: "GitHub Profile README", value: "profile", description: "Create a personal developer introduction" }
  ]);
  let context: ProjectContext;
  if (target === "repository") {
    context = scanRepository(directory);
    console.log("\n  Scanned: "+directory+"\n  Project: "+context.projectName);
    if (context.missing.length) console.log("  Missing facts (AI must not guess): "+context.missing.join(", "));
  } else {
    context = createProfileContext(await ask("  GitHub username or profile URL: "));
    console.log("\n  Profile: "+context.profileUrl);
    console.log("  Missing personal details: "+context.missing.join(", "));
  }
  const category = await choose("02 / Choose a template category", categoriesFor(target).map((item)=>({label:item,value:item})));
  const available=templatesFor(target).filter((item)=>item.category===category);
  const template = await choose("03 / Choose your template", available.map((item)=>({label:item.name,description:item.description,value:item})));
  const templateSource = getTemplateSource(template);
  const action = await choose("04 / Choose your workflow", [
    { label: "AI handoff (recommended)", value: "prompt", description: "Export context, selected template, and a detailed AI prompt" },
    { label: "Local starter", value: "render", description: "Preview and write a placeholder-based Markdown draft" }
  ]);
  const outputDirectory = target === "repository" ? directory : process.cwd();
  const artifactDirectory = resolve(outputDirectory, ".readmeforge");
  mkdirSync(artifactDirectory, { recursive: true });
  writeFileSync(resolve(artifactDirectory, "context.json"), JSON.stringify(context, null, 2) + "\n");
  writeFileSync(resolve(artifactDirectory, "template.md"), templateSource);
  writeFileSync(resolve(artifactDirectory, "template-info.json"), JSON.stringify(template,null,2)+"\n");
  if (action === "prompt") {
    const promptPath = resolve(artifactDirectory, "README-PROMPT.md");
    writeFileSync(promptPath, buildAiPrompt(template, templateSource, context) + "\n");
    writeFileSync(resolve(artifactDirectory, "AGENT-INSTRUCTIONS.md"), "Read README-PROMPT.md and inspect the relevant repository or profile context. Follow its accuracy rules, prepare the complete README, show a diff, and ask before writing or overwriting any file. Do not modify unrelated files. Preserve the selected template and these instructions exactly.\n");
    console.log("\n  AI prompt saved to "+promptPath);
    console.log("  Give this file to your preferred AI assistant or coding agent.");
    console.log("  No AI provider is called by ReadmeForge.");
    return;
  }
  const values: Record<string, string> = context.kind === "repository"
    ? { project_name: context.projectName, description: context.description ?? "[Add a verified project description]", overview: "[Describe the project using verified facts.]", features: "[List verified features.]", installation: "[Add verified installation instructions.]", usage_example: "[Add a tested usage example.]", configuration: "[Document verified configuration options.]", architecture: "[Describe verified architecture.]", development: Object.entries(context.scripts).map(([name, command]) => `- npm run ${name}: ${command}`).join("\n") || "[Add development instructions.]", tests: "[Add verified test instructions.]", support: "[Add support channels.]", license: context.license ?? "[Add license information]" }
    : { display_name: context.username, tagline: "[Add a short professional tagline]", about: "[Introduce yourself and your interests]", technologies: "[List technologies you use]", featured_work: "[Add selected projects]", strengths: "[Describe verified strengths]", approach: "[Describe how you work]", current_focus: "[Add your current focus]", learning: "[Add current learning goals]", community: "[Add community involvement]", contact: "[Add preferred contact links]", github_url: context.profileUrl };
  const draft = renderStarter(templateSource, values);
  console.log("\n--- README preview ---\n"+draft+"\n--- End preview ---\n");
  const outputPath = resolve(outputDirectory, "README.md");
  if (existsSync(outputPath)) {
    if (!await yesNo("README.md already exists. Replace it?", false)) {
      const draftPath = resolve(artifactDirectory, "README.draft.md");
      writeFileSync(draftPath, draft);
      console.log("  Existing README preserved. Draft saved to "+draftPath);
      return;
    }
  } else if (!await yesNo("Write this README.md?", true)) {
    const draftPath = resolve(artifactDirectory, "README.draft.md");
    writeFileSync(draftPath, draft);
    console.log("  No project files changed. Draft saved to "+draftPath);
    return;
  }
  writeFileSync(outputPath, draft);
  console.log("  README written to "+outputPath);
}
main().catch((error: unknown) => { console.error(error instanceof Error ? error.message : String(error)); process.exitCode = 1; }).finally(() => rl.close());
