import { existsSync, readFileSync, readdirSync } from "node:fs";
import { basename, join } from "node:path";
import { execFileSync } from "node:child_process";
import type { ProfileContext, RepositoryContext } from "./types.js";
function gitValue(cwd: string, args: string[]): string | null {
  try { return execFileSync("git", args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim() || null; }
  catch { return null; }
}
export function scanRepository(cwd: string): RepositoryContext {
  const packagePath = join(cwd, "package.json");
  let pkg: Record<string, unknown> = {};
  if (existsSync(packagePath)) { try { pkg = JSON.parse(readFileSync(packagePath, "utf8")) as Record<string, unknown>; } catch { pkg = {}; } }
  const files = readdirSync(cwd, { withFileTypes: true }).filter((e) => e.isFile() || e.isDirectory())
    .map((e) => e.name).filter((n) => !["node_modules", ".git", "dist", "coverage"].includes(n)).sort().slice(0, 80);
  const licenseFile = ["LICENSE", "LICENSE.md", "LICENCE", "LICENCE.md"].find((n) => existsSync(join(cwd, n)));
  const scripts = typeof pkg.scripts === "object" && pkg.scripts !== null ? pkg.scripts as Record<string, string> : {};
  const projectName = typeof pkg.name === "string" ? pkg.name : basename(cwd);
  const description = typeof pkg.description === "string" ? pkg.description : null;
  const repositoryUrl = gitValue(cwd, ["remote", "get-url", "origin"]);
  const missing: string[] = [];
  if (!description) missing.push("Project description");
  if (!licenseFile && typeof pkg.license !== "string") missing.push("License");
  if (!repositoryUrl) missing.push("Repository URL");
  if (!Object.keys(scripts).length) missing.push("Verified usage and development commands");
  return {
    kind: "repository", projectName, description,
    packageManager: existsSync(join(cwd, "pnpm-lock.yaml")) ? "pnpm" : existsSync(join(cwd, "yarn.lock")) ? "yarn" : existsSync(join(cwd, "package-lock.json")) ? "npm" : null,
    version: typeof pkg.version === "string" ? pkg.version : null,
    license: typeof pkg.license === "string" ? pkg.license : licenseFile ? "License file present (contents not parsed)" : null,
    repositoryUrl, defaultBranch: gitValue(cwd, ["branch", "--show-current"]), scripts, files,
    readmeExists: existsSync(join(cwd, "README.md")), missing
  };
}
export function createProfileContext(input: string): ProfileContext {
  const cleaned = input.trim().replace(/\/$/, "");
  const match = cleaned.match(/(?:https?:\/\/)?(?:www\.)?github\.com\/([A-Za-z0-9-]+)(?:\/.*)?$/i);
  const username = match?.[1] ?? cleaned.replace(/^@/, "");
  if (!/^[A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?$/.test(username)) throw new Error("Enter a valid GitHub username or github.com profile URL.");
  return {
    kind: "profile", username, profileUrl: `https://github.com/${username}`,
    displayName: null, bio: null, location: null, company: null, website: null,
    verifiedFacts: [`GitHub username: ${username}`, `Profile URL: https://github.com/${username}`],
    missing: ["Display name", "Bio", "Location", "Company", "Website", "Pinned repositories", "Technologies", "Contact details"]
  };
}
