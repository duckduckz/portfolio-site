export type SkillCategoryId =
    | 'backend'
    | 'frontend'
    | 'data'
    | 'ai'
    | 'engineering';

export interface Skill {
    readonly name: string;
}

export interface SkillCategory {
    readonly id: SkillCategoryId;

    readonly title: string;

    readonly skills: readonly Skill[];
}