import { describe, expect, it } from 'vitest';

import { getProjectPath, routes, sectionPaths } from '@/app/routes';
import { education } from '@/data/education';
import { experiences } from '@/data/experiences';
import { navigationItems } from '@/data/navigation';
import { profile } from '@/data/profile';
import { siteMetadata } from '@/data/siteMetadata';
import { skillCategories } from '@/data/skills';
import { socialLinks } from '@/data/socialLinks';
import { engineeringHighlights } from '@/data/highlights';
import { interests } from '@/data/interests';
import { projects } from '@/data/projects';
import { assets } from '@/lib/assets';

const monthPattern = /^\d{4}-(0[1-9]|1[0-2])$/;

describe('Portfolio content', () => {
    it('defines a consistent personal profile', () => {
        expect(profile.name.trim().length).toBeGreaterThan(0);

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
            sectionPaths.home,
            sectionPaths.projects,
            sectionPaths.skills,
            sectionPaths.about,
            sectionPaths.contact,
        ]);

        const ids = navigationItems.map((item) => item.id);

        expect(new Set(ids).size).toBe(ids.length);

        const paths = navigationItems.map((item) => item.path);

        expect(new Set(paths).size).toBe(paths.length);
    });

    it('defines five sections within the continuous portfolio', () => {
        expect(routes.home).toBe('/');

        expect(Object.values(sectionPaths)).toEqual([
            '/#home',
            '/#projects',
            '/#skills',
            '/#about',
            '/#contact',
        ]);
    });

    it('preserves independent project detail routes', () => {
        expect(routes.projectDetails).toBe('/projects/:slug');

        expect(getProjectPath('cloudboard-arena')).toBe('/projects/cloudboard-arena');
    });

    it('defines the five skill categories in order', () => {
        expect(skillCategories.map((category) => category.id)).toEqual([
            'backend',
            'frontend',
            'data',
            'ai',
            'engineering',
        ]);

        expect(skillCategories.map((category) => category.title)).toEqual([
            'Backend Engineering',
            'Frontend Development',
            'Data & Infrastructure',
            'AI Engineering',
            'Software Quality',
        ]);
    });

    it('defines unique skills with stable identifiers', () => {
        const allSkillIds: string[] = [];

        for (const category of skillCategories) {
            expect(category.icon.trim().length).toBeGreaterThan(0);

            expect(category.skills.length).toBeGreaterThan(0);

            const names = category.skills.map((skill) => skill.name);

            expect(new Set(names).size).toBe(names.length);

            for (const skill of category.skills) {
                expect(skill.id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);

                expect(skill.name.trim().length).toBeGreaterThan(0);

                allSkillIds.push(skill.id);
            }
        }

        expect(new Set(allSkillIds).size).toBe(allSkillIds.length);
    });

    it('defines a compact featured selection for every category', () => {
        for (const category of skillCategories) {
            const featuredSkills = category.skills.filter((skill) => skill.featured);

            expect(featuredSkills.length).toBeGreaterThanOrEqual(1);

            expect(featuredSkills.length).toBeLessThanOrEqual(5);

            for (const skill of featuredSkills) {
                expect(skill.icon).toBeDefined();
            }
        }
    });

    it('references valid and unique related work', () => {
        const projectSlugs = new Set(projects.map((project) => project.slug));

        for (const category of skillCategories) {
            const relatedWorkKeys: string[] = [];

            expect(category.relatedWork.length).toBeGreaterThan(0);

            for (const work of category.relatedWork) {
                if (work.kind === 'project') {
                    expect(projectSlugs.has(work.projectSlug)).toBe(true);

                    relatedWorkKeys.push(`project:${work.projectSlug}`);
                } else {
                    relatedWorkKeys.push('portfolio');
                }
            }

            expect(new Set(relatedWorkKeys).size).toBe(relatedWorkKeys.length);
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

    it('references the registered resume asset when configured', () => {
        if (profile.resumeUrl) {
            expect(profile.resumeUrl).toBe(
                assets.documents.resume,
            );
        }
    });
});
