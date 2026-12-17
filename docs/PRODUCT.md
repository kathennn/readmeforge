# ReadmeForge — Product Definition

## Identity
- Brand: ReadmeForge
- npm package: readmeforge-cli
- Executable: readmeforge
- Initial release: 0.1.0
- Copyright owner: kathennn
- License: proprietary; use permitted under terms, redistribution and template/instruction modification prohibited.

## Vision
Turn a repository or GitHub profile into a polished, accurate README through a curated, extensible catalogue of specialized layouts and an AI-ready handoff. ReadmeForge is local-first and does not require an AI API key.

## Core promise
Choose a target, choose a template, inspect available facts, then create an AI prompt or render a safe starter README locally.

## v0.1.0 scope
- English interactive CLI with category-based navigation.
- Repository README target with category-specific templates.
- GitHub Profile README target with role-specific templates.
- Unique catalogue IDs and individual Markdown source files, designed to grow across releases.
- Searchable GitHub Pages gallery with target filters and Markdown previews.
- Local repository scanner (package.json, Git remote/branch, lockfiles, scripts, license presence, top-level files).
- GitHub profile context from a supplied username or profile URL; no API token required.
- AI prompt export containing verified context, selected template, missing-data warnings, and anti-hallucination instructions.
- Agent handoff instructions for terminal coding agents.
- Local starter rendering with preview and overwrite confirmation.
- Artifacts saved under .readmeforge/.
- GitHub Actions for CI and Pages deployment; npm publishing is performed manually from Termux inside Debian Proot.

## Non-goals
- Hosted AI API calls or provider credentials.
- Automatic commits or pushes.
- Silent execution of generated instructions.
- Guessing profile facts not provided by the user.

## UX principles
- English interface and documentation.
- Minimalist black-and-white website.
- Clear choices and preview before writing.
- Separate verified facts from missing information.
- Never invent features, metrics, badges, links, commands, or claims.
- Never overwrite README.md without explicit confirmation.

## Release process
- CI: Node.js 20 and 22, type-check, build, tests, npm pack dry run.
- Pages: publish docs/ on pushes to main when documentation/catalogue changes.
- npm: manually version, verify, and publish from Termux inside Debian Proot. GitHub Actions must never publish npm packages.

## License principles
- Sole stated project copyright owner: kathennn.
- Official releases may be installed and used under the proprietary license.
- End users may not redistribute ReadmeForge.
- End users may not modify, adapt, translate, or redistribute the original templates, prompts, instructions, or documentation.
- Generated README outputs may be edited and published by their creators.
- Third-party dependencies remain under their own licenses.
