import { useId } from 'react';

import type { SkillCategory } from '@/types/skill';

import { TechTag } from '@/components/ui/TechTag';

import { SkillCategoryIcon } from './SkillCategoryIcon';

import { RelatedProjects } from './RelatedProjects';

import styles from '../pages/SkillsPage.module.css';

interface SkillCategoryRowProps {
    readonly category: SkillCategory;
}

export function SkillCategoryRow({ category }: SkillCategoryRowProps) {
    const headingId = useId();

    const featuredSkills = category.skills.filter((skill) => skill.featured);

    const visibleSkills = featuredSkills.length > 0 ? featuredSkills : category.skills;

    return (
        <li className={styles.categoryRow}>
            <section className={styles.categoryContent} aria-labelledby={headingId}>
                <div className={styles.categoryIdentity}>
                    <div className={styles.categoryIcon}>
                        <SkillCategoryIcon icon={category.icon} />
                    </div>

                    <h3 id={headingId} className={styles.categoryTitle}>
                        {category.title}
                    </h3>
                </div>

                <div className={styles.categoryDetails}>
                    <ul
                        className={styles.technologyList}
                        aria-label={`${category.title} technologies`}
                    >
                        {visibleSkills.map((skill) => (
                            <li key={skill.id}>
                                <TechTag name={skill.name} icon={skill.icon} />
                            </li>
                        ))}
                    </ul>

                    <RelatedProjects relatedWork={category.relatedWork} />
                </div>
            </section>
        </li>
    );
}
