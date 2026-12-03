import { useParams } from 'react-router';

import { assets } from '@/lib/assets';

import { NotFoundPage } from '@/features/errors/NotFoundPage';

import { ProjectHeader } from '../components/ProjectHeader';

import { ProjectOverview } from '../components/ProjectOverview';

import { ProjectTechStack } from '../components/ProjectTechStack';

import { SystemArchitecture } from '../components/SystemArchitecture';

import { ImplementationDetails } from '../components/ImplementationDetails';

import { ResizableProjectGrid } from '../components/ResizableProjectGrid';

import { findProjectBySlug } from '../utils/findProjectBySlug';

import styles from './ProjectDetailsPage.module.css';

export function ProjectDetailsPage() {
    const { slug } = useParams<{
        slug: string;
    }>();

    const project = findProjectBySlug(slug ?? '');

    if (!project) {
        return <NotFoundPage />;
    }

    return (
        <div className={styles.page}>
            <ProjectHeader project={project} />

            <ResizableProjectGrid
                key={project.id}
                overview={<ProjectOverview project={project} />}
                techStack={<ProjectTechStack project={project} />}
                architecture={<SystemArchitecture project={project} />}
                implementation={<ImplementationDetails project={project} />}
            />

            <div className={styles.detailArtwork} aria-hidden="true">
                <img
                    src={assets.illustrations.projectDetailDeveloper}
                    alt=""
                    width={800}
                    height={586}
                    loading="lazy"
                    draggable={false}
                />
            </div>
        </div>
    );
}
