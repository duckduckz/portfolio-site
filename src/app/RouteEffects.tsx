import { useEffect, useRef } from 'react';

import { useLocation } from 'react-router';

import { getSectionId, routes } from '@/app/routes';

import { applyPageMetadata } from '@/lib/pageMetadata';

export function RouteEffects() {
    const { pathname, hash, key } = useLocation();

    const previousLocationKey = useRef<string | null>(null);

    useEffect(() => {
        const previousRestoration = window.history.scrollRestoration;

        window.history.scrollRestoration = 'manual';

        return () => {
            window.history.scrollRestoration = previousRestoration;
        };
    }, []);

    useEffect(() => {
        // update metadata for the current route
        applyPageMetadata(pathname);

        const frameId = window.requestAnimationFrame(() => {
            const isNavigation =
                previousLocationKey.current !== null && previousLocationKey.current !== key;

            previousLocationKey.current = key;

            const sectionId = pathname === routes.home ? getSectionId(hash) : undefined;

            // scroll to the requested portfolio section
            if (sectionId) {
                const section = document.getElementById(sectionId);

                if (section) {
                    section.focus({
                        preventScroll: true,
                    });

                    section.scrollIntoView({
                        behavior: 'instant',
                        block: 'start',
                    });

                    return;
                }
            }

            // restore the scroll position for independent pages
            window.scrollTo({
                top: 0,
                left: 0,
                behavior: 'instant',
            });

            // restore main content focus after navigation
            if (isNavigation) {
                document.getElementById('main-content')?.focus({
                    preventScroll: true,
                });
            }
        });

        return () => {
            window.cancelAnimationFrame(frameId);
        };
    }, [pathname, hash, key]);

    return null;
}
