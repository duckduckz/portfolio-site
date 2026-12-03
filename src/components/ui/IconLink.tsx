import type { ReactNode } from 'react';

import { ExternalLink } from './ExternalLink';

import styles from './Ui.module.css';

interface IconLinkProps {
    readonly href: string;
    readonly label: string;
    readonly children: ReactNode;
}

export function IconLink({ href, label, children }: IconLinkProps) {
    return (
        <ExternalLink href={href} ariaLabel={label} className={styles.iconLink}>
            {children}
        </ExternalLink>
    );
}
