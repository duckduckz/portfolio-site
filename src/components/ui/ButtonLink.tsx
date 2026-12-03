import type { ReactNode } from 'react';

import { Link } from 'react-router';

import type { To } from 'react-router';

import styles from './Ui.module.css';

interface ButtonLinkProps {
    readonly to: To;
    readonly children: ReactNode;
    readonly variant?: 'primary' | 'secondary' | 'text';
    readonly className?: string;
}

export function ButtonLink({ to, children, variant = 'primary', className = '' }: ButtonLinkProps) {
    return (
        <Link to={to} className={`${styles.button} ${styles[variant]} ${className}`}>
            {children}
        </Link>
    );
}
