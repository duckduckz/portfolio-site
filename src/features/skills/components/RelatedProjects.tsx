import { Link } from 'react-router';

import { getProjectPath, sectionPaths } from '@/app/routes';

import type { RelatedWork } from '@/types/skill';

import { findProjectBySlug } from '@/features/projects/utils/findProjectBySlug';

import styles from '../pages/SkillsPage.module.css';

interface RelatedProjectsProps {
    readonly relatedWork: readonly RelatedWork[];
}

interface RelatedProjectLink {
    readonly id: string;

    readonly label: string;

    readonly href: string;
}

export function RelatedProjects({ relatedWork }: RelatedProjectsProps) {
    const links: RelatedProjectLink[] = [];

    for (const work of relatedWork) {
        if (work.kind === 'portfolio') {
            links.push({
                id: 'portfolio',
                label: 'Portfolio',
                href: sectionPaths.home,
            });

            continue;
        }

        const project = findProjectBySlug(work.projectSlug);

        if (!project) {
            continue;
        }

        links.push({
            id: project.id,

            label: project.name,

            href: getProjectPath(project.slug),
        });
    }

    if (links.length === 0) {
        return null;
    }

    return (
        <div className={styles.relatedWork}>
            <span className={styles.relatedLabel}>Related work:</span>

            <ul className={styles.relatedList} aria-label="Related work">
                {links.map((link) => (
                    <li key={link.id} className={styles.relatedItem}>
                        <Link to={link.href}>{link.label}</Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}
