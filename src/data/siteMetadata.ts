import { profile } from '@/data/profile';

interface SiteMetadata {
    readonly name: string;

    readonly title: string;

    readonly description: string;

    readonly language: string;

    readonly canonicalOrigin?: string;
}

export const siteMetadata: SiteMetadata = {
    name: profile.name,

    title: `${profile.name} | Full-Stack Engineer`,

    description: `Personal portfolio of ${profile.name}, showcasing full-stack development, backend systems, AI applications and independent software projects.`,

    language: 'en',
};
