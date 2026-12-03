import { Outlet } from 'react-router';

import { RouteEffects } from '@/app/RouteEffects';

import { Header } from './Header';
import { Footer } from './Footer';

import styles from './RootLayout.module.css';

export function RootLayout() {
    return (
        <div className={styles.layout}>
            <RouteEffects />

            <a
                href="#main-content"
                className={styles.skipLink}
                onClick={(event) => {
                    event.preventDefault();

                    document.getElementById('main-content')?.focus();
                }}
            >
                Skip to main content
            </a>

            <Header />

            <main id="main-content" className={`container ${styles.main}`} tabIndex={-1}>
                <Outlet />
            </main>

            <Footer />
        </div>
    );
}
