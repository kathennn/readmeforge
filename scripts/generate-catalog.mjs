import { mkdirSync, writeFileSync, copyFileSync } from "node:fs";
import { join } from "node:path";
const repoNames = ["SaaS Product","Open Source Library","CLI Utility","REST API","Developer SDK","Web Application","Mobile Application","Static Website","Backend Service","Microservice","Data Pipeline","Machine Learning","AI Agent","Browser Extension","VS Code Extension","Game Project","Rust Crate","Python Package","Go Module","JavaScript Package","React Component","Design System","Infrastructure as Code","Terraform Module","Docker Image","Kubernetes Operator","GitHub Action","GitHub Template","Automation Script","Dotfiles","Homelab","Security Tool","Developer Tool","Documentation Site","Monorepo","Plugin","GraphQL API","Web Scraper","Scientific Research","Benchmark Suite","Starter Kit","API Wrapper","Database Project","Event-Driven System","Edge Function","Accessibility Tool","Localization Project","Command Framework","Component Library","Workflow Engine"];
const profileNames = ["Software Engineer","Frontend Developer","Backend Engineer","Full Stack Developer","Open Source Maintainer","DevOps Engineer","Cloud Engineer","Security Engineer","Data Engineer","Machine Learning Engineer","AI Engineer","Mobile Developer","iOS Developer","Android Developer","React Developer","TypeScript Developer","Python Developer","Rust Developer","Go Developer","Java Developer","C/C++ Developer","Game Developer","Indie Hacker","Product Engineer","UI Engineer","UX Engineer","Technical Writer","Researcher","Student Developer","Career Changer","Freelancer","Consultant","Founder","Tech Lead","Architect","SRE","Platform Engineer","Database Engineer","Blockchain Developer","Embedded Engineer","Robotics Engineer","Creative Coder","OSS Contributor","API Designer","Automation Engineer","No-Code Builder","Technical Artist","Open Source Advocate","Minimal Professional","Portfolio First"];
const repoSections = [
["Overview","Why it exists","Key capabilities","Architecture","Requirements","Installation","Quick start","Configuration","Development","Testing","Deployment","Troubleshooting","Roadmap","Contributing","License"],
["Project goals","Features","Supported platforms","Prerequisites","Install","First run","Usage examples","API reference","Environment variables","Build","Release process","Known limitations","Support"],
["Service overview","System design","Dependencies","Local setup","Configuration","Run the service","Endpoints and workflows","Observability","Operations runbook","Failure recovery","Security","Maintenance"],
["Problem statement","Approach","Data sources","Reproducibility","Environment setup","Run the workflow","Evaluation","Results","Limitations","Citation","Further work"],
["What it does","Command reference","Install","Interactive walkthrough","Options and flags","Recipes","Shell integration","Exit codes","Troubleshooting","Development"],
["Package overview","Compatibility","Installation","Quick example","Core concepts","API surface","Examples","Error handling","Performance","Versioning","Contributing"],
["Product tour","Use cases","Screenshots","Requirements","Setup","User guide","Settings","Accessibility","Build and release","Privacy","FAQ"],
["Architecture","Infrastructure","Provisioning","Secrets and credentials","Plan changes","Apply safely","Environments","State and backups","Monitoring","Recovery","Security"],
["Purpose and scope","Safe use","Capabilities","Install","Quick start","Inputs and outputs","Interpret results","Limitations","Responsible disclosure","Support"],
["Repository map","Workspace setup","Available commands","Package boundaries","Testing strategy","Build artifacts","Release workflow","Contribution guide","Governance","License"]
];
const profileSections = [
["About","What I build","Technical toolkit","Selected projects","Current focus","Learning","Let's connect"],
["Introduction","Core skills","Tools and technologies","Featured repositories","Engineering interests","Community","Contact"],
["My journey","Specialties","Projects and experiments","How I work","Current goals","Writing and talks","Find me"],
["Professional summary","Experience highlights","Technical strengths","Portfolio","Principles","Learning and development","Contact"],
["What I make","Products and experiments","My toolkit","Selected work","Build notes","Now","Links"],
["Open source work","Projects I maintain","Contributions","Community","Ways to collaborate","Current focus","Contact"],
["Research interests","Methods and tools","Selected work","Publications and writing","Open datasets","Collaborations","Contact"],
["Design and engineering","Interfaces I have built","Component toolkit","Accessibility","Selected projects","Current explorations","Connect"],
["Cloud and infrastructure","Platforms and tools","Systems I have built","Reliability principles","Current learning","Selected work","Contact"],
["Creative toolkit","Experiments and sketches","Selected projects","Inspiration","Current explorations","Community","Elsewhere"]
];
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const all=[];
for(const [target,names,pools] of [["repository",repoNames,repoSections],["profile",profileNames,profileSections]]){
 for(let i=0;i<names.length;i++){
  const name=names[i], id=target+"-"+String(i+1).padStart(2,"0")+"-"+slug(name);
  const sections=pools[i%pools.length].slice();
  const description=target==="repository" ? "A purpose-built README layout for "+name.toLowerCase()+" projects." : "A tailored GitHub profile layout for "+name.toLowerCase()+"s.";
  const title=target==="repository"?"{{project_name}}":"{{display_name}}";
  const subtitle=target==="repository"?"{{description}}":"{{tagline}}";
  const fields=target==="repository"?["{{overview}}","{{features}}","{{architecture}}","{{installation}}","{{usage_example}}","{{configuration}}","{{development}}","{{tests}}","{{support}}","{{license}}"]:["{{about}}","{{strengths}}","{{technologies}}","{{featured_work}}","{{approach}}","{{current_focus}}","{{learning}}","{{community}}","{{contact}}"];
  const lines=["# "+title,"","> "+subtitle,"","<!-- ReadmeForge template: "+id+" | "+description+" -->",""];
  sections.forEach((h,j)=>lines.push("## "+h,"",fields[j%fields.length],""));
  lines.push("---","<sub>"+name+" edition · "+id+" · Verify every detail before publishing.</sub>","");
  const entry={id,name,description,target,category:name,file:target+"/"+id+".md",sections};
  all.push(entry);
  mkdirSync(join("templates",target),{recursive:true});
  writeFileSync(join("templates",entry.file),lines.join("\n"));
 }
}
writeFileSync("templates/catalog.json",JSON.stringify({version:1,total:all.length,repository:repoNames.length,profile:profileNames.length,templates:all},null,2)+"\n");
const defs=all.map(({sections,...rest})=>rest);
const ts="import { readFileSync } from \"node:fs\";\nimport { dirname, join } from \"node:path\";\nimport { fileURLToPath } from \"node:url\";\nimport type { Target, TemplateDefinition } from \"./types.js\";\nconst catalogue: TemplateDefinition[] = "+JSON.stringify(defs,null,2)+";\nexport const templates = catalogue;\nexport function templatesFor(target: Target): TemplateDefinition[] { return catalogue.filter((item) => item.target === target); }\nexport function categoriesFor(target: Target): string[] { return [...new Set(templatesFor(target).map((item) => item.category))]; }\nexport function getTemplateSource(template: TemplateDefinition): string { const root=join(dirname(fileURLToPath(import.meta.url)),\"..\"); return readFileSync(join(root,\"templates\",template.file),\"utf8\"); }\n";
writeFileSync("src/templates.ts",ts);
mkdirSync("docs/templates",{recursive:true});
copyFileSync("templates/catalog.json","docs/catalog.json");
for(const item of all)copyFileSync(join("templates",item.file),join("docs/templates",item.id+".md"));
console.log("Generated "+all.length+" templates ("+repoNames.length+" repository, "+profileNames.length+" profile).");
