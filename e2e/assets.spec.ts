import { expect, test } from '@playwright/test';

const imagePaths = [
    '/assets/branding/logo.svg',
    '/assets/branding/favicon.svg',
    '/assets/illustrations/hero-developer.webp',
    '/assets/illustrations/experience-developer.webp',
    '/assets/illustrations/education.webp',
    '/assets/illustrations/contact-developer.webp',
    '/assets/projects/cloudboard-arena.webp',
    '/assets/projects/craftpattern-ai.webp',
    '/assets/projects/mtg-rules-assistant.webp',
    '/assets/projects/invariant-guardian.webp',
];

test.describe('Portfolio assets', () => {
    for (const imagePath of imagePaths) {
        test(`serves ${imagePath}`, async ({ request }) => {
            const response = await request.get(imagePath);

            expect(response.ok()).toBe(true);

            const contentType = response.headers()['content-type'] ?? '';

            const expectedContentType = imagePath.endsWith('.svg') ? 'image/svg+xml' : 'image/webp';

            expect(contentType).toContain(expectedContentType);

            const content = await response.body();

            expect(content.length).toBeGreaterThan(0);
        });
    }
});
