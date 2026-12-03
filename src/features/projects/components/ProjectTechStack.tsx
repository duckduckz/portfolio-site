import { skillCategories } from '@/data/skills';

import type { Project, TechnicalContentStatus } from '@/types/project';

import type { SkillIconId } from '@/types/skill';

import { TechTag } from '@/components/ui/TechTag';

import styles from '../pages/ProjectDetailsPage.module.css';

interface ProjectTechStackProps {
    readonly project: Project;
}

const skillIcons = new Map<string, SkillIconId>();

for (const category of skillCategories) {
    for (const skill of category.skills) {
        if (skill.icon) {
            skillIcons.set(skill.name, skill.icon);
        }
    }
}

const technologyGroups: readonly {
    readonly status: TechnicalContentStatus;
    readonly label: string;
}[] = [
    {
        status: 'reported',
        label: 'Reported technologies',
    },
    {
        status: 'planned',
        label: 'Planned technologies',
    },
    {
        status: 'unconfirmed',
        label: 'Unconfirmed technologies',
    },
];

export function ProjectTechStack({ project }: ProjectTechStackProps) {
    return (
        <div className={styles.techStack}>
            {technologyGroups.map((group) => {
                const technologies = project.technologies.filter(
                    (technology) => technology.status === group.status,
                );

                if (technologies.length === 0) {
                    return null;
                }

                return (
                    <div key={group.status} className={styles.technologyGroup}>
                        <h3 className={styles.groupHeading}>{group.label}</h3>

                        <ul className={styles.technologyList}>
                            {technologies.map((technology) => (
                                <li key={technology.name}>
                                    <TechTag
                                        name={technology.name}
                                        icon={skillIcons.get(technology.name)}
                                    />
                                </li>
                            ))}
                        </ul>
                    </div>
                );
            })}
        </div>
    );
}
