import { ArrowLeft } from 'lucide-react';

import { sectionPaths } from '@/app/routes';

import type { Project } from '@/types/project';

import { ButtonLink } from '@/components/ui/ButtonLink';

import { projectStatusLabels } from '../utils/projectStatus';

import { ProjectLinks } from './ProjectLinks';

import styles from '../pages/ProjectDetailsPage.module.css';

interface ProjectHeaderProps {
    readonly project: Project;
}

export function ProjectHeader({ project }: ProjectHeaderProps) {
    const illustration = project.headerIllustration ?? {
        src: project.illustration,
        alt: project.illustrationAlt,
    };

    return (
        <header className={styles.projectHeader}>
            <div className={styles.backLink}>
                <ButtonLink to={sectionPaths.projects} variant="text">
                    <ArrowLeft size={18} aria-hidden="true" />
                    All Projects
                </ButtonLink>
            </div>

            <div className={styles.headerContent}>
                <div className={styles.headerInformation}>
                    {project.internship && (
                        <p className={styles.internshipContext}>
                            {project.internship.organization}
                            {' · '}
                            Internship
                        </p>
                    )}

                    <h1 className={styles.projectTitle}>{project.name}</h1>

                    <p className={styles.tagline}>{project.tagline}</p>

                    <div className={styles.projectMeta}>
                        <p className={styles.projectStatus}>
                            {projectStatusLabels[project.status]}
                        </p>

                        {project.internship && (
                            <span className={styles.internshipPeriod}>
                                {project.internship.period}
                            </span>
                        )}
                    </div>

                    {project.internship ? (
                        <p className={styles.privateProjectNotice}>
                            Company project — source code and live demonstration are not publicly
                            shared.
                        </p>
                    ) : (
                        <ProjectLinks project={project} />
                    )}
                </div>

                <div className={styles.headerArtwork}>
                    <img
                        src={illustration.src}
                        alt={illustration.alt}
                        className={styles.headerIllustration}
                        fetchPriority="high"
                        draggable={false}
                    />
                </div>
            </div>
        </header>
    );
}
