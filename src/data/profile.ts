import { assets } from '@/lib/assets';

import type { Profile } from '@/types/profile';

const jobTitleParts = [
    'Junior',
    'Full-Stack',
    'Engineer',
] as const;

export const profile: Profile = {
    name: 'Yaya Zhang',

    jobTitle: jobTitleParts.join(' '),

    jobTitleParts,

    introduction:
        'I build practical, scalable and user-friendly software applications, combining full-stack development, data engineering and artificial intelligence.',

    country: 'Belgium',

    heroIllustration: assets.illustrations.heroDeveloper,

    heroIllustrationAlt:
        'Developer wearing glasses and working on a laptop with two cats',
};