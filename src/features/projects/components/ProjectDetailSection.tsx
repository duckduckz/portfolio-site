import { useId } from 'react';

import type { ReactNode } from 'react';

import styles from '../pages/ProjectDetailsPage.module.css';

interface ProjectDetailSectionProps {
    readonly title: string;

    readonly number?: string;

    readonly children: ReactNode;
}

export function ProjectDetailSection({ title, number, children }: ProjectDetailSectionProps) {
    const headingId = useId();

    return (
        <section className={styles.detailSection} aria-labelledby={headingId}>
            <h2 id={headingId} className={styles.sectionHeading}>
                {number && (
                    <span className={styles.sectionNumber} aria-hidden="true">
                        {number} —
                    </span>
                )}

                {title}
            </h2>

            <div className={styles.sectionContent}>{children}</div>
        </section>
    );
}
