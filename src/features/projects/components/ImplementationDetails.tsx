import { ChevronDown } from 'lucide-react';

import type { Project } from '@/types/project';

import { technicalStatusLabels } from '../utils/projectStatus';

import styles from '../pages/ProjectDetailsPage.module.css';

interface ImplementationDetailsProps {
    readonly project: Project;
}

export function ImplementationDetails({ project }: ImplementationDetailsProps) {
    return (
        <div className={styles.implementationSections}>
            {project.implementation.map((section) => (
                <details key={section.id} className={styles.implementationSection}>
                    <summary className={styles.implementationSummary}>
                        <span className={styles.implementationHeading}>
                            <span className={styles.implementationTitle}>{section.title}</span>

                            {section.status !== 'reported' && (
                                <span className={styles.implementationStatus}>
                                    {technicalStatusLabels[section.status]}
                                </span>
                            )}
                        </span>

                        <ChevronDown
                            size={18}
                            strokeWidth={1.5}
                            aria-hidden="true"
                            className={styles.implementationChevron}
                        />
                    </summary>

                    <ul className={styles.implementationPoints}>
                        {section.details.map((detail) => (
                            <li key={detail}>{detail}</li>
                        ))}
                    </ul>
                </details>
            ))}
        </div>
    );
}
