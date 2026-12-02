import { assets } from '@/lib/assets';

import type { Profile } from '@/types/profile';

export const profile: Profile = {
    name: 'Yaya Zhang',

    jobTitle: 'Junior Full-Stack Engineer',

    introduction:
        'I build reliable web applications, design backend systems and explore how AI can solve practical problems.',

    aboutParagraphs: [
        'I’m a software developer based in Belgium, interested in building reliable applications, designing backend systems and exploring how artificial intelligence can solve practical problems.',

        'I enjoy understanding systems beyond the interface, from databases and architecture to testing and deployment.',
    ],

    country: 'Belgium',

    professionalFocus: 'Full-Stack',

    technicalInterest: 'AI & Systems',

    heroIllustration: assets.illustrations.heroDeveloper,

    heroIllustrationAlt: 'Developer wearing glasses beside a laptop with two cats',

    heroIllustrationWidth: 1536,

    heroIllustrationHeight: 1024,
};
