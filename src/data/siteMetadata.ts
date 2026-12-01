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

    title: `${profile.name} | ${profile.jobTitleParts[1]} ${profile.jobTitleParts[2]}`,

    description: `Personal portfolio of ${profile.name}, showcasing software engineering skills, professional experience and projects.`,

    language: 'en',
};
