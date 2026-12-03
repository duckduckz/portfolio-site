import type { ProjectTechnology, ProjectTechnologyCategory } from '@/types/project';

export type TechnologyGroupId = Exclude<ProjectTechnologyCategory, 'realtime'> | 'styling';

export interface TechnologyGroup {
    readonly id: TechnologyGroupId;

    readonly label: string;

    readonly technologies: readonly ProjectTechnology[];
}

const groupDefinitions: readonly {
    readonly id: TechnologyGroupId;
    readonly label: string;
}[] = [
    {
        id: 'frontend',
        label: 'Frontend',
    },
    {
        id: 'styling',
        label: 'Styling',
    },
    {
        id: 'backend',
        label: 'Backend',
    },
    {
        id: 'database',
        label: 'Database',
    },
    {
        id: 'ai',
        label: 'AI',
    },
    {
        id: 'infrastructure',
        label: 'DevOps',
    },
    {
        id: 'testing',
        label: 'Testing',
    },
];

const stylingTechnologies = new Set(['CSS', 'Tailwind CSS', 'Sass', 'SCSS']);

export function getTechnologyGroup(technology: ProjectTechnology): TechnologyGroupId {
    // group real-time communication with backend technologies
    if (technology.category === 'realtime') {
        return 'backend';
    }

    // separate styling from other frontend technologies
    if (technology.category === 'frontend' && stylingTechnologies.has(technology.name)) {
        return 'styling';
    }

    return technology.category;
}

export function groupTechnologies(
    technologies: readonly ProjectTechnology[],
): readonly TechnologyGroup[] {
    return groupDefinitions
        .map((group) => ({
            ...group,

            technologies: technologies.filter(
                (technology) => getTechnologyGroup(technology) === group.id,
            ),
        }))
        .filter((group) => group.technologies.length > 0);
}
