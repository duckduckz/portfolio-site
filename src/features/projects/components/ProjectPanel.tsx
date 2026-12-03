import { useId } from 'react';

import type { ReactNode } from 'react';

import type { LucideIcon } from 'lucide-react';

import styles from './ResizableProjectGrid.module.css';

interface ProjectPanelProps {
    readonly id: string;
    readonly title: string;
    readonly icon: LucideIcon;
    readonly children: ReactNode;
}

export function ProjectPanel({ id, title, icon: Icon, children }: ProjectPanelProps) {
    const headingId = useId();

    return (
        <section id={id} className={styles.panel} aria-labelledby={headingId}>
            <header className={styles.panelHeader}>
                <Icon size={24} strokeWidth={1.7} aria-hidden="true" />

                <h2 id={headingId} className={styles.panelTitle}>
                    {title}
                </h2>
            </header>

            <div
                className={styles.panelBody}
                role="region"
                aria-label={`${title} content`}
                tabIndex={0}
            >
                {children}
            </div>
        </section>
    );
}
