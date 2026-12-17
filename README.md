# ReadmeForge

**Forge a README that tells the right story.**

ReadmeForge is an AI-assisted, template-driven CLI for creating polished README files for GitHub repositories and developer profiles. It scans what it can verify, packages the selected template with useful context, and prepares a focused prompt for your preferred AI assistant.

> Early development: v0.1.0. The package is not published yet.

## What it does

- **Two README targets:** repositories and GitHub profile pages.
- **Curated templates:** Modern Developer, Minimal Clean, Developer Showcase, and Minimal Profile.
- **Local-first scanning:** reads project metadata, npm scripts, Git remote/branch, lockfiles, license presence, and top-level files.
- **AI handoff:** exports a prompt containing the selected template, verified facts, missing information, and strict anti-hallucination rules.
- **Agent handoff:** creates a short instruction file for terminal-based coding agents.
- **Manual fallback:** renders a starter README without calling an AI service.
- **Safe publishing:** previews the draft and asks before replacing an existing README.

ReadmeForge does not call an AI API or require provider credentials in v0.1.

## Requirements

- Node.js 20+
- npm

## Run from source

    git clone <repository-url>
    cd ReadmeForge
    npm install
    npm run build
    node dist/cli.js

During development:

    npm run dev

## Usage

Once published to npm, the intended entry points will be:

    npx readmeforge-cli
    readmeforge

You can scan a repository directory explicitly:

    readmeforge --directory ./path/to/project

The interactive CLI guides you through:

1. Selecting Repository README or GitHub Profile README.
2. Choosing a template.
3. Exporting an AI prompt or rendering a local starter.
4. Reviewing the result before writing.

## AI handoff files

ReadmeForge writes these files into `.readmeforge/`:

| File | Purpose |
| --- | --- |
| `context.json` | Facts detected by the local scanner |
| `template.md` | The selected Markdown template |
| `README-PROMPT.md` | Complete prompt for an AI assistant |
| `AGENT-INSTRUCTIONS.md` | Short handoff instructions for a terminal coding agent |

For a coding agent, ask it to read `.readmeforge/AGENT-INSTRUCTIONS.md`. For a chat assistant, paste the contents of `.readmeforge/README-PROMPT.md`.

## Development checks

    npm run check
    npm run build
    npm test

## Product direction

See [docs/PRODUCT.md](docs/PRODUCT.md) for the v0.1 scope, non-goals, UX principles, and acceptance criteria.

## License

MIT
