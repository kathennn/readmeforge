# ReadmeForge — Product Definition

## Identity
- Product name: ReadmeForge
- npm package name: readmeforge-cli (the unscoped name `readmeforge` is already registered)
- Executable command: `readmeforge`
- Initial release target: v0.1.0

## Vision
Turn a repository or GitHub profile into a polished, accurate README through curated templates and an AI-ready handoff. ReadmeForge is a local-first CLI; it does not require an AI API key.

## Core promise
Choose a target, choose a design, inspect available facts, then create an AI prompt or render a safe starter README locally.

## v0.1 scope
- English interactive CLI.
- Repository README and GitHub Profile README targets.
- Curated templates with metadata and Markdown source.
- Local repository scanner (package.json, Git remote/branch, common files, scripts, license).
- GitHub profile context from a supplied username or profile URL; no API token required.
- AI prompt export containing verified context, template source, missing-data warnings, and anti-hallucination instructions.
- Agent handoff instructions for terminal coding agents.
- Local starter rendering with preview and overwrite confirmation.
- Artifacts saved under `.readmeforge/`.

## Non-goals
- Hosted AI API calls or provider credentials.
- Automatic commits or pushes.
- Modifying AI agent configuration or silently executing generated output.
- Guessing profile facts not provided by the user.

## UX principles
- English interface and documentation.
- Clear choices and preview before writing.
- Separate verified facts from missing information.
- Never invent features, metrics, badges, links, commands, or claims.
- Never overwrite README.md without explicit confirmation.

## Acceptance criteria
- Builds on Node.js 20+.
- Interactive menu supports both targets and at least two templates per target.
- Scanner handles missing or malformed files gracefully.
- Prompt export includes selected template and verified context.
- README output is previewed and overwrite-protected.
