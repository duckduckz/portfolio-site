import type { NavigationId } from '@/types/navigation';

export const routes = {
    home: '/',
    projects: '/projects',
    projectDetails: '/projects/:slug',
    skills: '/skills',
    about: '/about',
    contact: '/contact',
} as const;

export const sectionPaths = {
    home: '/#home',
    projects: '/#projects',
    skills: '/#skills',
    about: '/#about',
    contact: '/#contact',
} as const satisfies Record<NavigationId, string>;

export const sectionIds: readonly NavigationId[] = [
    'home',
    'projects',
    'skills',
    'about',
    'contact',
];

export function getProjectPath(slug: string): string {
    return `${routes.projects}/${encodeURIComponent(slug)}`;
}

export function getSectionId(hash: string): NavigationId | undefined {
    return sectionIds.find((id) => `#${id}` === hash);
}

export function getRouteSection(pathname: string, hash: string): NavigationId | null {
    if (pathname === routes.home) {
        return getSectionId(hash) ?? 'home';
    }

    if (pathname === routes.projects || /^\/projects\/[^/]+\/?$/.test(pathname)) {
        return 'projects';
    }

    if (pathname === routes.skills) {
        return 'skills';
    }

    if (pathname === routes.about) {
        return 'about';
    }

    if (pathname === routes.contact) {
        return 'contact';
    }

    return null;
}
