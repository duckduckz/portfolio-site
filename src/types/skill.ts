export type SkillCategoryId = 'backend' | 'frontend' | 'data' | 'ai' | 'engineering';

export type SkillCategoryIconId = 'server' | 'browser' | 'database' | 'brain' | 'layers';

export type SkillIconId =
    | 'csharp'
    | 'python'
    | 'java'
    | 'dotnet'
    | 'api'
    | 'signalr'
    | 'react'
    | 'typescript'
    | 'javascript'
    | 'html'
    | 'css'
    | 'vite'
    | 'sql'
    | 'postgresql'
    | 'azure'
    | 'docker'
    | 'llm'
    | 'rag'
    | 'agent'
    | 'structured-output'
    | 'git'
    | 'github'
    | 'xunit'
    | 'vitest'
    | 'playwright'
    | 'testing'
    | 'architecture';

export type RelatedWork =
    | {
          readonly kind: 'project';

          readonly projectSlug: string;
      }
    | {
          readonly kind: 'portfolio';
      };

export interface Skill {
    readonly id: string;

    readonly name: string;

    readonly icon?: SkillIconId;

    readonly featured?: boolean;
}

export interface SkillCategory {
    readonly id: SkillCategoryId;

    readonly title: string;

    readonly icon: SkillCategoryIconId;

    readonly skills: readonly Skill[];

    readonly relatedWork: readonly RelatedWork[];
}
