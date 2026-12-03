import type { Project } from '@/types/project';

import styles from '../pages/ProjectDetailsPage.module.css';

interface ProjectOverviewProps {
    readonly project: Project;
}

export function ProjectOverview({ project }: ProjectOverviewProps) {
    return (
        <div className={styles.overview}>
            <p className={styles.overviewText}>{project.overview}</p>

            <img
                src={project.illustration}
                alt={project.illustrationAlt}
                className={styles.overviewIllustration}
                draggable={false}
            />
        </div>
    );
}
