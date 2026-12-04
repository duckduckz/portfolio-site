import { projects } from '@/data/projects';

import { assets } from '@/lib/assets';

import { PageHeading } from '@/components/ui/PageHeading';

import { ProjectCarousel } from '../components/ProjectCarousel';

import styles from './ProjectsPage.module.css';
import { ProjectDirectory } from '../components/ProjectDirectory';

export function ProjectsPage() {
    return (
        <div className={styles.page}>
            <PageHeading
                sectionLabel="02 / PROJECTS"
                title="My Projects"
                headingLevel={2}
                description=""
                decoration={{
                    src: assets.decorations.mountainLandscape,
                    width: 640,
                    height: 200,
                }}
            />

            <ProjectCarousel projects={projects} />

            <ProjectDirectory projects={projects} />
        </div>
    );
}
