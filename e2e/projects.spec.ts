import { expect, test } from '@playwright/test';

test.describe('Projects carousel', () => {
    test.use({
        viewport: {
            width: 1440,
            height: 900,
        },
    });

    test('renders the projects page with CloudBoard Arena selected', async ({ page }) => {
        await page.goto('/projects');

        await expect(page).toHaveTitle('Projects | Yaya Zhang');

        await expect(
            page.getByRole('heading', {
                level: 1,
                name: 'My Projects.',
            }),
        ).toBeVisible();

        await expect(
            page.getByRole('link', {
                name: 'Explore project: CloudBoard Arena',
            }),
        ).toBeVisible();
    });

    test('selects an inactive card before opening its details', async ({ page }) => {
        await page.goto('/projects');

        await page
            .getByRole('button', {
                name: 'Select CraftPattern AI',
            })
            .click();

        await expect(page).toHaveURL('/projects');

        await page
            .getByRole('link', {
                name: 'Explore project: CraftPattern AI',
            })
            .click();

        await expect(page).toHaveURL('/projects/craftpattern-ai');
    });

    test('navigates through projects using arrows', async ({ page }) => {
        await page.goto('/projects');

        await page
            .getByRole('button', {
                name: 'Previous project',
            })
            .click();

        await expect(
            page.getByRole('link', {
                name: 'Explore project: Invariant Guardian',
            }),
        ).toBeVisible();

        await page
            .getByRole('button', {
                name: 'Next project',
            })
            .click();

        await expect(
            page.getByRole('link', {
                name: 'Explore project: CloudBoard Arena',
            }),
        ).toBeVisible();
    });

    test('opens selected projects through pagination', async ({ page }) => {
        await page.goto('/projects');

        const dot = page.getByRole('button', {
            name: 'Show MTG Rules Assistant',
        });

        await dot.click();

        await expect(dot).toHaveAttribute('aria-pressed', 'true');

        await page
            .getByRole('link', {
                name: 'Explore project: MTG Rules Assistant',
            })
            .click();

        await expect(page).toHaveURL('/projects/mtg-rules-assistant');
    });

    test('supports keyboard selection and opening details', async ({ page }) => {
        await page.goto('/projects');

        await page
            .getByRole('link', {
                name: 'Explore project: CloudBoard Arena',
            })
            .focus();

        await page.keyboard.press('ArrowRight');

        const activeCard = page.getByRole('link', {
            name: 'Explore project: CraftPattern AI',
        });

        await expect(activeCard).toBeFocused();

        await page.keyboard.press('Enter');

        await expect(page).toHaveURL('/projects/craftpattern-ai');
    });

    test('supports horizontal dragging without accidental navigation', async ({ page }) => {
        await page.goto('/projects');

        const card = page.getByRole('link', {
            name: 'Explore project: CloudBoard Arena',
        });

        const bounds = await card.boundingBox();

        if (!bounds) {
            throw new Error('Carousel card was not found.');
        }

        const startX = bounds.x + bounds.width / 2;
        const startY = bounds.y + bounds.height / 2;

        await page.mouse.move(startX, startY);
        await page.mouse.down();

        await page.mouse.move(startX - 130, startY, { steps: 12 });

        await page.mouse.up();

        await expect(page).toHaveURL('/projects');

        await expect(
            page.getByRole('link', {
                name: 'Explore project: CraftPattern AI',
            }),
        ).toBeVisible();
    });

    test('disables carousel transitions for reduced motion', async ({ page }) => {
        await page.emulateMedia({
            reducedMotion: 'reduce',
        });

        await page.goto('/projects');

        const activeItem = page.locator('[data-active="true"]');

        await expect(activeItem).toHaveCSS('transition-duration', '0s');
    });
});

test.describe('Mobile projects carousel', () => {
    test.use({
        viewport: {
            width: 390,
            height: 844,
        },
        hasTouch: true,
    });

    test('displays the carousel without horizontal page overflow', async ({ page }) => {
        await page.goto('/projects');

        await expect(
            page.getByRole('link', {
                name: 'Explore project: CloudBoard Arena',
            }),
        ).toBeVisible();

        const hasOverflow = await page.evaluate(() => {
            return document.documentElement.scrollWidth > document.documentElement.clientWidth;
        });

        expect(hasOverflow).toBe(false);
    });

    test('supports real touch swiping on chromium', async ({ page, browserName }) => {
        test.skip(
            browserName !== 'chromium',
            'This touch test uses the Chromium DevTools protocol.',
        );

        await page.goto('/projects');

        const activeCard = page.getByRole('link', {
            name: 'Explore project: CloudBoard Arena',
        });

        await activeCard.scrollIntoViewIfNeeded();

        const bounds = await activeCard.boundingBox();

        if (!bounds) {
            throw new Error('Carousel card was not found.');
        }

        const startX = bounds.x + bounds.width / 2;
        const startY = bounds.y + bounds.height / 2;

        const session = await page.context().newCDPSession(page);

        try {
            await session.send('Input.dispatchTouchEvent', {
                type: 'touchStart',
                touchPoints: [
                    {
                        x: startX,
                        y: startY,
                    },
                ],
            });

            for (let step = 1; step <= 8; step += 1) {
                await session.send('Input.dispatchTouchEvent', {
                    type: 'touchMove',
                    touchPoints: [
                        {
                            x: startX - step * 15,
                            y: startY,
                        },
                    ],
                });
            }

            await session.send('Input.dispatchTouchEvent', {
                type: 'touchEnd',
                touchPoints: [],
            });
        } finally {
            await session.detach();
        }

        await expect(page).toHaveURL('/projects');

        await expect(
            page.getByRole('link', {
                name: 'Explore project: CraftPattern AI',
            }),
        ).toBeVisible();
    });
});
