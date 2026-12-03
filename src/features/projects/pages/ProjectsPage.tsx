import { projects } from '@/data/projects';

import { assets } from '@/lib/assets';

import { PageHeading } from '@/components/ui/PageHeading';

import { ProjectCarousel } from '../components/ProjectCarousel';

import styles from './ProjectsPage.module.css';

export function ProjectsPage() {
    return (
        <div className={styles.page}>
            <PageHeading
                sectionLabel="02 / PROJECTS"
                title="My Projects."
                headingLevel={2}
                description="A collection of projects that explore full-stack development, AI applications and system design."
                decoration={{
                    src: assets.decorations.mountainLandscape,
                    width: 640,
                    height: 200,
                }}
            />

            <ProjectCarousel projects={projects} />

            <div className={styles.artwork} aria-hidden="true">
                <img
                    src={assets.illustrations.projectsDeveloper}
                    alt=""
                    width={1200}
                    height={802}
                    loading="lazy"
                    draggable={false}
                    className={styles.developerIllustration}
                />
            </div>
        </div>
    );
}
