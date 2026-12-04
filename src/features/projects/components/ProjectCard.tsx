import { ArrowUpRight } from 'lucide-react';

import { Link } from 'react-router';

import { getProjectPath } from '@/app/routes';

import type { Project } from '@/types/project';

import styles from './ProjectCarousel.module.css';

interface ProjectCardProps {
    readonly project: Project;

    readonly isActive: boolean;

    readonly onSelect: () => void;
}

export function ProjectCard({ project, isActive, onSelect }: ProjectCardProps) {
    const content = (
        <>
            <div className={styles.cardArtwork}>
                <img
                    src={project.illustration}
                    alt={project.illustrationAlt}
                    className={styles.projectImage}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                />
            </div>

            <div className={styles.cardContent}>
                <span className={styles.projectName}>{project.name}</span>

                <span className={styles.featuredTechnologies}>
                    {project.featuredTechnologies.join(' · ')}
                </span>

                {project.internship && (
                    <span className={styles.internshipContext}>
                        {project.internship.organization}
                        {' · '}
                        Internship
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
