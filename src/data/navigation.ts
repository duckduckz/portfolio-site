import { sectionPaths } from '@/app/routes';

import type { NavigationItem } from '@/types/navigation';

export const navigationItems: readonly NavigationItem[] = [
    {
        id: 'home',
        label: 'Home',
        path: sectionPaths.home,
    },
    {
        id: 'projects',
        label: 'Projects',
        path: sectionPaths.projects,
    },
    {
        id: 'skills',
        label: 'Skills',
        path: sectionPaths.skills,
    },
    {
        id: 'about',
        label: 'About',
        path: sectionPaths.about,
    },
    {
        id: 'contact',
        label: 'Contact',
        path: sectionPaths.contact,
    },
];
