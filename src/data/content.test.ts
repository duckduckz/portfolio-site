import { describe, expect, it } from 'vitest';

import { routes } from '@/app/routes';
import { education } from '@/data/education';
import { experiences } from '@/data/experiences';
import { navigationItems } from '@/data/navigation';
import { profile } from '@/data/profile';
import { siteMetadata } from '@/data/siteMetadata';
import { skillCategories } from '@/data/skills';
import { socialLinks } from '@/data/socialLinks';
import { engineeringHighlights } from '@/data/highlights';
import { interests } from '@/data/interests';

const monthPattern = /^\d{4}-(0[1-9]|1[0-2])$/;

describe('Portfolio content', () => {
    it('defines a consistent personal profile', () => {
        expect(profile.name.trim().length).toBeGreaterThan(0);

        expect(profile.jobTitle.trim().length).toBeGreaterThan(0);

        expect(profile.introduction.trim().length).toBeGreaterThan(0);

        expect(profile.aboutParagraphs).toHaveLength(2);

        for (const paragraph of profile.aboutParagraphs) {
            expect(paragraph.trim().length).toBeGreaterThan(0);
        }

        expect(profile.country.trim().length).toBeGreaterThan(0);

        expect(profile.professionalFocus.trim().length).toBeGreaterThan(0);

        expect(profile.technicalInterest.trim().length).toBeGreaterThan(0);

        expect(profile.heroIllustrationAlt.trim().length).toBeGreaterThan(0);

        expect(profile.heroIllustrationWidth).toBeGreaterThan(0);

        expect(profile.heroIllustrationHeight).toBeGreaterThan(0);
    });

    it('defines the five portfolio navigation destinations', () => {
        expect(navigationItems.map((item) => item.id)).toEqual([
            'home',
            'projects',
            'skills',
            'about',
            'contact',
        ]);

        expect(navigationItems.map((item) => item.label)).toEqual([
            'Home',
            'Projects',
            'Skills',
            'About',
            'Contact',
        ]);

        expect(navigationItems.map((item) => item.path)).toEqual([
            routes.home,
            routes.projects,
            routes.skills,
            routes.about,
            routes.contact,
        ]);

        const ids = navigationItems.map((item) => item.id);

        expect(new Set(ids).size).toBe(ids.length);

        const paths = navigationItems.map((item) => item.path);

        expect(new Set(paths).size).toBe(paths.length);
    });

    it('keeps projects active on nested project routes', () => {
        for (const item of navigationItems) {
            expect(item.end).toBe(item.id !== 'projects');
        }
    });

    it('defines independent home and about routes', () => {
        expect(routes.home).toBe('/');
        expect(routes.about).toBe('/about');
        expect(routes.home).not.toBe(routes.about);
    });

    it('defines unique skill categories with valid skills', () => {
        const categoryIds = skillCategories.map((category) => category.id);

        expect(new Set(categoryIds).size).toBe(categoryIds.length);

        for (const category of skillCategories) {
            expect(category.title.trim().length).toBeGreaterThan(0);

            expect(category.skills.length).toBeGreaterThan(0);

            const skillNames = category.skills.map((skill) => skill.name);

            expect(new Set(skillNames).size).toBe(skillNames.length);

            for (const skill of category.skills) {
                expect(skill.name.trim().length).toBeGreaterThan(0);
            }
        }
    });

    it('defines valid professional experience records', () => {
        const ids = experiences.map((experience) => experience.id);

        expect(new Set(ids).size).toBe(ids.length);

        for (const experience of experiences) {
            expect(experience.title.trim().length).toBeGreaterThan(0);

            expect(experience.organization.trim().length).toBeGreaterThan(0);

            expect(experience.highlights.length).toBeGreaterThan(0);

            if (experience.startDate) {
                expect(experience.startDate).toMatch(monthPattern);
            }

            if (experience.endDate) {
                expect(experience.endDate).toMatch(monthPattern);
            }

            if (experience.startDate && experience.endDate) {
                expect(experience.startDate <= experience.endDate).toBe(true);
            }

            if (experience.status === 'current') {
                expect(experience.endDate).toBeUndefined();
            }
        }
    });

    it('defines valid education records', () => {
        const ids = education.map((item) => item.id);

        expect(new Set(ids).size).toBe(ids.length);

        for (const item of education) {
            expect(item.qualification.trim().length).toBeGreaterThan(0);

            expect(item.institution.trim().length).toBeGreaterThan(0);

            if (item.startDate) {
                expect(item.startDate).toMatch(monthPattern);
            }

            if (item.endDate) {
                expect(item.endDate).toMatch(monthPattern);
            }

            if (item.startDate && item.endDate) {
                expect(item.startDate <= item.endDate).toBe(true);
            }
        }
    });

    it('defines unique social links with supported protocols', () => {
        const ids = socialLinks.map((link) => link.id);

        expect(new Set(ids).size).toBe(ids.length);

        for (const link of socialLinks) {
            const url = new URL(link.href);

            if (link.id === 'email') {
                expect(url.protocol).toBe('mailto:');
            } else {
                expect(url.protocol).toBe('https:');
            }
        }
    });

    it('defines consistent website metadata', () => {
        expect(siteMetadata.name).toBe(profile.name);

        expect(siteMetadata.title).toContain(profile.name);

        expect(siteMetadata.description.trim().length).toBeGreaterThan(0);

        expect(siteMetadata.language).toBe('en');

        if (siteMetadata.canonicalOrigin) {
            const origin = new URL(siteMetadata.canonicalOrigin);

            expect(origin.protocol).toBe('https:');

            expect(origin.origin).toBe(siteMetadata.canonicalOrigin);
        }
    });

    it('defines five personal interests', () => {
        expect(interests).toHaveLength(5);

        const ids = interests.map((interest) => interest.id);

        expect(new Set(ids).size).toBe(ids.length);

        for (const interest of interests) {
            expect(interest.label.trim().length).toBeGreaterThan(0);

            expect(interest.icon.trim().length).toBeGreaterThan(0);
        }
    });

    it('defines four engineering highlights', () => {
        expect(engineeringHighlights).toHaveLength(4);

        const ids = engineeringHighlights.map((highlight) => highlight.id);

        expect(new Set(ids).size).toBe(ids.length);

        for (const highlight of engineeringHighlights) {
            expect(highlight.label.trim().length).toBeGreaterThan(0);

            expect(highlight.icon.trim().length).toBeGreaterThan(0);
        }
    });
});
