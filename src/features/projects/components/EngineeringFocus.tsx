import {
    Gamepad2,
    Layers,
    ChartColumn,
    ShieldCheck,
    Box,
    Brain,
    Database,
    Search,
    Code,
    CircleCheck,
} from 'lucide-react';

import type { LucideIcon } from 'lucide-react';

import type { EngineeringFocusIcon, Project } from '@/types/project';

import { technicalStatusLabels } from '../utils/projectStatus';

import styles from '../pages/ProjectDetailsPage.module.css';

interface EngineeringFocusProps {
    readonly project: Project;
}

const focusIcons: Record<EngineeringFocusIcon, LucideIcon> = {
    gameplay: Gamepad2,

    layers: Layers,

    rankings: ChartColumn,

    security: ShieldCheck,

    deployment: Box,

    ai: Brain,

    database: Database,

    search: Search,

    code: Code,

    validation: CircleCheck,
};

export function EngineeringFocus({ project }: EngineeringFocusProps) {
    return (
        <ul className={styles.focusList}>
            {project.engineeringFocus.map((item) => {
                const Icon = focusIcons[item.icon];

                const implementation = project.implementation.find(
                    (section) => section.id === item.implementationId,
                );

                const status = implementation?.status ?? 'unconfirmed';

                return (
                    <li key={item.id} className={styles.focusItem}>
                        <Icon
                            size={24}
                            strokeWidth={1.6}
                            aria-hidden="true"
                            className={styles.focusIcon}
                        />

                        <div className={styles.focusContent}>
                            <h3 className={styles.focusTitle}>{item.title}</h3>

                            <p className={styles.focusDescription}>{item.description}</p>

                            {status !== 'reported' && (
                                <span className={styles.focusStatus}>
                                    {technicalStatusLabels[status]}
                                </span>
                            )}
                        </div>
                    </li>
                );
            })}
        </ul>
    );
}
