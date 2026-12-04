import { Link } from 'react-router';

import { getProjectPath } from '@/app/routes';

import type { Project } from '@/types/project';

import styles from '../pages/ProjectsPage.module.css';

interface ProjectDirectoryProps {
    readonly projects: readonly Project[];
}

export function ProjectDirectory({ projects }: ProjectDirectoryProps) {
    return (
        <nav className={styles.directory} aria-label="All project details">
            <ul className={styles.directoryList}>
                {projects.map((project) => (
                    <li key={project.id}>
                        <Link to={getProjectPath(project.slug)}>{project.name}</Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
