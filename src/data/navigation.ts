import { routes } from '@/app/routes';

import type { NavigationItem } from '@/types/navigation';

export const navigationItems: readonly NavigationItem[] = [
    {
        id: 'home',
        label: 'Home',
        path: routes.home,
        end: true,
    },
    {
        id: 'projects',
        label: 'Projects',
        path: routes.projects,
        end: false,
    },
    {
        id: 'skills',
        label: 'Skills',
        path: routes.skills,
        end: true,
    },
    {
        id: 'about',
        label: 'About',
        path: routes.about,
        end: true,
    },
    {
        id: 'contact',
        label: 'Contact',
        path: routes.contact,
        end: true,
    },
];
