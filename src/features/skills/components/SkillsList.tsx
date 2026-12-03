import type { SkillCategory } from '@/types/skill';

import { SkillCategoryRow } from './SkillCategoryRow';

import styles from '../pages/SkillsPage.module.css';

interface SkillsListProps {
    readonly categories: readonly SkillCategory[];
}

export function SkillsList({ categories }: SkillsListProps) {
    return (
        <ul className={styles.skillsList} aria-label="Skill categories">
            {categories.map((category) => (
                <SkillCategoryRow key={category.id} category={category} />
            ))}
        </ul>
    );
}
