import { assets } from '@/lib/assets';

import type { Project } from '@/types/project';

import { technicalStatusLabels } from '../utils/projectStatus';

import styles from '../pages/ProjectDetailsPage.module.css';

interface ImplementationDetailsProps {
    readonly project: Project;
}

export function ImplementationDetails({ project }: ImplementationDetailsProps) {
    return (
        <div className={styles.implementation}>
            <div className={styles.implementationSections}>
                {project.implementation.map((section) => (
                    <details key={section.id} className={styles.implementationSection}>
                        <summary>
                            <span className={styles.implementationTitle}>{section.title}</span>

                            <span className={styles.implementationStatus}>
                                {technicalStatusLabels[section.status]}
                            </span>
                        </summary>

                        <ul className={styles.implementationPoints}>
                            {section.details.map((detail) => (
                                <li key={detail}>{detail}</li>
                            ))}
                        </ul>
                    </details>
                ))}
            </div>

            <img
                src={assets.illustrations.projectDetailDeveloper}
                alt=""
                width={800}
                height={586}
                loading="lazy"
                draggable={false}
                className={styles.detailArtwork}
            />
        </div>
    );
}
