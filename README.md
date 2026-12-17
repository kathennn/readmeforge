# ReadmeForge

<p align="center">
  <img src="assets/readmeforge-github-banner.png" alt="ReadmeForge — README, reforged." width="100%">
</p>

<p align="center">
  <img src="assets/readmeforge-logo.png" alt="ReadmeForge logo" width="132">
</p>

<p align="center">
  <strong>README RE:FORGED.</strong><br>
  <em>Curated README blueprints. Two destinations. One clear story.</em>
</p>

<p align="center">
  <a href="https://github.com/kathennn/readmeforge/actions/workflows/ci.yml"><img src="https://github.com/kathennn/readmeforge/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/readmeforge-cli"><img src="https://img.shields.io/npm/v/readmeforge-cli" alt="npm version"></a>
  <a href="https://www.npmjs.com/package/readmeforge-cli"><img src="https://img.shields.io/npm/dm/readmeforge-cli" alt="npm downloads"></a>
  <img src="https://img.shields.io/badge/license-proprietary-black" alt="Proprietary license">
</p>

<p align="center">
  <a href="https://kathennn.github.io/readmeforge/">Website & template gallery</a> ·
  <a href="https://github.com/kathennn/readmeforge/issues">Report an issue</a> ·
  <a href="https://github.com/kathennn">Owner</a>
</p>

---

## What is ReadmeForge?

ReadmeForge is a local-first command-line toolkit for creating polished, accurate Markdown READMEs for **GitHub repositories** and **developer profiles**.

Choose a purpose-built layout, let ReadmeForge inspect the context available on your machine, and export a complete prompt for the AI assistant or coding agent you already use. Or skip AI entirely and render a local starter draft.

**ReadmeForge prepares the structure and the handoff. You stay in control of the facts and the final publication.**

- A growing catalogue of repository README and GitHub profile blueprints.
- Searchable, browsable template gallery on GitHub Pages.
- Interactive English CLI with category-based navigation.
- Repository context scanning for package metadata, Git information, scripts, files, and license presence.
- AI prompt and terminal-agent handoff files.
- Local starter rendering with preview and overwrite protection.
- No AI API key, account, or provider integration required.

> **Version 0.1.0:** introduces the interactive CLI, curated template catalogue, AI handoff, local starter mode, and searchable GitHub Pages gallery.

## Website

Explore the catalogue, filter by destination, search by use case, and preview the original Markdown:

**[Open the ReadmeForge template gallery](https://kathennn.github.io/readmeforge/)**

The website includes:
- The complete template catalogue.
- Repository and profile filters.
- Live search and Markdown previews.
- Installation instructions.
- A step-by-step menu walkthrough.
- AI chat and terminal-agent usage guidance.
- Proprietary license summary.

## Quick start

### Requirements

- Node.js 20 or newer.
- npm 10 or a compatible package manager.
- A terminal.
- An AI assistant is optional.

### Run with npx

```bash
npx readmeforge-cli
```

### Install globally

```bash
npm install --global readmeforge-cli
readmeforge
```

The npm package is named `readmeforge-cli`; the installed executable is `readmeforge`.

### Run from a repository directory

```bash
cd your-project
npx readmeforge-cli
```

Or pass a directory explicitly:

```bash
readmeforge --directory ./path/to/project
```

### CLI options

| Command | Description |
| --- | --- |
| `readmeforge` | Launch the interactive menu |
| `readmeforge --help` | Display usage and available options |
| `readmeforge --version` | Print the CLI version |
| `readmeforge --list-templates` | List all available templates |
| `readmeforge --directory ./project` | Scan a specific repository |

## The interactive experience

The CLI is designed as a short guided workflow.

### 1. Choose your README

```text
╔══════════════════════════════════════════════════════════╗
║  READMEFORGE                                             ║
║  Forge a README that tells the right story.              ║
║  Curated README blueprints · Repository + Profile      ║
╚══════════════════════════════════════════════════════════╝

01 / Choose your README

  01  Repository README — Document a codebase, library, API, or application
  02  GitHub Profile README — Create a personal developer introduction
```

### 2. Choose a category

For a repository, choose from categories such as SaaS Product, Open Source Library, CLI Utility, REST API, Python Package, AI Agent, Docker Image, Design System, Data Pipeline, and many more.

For a profile, choose a professional direction such as Software Engineer, Frontend Developer, Open Source Maintainer, AI Engineer, Technical Writer, Indie Hacker, Researcher, or Portfolio First.

### 3. Choose a template

Every template has:
- A stable ID.
- A descriptive name and use case.
- A dedicated Markdown source file.
- A section structure tailored to its target.
- An AI-ready placeholder structure.

### 4. Choose how to continue

**AI handoff (recommended)**

Exports the selected template, detected context, missing information, and detailed instructions. Use the resulting files with any AI assistant or coding agent.

**Local starter**

Renders a Markdown draft with explicit placeholders. ReadmeForge previews the content and asks before writing or replacing `README.md`.

## The template library

The catalogue is split evenly between two targets.

### Repository README templates — 50

| Area | Examples |
| --- | --- |
| Products and apps | SaaS Product, Web Application, Mobile Application, Static Website |
| APIs and services | REST API, GraphQL API, Backend Service, Microservice, API Wrapper |
| Packages and SDKs | Open Source Library, Developer SDK, Python Package, Rust Crate, Go Module, JavaScript Package |
| AI and data | AI Agent, Machine Learning, Data Pipeline, Scientific Research |
| Developer experience | CLI Utility, Developer Tool, GitHub Action, VS Code Extension, Browser Extension |
| Infrastructure | Infrastructure as Code, Terraform Module, Docker Image, Kubernetes Operator, Homelab |
| UI and design | React Component, Component Library, Design System, Accessibility Tool |
| Engineering workflows | Monorepo, Workflow Engine, Event-Driven System, Benchmark Suite, Automation Script |
| Other | Game Project, Security Tool, Documentation Site, Starter Kit, Personal Project |

### GitHub Profile templates — 50

| Direction | Examples |
| --- | --- |
| Software engineering | Software Engineer, Full Stack Developer, Backend Engineer, Tech Lead, Architect |
| Frontend and design | Frontend Developer, React Developer, UI Engineer, UX Engineer, Creative Coder |
| Languages | TypeScript Developer, Python Developer, Rust Developer, Go Developer, Java Developer |
| Cloud and operations | DevOps Engineer, Cloud Engineer, SRE, Platform Engineer, Database Engineer |
| AI and data | AI Engineer, Machine Learning Engineer, Data Engineer, Researcher |
| Security and systems | Security Engineer, Embedded Engineer, Robotics Engineer, Blockchain Developer |
| Products and business | Indie Hacker, Founder, Product Engineer, Freelancer, Consultant |
| Community and content | Open Source Maintainer, OSS Contributor, Open Source Advocate, Technical Writer |
| Career and portfolio | Student Developer, Career Changer, Minimal Professional, Portfolio First |

The complete catalogue and individual Markdown previews are available on the [website](https://kathennn.github.io/readmeforge/).

## AI handoff: the main feature

ReadmeForge does not call an AI API. It creates a portable handoff that works with the assistant or coding agent you choose.

After selecting **AI handoff**, the target directory receives:

```text
.readmeforge/
├── context.json
├── template-info.json
├── template.md
├── README-PROMPT.md
└── AGENT-INSTRUCTIONS.md
```

| File | Contents | How to use it |
| --- | --- | --- |
| `context.json` | Facts detected from the repository or profile input | Give it to the AI as source context |
| `template-info.json` | Template ID, name, category, and description | Identify the selected layout |
| `template.md` | Full selected Markdown template | Preserve its intended structure |
| `README-PROMPT.md` | Complete generation brief, context, template, and accuracy rules | Paste into an AI chat |
| `AGENT-INSTRUCTIONS.md` | Short instructions for a terminal coding agent | Ask the agent to read it from the project root |

### Use with a chat assistant

1. Run ReadmeForge and select **AI handoff**.
2. Open `.readmeforge/README-PROMPT.md`.
3. Copy the full prompt into your preferred AI assistant.
4. If the assistant cannot access your repository, attach the relevant files or provide a repository URL.
5. Review the generated README, especially commands, badges, metrics, links, compatibility claims, and feature descriptions.
6. Publish only after verifying the result.

### Use with a terminal coding agent

Start your coding agent from the repository root and ask it to read:

```text
.readmeforge/AGENT-INSTRUCTIONS.md
```

The handoff asks the agent to inspect the relevant context, prepare the README, show a diff, and ask before writing or overwriting files. It also instructs the agent not to change unrelated files.

### Example of an AI request

```text
Read .readmeforge/README-PROMPT.md.
Inspect this repository and use only verifiable project facts.
Keep the selected template's structure.
Do not invent features, commands, metrics, badges, links, or claims.
Prepare the complete README.md and show me the diff.
Do not write the file until I approve.
```

## Local starter mode

If you do not want to use an AI assistant, choose **Local starter**.

ReadmeForge:
1. Reuses the selected template.
2. Fills fields that can be safely populated from detected context.
3. Marks unknown fields with clear placeholders.
4. Prints a preview.
5. Asks before writing the README.
6. Saves a separate `README.draft.md` if you decline to overwrite or write.

Existing README files are not silently replaced.

## Accuracy and privacy

ReadmeForge follows a local-first approach.

- Repository scanning runs on your machine.
- The scanner reads local metadata and Git information.
- Profile mode uses the GitHub username or profile URL you enter; it does not fetch private profile data.
- No AI provider is contacted by ReadmeForge.
- No API key is requested.
- Missing facts are identified rather than guessed.
- The tool does not automatically commit or push generated content.

The generated prompt instructs AI assistants not to invent:
- Product features or capabilities.
- Performance numbers, user counts, or metrics.
- Badges, links, testimonials, or compatibility claims.
- Installation commands or API behavior.
- Licenses, certifications, or credentials.

Always review generated content before publishing.

## Project structure

```text
ReadmeForge/
├── .github/
│   └── workflows/
│       ├── ci.yml
│       ├── pages.yml
│       └── release.yml
├── docs/
│   ├── index.html
│   ├── catalog.json
│   └── templates/
├── scripts/
│   └── generate-catalog.mjs
├── src/
│   ├── cli.ts
│   ├── prompts.ts
│   ├── scanner.ts
│   ├── templates.ts
│   └── types.ts
├── templates/
│   ├── catalog.json
│   ├── profile/
│   └── repository/
├── tests/
├── LICENSE
├── README.md
├── package.json
└── tsconfig.json
```

## Development

Clone the repository and install dependencies:

```bash
git clone https://github.com/kathennn/readmeforge.git
cd readmeforge
npm ci
```

Generate the catalogue and compile TypeScript:

```bash
npm run build
```

Run the checks:

```bash
npm run check
npm test
```

Regenerate the template index and website catalogue:

```bash
npm run catalog:generate
```

### Adding or changing templates

The template catalogue, original Markdown templates, prompt instructions, and documentation are proprietary project materials. Their modification and redistribution are not permitted under the included end-user license. Official catalogue changes are maintained by the Owner.

## Continuous integration and releases

GitHub Actions is used for quality checks and the public documentation site only:

- **CI:** install dependencies, type-check, build, test, and verify the npm package on pushes and pull requests.
- **GitHub Pages:** deploy the documentation and searchable template gallery from `docs/`.

**npm publishing is deliberately manual.** Official versions are prepared and published from Termux, inside the Debian Proot environment, after the Owner has reviewed and approved the release. GitHub Actions does not publish npm packages.

Manual release checklist (run inside the project directory in Debian):
1. Choose and set the intended version in `package.json` (for example, `npm version 0.2.0 --no-git-tag-version`).
2. Run `npm run check && npm run build && npm test && npm pack --dry-run`.
3. Review the generated package and the changes with `git diff`.
4. Publish explicitly with `npm publish --access public`.
5. Commit and push the approved version and release notes to GitHub.

## Frequently asked questions

### Does ReadmeForge write the README with AI by itself?

No. Version 0.1.0 prepares the prompt and context for an AI assistant or coding agent you choose. It does not call an AI API.

### Do I need an OpenAI or other provider API key?

No. The handoff is provider-neutral and uses files you can copy or provide to your preferred agent.

### Can it create a GitHub profile README?

Yes. Select **GitHub Profile README**, enter your username or profile URL, and choose one of the available profile layouts. The tool will clearly mark personal information that it cannot verify.

### Can I use it without AI?

Yes. Choose **Local starter** to preview a placeholder-based Markdown draft.

### Does it overwrite my existing README?

Not without asking. If you decline, the draft is saved separately.

### Can I browse the templates before installing?

Yes. Visit the [ReadmeForge website](https://kathennn.github.io/readmeforge/) to search and preview the catalogue.

### Can I redistribute or modify the templates?

No. ReadmeForge is proprietary. The included license permits use of official releases for the stated purpose, but prohibits redistribution and modification of the software, templates, prompts, and instructions without written permission.

### Can I edit the README generated for my own project?

Yes. Your generated README output may be edited and published. The restrictions apply to ReadmeForge and its original materials, not to your own generated project documentation.

## Roadmap

- [x] Repository and profile targets.
- [x] Curated repository and profile template catalogue.
- [x] AI prompt and coding-agent handoff.
- [x] Local starter with overwrite protection.
- [x] Searchable GitHub Pages gallery.
- [x] CI and GitHub Pages workflows; npm publishing remains manual from Debian/Termux.
- [ ] Add richer live terminal previews and template metadata.
- [ ] Add optional remote repository context retrieval.
- [ ] Add opt-in direct integrations with supported coding agents.

## Ownership and license

**Copyright © 2026 kathennn. All rights reserved.**

ReadmeForge is proprietary software and is not distributed under an open-source license. Installing and using an official release is permitted only under the terms in [LICENSE](LICENSE).

Redistribution of the software is prohibited. Modification, adaptation, translation, and redistribution of the original templates, prompts, and instructions are prohibited without prior written permission. README files generated for your own projects remain yours to edit and publish.

For permissions beyond the included license, contact the Owner through [GitHub](https://github.com/kathennn).

---

<p align="center"><strong>ReadmeForge</strong><br>Make the first read count.</p>
