import { useEffect, useRef } from 'react';

import { matchPath, useLocation } from 'react-router';

import { getSectionId, routes } from '@/app/routes';

import { profile } from '@/data/profile';
import { siteMetadata } from '@/data/siteMetadata';

import { findProjectBySlug } from '@/features/projects/utils/findProjectBySlug';

function getPageTitle(pathname: string): string {
    if (pathname === routes.home) {
        return siteMetadata.title;
    }

    const projectMatch = matchPath(
        {
            path: routes.projectDetails,
            end: true,
        },
        pathname,
    );

    if (projectMatch) {
        const project = findProjectBySlug(projectMatch.params.slug ?? '');

        if (project) {
            return `${project.name} | ${profile.name}`;
        }
    }

    return `Page not found | ${profile.name}`;
}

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
        document.title = getPageTitle(pathname);

        const frameId = window.requestAnimationFrame(() => {
            const isNavigation =
                previousLocationKey.current !== null && previousLocationKey.current !== key;

            previousLocationKey.current = key;

            const sectionId = pathname === routes.home ? getSectionId(hash) : undefined;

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

            window.scrollTo({
                top: 0,
                left: 0,
                behavior: 'instant',
            });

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
