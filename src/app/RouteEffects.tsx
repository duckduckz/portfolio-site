import { useEffect, useRef } from 'react';

import { matchPath, useLocation } from 'react-router';

import { routes } from '@/app/routes';

import { navigationItems } from '@/data/navigation';
import { profile } from '@/data/profile';
import { projects } from '@/data/projects';
import { siteMetadata } from '@/data/siteMetadata';

function getPageTitle(pathname: string): string {
    if (
        matchPath(
            {
                path: routes.home,
                end: true,
            },
            pathname,
        )
    ) {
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
        const project = projects.find((item) => item.slug === projectMatch.params.slug);

        if (project) {
            return `${project.name} | ${profile.name}`;
        }

        return `Page not found | ${profile.name}`;
    }

    const navigationItem = navigationItems.find((item) =>
        matchPath(
            {
                path: item.path,
                end: true,
            },
            pathname,
        ),
    );

    if (navigationItem) {
        return `${navigationItem.label} | ${profile.name}`;
    }

    return `Page not found | ${profile.name}`;
}

export function RouteEffects() {
    const { pathname } = useLocation();

    const previousPathname = useRef(pathname);

    useEffect(() => {
        document.title = getPageTitle(pathname);

        if (previousPathname.current === pathname) {
            return;
        }

        previousPathname.current = pathname;

        window.scrollTo({
            top: 0,
            left: 0,
            behavior: 'auto',
        });

        document.getElementById('main-content')?.focus({
            preventScroll: true,
        });
    }, [pathname]);

    return null;
}
