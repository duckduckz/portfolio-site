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
});
