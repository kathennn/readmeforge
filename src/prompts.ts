import type { ProjectContext, TemplateDefinition } from "./types.js";
export function buildAiPrompt(template: TemplateDefinition, templateSource: string, context: ProjectContext): string {
  return `# ReadmeForge — README generation brief

You are an expert technical writer. Create a polished, accurate Markdown README using the selected template and context below.

## Target
${context.kind === "repository" ? "Repository README" : "GitHub Profile README"}

## Selected template
- Name: ${template.name}
- ID: ${template.id}
- Description: ${template.description}

## Verified context (JSON)
\`\`\`json
${JSON.stringify(context, null, 2)}
\`\`\`

## Template source
\`\`\`markdown
${templateSource}
\`\`\`

## Instructions
1. Use only facts supported by the verified context or clearly marked user-provided information.
2. Never invent features, metrics, badges, links, installation commands, APIs, compatibility, testimonials, or project claims.
3. Treat every item in the missing-data list as unknown. Use a concise placeholder or ask the user; do not guess.
4. Preserve the template's section order and overall structure. Improve wording and remove sections that cannot be completed truthfully.
5. For repository commands, use only scripts and package-manager facts present in the context.
6. Return only the complete README Markdown, without explanations or surrounding code fences.
7. Before writing to disk, show a diff and ask for confirmation if the target README already exists.

## Output target
${context.kind === "repository" ? "README.md in the repository root" : `README.md for the GitHub profile ${context.profileUrl}`}`;
}
export function renderStarter(templateSource: string, values: Record<string, string>): string {
  return templateSource.replace(/\{\{([a-z_]+)\}\}/g, (_match, key: string) => values[key] ?? `[Add ${key.replaceAll("_", " ")}]`);
}
