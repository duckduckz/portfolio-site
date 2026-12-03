import { expect, test } from '@playwright/test';

import type { Locator, Page } from '@playwright/test';

interface PanelSplits {
    column: number;
    row: number;
}

async function readSplits(page: Page): Promise<PanelSplits> {
    return page.getByTestId('project-panel-grid').evaluate((element) => {
        const styles = window.getComputedStyle(element);

        return {
            column: Number.parseFloat(styles.getPropertyValue('--column-split')),

            row: Number.parseFloat(styles.getPropertyValue('--row-split')),
        };
    });
}

async function dragHandle(
    page: Page,
    handle: Locator,
    deltaX: number,
    deltaY: number,
    position = {
        x: 0.5,
        y: 0.5,
    },
): Promise<void> {
    await handle.scrollIntoViewIfNeeded();

    const bounds = await handle.boundingBox();

    if (!bounds) {
        throw new Error('Resize handle was not found.');
    }

    const startX = bounds.x + bounds.width * position.x;

    const startY = bounds.y + bounds.height * position.y;

    await page.mouse.move(startX, startY);

    await page.mouse.down();

    try {
        await page.mouse.move(startX + deltaX, startY + deltaY, {
            steps: 12,
        });
    } finally {
        await page.mouse.up();
    }
}

test.describe('Desktop project details', () => {
    test.use({
        viewport: {
            width: 1440,
            height: 1000,
        },
    });

    test('renders CloudBoard Arena details', async ({ page }) => {
        await page.goto('/projects/cloudboard-arena');

        await expect(page).toHaveTitle('CloudBoard Arena | Yaya Zhang');

        await expect(
            page.getByRole('heading', {
                level: 1,
                name: 'CloudBoard Arena',
            }),
        ).toBeVisible();

        for (const heading of [
            'Project Overview',
            'Tech Stack',
            'System Architecture',
            'Implementation Details',
        ]) {
            await expect(
                page.getByRole('heading', {
                    level: 2,
                    name: heading,
                }),
            ).toBeVisible();
        }
    });

    test('keeps projects active in the navigation', async ({ page }) => {
        await page.goto('/projects/cloudboard-arena');

        const navigation = page.getByRole('navigation', {
            name: 'Main navigation',
        });

        await expect(
            navigation.getByRole('link', {
                name: 'Projects',
            }),
        ).toHaveAttribute('aria-current', 'page');
    });

    test('returns to the projects carousel', async ({ page }) => {
        await page.goto('/projects/cloudboard-arena');

        await page
            .getByRole('link', {
                name: 'All Projects',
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

    test('changes column widths using the vertical divider', async ({ page }) => {
        await page.goto('/projects/cloudboard-arena');

        const overview = page.getByRole('region', {
            name: 'Project Overview',
            exact: true,
        });

        const techStack = page.getByRole('region', {
            name: 'Tech Stack',
            exact: true,
        });

        const initialOverviewBounds = await overview.boundingBox();

        const initialTechStackBounds = await techStack.boundingBox();

        if (!initialOverviewBounds || !initialTechStackBounds) {
            throw new Error('Initial panel bounds were unavailable.');
        }

        const columnHandle = page.getByRole('separator', {
            name: 'Resize project columns',
        });

        await dragHandle(page, columnHandle, 120, 0, {
            x: 0.5,
            y: 0.25,
        });

        await expect
            .poll(async () => {
                const bounds = await overview.boundingBox();

                return bounds?.width ?? 0;
            })
            .toBeGreaterThan(initialOverviewBounds.width + 50);

        await expect
            .poll(async () => {
                const bounds = await techStack.boundingBox();

                return bounds?.width ?? Infinity;
            })
            .toBeLessThan(initialTechStackBounds.width - 50);

        const splits = await readSplits(page);

        expect(splits.column).toBeGreaterThan(50);

        expect(splits.row).toBe(47);
    });

    test('changes row heights using the horizontal divider', async ({ page }) => {
        await page.goto('/projects/cloudboard-arena');

        const overview = page.getByRole('region', {
            name: 'Project Overview',
            exact: true,
        });

        const architecture = page.getByRole('region', {
            name: 'System Architecture',
            exact: true,
        });

        const initialTopBounds = await overview.boundingBox();

        const initialBottomBounds = await architecture.boundingBox();

        if (!initialTopBounds || !initialBottomBounds) {
            throw new Error('Initial panel bounds were unavailable.');
        }

        const rowHandle = page.getByRole('separator', {
            name: 'Resize project rows',
        });

        await dragHandle(page, rowHandle, 0, 80, {
            x: 0.25,
            y: 0.5,
        });

        await expect
            .poll(async () => {
                const bounds = await overview.boundingBox();

                return bounds?.height ?? 0;
            })
            .toBeGreaterThan(initialTopBounds.height + 30);

        await expect
            .poll(async () => {
                const bounds = await architecture.boundingBox();

                return bounds?.height ?? Infinity;
            })
            .toBeLessThan(initialBottomBounds.height - 30);

        const splits = await readSplits(page);

        expect(splits.column).toBe(50);

        expect(splits.row).toBeGreaterThan(47);
    });

    test('resizes both dimensions using the center handle', async ({ page }) => {
        await page.goto('/projects/cloudboard-arena');

        const centerHandle = page.getByRole('group', {
            name: 'Resize both axes',
        });

        await dragHandle(page, centerHandle, 100, 60);

        const splits = await readSplits(page);

        expect(splits.column).toBeGreaterThan(50);

        expect(splits.row).toBeGreaterThan(47);

        expect(splits.column).toBeLessThanOrEqual(70);

        expect(splits.row).toBeLessThanOrEqual(70);
    });

    test('keeps the dividers synchronized across all four panels', async ({ page }) => {
        await page.goto('/projects/cloudboard-arena');

        await dragHandle(
            page,
            page.getByRole('group', {
                name: 'Resize both axes',
            }),
            100,
            60,
        );

        const overviewBounds = await page
            .getByRole('region', {
                name: 'Project Overview',
                exact: true,
            })
            .boundingBox();

        const techStackBounds = await page
            .getByRole('region', {
                name: 'Tech Stack',
                exact: true,
            })
            .boundingBox();

        const architectureBounds = await page
            .getByRole('region', {
                name: 'System Architecture',
                exact: true,
            })
            .boundingBox();

        const implementationBounds = await page
            .getByRole('region', {
                name: 'Implementation Details',
                exact: true,
            })
            .boundingBox();

        if (!overviewBounds || !techStackBounds || !architectureBounds || !implementationBounds) {
            throw new Error('Panel bounds were unavailable.');
        }

        expect(overviewBounds.width).toBeCloseTo(architectureBounds.width, 0);

        expect(techStackBounds.width).toBeCloseTo(implementationBounds.width, 0);

        expect(overviewBounds.height).toBeCloseTo(techStackBounds.height, 0);

        expect(architectureBounds.height).toBeCloseTo(implementationBounds.height, 0);
    });

    test('enforces resize boundaries', async ({ page }) => {
        await page.goto('/projects/cloudboard-arena');

        const columnHandle = page.getByRole('separator', {
            name: 'Resize project columns',
        });

        await dragHandle(page, columnHandle, 450, 0, {
            x: 0.5,
            y: 0.25,
        });

        await expect(columnHandle).toHaveAttribute('aria-valuenow', '70');

        await columnHandle.focus();

        await page.keyboard.press('Home');

        await expect(columnHandle).toHaveAttribute('aria-valuenow', '30');
    });

    test('supports keyboard resizing', async ({ page }) => {
        await page.goto('/projects/cloudboard-arena');

        const columnHandle = page.getByRole('separator', {
            name: 'Resize project columns',
        });

        await columnHandle.focus();

        await page.keyboard.press('ArrowRight');

        await expect(columnHandle).toHaveAttribute('aria-valuenow', '52');

        await page.keyboard.press('Shift+ArrowRight');

        await expect(columnHandle).toHaveAttribute('aria-valuenow', '62');
    });

    test('persists custom proportions after refreshing', async ({ page }) => {
        await page.goto('/projects/cloudboard-arena');

        await dragHandle(
            page,
            page.getByRole('group', {
                name: 'Resize both axes',
            }),
            100,
            60,
        );

        const savedSplits = await readSplits(page);

        expect(savedSplits.column).toBeGreaterThan(50);

        expect(savedSplits.row).toBeGreaterThan(47);

        await page.reload();

        await expect.poll(() => readSplits(page)).toEqual(savedSplits);
    });

    test('resets custom panel proportions', async ({ page }) => {
        await page.goto('/projects/cloudboard-arena');

        await dragHandle(
            page,
            page.getByRole('group', {
                name: 'Resize both axes',
            }),
            100,
            60,
        );

        await page
            .getByRole('button', {
                name: 'Reset layout',
            })
            .click();

        await expect
            .poll(() => readSplits(page))
            .toEqual({
                column: 50,
                row: 47,
            });

        await page.reload();

        await expect
            .poll(() => readSplits(page))
            .toEqual({
                column: 50,
                row: 47,
            });
    });

    test('renders not found for an invalid project', async ({ page }) => {
        await page.goto('/projects/invalid-project');

        await expect(
            page.getByRole('heading', {
                level: 1,
                name: 'Page not found.',
            }),
        ).toBeVisible();
    });
});

test.describe('Tablet project details', () => {
    test.use({
        viewport: {
            width: 820,
            height: 1180,
        },
    });

    test('uses a fixed two-column grid without resize controls', async ({ page }) => {
        await page.goto('/projects/cloudboard-arena');

        const overview = page.getByRole('region', {
            name: 'Project Overview',
            exact: true,
        });

        const techStack = page.getByRole('region', {
            name: 'Tech Stack',
            exact: true,
        });

        const overviewBounds = await overview.boundingBox();

        const techStackBounds = await techStack.boundingBox();

        if (!overviewBounds || !techStackBounds) {
            throw new Error('Tablet panel bounds were unavailable.');
        }

        expect(overviewBounds.y).toBeCloseTo(techStackBounds.y, 0);

        expect(techStackBounds.x).toBeGreaterThan(overviewBounds.x);

        await expect(
            page.getByRole('separator', {
                name: 'Resize project columns',
            }),
        ).toHaveCount(0);

        await expect(
            page.getByRole('button', {
                name: 'Reset layout',
            }),
        ).toHaveCount(0);
    });
});

test.describe('Mobile project details', () => {
    test.use({
        viewport: {
            width: 390,
            height: 844,
        },
    });

    test('renders all four panels vertically', async ({ page }) => {
        await page.goto('/projects/cloudboard-arena');

        const panelNames = [
            'Project Overview',
            'Tech Stack',
            'System Architecture',
            'Implementation Details',
        ];

        let previousBottom = 0;

        for (const name of panelNames) {
            const panel = page.getByRole('region', {
                name,
                exact: true,
            });

            await expect(panel).toBeVisible();

            const bounds = await panel.boundingBox();

            if (!bounds) {
                throw new Error(`Panel ${name} was unavailable.`);
            }

            expect(bounds.y + 1).toBeGreaterThanOrEqual(previousBottom);

            previousBottom = bounds.y + bounds.height;
        }
    });

    test('hides resizing controls on mobile', async ({ page }) => {
        await page.goto('/projects/cloudboard-arena');

        await expect(
            page.getByRole('separator', {
                name: 'Resize project columns',
            }),
        ).toHaveCount(0);

        await expect(
            page.getByRole('separator', {
                name: 'Resize project rows',
            }),
        ).toHaveCount(0);

        await expect(
            page.getByRole('group', {
                name: 'Resize both axes',
            }),
        ).toHaveCount(0);

        await expect(
            page.getByRole('button', {
                name: 'Reset layout',
            }),
        ).toHaveCount(0);
    });

    test('does not create horizontal page overflow', async ({ page }) => {
        await page.goto('/projects/cloudboard-arena');

        const hasOverflow = await page.evaluate(() => {
            return document.documentElement.scrollWidth > document.documentElement.clientWidth;
        });

        expect(hasOverflow).toBe(false);
    });

    test('ignores saved desktop proportions for mobile presentation', async ({ page }) => {
        await page.goto('/projects/cloudboard-arena');

        await page.evaluate(() => {
            localStorage.setItem(
                'portfolio:project-layout:v1',
                JSON.stringify({
                    columnSplit: 70,
                    rowSplit: 30,
                }),
            );
        });

        await page.reload();

        const overviewBounds = await page
            .getByRole('region', {
                name: 'Project Overview',
                exact: true,
            })
            .boundingBox();

        const techStackBounds = await page
            .getByRole('region', {
                name: 'Tech Stack',
                exact: true,
            })
            .boundingBox();

        if (!overviewBounds || !techStackBounds) {
            throw new Error('Mobile panel bounds were unavailable.');
        }

        expect(overviewBounds.width).toBeCloseTo(techStackBounds.width, 0);

        expect(techStackBounds.y).toBeGreaterThan(overviewBounds.y);
    });
});
