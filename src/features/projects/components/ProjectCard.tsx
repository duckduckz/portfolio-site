import { ArrowUpRight } from 'lucide-react';

import { Link } from 'react-router';

import { getProjectPath } from '@/app/routes';

import type { Project } from '@/types/project';

import { projectStatusLabels } from '../utils/projectStatus';

import styles from './ProjectCarousel.module.css';

interface ProjectCardProps {
    readonly project: Project;

    readonly isActive: boolean;

    readonly onSelect: () => void;
}

export function ProjectCard({ project, isActive, onSelect }: ProjectCardProps) {
    const showStatus = project.status === 'planned' || project.status === 'unconfirmed';

    const content = (
        <>
            <div className={styles.cardArtwork}>
                <img
                    src={project.illustration}
                    alt={project.illustrationAlt}
                    className={styles.projectImage}
                    draggable={false}
                />
            </div>

            <div className={styles.cardContent}>
                <span className={styles.projectName}>{project.name}</span>

                <span className={styles.featuredTechnologies}>
                    {project.featuredTechnologies.join(' · ')}
                </span>

                {project.internship && (
                    <span className={styles.projectStatus}>
                        {project.internship.organization}
                        {' · '}
                        Internship
                    </span>
                )}

                {showStatus && (
                    <span className={styles.projectStatus}>
                        {projectStatusLabels[project.status]}
                    </span>
                )}

                {isActive && (
                    <span className={styles.exploreLabel}>
                        Explore project
                        <ArrowUpRight size={17} aria-hidden="true" />
                    </span>
                )}
            </div>
        </>
    );

    if (isActive) {
        return (
            <Link
                to={getProjectPath(project.slug)}
                className={`${styles.card} ${styles.activeCard}`}
                aria-label={`Explore project: ${project.name}`}
                draggable={false}
            >
                {content}
            </Link>
        );
    }

    return (
        <button
            type="button"
            className={styles.card}
            aria-label={`Select ${project.name}`}
            tabIndex={-1}
            onClick={onSelect}
        >
            {content}
        </button>
    );
}
