import { expect, test } from '@playwright/test';

test.describe('Desktop portfolio navigation', () => {
    test.use({
        viewport: {
            width: 1440,
            height: 900,
        },
    });

    test('navigates through all main portfolio pages', async ({ page }) => {
        await page.goto('/');

        const navigation = page.getByRole('navigation', {
            name: 'Main navigation',
        });

        const destinations = [
            {
                label: 'Projects',
                path: '/projects',
                heading: 'My Projects.',
            },
            {
                label: 'Skills',
                path: '/skills',
                heading: 'What I Work With.',
            },
            {
                label: 'About',
                path: '/about',
                heading: 'A little about me.',
            },
            {
                label: 'Contact',
                path: '/contact',
                heading: 'Contact Me.',
            },
            {
                label: 'Home',
                path: '/',
                heading: 'Yaya Zhang',
            },
        ];

        for (const destination of destinations) {
            const link = navigation.getByRole('link', {
                name: destination.label,
                exact: true,
            });

            await link.click();

            await expect(page).toHaveURL(destination.path);

            await expect(
                page.getByRole('heading', {
                    level: 1,
                    name: destination.heading,
                }),
            ).toBeVisible();

            await expect(link).toHaveAttribute('aria-current', 'page');

            await expect(page.getByRole('banner')).toBeVisible();

            await expect(page.getByRole('contentinfo')).toBeVisible();
        }
    });

    test('keeps projects active on project detail pages', async ({ page }) => {
        await page.goto('/projects/cloudboard-arena');

        const navigation = page.getByRole('navigation', {
            name: 'Main navigation',
        });

        await expect(
            navigation.getByRole('link', {
                name: 'Projects',
            }),
        ).toHaveAttribute('aria-current', 'page');

        await expect(page).toHaveTitle('CloudBoard Arena | Yaya Zhang');

        await expect(
            page.getByRole('heading', {
                level: 1,
                name: 'CloudBoard Arena',
            }),
        ).toBeVisible();
    });

    test('returns to home when clicking the logo', async ({ page }) => {
        await page.goto('/about');

        await page
            .getByRole('link', {
                name: 'Yaya Zhang — Home',
            })
            .click();

        await expect(page).toHaveURL('/');

        await expect(page).toHaveTitle('Yaya Zhang | Full-Stack Engineer');
    });

    test('supports browser back navigation', async ({ page }) => {
        await page.goto('/');

        const navigation = page.getByRole('navigation', {
            name: 'Main navigation',
        });

        await navigation
            .getByRole('link', {
                name: 'Projects',
            })
            .click();

        await expect(page).toHaveURL('/projects');

        await page.goBack();

        await expect(page).toHaveURL('/');

        await expect(
            navigation.getByRole('link', {
                name: 'Home',
            }),
        ).toHaveAttribute('aria-current', 'page');
    });

    test('moves focus to the main content after navigation', async ({ page }) => {
        await page.goto('/');

        await page
            .getByRole('navigation', {
                name: 'Main navigation',
            })
            .getByRole('link', {
                name: 'About',
            })
            .click();

        await expect(page.getByRole('main')).toBeFocused();
    });

    test('provides a keyboard skip link', async ({ page }) => {
        await page.goto('/');

        await page.keyboard.press('Tab');

        const skipLink = page.getByRole('link', {
            name: 'Skip to main content',
        });

        await expect(skipLink).toBeFocused();

        await page.keyboard.press('Enter');

        await expect(page.getByRole('main')).toBeFocused();
    });

    for (const path of ['/unknown-route', '/projects/unknown-project']) {
        test(`renders not found for ${path}`, async ({ page }) => {
            await page.goto(path);

            await expect(
                page.getByRole('heading', {
                    level: 1,
                    name: 'Page not found.',
                }),
            ).toBeVisible();

            await expect(page).toHaveTitle('Page not found | Yaya Zhang');

            await page
                .getByRole('link', {
                    name: 'Back to Home',
                })
                .click();

            await expect(page).toHaveURL('/');
        });
    }
});

test.describe('Mobile portfolio navigation', () => {
    test.use({
        viewport: {
            width: 390,
            height: 844,
        },
    });

    test('opens the menu and navigates to another page', async ({ page }) => {
        await page.goto('/');

        await expect(
            page.getByRole('navigation', {
                name: 'Main navigation',
            }),
        ).toHaveCount(0);

        await page
            .getByRole('button', {
                name: 'Open navigation',
            })
            .click();

        const navigation = page.getByRole('navigation', {
            name: 'Main navigation',
        });

        await expect(navigation).toBeVisible();

        await navigation
            .getByRole('link', {
                name: 'Skills',
            })
            .click();

        await expect(page).toHaveURL('/skills');

        await expect(
            page.getByRole('button', {
                name: 'Open navigation',
            }),
        ).toHaveAttribute('aria-expanded', 'false');

        await expect(navigation).toHaveCount(0);
    });

    test('closes the menu when escape is pressed', async ({ page }) => {
        await page.goto('/');

        await page
            .getByRole('button', {
                name: 'Open navigation',
            })
            .click();

        await page.keyboard.press('Tab');

        await page.keyboard.press('Escape');

        const toggle = page.getByRole('button', {
            name: 'Open navigation',
        });

        await expect(toggle).toBeFocused();

        await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    });
});
