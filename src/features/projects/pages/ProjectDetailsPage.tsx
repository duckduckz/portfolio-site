import { useParams } from 'react-router';

import { NotFoundPage } from '@/features/errors/NotFoundPage';

import { ProjectHeader } from '../components/ProjectHeader';

import { ProjectDetailSection } from '../components/ProjectDetailSection';

import { ProjectOverview } from '../components/ProjectOverview';

import { ProjectTechStack } from '../components/ProjectTechStack';

import { SystemArchitecture } from '../components/SystemArchitecture';

import { ImplementationDetails } from '../components/ImplementationDetails';

import { EngineeringFocus } from '../components/EngineeringFocus';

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

            <div key={project.id} className={styles.contentLayout}>
                <div className={styles.primaryContent}>
                    <ProjectDetailSection title="Overview" number="01">
                        <ProjectOverview project={project} />
                    </ProjectDetailSection>

                    <ProjectDetailSection title="System Architecture" number="02">
                        <SystemArchitecture project={project} />
                    </ProjectDetailSection>

                    <ProjectDetailSection title="Implementation Details" number="03">
                        <ImplementationDetails project={project} />
                    </ProjectDetailSection>
                </div>

                <aside className={styles.sidebar} aria-label="Project technical information">
                    <ProjectDetailSection title="Tech Stack">
                        <ProjectTechStack project={project} />
                    </ProjectDetailSection>

                    <ProjectDetailSection title="Engineering Focus">
                        <EngineeringFocus project={project} />
                    </ProjectDetailSection>
                </aside>
            </div>
        </div>
    );
}
