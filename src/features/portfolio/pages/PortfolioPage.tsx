import { HomePage } from '@/features/home/pages/HomePage';

import { ProjectsPage } from '@/features/projects/pages/ProjectsPage';
import { SkillsPage } from '@/features/skills/pages/SkillsPage';

import { AboutPlaceholder, ContactPlaceholder } from '@/features/PlaceholderPages';

import styles from './PortfolioPage.module.css';

export function PortfolioPage() {
    return (
        <div className={styles.portfolio}>
            <section
                id="home"
                aria-label="Home"
                tabIndex={-1}
                className={`${styles.section} ${styles.homeSection}`}
            >
                <HomePage />
            </section>

            <section id="projects" aria-label="Projects" tabIndex={-1} className={styles.section}>
                <ProjectsPage />
            </section>

            <section id="skills" aria-label="Skills" tabIndex={-1} className={styles.section}>
                <SkillsPage />
            </section>

            <section id="about" aria-label="About" tabIndex={-1} className={styles.section}>
                <AboutPlaceholder />
            </section>

            <section id="contact" aria-label="Contact" tabIndex={-1} className={styles.section}>
                <ContactPlaceholder />
            </section>
        </div>
    );
}
