import { skillCategories } from '@/data/skills';

import type { Project } from '@/types/project';

import type { SkillIconId } from '@/types/skill';

import { TechTag } from '@/components/ui/TechTag';

import { technicalStatusLabels } from '../utils/projectStatus';

import { groupTechnologies } from '../utils/technologyGroups';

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

// provide icons for technologies outside the main skills collection
skillIcons.set('Tailwind CSS', 'css');

skillIcons.set('GitHub Actions', 'github');

skillIcons.set('FastAPI', 'api');

skillIcons.set('Qdrant', 'sql');

export function ProjectTechStack({ project }: ProjectTechStackProps) {
    const groups = groupTechnologies(project.technologies);

    return (
        <div className={styles.techStack}>
            {groups.map((group) => (
                <div key={group.id} className={styles.technologyGroup}>
                    <h3 className={styles.groupHeading}>{group.label}</h3>

                    <ul
                        className={styles.technologyList}
                        aria-label={`${group.label} technologies`}
                    >
                        {group.technologies.map((technology) => (
                            <li key={technology.name} className={styles.technologyItem}>
                                <TechTag
                                    name={technology.name}
                                    icon={skillIcons.get(technology.name)}
                                />

                                {technology.status !== 'reported' && (
                                    <span className={styles.technologyStatus}>
                                        {technicalStatusLabels[technology.status]}
                                    </span>
                                )}
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    );
}
