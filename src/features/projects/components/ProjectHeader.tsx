import { ArrowLeft } from 'lucide-react';

import { sectionPaths } from '@/app/routes';

import { assets } from '@/lib/assets';

import type { Project } from '@/types/project';

import { ButtonLink } from '@/components/ui/ButtonLink';

import { projectStatusLabels } from '../utils/projectStatus';

import { ProjectLinks } from './ProjectLinks';

import styles from '../pages/ProjectDetailsPage.module.css';

interface ProjectHeaderProps {
    readonly project: Project;
}

export function ProjectHeader({ project }: ProjectHeaderProps) {
    return (
        <header className={styles.projectHeader}>
            <div>
                <ButtonLink to={sectionPaths.projects} variant="text">
                    <ArrowLeft size={20} aria-hidden="true" />
                    All Projects
                </ButtonLink>
            </div>

            <div className={styles.headerContent}>
                <h1 className={styles.projectTitle}>{project.name}</h1>

                <div className={styles.headerInformation}>
                    <p className={styles.tagline}>{project.tagline}</p>

                    <p className={styles.status}>{projectStatusLabels[project.status]}</p>

                    <ProjectLinks project={project} />
                </div>

                <img
                    src={assets.decorations.mountainLandscape}
                    alt=""
                    width={640}
                    height={200}
                    className={styles.mountainDecoration}
                />
            </div>
        </header>
    );
}
