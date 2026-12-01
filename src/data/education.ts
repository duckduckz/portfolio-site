import type { Education } from '@/types/education';

export const education: readonly Education[] = [
    {
        id: 'howest-creative-technology-ai',

        qualification: 'Bachelor in Creative Technology & AI',

        institution: 'Howest University of Applied Sciences',

        kind: 'degree-programme',

        status: 'unconfirmed',

        location: 'Belgium',

        endDate: '2026-07',
    },
    {
        id: 'howest-applied-computer-science',

        qualification: 'Applied Computer Science – Cyber Security',

        institution: 'Howest University of Applied Sciences',

        kind: 'degree-programme',

        status: 'previous-study',

        location: 'Belgium',

        endDate: '2023-07',
    },
    {
        id: 'becode-data-engineering',

        qualification: 'Data Engineering Training',

        institution: 'BeCode',

        kind: 'professional-training',

        status: 'completed',

        location: 'Belgium',

        startDate: '2022-09',

        endDate: '2023-03',
    },
];
