import { profile } from '@/data/profile';

import { getSiteOrigin, homeSeo } from '@/data/seoPages';

interface SiteMetadata {
    readonly name: string;

    readonly title: string;

    readonly description: string;

    readonly language: string;

    readonly canonicalOrigin?: string;
}

export const siteMetadata: SiteMetadata = {
    name: profile.name,

    title: homeSeo.title,

    description: homeSeo.description,

    language: 'en',

    canonicalOrigin: getSiteOrigin(import.meta.env.VITE_SITE_ORIGIN),
};
