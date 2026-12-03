import { useLayoutEffect, useRef } from 'react';

import { useLocation } from 'react-router';

import { profile } from '@/data/profile';

import { Logo } from '@/components/branding/Logo';

import { ResumeButton } from '@/components/ui/ResumeButton';

import { useActiveSection } from '@/features/portfolio/hooks/useActiveSection';

import { MobileNavigation } from './MobileNavigation';
import { Navigation } from './Navigation';

import styles from './Header.module.css';

export function Header() {
    const location = useLocation();

    const activeSection = useActiveSection();

    const headerRef = useRef<HTMLElement>(null);

    useLayoutEffect(() => {
        const header = headerRef.current;

        if (!header) {
            return;
        }

        function updateHeaderHeight() {
            if (!header) {
                return;
            }

            const height = header.getBoundingClientRect().height;

            if (height > 0) {
                document.documentElement.style.setProperty(
                    '--portfolio-header-height',
                    `${height}px`,
                );
            }
        }

        updateHeaderHeight();

        const observer =
            typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateHeaderHeight) : null;

        observer?.observe(header);

        window.addEventListener('resize', updateHeaderHeight);

        return () => {
            observer?.disconnect();

            window.removeEventListener('resize', updateHeaderHeight);

            document.documentElement.style.removeProperty('--portfolio-header-height');
        };
    }, []);

    return (
        <header ref={headerRef} data-site-header className={styles.header}>
            <div className={`container ${styles.inner}`}>
                <Logo />

                <div className={styles.desktopNavigation}>
                    <Navigation activeSection={activeSection} />
                </div>

                <div className={styles.resume}>
                    <ResumeButton resumeUrl={profile.resumeUrl} />
                </div>

                <MobileNavigation key={location.key} activeSection={activeSection} />
            </div>
        </header>
    );
}
