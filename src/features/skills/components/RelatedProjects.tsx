import { Link } from 'react-router';

import { getProjectPath, sectionPaths } from '@/app/routes';

import type { RelatedWork } from '@/types/skill';

import { findProjectBySlug } from '@/features/projects/utils/findProjectBySlug';

import { projectStatusLabels } from '@/features/projects/utils/projectStatus';

import styles from '../pages/SkillsPage.module.css';

interface RelatedProjectsProps {
    readonly relatedWork: readonly RelatedWork[];
}

interface RelatedProjectLink {
    readonly id: string;

    readonly label: string;

    readonly href: string;

    readonly status?: string;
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

        const showStatus = project.status === 'planned' || project.status === 'unconfirmed';

        links.push({
            id: project.id,

            label: project.name,

            href: getProjectPath(project.slug),

            status: showStatus ? projectStatusLabels[project.status] : undefined,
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

                        {link.status && (
                            <span className={styles.relatedStatus}>
                                ({link.status.toLowerCase()})
                            </span>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
}
