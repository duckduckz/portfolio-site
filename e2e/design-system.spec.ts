import { expect, test } from '@playwright/test';

const viewportCases = [
    {
        name: 'mobile',
        width: 320,
        height: 800,
        gutter: 20,
    },
    {
        name: 'tablet',
        width: 768,
        height: 1024,
        gutter: 32,
    },
    {
        name: 'desktop',
        width: 1440,
        height: 900,
        gutter: 56,
    },
] as const;

test.describe('Portfolio design system', () => {
    for (const viewport of viewportCases) {
        test(`applies the responsive layout on ${viewport.name}`, async ({ page }) => {
            await page.setViewportSize({
                width: viewport.width,
                height: viewport.height,
            });

            await page.goto('/');

            const main = page.getByRole('main');

            await expect(main).toBeVisible();

            await expect(main).toHaveCSS('padding-left', `${viewport.gutter}px`);

            await expect(main).toHaveCSS('padding-right', `${viewport.gutter}px`);

            await expect(
                page.getByRole('heading', {
                    level: 1,
                    name: 'Yaya Zhang',
                }),
            ).toBeVisible();

            const hasHorizontalOverflow = await page.evaluate(() => {
                return document.documentElement.scrollWidth > document.documentElement.clientWidth;
            });

            expect(hasHorizontalOverflow).toBe(false);
        });
    }

    test('loads the Inter font and applies the monochrome theme', async ({ page }) => {
        await page.goto('/');

        const body = page.locator('body');
        const html = page.locator('html');

        await expect(body).toHaveCSS('font-family', /Inter Variable/);

        await expect(body).toHaveCSS('color', 'rgb(10, 10, 10)');

        await expect(html).toHaveCSS('background-color', 'rgb(255, 255, 255)');

        const isFontLoaded = await page.evaluate(async () => {
            const font = '400 16px "Inter Variable"';

            const loadedFonts = await document.fonts.load(font);

            return loadedFonts.length > 0 && document.fonts.check(font);
        });

        expect(isFontLoaded).toBe(true);
    });
});
