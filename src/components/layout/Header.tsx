import { useLocation } from 'react-router';

import { profile } from '@/data/profile';

import { Logo } from '@/components/branding/Logo';

import { ResumeButton } from '@/components/ui/ResumeButton';

import { MobileNavigation } from './MobileNavigation';
import { Navigation } from './Navigation';

import styles from './Header.module.css';

export function Header() {
    const location = useLocation();

    return (
        <header className={styles.header}>
            <div className={`container ${styles.inner}`}>
                <Logo />

                <div className={styles.desktopNavigation}>
                    <Navigation />
                </div>

                <div className={styles.resume}>
                    <ResumeButton resumeUrl={profile.resumeUrl} />
                </div>

                <MobileNavigation key={location.pathname} />
            </div>
        </header>
    );
}
