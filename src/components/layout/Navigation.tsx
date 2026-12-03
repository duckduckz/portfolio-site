import { NavLink } from 'react-router';

import { navigationItems } from '@/data/navigation';

import styles from './Navigation.module.css';

interface NavigationProps {
    readonly vertical?: boolean;
    readonly onNavigate?: () => void;
}

export function Navigation({ vertical = false, onNavigate }: NavigationProps) {
    return (
        <nav aria-label="Main navigation">
            <ul className={`${styles.navigationList} ${vertical ? styles.vertical : ''}`}>
                {navigationItems.map((item) => (
                    <li key={item.id}>
                        <NavLink
                            to={item.path}
                            end={item.end}
                            onClick={onNavigate}
                            className={({ isActive }) =>
                                `${styles.navigationLink} ${isActive ? styles.active : ''}`
                            }
                        >
                            {item.label}
                        </NavLink>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
