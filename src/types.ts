export type Target = "repository" | "profile";
export interface TemplateDefinition { id: string; name: string; description: string; target: Target; category: string; file: string; }
export interface RepositoryContext {
  kind: "repository"; projectName: string; description: string | null; packageManager: string | null;
  version: string | null; license: string | null; repositoryUrl: string | null; defaultBranch: string | null;
  scripts: Record<string, string>; files: string[]; readmeExists: boolean; missing: string[];
}
export interface ProfileContext {
  kind: "profile"; username: string; profileUrl: string; displayName: null; bio: null; location: null;
  company: null; website: null; verifiedFacts: string[]; missing: string[];
}
export type ProjectContext = RepositoryContext | ProfileContext;
