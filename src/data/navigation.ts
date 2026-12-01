import { routes } from '@/app/routes';

import type { NavigationItem } from '@/types/navigation';

export const navigationItems: readonly NavigationItem[] = [
    {
        id: 'about',
        label: 'About Me',
        path: routes.about,
        end: true,
    },
    {
        id: 'skills',
        label: 'Skills',
        path: routes.skills,
        end: true,
    },
    {
        id: 'experience',
        label: 'Experience',
        path: routes.experience,
        end: true,
    },
    {
        id: 'projects',
        label: 'Projects',
        path: routes.projects,
        end: false,
    },
    {
        id: 'education',
        label: 'Education',
        path: routes.education,
        end: true,
    },
    {
        id: 'contact',
        label: 'Contact Me',
        path: routes.contact,
        end: true,
    },
];
