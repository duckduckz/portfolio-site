import { Link, useLocation } from 'react-router';

import { getRouteSection, routes } from '@/app/routes';

import { navigationItems } from '@/data/navigation';

import type { NavigationId } from '@/types/navigation';

import styles from './Navigation.module.css';

interface NavigationProps {
    readonly vertical?: boolean;
    readonly onNavigate?: () => void;
    readonly activeSection?: NavigationId | null;
}

export function Navigation({ vertical = false, onNavigate, activeSection }: NavigationProps) {
    const location = useLocation();

    const currentSection =
        activeSection === undefined
            ? getRouteSection(location.pathname, location.hash)
            : activeSection;

    return (
        <nav aria-label="Main navigation">
            <ul className={`${styles.navigationList} ${vertical ? styles.vertical : ''}`}>
                {navigationItems.map((item) => {
                    const isActive = currentSection === item.id;

                    return (
                        <li key={item.id}>
                            <Link
                                to={item.path}
                                onClick={onNavigate}
                                aria-current={
                                    isActive
                                        ? location.pathname === routes.home
                                            ? 'location'
                                            : 'page'
                                        : undefined
                                }
                                className={`${styles.navigationLink} ${
                                    isActive ? styles.active : ''
                                }`}
                            >
                                {item.label}
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}
