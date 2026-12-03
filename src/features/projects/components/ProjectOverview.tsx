import type { Project } from '@/types/project';

import styles from '../pages/ProjectDetailsPage.module.css';

interface ProjectOverviewProps {
    readonly project: Project;
}

export function ProjectOverview({ project }: ProjectOverviewProps) {
    return <p className={styles.overviewText}>{project.overview}</p>;
}
