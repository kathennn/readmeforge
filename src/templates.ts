import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import type { Target, TemplateDefinition } from "./types.js";
const catalogue: TemplateDefinition[] = [
  {
    "id": "repository-01-saas-product",
    "name": "SaaS Product",
    "description": "A specialized README blueprint for saas product projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "SaaS Product",
    "file": "repository/repository-01-saas-product.md"
  },
  {
    "id": "repository-02-open-source-library",
    "name": "Open Source Library",
    "description": "A specialized README blueprint for open source library projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "Open Source Library",
    "file": "repository/repository-02-open-source-library.md"
  },
  {
    "id": "repository-03-cli-utility",
    "name": "CLI Utility",
    "description": "A specialized README blueprint for cli utility projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "CLI Utility",
    "file": "repository/repository-03-cli-utility.md"
  },
  {
    "id": "repository-04-rest-api",
    "name": "REST API",
    "description": "A specialized README blueprint for rest api projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "REST API",
    "file": "repository/repository-04-rest-api.md"
  },
  {
    "id": "repository-05-developer-sdk",
    "name": "Developer SDK",
    "description": "A specialized README blueprint for developer sdk projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "Developer SDK",
    "file": "repository/repository-05-developer-sdk.md"
  },
  {
    "id": "repository-06-web-application",
    "name": "Web Application",
    "description": "A specialized README blueprint for web application projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "Web Application",
    "file": "repository/repository-06-web-application.md"
  },
  {
    "id": "repository-07-mobile-application",
    "name": "Mobile Application",
    "description": "A specialized README blueprint for mobile application projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "Mobile Application",
    "file": "repository/repository-07-mobile-application.md"
  },
  {
    "id": "repository-08-static-website",
    "name": "Static Website",
    "description": "A specialized README blueprint for static website projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "Static Website",
    "file": "repository/repository-08-static-website.md"
  },
  {
    "id": "repository-09-backend-service",
    "name": "Backend Service",
    "description": "A specialized README blueprint for backend service projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "Backend Service",
    "file": "repository/repository-09-backend-service.md"
  },
  {
    "id": "repository-10-microservice",
    "name": "Microservice",
    "description": "A specialized README blueprint for microservice projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "Microservice",
    "file": "repository/repository-10-microservice.md"
  },
  {
    "id": "repository-11-data-pipeline",
    "name": "Data Pipeline",
    "description": "A specialized README blueprint for data pipeline projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "Data Pipeline",
    "file": "repository/repository-11-data-pipeline.md"
  },
  {
    "id": "repository-12-machine-learning",
    "name": "Machine Learning",
    "description": "A specialized README blueprint for machine learning projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "Machine Learning",
    "file": "repository/repository-12-machine-learning.md"
  },
  {
    "id": "repository-13-ai-agent",
    "name": "AI Agent",
    "description": "A specialized README blueprint for ai agent projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "AI Agent",
    "file": "repository/repository-13-ai-agent.md"
  },
  {
    "id": "repository-14-browser-extension",
    "name": "Browser Extension",
    "description": "A specialized README blueprint for browser extension projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "Browser Extension",
    "file": "repository/repository-14-browser-extension.md"
  },
  {
    "id": "repository-15-vs-code-extension",
    "name": "VS Code Extension",
    "description": "A specialized README blueprint for vs code extension projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "VS Code Extension",
    "file": "repository/repository-15-vs-code-extension.md"
  },
  {
    "id": "repository-16-game-project",
    "name": "Game Project",
    "description": "A specialized README blueprint for game project projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "Game Project",
    "file": "repository/repository-16-game-project.md"
  },
  {
    "id": "repository-17-rust-crate",
    "name": "Rust Crate",
    "description": "A specialized README blueprint for rust crate projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "Rust Crate",
    "file": "repository/repository-17-rust-crate.md"
  },
  {
    "id": "repository-18-python-package",
    "name": "Python Package",
    "description": "A specialized README blueprint for python package projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "Python Package",
    "file": "repository/repository-18-python-package.md"
  },
  {
    "id": "repository-19-go-module",
    "name": "Go Module",
    "description": "A specialized README blueprint for go module projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "Go Module",
    "file": "repository/repository-19-go-module.md"
  },
  {
    "id": "repository-20-javascript-package",
    "name": "JavaScript Package",
    "description": "A specialized README blueprint for javascript package projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "JavaScript Package",
    "file": "repository/repository-20-javascript-package.md"
  },
  {
    "id": "repository-21-react-component",
    "name": "React Component",
    "description": "A specialized README blueprint for react component projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "React Component",
    "file": "repository/repository-21-react-component.md"
  },
  {
    "id": "repository-22-design-system",
    "name": "Design System",
    "description": "A specialized README blueprint for design system projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "Design System",
    "file": "repository/repository-22-design-system.md"
  },
  {
    "id": "repository-23-infrastructure-as-code",
    "name": "Infrastructure as Code",
    "description": "A specialized README blueprint for infrastructure as code projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "Infrastructure as Code",
    "file": "repository/repository-23-infrastructure-as-code.md"
  },
  {
    "id": "repository-24-terraform-module",
    "name": "Terraform Module",
    "description": "A specialized README blueprint for terraform module projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "Terraform Module",
    "file": "repository/repository-24-terraform-module.md"
  },
  {
    "id": "repository-25-docker-image",
    "name": "Docker Image",
    "description": "A specialized README blueprint for docker image projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "Docker Image",
    "file": "repository/repository-25-docker-image.md"
  },
  {
    "id": "repository-26-kubernetes-operator",
    "name": "Kubernetes Operator",
    "description": "A specialized README blueprint for kubernetes operator projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "Kubernetes Operator",
    "file": "repository/repository-26-kubernetes-operator.md"
  },
  {
    "id": "repository-27-github-action",
    "name": "GitHub Action",
    "description": "A specialized README blueprint for github action projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "GitHub Action",
    "file": "repository/repository-27-github-action.md"
  },
  {
    "id": "repository-28-github-template",
    "name": "GitHub Template",
    "description": "A specialized README blueprint for github template projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "GitHub Template",
    "file": "repository/repository-28-github-template.md"
  },
  {
    "id": "repository-29-automation-script",
    "name": "Automation Script",
    "description": "A specialized README blueprint for automation script projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "Automation Script",
    "file": "repository/repository-29-automation-script.md"
  },
  {
    "id": "repository-30-dotfiles",
    "name": "Dotfiles",
    "description": "A specialized README blueprint for dotfiles projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "Dotfiles",
    "file": "repository/repository-30-dotfiles.md"
  },
  {
    "id": "repository-31-homelab",
    "name": "Homelab",
    "description": "A specialized README blueprint for homelab projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "Homelab",
    "file": "repository/repository-31-homelab.md"
  },
  {
    "id": "repository-32-security-tool",
    "name": "Security Tool",
    "description": "A specialized README blueprint for security tool projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "Security Tool",
    "file": "repository/repository-32-security-tool.md"
  },
  {
    "id": "repository-33-developer-tool",
    "name": "Developer Tool",
    "description": "A specialized README blueprint for developer tool projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "Developer Tool",
    "file": "repository/repository-33-developer-tool.md"
  },
  {
    "id": "repository-34-documentation-site",
    "name": "Documentation Site",
    "description": "A specialized README blueprint for documentation site projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "Documentation Site",
    "file": "repository/repository-34-documentation-site.md"
  },
  {
    "id": "repository-35-monorepo",
    "name": "Monorepo",
    "description": "A specialized README blueprint for monorepo projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "Monorepo",
    "file": "repository/repository-35-monorepo.md"
  },
  {
    "id": "repository-36-plugin",
    "name": "Plugin",
    "description": "A specialized README blueprint for plugin projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "Plugin",
    "file": "repository/repository-36-plugin.md"
  },
  {
    "id": "repository-37-graphql-api",
    "name": "GraphQL API",
    "description": "A specialized README blueprint for graphql api projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "GraphQL API",
    "file": "repository/repository-37-graphql-api.md"
  },
  {
    "id": "repository-38-web-scraper",
    "name": "Web Scraper",
    "description": "A specialized README blueprint for web scraper projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "Web Scraper",
    "file": "repository/repository-38-web-scraper.md"
  },
  {
    "id": "repository-39-scientific-research",
    "name": "Scientific Research",
    "description": "A specialized README blueprint for scientific research projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "Scientific Research",
    "file": "repository/repository-39-scientific-research.md"
  },
  {
    "id": "repository-40-benchmark-suite",
    "name": "Benchmark Suite",
    "description": "A specialized README blueprint for benchmark suite projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "Benchmark Suite",
    "file": "repository/repository-40-benchmark-suite.md"
  },
  {
    "id": "repository-41-starter-kit",
    "name": "Starter Kit",
    "description": "A specialized README blueprint for starter kit projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "Starter Kit",
    "file": "repository/repository-41-starter-kit.md"
  },
  {
    "id": "repository-42-api-wrapper",
    "name": "API Wrapper",
    "description": "A specialized README blueprint for api wrapper projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "API Wrapper",
    "file": "repository/repository-42-api-wrapper.md"
  },
  {
    "id": "repository-43-database-project",
    "name": "Database Project",
    "description": "A specialized README blueprint for database project projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "Database Project",
    "file": "repository/repository-43-database-project.md"
  },
  {
    "id": "repository-44-event-driven-system",
    "name": "Event-Driven System",
    "description": "A specialized README blueprint for event-driven system projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "Event-Driven System",
    "file": "repository/repository-44-event-driven-system.md"
  },
  {
    "id": "repository-45-edge-function",
    "name": "Edge Function",
    "description": "A specialized README blueprint for edge function projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "Edge Function",
    "file": "repository/repository-45-edge-function.md"
  },
  {
    "id": "repository-46-accessibility-tool",
    "name": "Accessibility Tool",
    "description": "A specialized README blueprint for accessibility tool projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "Accessibility Tool",
    "file": "repository/repository-46-accessibility-tool.md"
  },
  {
    "id": "repository-47-localization-project",
    "name": "Localization Project",
    "description": "A specialized README blueprint for localization project projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "Localization Project",
    "file": "repository/repository-47-localization-project.md"
  },
  {
    "id": "repository-48-command-framework",
    "name": "Command Framework",
    "description": "A specialized README blueprint for command framework projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "Command Framework",
    "file": "repository/repository-48-command-framework.md"
  },
  {
    "id": "repository-49-component-library",
    "name": "Component Library",
    "description": "A specialized README blueprint for component library projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "Component Library",
    "file": "repository/repository-49-component-library.md"
  },
  {
    "id": "repository-50-workflow-engine",
    "name": "Workflow Engine",
    "description": "A specialized README blueprint for workflow engine projects, with domain-specific documentation prompts and practical adoption guidance.",
    "target": "repository",
    "category": "Workflow Engine",
    "file": "repository/repository-50-workflow-engine.md"
  },
  {
    "id": "profile-01-software-engineer",
    "name": "Software Engineer",
    "description": "A focused GitHub profile blueprint for software engineer, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "Software Engineer",
    "file": "profile/profile-01-software-engineer.md"
  },
  {
    "id": "profile-02-frontend-developer",
    "name": "Frontend Developer",
    "description": "A focused GitHub profile blueprint for frontend developer, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "Frontend Developer",
    "file": "profile/profile-02-frontend-developer.md"
  },
  {
    "id": "profile-03-backend-engineer",
    "name": "Backend Engineer",
    "description": "A focused GitHub profile blueprint for backend engineer, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "Backend Engineer",
    "file": "profile/profile-03-backend-engineer.md"
  },
  {
    "id": "profile-04-full-stack-developer",
    "name": "Full Stack Developer",
    "description": "A focused GitHub profile blueprint for full stack developer, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "Full Stack Developer",
    "file": "profile/profile-04-full-stack-developer.md"
  },
  {
    "id": "profile-05-open-source-maintainer",
    "name": "Open Source Maintainer",
    "description": "A focused GitHub profile blueprint for open source maintainer, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "Open Source Maintainer",
    "file": "profile/profile-05-open-source-maintainer.md"
  },
  {
    "id": "profile-06-devops-engineer",
    "name": "DevOps Engineer",
    "description": "A focused GitHub profile blueprint for devops engineer, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "DevOps Engineer",
    "file": "profile/profile-06-devops-engineer.md"
  },
  {
    "id": "profile-07-cloud-engineer",
    "name": "Cloud Engineer",
    "description": "A focused GitHub profile blueprint for cloud engineer, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "Cloud Engineer",
    "file": "profile/profile-07-cloud-engineer.md"
  },
  {
    "id": "profile-08-security-engineer",
    "name": "Security Engineer",
    "description": "A focused GitHub profile blueprint for security engineer, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "Security Engineer",
    "file": "profile/profile-08-security-engineer.md"
  },
  {
    "id": "profile-09-data-engineer",
    "name": "Data Engineer",
    "description": "A focused GitHub profile blueprint for data engineer, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "Data Engineer",
    "file": "profile/profile-09-data-engineer.md"
  },
  {
    "id": "profile-10-machine-learning-engineer",
    "name": "Machine Learning Engineer",
    "description": "A focused GitHub profile blueprint for machine learning engineer, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "Machine Learning Engineer",
    "file": "profile/profile-10-machine-learning-engineer.md"
  },
  {
    "id": "profile-11-ai-engineer",
    "name": "AI Engineer",
    "description": "A focused GitHub profile blueprint for ai engineer, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "AI Engineer",
    "file": "profile/profile-11-ai-engineer.md"
  },
  {
    "id": "profile-12-mobile-developer",
    "name": "Mobile Developer",
    "description": "A focused GitHub profile blueprint for mobile developer, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "Mobile Developer",
    "file": "profile/profile-12-mobile-developer.md"
  },
  {
    "id": "profile-13-ios-developer",
    "name": "iOS Developer",
    "description": "A focused GitHub profile blueprint for ios developer, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "iOS Developer",
    "file": "profile/profile-13-ios-developer.md"
  },
  {
    "id": "profile-14-android-developer",
    "name": "Android Developer",
    "description": "A focused GitHub profile blueprint for android developer, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "Android Developer",
    "file": "profile/profile-14-android-developer.md"
  },
  {
    "id": "profile-15-react-developer",
    "name": "React Developer",
    "description": "A focused GitHub profile blueprint for react developer, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "React Developer",
    "file": "profile/profile-15-react-developer.md"
  },
  {
    "id": "profile-16-typescript-developer",
    "name": "TypeScript Developer",
    "description": "A focused GitHub profile blueprint for typescript developer, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "TypeScript Developer",
    "file": "profile/profile-16-typescript-developer.md"
  },
  {
    "id": "profile-17-python-developer",
    "name": "Python Developer",
    "description": "A focused GitHub profile blueprint for python developer, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "Python Developer",
    "file": "profile/profile-17-python-developer.md"
  },
  {
    "id": "profile-18-rust-developer",
    "name": "Rust Developer",
    "description": "A focused GitHub profile blueprint for rust developer, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "Rust Developer",
    "file": "profile/profile-18-rust-developer.md"
  },
  {
    "id": "profile-19-go-developer",
    "name": "Go Developer",
    "description": "A focused GitHub profile blueprint for go developer, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "Go Developer",
    "file": "profile/profile-19-go-developer.md"
  },
  {
    "id": "profile-20-java-developer",
    "name": "Java Developer",
    "description": "A focused GitHub profile blueprint for java developer, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "Java Developer",
    "file": "profile/profile-20-java-developer.md"
  },
  {
    "id": "profile-21-c-c-developer",
    "name": "C/C++ Developer",
    "description": "A focused GitHub profile blueprint for c/c++ developer, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "C/C++ Developer",
    "file": "profile/profile-21-c-c-developer.md"
  },
  {
    "id": "profile-22-game-developer",
    "name": "Game Developer",
    "description": "A focused GitHub profile blueprint for game developer, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "Game Developer",
    "file": "profile/profile-22-game-developer.md"
  },
  {
    "id": "profile-23-indie-hacker",
    "name": "Indie Hacker",
    "description": "A focused GitHub profile blueprint for indie hacker, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "Indie Hacker",
    "file": "profile/profile-23-indie-hacker.md"
  },
  {
    "id": "profile-24-product-engineer",
    "name": "Product Engineer",
    "description": "A focused GitHub profile blueprint for product engineer, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "Product Engineer",
    "file": "profile/profile-24-product-engineer.md"
  },
  {
    "id": "profile-25-ui-engineer",
    "name": "UI Engineer",
    "description": "A focused GitHub profile blueprint for ui engineer, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "UI Engineer",
    "file": "profile/profile-25-ui-engineer.md"
  },
  {
    "id": "profile-26-ux-engineer",
    "name": "UX Engineer",
    "description": "A focused GitHub profile blueprint for ux engineer, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "UX Engineer",
    "file": "profile/profile-26-ux-engineer.md"
  },
  {
    "id": "profile-27-technical-writer",
    "name": "Technical Writer",
    "description": "A focused GitHub profile blueprint for technical writer, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "Technical Writer",
    "file": "profile/profile-27-technical-writer.md"
  },
  {
    "id": "profile-28-researcher",
    "name": "Researcher",
    "description": "A focused GitHub profile blueprint for researcher, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "Researcher",
    "file": "profile/profile-28-researcher.md"
  },
  {
    "id": "profile-29-student-developer",
    "name": "Student Developer",
    "description": "A focused GitHub profile blueprint for student developer, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "Student Developer",
    "file": "profile/profile-29-student-developer.md"
  },
  {
    "id": "profile-30-career-changer",
    "name": "Career Changer",
    "description": "A focused GitHub profile blueprint for career changer, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "Career Changer",
    "file": "profile/profile-30-career-changer.md"
  },
  {
    "id": "profile-31-freelancer",
    "name": "Freelancer",
    "description": "A focused GitHub profile blueprint for freelancer, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "Freelancer",
    "file": "profile/profile-31-freelancer.md"
  },
  {
    "id": "profile-32-consultant",
    "name": "Consultant",
    "description": "A focused GitHub profile blueprint for consultant, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "Consultant",
    "file": "profile/profile-32-consultant.md"
  },
  {
    "id": "profile-33-founder",
    "name": "Founder",
    "description": "A focused GitHub profile blueprint for founder, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "Founder",
    "file": "profile/profile-33-founder.md"
  },
  {
    "id": "profile-34-tech-lead",
    "name": "Tech Lead",
    "description": "A focused GitHub profile blueprint for tech lead, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "Tech Lead",
    "file": "profile/profile-34-tech-lead.md"
  },
  {
    "id": "profile-35-architect",
    "name": "Architect",
    "description": "A focused GitHub profile blueprint for architect, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "Architect",
    "file": "profile/profile-35-architect.md"
  },
  {
    "id": "profile-36-sre",
    "name": "SRE",
    "description": "A focused GitHub profile blueprint for sre, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "SRE",
    "file": "profile/profile-36-sre.md"
  },
  {
    "id": "profile-37-platform-engineer",
    "name": "Platform Engineer",
    "description": "A focused GitHub profile blueprint for platform engineer, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "Platform Engineer",
    "file": "profile/profile-37-platform-engineer.md"
  },
  {
    "id": "profile-38-database-engineer",
    "name": "Database Engineer",
    "description": "A focused GitHub profile blueprint for database engineer, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "Database Engineer",
    "file": "profile/profile-38-database-engineer.md"
  },
  {
    "id": "profile-39-blockchain-developer",
    "name": "Blockchain Developer",
    "description": "A focused GitHub profile blueprint for blockchain developer, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "Blockchain Developer",
    "file": "profile/profile-39-blockchain-developer.md"
  },
  {
    "id": "profile-40-embedded-engineer",
    "name": "Embedded Engineer",
    "description": "A focused GitHub profile blueprint for embedded engineer, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "Embedded Engineer",
    "file": "profile/profile-40-embedded-engineer.md"
  },
  {
    "id": "profile-41-robotics-engineer",
    "name": "Robotics Engineer",
    "description": "A focused GitHub profile blueprint for robotics engineer, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "Robotics Engineer",
    "file": "profile/profile-41-robotics-engineer.md"
  },
  {
    "id": "profile-42-creative-coder",
    "name": "Creative Coder",
    "description": "A focused GitHub profile blueprint for creative coder, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "Creative Coder",
    "file": "profile/profile-42-creative-coder.md"
  },
  {
    "id": "profile-43-oss-contributor",
    "name": "OSS Contributor",
    "description": "A focused GitHub profile blueprint for oss contributor, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "OSS Contributor",
    "file": "profile/profile-43-oss-contributor.md"
  },
  {
    "id": "profile-44-api-designer",
    "name": "API Designer",
    "description": "A focused GitHub profile blueprint for api designer, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "API Designer",
    "file": "profile/profile-44-api-designer.md"
  },
  {
    "id": "profile-45-automation-engineer",
    "name": "Automation Engineer",
    "description": "A focused GitHub profile blueprint for automation engineer, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "Automation Engineer",
    "file": "profile/profile-45-automation-engineer.md"
  },
  {
    "id": "profile-46-no-code-builder",
    "name": "No-Code Builder",
    "description": "A focused GitHub profile blueprint for no-code builder, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "No-Code Builder",
    "file": "profile/profile-46-no-code-builder.md"
  },
  {
    "id": "profile-47-technical-artist",
    "name": "Technical Artist",
    "description": "A focused GitHub profile blueprint for technical artist, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "Technical Artist",
    "file": "profile/profile-47-technical-artist.md"
  },
  {
    "id": "profile-48-open-source-advocate",
    "name": "Open Source Advocate",
    "description": "A focused GitHub profile blueprint for open source advocate, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "Open Source Advocate",
    "file": "profile/profile-48-open-source-advocate.md"
  },
  {
    "id": "profile-49-minimal-professional",
    "name": "Minimal Professional",
    "description": "A focused GitHub profile blueprint for minimal professional, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "Minimal Professional",
    "file": "profile/profile-49-minimal-professional.md"
  },
  {
    "id": "profile-50-portfolio-first",
    "name": "Portfolio First",
    "description": "A focused GitHub profile blueprint for portfolio first, designed to surface relevant skills, proof of work, and professional direction.",
    "target": "profile",
    "category": "Portfolio First",
    "file": "profile/profile-50-portfolio-first.md"
  }
];
export const templates = catalogue;
export function templatesFor(target: Target): TemplateDefinition[] { return catalogue.filter((item) => item.target === target); }
export function categoriesFor(target: Target): string[] { return [...new Set(templatesFor(target).map((item) => item.category))]; }
export function getTemplateSource(template: TemplateDefinition): string { const root=join(dirname(fileURLToPath(import.meta.url)), ".."); return readFileSync(join(root, "templates", template.file), "utf8"); }
