import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('Portfolio accessibility', () => {
    test('homepage has no automatically detected accessibility violations', async ({ page }) => {
        await page.goto('/');

        await expect(
            page.getByRole('heading', {
                level: 1,
                name: 'Yaya Zhang',
            }),
        ).toBeVisible();

        const results = await new AxeBuilder({ page })
            .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
            .analyze();

        expect(results.violations).toEqual([]);
    });

    for (const path of [
        '/projects',
        '/projects/cloudboard-arena',
        '/skills',
        '/about',
        '/contact',
        '/unknown-route',
    ]) {
        test(`${path} has no automatically detected accessibility violations`, async ({ page }) => {
            await page.goto(path);

            await expect(page.getByRole('main')).toBeVisible();

            const results = await new AxeBuilder({
                page,
            })
                .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
                .analyze();

            expect(results.violations).toEqual([]);
        });
    }
});
