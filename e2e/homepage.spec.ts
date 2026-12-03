import { expect, test } from '@playwright/test';

test.describe('Portfolio homepage', () => {
    test('renders the portfolio homepage', async ({ page }) => {
        await page.goto('/');

        await expect(page).toHaveTitle('Yaya Zhang | Full-Stack Engineer');

        await expect(
            page.getByRole('heading', {
                level: 1,
                name: 'Yaya Zhang',
            }),
        ).toBeVisible();

        await expect(
            page.getByRole('heading', {
                level: 2,
                name: 'Junior Full-Stack Engineer',
            }),
        ).toBeVisible();

        await expect(
            page.getByText(
                'I build reliable web applications, design backend systems and explore how AI can solve practical problems.',
            ),
        ).toBeVisible();
    });

    test('loads the developer illustration', async ({ page }) => {
        await page.goto('/');

        const illustration = page.getByRole('img', {
            name: 'Developer wearing glasses beside a laptop with two cats',
        });

        await expect(illustration).toBeVisible();

        await expect
            .poll(async () => {
                return illustration.evaluate((element) => {
                    const image = element as HTMLImageElement;

                    return image.complete && image.naturalWidth > 0;
                });
            })
            .toBe(true);

        const dimensionsMatch = await illustration.evaluate((element) => {
            const image = element as HTMLImageElement;

            return (
                image.naturalWidth === Number(image.getAttribute('width')) &&
                image.naturalHeight === Number(image.getAttribute('height'))
            );
        });

        expect(dimensionsMatch).toBe(true);
    });

    test('loads the portfolio favicon', async ({ page, request }) => {
        await page.goto('/');

        const favicon = page.locator('link[rel="icon"]');

        const faviconPath = await favicon.getAttribute('href');

        expect(faviconPath).not.toBeNull();

        if (!faviconPath) {
            throw new Error('Favicon path was not found.');
        }

        const response = await request.get(faviconPath);

        expect(response.ok()).toBe(true);

        expect(response.headers()['content-type']).toContain('image/svg+xml');
    });

    test('renders all engineering highlights', async ({ page }) => {
        await page.goto('/');

        const highlights = page.getByRole('list', {
            name: 'Engineering highlights',
        });

        await expect(highlights).toBeVisible();

        await expect(highlights.getByRole('listitem')).toHaveCount(4);

        for (const label of [
            'Full-Stack Development',
            'AI Applications',
            'System Design',
            'Clean & Maintainable Code',
        ]) {
            await expect(
                highlights.getByText(label, {
                    exact: true,
                }),
            ).toBeVisible();
        }
    });

    test('navigates to projects from the hero action', async ({ page }) => {
        await page.goto('/');

        await page
            .getByRole('link', {
                name: 'Explore my work',
            })
            .click();

        await expect(page).toHaveURL('/projects');

        await expect(
            page.getByRole('heading', {
                level: 1,
                name: 'My Projects.',
            }),
        ).toBeVisible();
    });

    test('navigates to about from the hero action', async ({ page }) => {
        await page.goto('/');

        await page
            .getByRole('link', {
                name: 'About me',
                exact: true,
            })
            .click();

        await expect(page).toHaveURL('/about');

        await expect(
            page.getByRole('heading', {
                level: 1,
                name: 'A little about me.',
            }),
        ).toBeVisible();
    });

    test('positions the hero illustration beside the introduction on desktop', async ({ page }) => {
        await page.setViewportSize({
            width: 1440,
            height: 900,
        });

        await page.goto('/');

        const heading = page.getByRole('heading', {
            level: 1,
            name: 'Yaya Zhang',
        });

        const illustration = page.getByRole('img', {
            name: 'Developer wearing glasses beside a laptop with two cats',
        });

        await expect(heading).toBeVisible();

        await expect(illustration).toBeVisible();

        await page.evaluate(async () => {
            await document.fonts.ready;
        });

        const headingBounds = await heading.boundingBox();

        const illustrationBounds = await illustration.boundingBox();

        expect(headingBounds).not.toBeNull();

        expect(illustrationBounds).not.toBeNull();

        if (!headingBounds || !illustrationBounds) {
            throw new Error('Hero layout bounds were not available.');
        }

        expect(headingBounds.x + headingBounds.width).toBeLessThanOrEqual(illustrationBounds.x + 1);
    });

    test('stacks the hero content and illustration on mobile', async ({ page }) => {
        await page.setViewportSize({
            width: 390,
            height: 844,
        });

        await page.goto('/');

        const heading = page.getByRole('heading', {
            level: 1,
            name: 'Yaya Zhang',
        });

        const illustration = page.getByRole('img', {
            name: 'Developer wearing glasses beside a laptop with two cats',
        });

        await expect(heading).toBeVisible();

        await expect(illustration).toBeVisible();

        const headingBounds = await heading.boundingBox();

        const illustrationBounds = await illustration.boundingBox();

        if (!headingBounds || !illustrationBounds) {
            throw new Error('Hero layout bounds were not available.');
        }

        expect(illustrationBounds.y).toBeGreaterThan(headingBounds.y + headingBounds.height);

        const hasHorizontalOverflow = await page.evaluate(() => {
            return document.documentElement.scrollWidth > document.documentElement.clientWidth;
        });

        expect(hasHorizontalOverflow).toBe(false);
    });

    test('places the footer at the bottom of short desktop pages', async ({ page }) => {
        await page.setViewportSize({
            width: 1440,
            height: 1000,
        });

        await page.goto('/');

        const footer = page.getByRole('contentinfo');

        await expect(footer).toBeVisible();

        await page.evaluate(async () => {
            await document.fonts.ready;
        });

        const bounds = await footer.boundingBox();

        if (!bounds) {
            throw new Error('Footer bounds were not available.');
        }

        expect(bounds.y + bounds.height).toBeGreaterThanOrEqual(999);
    });
});
