import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import type { Target, TemplateDefinition } from "./types.js";
const catalogue: TemplateDefinition[] = [
  {
    "id": "repository-01-saas-product",
    "name": "SaaS Product",
    "description": "A purpose-built README layout for saas product projects.",
    "target": "repository",
    "category": "SaaS Product",
    "file": "repository/repository-01-saas-product.md"
  },
  {
    "id": "repository-02-open-source-library",
    "name": "Open Source Library",
    "description": "A purpose-built README layout for open source library projects.",
    "target": "repository",
    "category": "Open Source Library",
    "file": "repository/repository-02-open-source-library.md"
  },
  {
    "id": "repository-03-cli-utility",
    "name": "CLI Utility",
    "description": "A purpose-built README layout for cli utility projects.",
    "target": "repository",
    "category": "CLI Utility",
    "file": "repository/repository-03-cli-utility.md"
  },
  {
    "id": "repository-04-rest-api",
    "name": "REST API",
    "description": "A purpose-built README layout for rest api projects.",
    "target": "repository",
    "category": "REST API",
    "file": "repository/repository-04-rest-api.md"
  },
  {
    "id": "repository-05-developer-sdk",
    "name": "Developer SDK",
    "description": "A purpose-built README layout for developer sdk projects.",
    "target": "repository",
    "category": "Developer SDK",
    "file": "repository/repository-05-developer-sdk.md"
  },
  {
    "id": "repository-06-web-application",
    "name": "Web Application",
    "description": "A purpose-built README layout for web application projects.",
    "target": "repository",
    "category": "Web Application",
    "file": "repository/repository-06-web-application.md"
  },
  {
    "id": "repository-07-mobile-application",
    "name": "Mobile Application",
    "description": "A purpose-built README layout for mobile application projects.",
    "target": "repository",
    "category": "Mobile Application",
    "file": "repository/repository-07-mobile-application.md"
  },
  {
    "id": "repository-08-static-website",
    "name": "Static Website",
    "description": "A purpose-built README layout for static website projects.",
    "target": "repository",
    "category": "Static Website",
    "file": "repository/repository-08-static-website.md"
  },
  {
    "id": "repository-09-backend-service",
    "name": "Backend Service",
    "description": "A purpose-built README layout for backend service projects.",
    "target": "repository",
    "category": "Backend Service",
    "file": "repository/repository-09-backend-service.md"
  },
  {
    "id": "repository-10-microservice",
    "name": "Microservice",
    "description": "A purpose-built README layout for microservice projects.",
    "target": "repository",
    "category": "Microservice",
    "file": "repository/repository-10-microservice.md"
  },
  {
    "id": "repository-11-data-pipeline",
    "name": "Data Pipeline",
    "description": "A purpose-built README layout for data pipeline projects.",
    "target": "repository",
    "category": "Data Pipeline",
    "file": "repository/repository-11-data-pipeline.md"
  },
  {
    "id": "repository-12-machine-learning",
    "name": "Machine Learning",
    "description": "A purpose-built README layout for machine learning projects.",
    "target": "repository",
    "category": "Machine Learning",
    "file": "repository/repository-12-machine-learning.md"
  },
  {
    "id": "repository-13-ai-agent",
    "name": "AI Agent",
    "description": "A purpose-built README layout for ai agent projects.",
    "target": "repository",
    "category": "AI Agent",
    "file": "repository/repository-13-ai-agent.md"
  },
  {
    "id": "repository-14-browser-extension",
    "name": "Browser Extension",
    "description": "A purpose-built README layout for browser extension projects.",
    "target": "repository",
    "category": "Browser Extension",
    "file": "repository/repository-14-browser-extension.md"
  },
  {
    "id": "repository-15-vs-code-extension",
    "name": "VS Code Extension",
    "description": "A purpose-built README layout for vs code extension projects.",
    "target": "repository",
    "category": "VS Code Extension",
    "file": "repository/repository-15-vs-code-extension.md"
  },
  {
    "id": "repository-16-game-project",
    "name": "Game Project",
    "description": "A purpose-built README layout for game project projects.",
    "target": "repository",
    "category": "Game Project",
    "file": "repository/repository-16-game-project.md"
  },
  {
    "id": "repository-17-rust-crate",
    "name": "Rust Crate",
    "description": "A purpose-built README layout for rust crate projects.",
    "target": "repository",
    "category": "Rust Crate",
    "file": "repository/repository-17-rust-crate.md"
  },
  {
    "id": "repository-18-python-package",
    "name": "Python Package",
    "description": "A purpose-built README layout for python package projects.",
    "target": "repository",
    "category": "Python Package",
    "file": "repository/repository-18-python-package.md"
  },
  {
    "id": "repository-19-go-module",
    "name": "Go Module",
    "description": "A purpose-built README layout for go module projects.",
    "target": "repository",
    "category": "Go Module",
    "file": "repository/repository-19-go-module.md"
  },
  {
    "id": "repository-20-javascript-package",
    "name": "JavaScript Package",
    "description": "A purpose-built README layout for javascript package projects.",
    "target": "repository",
    "category": "JavaScript Package",
    "file": "repository/repository-20-javascript-package.md"
  },
  {
    "id": "repository-21-react-component",
    "name": "React Component",
    "description": "A purpose-built README layout for react component projects.",
    "target": "repository",
    "category": "React Component",
    "file": "repository/repository-21-react-component.md"
  },
  {
    "id": "repository-22-design-system",
    "name": "Design System",
    "description": "A purpose-built README layout for design system projects.",
    "target": "repository",
    "category": "Design System",
    "file": "repository/repository-22-design-system.md"
  },
  {
    "id": "repository-23-infrastructure-as-code",
    "name": "Infrastructure as Code",
    "description": "A purpose-built README layout for infrastructure as code projects.",
    "target": "repository",
    "category": "Infrastructure as Code",
    "file": "repository/repository-23-infrastructure-as-code.md"
  },
  {
    "id": "repository-24-terraform-module",
    "name": "Terraform Module",
    "description": "A purpose-built README layout for terraform module projects.",
    "target": "repository",
    "category": "Terraform Module",
    "file": "repository/repository-24-terraform-module.md"
  },
  {
    "id": "repository-25-docker-image",
    "name": "Docker Image",
    "description": "A purpose-built README layout for docker image projects.",
    "target": "repository",
    "category": "Docker Image",
    "file": "repository/repository-25-docker-image.md"
  },
  {
    "id": "repository-26-kubernetes-operator",
    "name": "Kubernetes Operator",
    "description": "A purpose-built README layout for kubernetes operator projects.",
    "target": "repository",
    "category": "Kubernetes Operator",
    "file": "repository/repository-26-kubernetes-operator.md"
  },
  {
    "id": "repository-27-github-action",
    "name": "GitHub Action",
    "description": "A purpose-built README layout for github action projects.",
    "target": "repository",
    "category": "GitHub Action",
    "file": "repository/repository-27-github-action.md"
  },
  {
    "id": "repository-28-github-template",
    "name": "GitHub Template",
    "description": "A purpose-built README layout for github template projects.",
    "target": "repository",
    "category": "GitHub Template",
    "file": "repository/repository-28-github-template.md"
  },
  {
    "id": "repository-29-automation-script",
    "name": "Automation Script",
    "description": "A purpose-built README layout for automation script projects.",
    "target": "repository",
    "category": "Automation Script",
    "file": "repository/repository-29-automation-script.md"
  },
  {
    "id": "repository-30-dotfiles",
    "name": "Dotfiles",
    "description": "A purpose-built README layout for dotfiles projects.",
    "target": "repository",
    "category": "Dotfiles",
    "file": "repository/repository-30-dotfiles.md"
  },
  {
    "id": "repository-31-homelab",
    "name": "Homelab",
    "description": "A purpose-built README layout for homelab projects.",
    "target": "repository",
    "category": "Homelab",
    "file": "repository/repository-31-homelab.md"
  },
  {
    "id": "repository-32-security-tool",
    "name": "Security Tool",
    "description": "A purpose-built README layout for security tool projects.",
    "target": "repository",
    "category": "Security Tool",
    "file": "repository/repository-32-security-tool.md"
  },
  {
    "id": "repository-33-developer-tool",
    "name": "Developer Tool",
    "description": "A purpose-built README layout for developer tool projects.",
    "target": "repository",
    "category": "Developer Tool",
    "file": "repository/repository-33-developer-tool.md"
  },
  {
    "id": "repository-34-documentation-site",
    "name": "Documentation Site",
    "description": "A purpose-built README layout for documentation site projects.",
    "target": "repository",
    "category": "Documentation Site",
    "file": "repository/repository-34-documentation-site.md"
  },
  {
    "id": "repository-35-monorepo",
    "name": "Monorepo",
    "description": "A purpose-built README layout for monorepo projects.",
    "target": "repository",
    "category": "Monorepo",
    "file": "repository/repository-35-monorepo.md"
  },
  {
    "id": "repository-36-plugin",
    "name": "Plugin",
    "description": "A purpose-built README layout for plugin projects.",
    "target": "repository",
    "category": "Plugin",
    "file": "repository/repository-36-plugin.md"
  },
  {
    "id": "repository-37-graphql-api",
    "name": "GraphQL API",
    "description": "A purpose-built README layout for graphql api projects.",
    "target": "repository",
    "category": "GraphQL API",
    "file": "repository/repository-37-graphql-api.md"
  },
  {
    "id": "repository-38-web-scraper",
    "name": "Web Scraper",
    "description": "A purpose-built README layout for web scraper projects.",
    "target": "repository",
    "category": "Web Scraper",
    "file": "repository/repository-38-web-scraper.md"
  },
  {
    "id": "repository-39-scientific-research",
    "name": "Scientific Research",
    "description": "A purpose-built README layout for scientific research projects.",
    "target": "repository",
    "category": "Scientific Research",
    "file": "repository/repository-39-scientific-research.md"
  },
  {
    "id": "repository-40-benchmark-suite",
    "name": "Benchmark Suite",
    "description": "A purpose-built README layout for benchmark suite projects.",
    "target": "repository",
    "category": "Benchmark Suite",
    "file": "repository/repository-40-benchmark-suite.md"
  },
  {
    "id": "repository-41-starter-kit",
    "name": "Starter Kit",
    "description": "A purpose-built README layout for starter kit projects.",
    "target": "repository",
    "category": "Starter Kit",
    "file": "repository/repository-41-starter-kit.md"
  },
  {
    "id": "repository-42-api-wrapper",
    "name": "API Wrapper",
    "description": "A purpose-built README layout for api wrapper projects.",
    "target": "repository",
    "category": "API Wrapper",
    "file": "repository/repository-42-api-wrapper.md"
  },
  {
    "id": "repository-43-database-project",
    "name": "Database Project",
    "description": "A purpose-built README layout for database project projects.",
    "target": "repository",
    "category": "Database Project",
    "file": "repository/repository-43-database-project.md"
  },
  {
    "id": "repository-44-event-driven-system",
    "name": "Event-Driven System",
    "description": "A purpose-built README layout for event-driven system projects.",
    "target": "repository",
    "category": "Event-Driven System",
    "file": "repository/repository-44-event-driven-system.md"
  },
  {
    "id": "repository-45-edge-function",
    "name": "Edge Function",
    "description": "A purpose-built README layout for edge function projects.",
    "target": "repository",
    "category": "Edge Function",
    "file": "repository/repository-45-edge-function.md"
  },
  {
    "id": "repository-46-accessibility-tool",
    "name": "Accessibility Tool",
    "description": "A purpose-built README layout for accessibility tool projects.",
    "target": "repository",
    "category": "Accessibility Tool",
    "file": "repository/repository-46-accessibility-tool.md"
  },
  {
    "id": "repository-47-localization-project",
    "name": "Localization Project",
    "description": "A purpose-built README layout for localization project projects.",
    "target": "repository",
    "category": "Localization Project",
    "file": "repository/repository-47-localization-project.md"
  },
  {
    "id": "repository-48-command-framework",
    "name": "Command Framework",
    "description": "A purpose-built README layout for command framework projects.",
    "target": "repository",
    "category": "Command Framework",
    "file": "repository/repository-48-command-framework.md"
  },
  {
    "id": "repository-49-component-library",
    "name": "Component Library",
    "description": "A purpose-built README layout for component library projects.",
    "target": "repository",
    "category": "Component Library",
    "file": "repository/repository-49-component-library.md"
  },
  {
    "id": "repository-50-workflow-engine",
    "name": "Workflow Engine",
    "description": "A purpose-built README layout for workflow engine projects.",
    "target": "repository",
    "category": "Workflow Engine",
    "file": "repository/repository-50-workflow-engine.md"
  },
  {
    "id": "profile-01-software-engineer",
    "name": "Software Engineer",
    "description": "A tailored GitHub profile layout for software engineers.",
    "target": "profile",
    "category": "Software Engineer",
    "file": "profile/profile-01-software-engineer.md"
  },
  {
    "id": "profile-02-frontend-developer",
    "name": "Frontend Developer",
    "description": "A tailored GitHub profile layout for frontend developers.",
    "target": "profile",
    "category": "Frontend Developer",
    "file": "profile/profile-02-frontend-developer.md"
  },
  {
    "id": "profile-03-backend-engineer",
    "name": "Backend Engineer",
    "description": "A tailored GitHub profile layout for backend engineers.",
    "target": "profile",
    "category": "Backend Engineer",
    "file": "profile/profile-03-backend-engineer.md"
  },
  {
    "id": "profile-04-full-stack-developer",
    "name": "Full Stack Developer",
    "description": "A tailored GitHub profile layout for full stack developers.",
    "target": "profile",
    "category": "Full Stack Developer",
    "file": "profile/profile-04-full-stack-developer.md"
  },
  {
    "id": "profile-05-open-source-maintainer",
    "name": "Open Source Maintainer",
    "description": "A tailored GitHub profile layout for open source maintainers.",
    "target": "profile",
    "category": "Open Source Maintainer",
    "file": "profile/profile-05-open-source-maintainer.md"
  },
  {
    "id": "profile-06-devops-engineer",
    "name": "DevOps Engineer",
    "description": "A tailored GitHub profile layout for devops engineers.",
    "target": "profile",
    "category": "DevOps Engineer",
    "file": "profile/profile-06-devops-engineer.md"
  },
  {
    "id": "profile-07-cloud-engineer",
    "name": "Cloud Engineer",
    "description": "A tailored GitHub profile layout for cloud engineers.",
    "target": "profile",
    "category": "Cloud Engineer",
    "file": "profile/profile-07-cloud-engineer.md"
  },
  {
    "id": "profile-08-security-engineer",
    "name": "Security Engineer",
    "description": "A tailored GitHub profile layout for security engineers.",
    "target": "profile",
    "category": "Security Engineer",
    "file": "profile/profile-08-security-engineer.md"
  },
  {
    "id": "profile-09-data-engineer",
    "name": "Data Engineer",
    "description": "A tailored GitHub profile layout for data engineers.",
    "target": "profile",
    "category": "Data Engineer",
    "file": "profile/profile-09-data-engineer.md"
  },
  {
    "id": "profile-10-machine-learning-engineer",
    "name": "Machine Learning Engineer",
    "description": "A tailored GitHub profile layout for machine learning engineers.",
    "target": "profile",
    "category": "Machine Learning Engineer",
    "file": "profile/profile-10-machine-learning-engineer.md"
  },
  {
    "id": "profile-11-ai-engineer",
    "name": "AI Engineer",
    "description": "A tailored GitHub profile layout for ai engineers.",
    "target": "profile",
    "category": "AI Engineer",
    "file": "profile/profile-11-ai-engineer.md"
  },
  {
    "id": "profile-12-mobile-developer",
    "name": "Mobile Developer",
    "description": "A tailored GitHub profile layout for mobile developers.",
    "target": "profile",
    "category": "Mobile Developer",
    "file": "profile/profile-12-mobile-developer.md"
  },
  {
    "id": "profile-13-ios-developer",
    "name": "iOS Developer",
    "description": "A tailored GitHub profile layout for ios developers.",
    "target": "profile",
    "category": "iOS Developer",
    "file": "profile/profile-13-ios-developer.md"
  },
  {
    "id": "profile-14-android-developer",
    "name": "Android Developer",
    "description": "A tailored GitHub profile layout for android developers.",
    "target": "profile",
    "category": "Android Developer",
    "file": "profile/profile-14-android-developer.md"
  },
  {
    "id": "profile-15-react-developer",
    "name": "React Developer",
    "description": "A tailored GitHub profile layout for react developers.",
    "target": "profile",
    "category": "React Developer",
    "file": "profile/profile-15-react-developer.md"
  },
  {
    "id": "profile-16-typescript-developer",
    "name": "TypeScript Developer",
    "description": "A tailored GitHub profile layout for typescript developers.",
    "target": "profile",
    "category": "TypeScript Developer",
    "file": "profile/profile-16-typescript-developer.md"
  },
  {
    "id": "profile-17-python-developer",
    "name": "Python Developer",
    "description": "A tailored GitHub profile layout for python developers.",
    "target": "profile",
    "category": "Python Developer",
    "file": "profile/profile-17-python-developer.md"
  },
  {
    "id": "profile-18-rust-developer",
    "name": "Rust Developer",
    "description": "A tailored GitHub profile layout for rust developers.",
    "target": "profile",
    "category": "Rust Developer",
    "file": "profile/profile-18-rust-developer.md"
  },
  {
    "id": "profile-19-go-developer",
    "name": "Go Developer",
    "description": "A tailored GitHub profile layout for go developers.",
    "target": "profile",
    "category": "Go Developer",
    "file": "profile/profile-19-go-developer.md"
  },
  {
    "id": "profile-20-java-developer",
    "name": "Java Developer",
    "description": "A tailored GitHub profile layout for java developers.",
    "target": "profile",
    "category": "Java Developer",
    "file": "profile/profile-20-java-developer.md"
  },
  {
    "id": "profile-21-c-c-developer",
    "name": "C/C++ Developer",
    "description": "A tailored GitHub profile layout for c/c++ developers.",
    "target": "profile",
    "category": "C/C++ Developer",
    "file": "profile/profile-21-c-c-developer.md"
  },
  {
    "id": "profile-22-game-developer",
    "name": "Game Developer",
    "description": "A tailored GitHub profile layout for game developers.",
    "target": "profile",
    "category": "Game Developer",
    "file": "profile/profile-22-game-developer.md"
  },
  {
    "id": "profile-23-indie-hacker",
    "name": "Indie Hacker",
    "description": "A tailored GitHub profile layout for indie hackers.",
    "target": "profile",
    "category": "Indie Hacker",
    "file": "profile/profile-23-indie-hacker.md"
  },
  {
    "id": "profile-24-product-engineer",
    "name": "Product Engineer",
    "description": "A tailored GitHub profile layout for product engineers.",
    "target": "profile",
    "category": "Product Engineer",
    "file": "profile/profile-24-product-engineer.md"
  },
  {
    "id": "profile-25-ui-engineer",
    "name": "UI Engineer",
    "description": "A tailored GitHub profile layout for ui engineers.",
    "target": "profile",
    "category": "UI Engineer",
    "file": "profile/profile-25-ui-engineer.md"
  },
  {
    "id": "profile-26-ux-engineer",
    "name": "UX Engineer",
    "description": "A tailored GitHub profile layout for ux engineers.",
    "target": "profile",
    "category": "UX Engineer",
    "file": "profile/profile-26-ux-engineer.md"
  },
  {
    "id": "profile-27-technical-writer",
    "name": "Technical Writer",
    "description": "A tailored GitHub profile layout for technical writers.",
    "target": "profile",
    "category": "Technical Writer",
    "file": "profile/profile-27-technical-writer.md"
  },
  {
    "id": "profile-28-researcher",
    "name": "Researcher",
    "description": "A tailored GitHub profile layout for researchers.",
    "target": "profile",
    "category": "Researcher",
    "file": "profile/profile-28-researcher.md"
  },
  {
    "id": "profile-29-student-developer",
    "name": "Student Developer",
    "description": "A tailored GitHub profile layout for student developers.",
    "target": "profile",
    "category": "Student Developer",
    "file": "profile/profile-29-student-developer.md"
  },
  {
    "id": "profile-30-career-changer",
    "name": "Career Changer",
    "description": "A tailored GitHub profile layout for career changers.",
    "target": "profile",
    "category": "Career Changer",
    "file": "profile/profile-30-career-changer.md"
  },
  {
    "id": "profile-31-freelancer",
    "name": "Freelancer",
    "description": "A tailored GitHub profile layout for freelancers.",
    "target": "profile",
    "category": "Freelancer",
    "file": "profile/profile-31-freelancer.md"
  },
  {
    "id": "profile-32-consultant",
    "name": "Consultant",
    "description": "A tailored GitHub profile layout for consultants.",
    "target": "profile",
    "category": "Consultant",
    "file": "profile/profile-32-consultant.md"
  },
  {
    "id": "profile-33-founder",
    "name": "Founder",
    "description": "A tailored GitHub profile layout for founders.",
    "target": "profile",
    "category": "Founder",
    "file": "profile/profile-33-founder.md"
  },
  {
    "id": "profile-34-tech-lead",
    "name": "Tech Lead",
    "description": "A tailored GitHub profile layout for tech leads.",
    "target": "profile",
    "category": "Tech Lead",
    "file": "profile/profile-34-tech-lead.md"
  },
  {
    "id": "profile-35-architect",
    "name": "Architect",
    "description": "A tailored GitHub profile layout for architects.",
    "target": "profile",
    "category": "Architect",
    "file": "profile/profile-35-architect.md"
  },
  {
    "id": "profile-36-sre",
    "name": "SRE",
    "description": "A tailored GitHub profile layout for sres.",
    "target": "profile",
    "category": "SRE",
    "file": "profile/profile-36-sre.md"
  },
  {
    "id": "profile-37-platform-engineer",
    "name": "Platform Engineer",
    "description": "A tailored GitHub profile layout for platform engineers.",
    "target": "profile",
    "category": "Platform Engineer",
    "file": "profile/profile-37-platform-engineer.md"
  },
  {
    "id": "profile-38-database-engineer",
    "name": "Database Engineer",
    "description": "A tailored GitHub profile layout for database engineers.",
    "target": "profile",
    "category": "Database Engineer",
    "file": "profile/profile-38-database-engineer.md"
  },
  {
    "id": "profile-39-blockchain-developer",
    "name": "Blockchain Developer",
    "description": "A tailored GitHub profile layout for blockchain developers.",
    "target": "profile",
    "category": "Blockchain Developer",
    "file": "profile/profile-39-blockchain-developer.md"
  },
  {
    "id": "profile-40-embedded-engineer",
    "name": "Embedded Engineer",
    "description": "A tailored GitHub profile layout for embedded engineers.",
    "target": "profile",
    "category": "Embedded Engineer",
    "file": "profile/profile-40-embedded-engineer.md"
  },
  {
    "id": "profile-41-robotics-engineer",
    "name": "Robotics Engineer",
    "description": "A tailored GitHub profile layout for robotics engineers.",
    "target": "profile",
    "category": "Robotics Engineer",
    "file": "profile/profile-41-robotics-engineer.md"
  },
  {
    "id": "profile-42-creative-coder",
    "name": "Creative Coder",
    "description": "A tailored GitHub profile layout for creative coders.",
    "target": "profile",
    "category": "Creative Coder",
    "file": "profile/profile-42-creative-coder.md"
  },
  {
    "id": "profile-43-oss-contributor",
    "name": "OSS Contributor",
    "description": "A tailored GitHub profile layout for oss contributors.",
    "target": "profile",
    "category": "OSS Contributor",
    "file": "profile/profile-43-oss-contributor.md"
  },
  {
    "id": "profile-44-api-designer",
    "name": "API Designer",
    "description": "A tailored GitHub profile layout for api designers.",
    "target": "profile",
    "category": "API Designer",
    "file": "profile/profile-44-api-designer.md"
  },
  {
    "id": "profile-45-automation-engineer",
    "name": "Automation Engineer",
    "description": "A tailored GitHub profile layout for automation engineers.",
    "target": "profile",
    "category": "Automation Engineer",
    "file": "profile/profile-45-automation-engineer.md"
  },
  {
    "id": "profile-46-no-code-builder",
    "name": "No-Code Builder",
    "description": "A tailored GitHub profile layout for no-code builders.",
    "target": "profile",
    "category": "No-Code Builder",
    "file": "profile/profile-46-no-code-builder.md"
  },
  {
    "id": "profile-47-technical-artist",
    "name": "Technical Artist",
    "description": "A tailored GitHub profile layout for technical artists.",
    "target": "profile",
    "category": "Technical Artist",
    "file": "profile/profile-47-technical-artist.md"
  },
  {
    "id": "profile-48-open-source-advocate",
    "name": "Open Source Advocate",
    "description": "A tailored GitHub profile layout for open source advocates.",
    "target": "profile",
    "category": "Open Source Advocate",
    "file": "profile/profile-48-open-source-advocate.md"
  },
  {
    "id": "profile-49-minimal-professional",
    "name": "Minimal Professional",
    "description": "A tailored GitHub profile layout for minimal professionals.",
    "target": "profile",
    "category": "Minimal Professional",
    "file": "profile/profile-49-minimal-professional.md"
  },
  {
    "id": "profile-50-portfolio-first",
    "name": "Portfolio First",
    "description": "A tailored GitHub profile layout for portfolio firsts.",
    "target": "profile",
    "category": "Portfolio First",
    "file": "profile/profile-50-portfolio-first.md"
  }
];
export const templates = catalogue;
export function templatesFor(target: Target): TemplateDefinition[] { return catalogue.filter((item) => item.target === target); }
export function categoriesFor(target: Target): string[] { return [...new Set(templatesFor(target).map((item) => item.category))]; }
export function getTemplateSource(template: TemplateDefinition): string { const root=join(dirname(fileURLToPath(import.meta.url)),".."); return readFileSync(join(root,"templates",template.file),"utf8"); }
