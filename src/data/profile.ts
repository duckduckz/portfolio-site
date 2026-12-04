import { assets } from '@/lib/assets';

import type { Profile } from '@/types/profile';

export const profile: Profile = {
    name: 'Yaya Zhang',

    introduction:
        'I build reliable web applications, design backend systems and explore how AI can solve practical problems.',

    aboutParagraphs: [
        'I’m a software developer based in Belgium. I enjoy building reliable applications, designing backend systems and making complex technical problems easier to understand.',

        'Through personal projects and my internship at Televic Healthcare, I’ve explored real-time systems, data analytics and applied AI. I care about how software works beyond the interface, from data models and architecture to testing and deployment.',
    ],

    country: 'Belgium',

    professionalFocus: 'Full-Stack',

    technicalInterest: 'AI & Systems',

    heroIllustration: assets.illustrations.heroDeveloper,

    heroIllustrationAlt: 'Developer wearing glasses beside a laptop with two cats',

    heroIllustrationWidth: 1536,

    heroIllustrationHeight: 1024,
    resumeUrl: __HAS_PUBLIC_RESUME__
        ? assets.documents.resume
        : undefined,
};
