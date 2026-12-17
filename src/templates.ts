import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import type { Target, TemplateDefinition } from "./types.js";

export const templates: TemplateDefinition[] = [
  { id: "repository-modern", name: "Modern Developer", description: "A balanced, detailed README for active projects.", target: "repository", file: "repository/modern.md" },
  { id: "repository-minimal", name: "Minimal Clean", description: "A compact README focused on the essentials.", target: "repository", file: "repository/minimal.md" },
  { id: "profile-developer", name: "Developer Showcase", description: "A structured introduction for a GitHub profile.", target: "profile", file: "profile/developer.md" },
  { id: "profile-minimal", name: "Minimal Profile", description: "A concise profile with a clean personal introduction.", target: "profile", file: "profile/minimal.md" }
];

export function getTemplateSource(template: TemplateDefinition): string {
  const packageRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
  return readFileSync(join(packageRoot, "templates", template.file), "utf8");
}

export function templatesFor(target: Target): TemplateDefinition[] {
  return templates.filter((template) => template.target === target);
}
