export type ResizeAxis = 'column' | 'row' | 'both';

export interface ProjectPanelLayout {
    readonly columnSplit: number;
    readonly rowSplit: number;
}

export const MIN_SPLIT = 30;

export const MAX_SPLIT = 70;

export const DEFAULT_PANEL_LAYOUT: ProjectPanelLayout = {
    columnSplit: 50,
    rowSplit: 47,
};

export const PANEL_LAYOUT_STORAGE_KEY = 'portfolio:project-layout:v1';

export function clampSplit(value: number): number {
    return Math.min(MAX_SPLIT, Math.max(MIN_SPLIT, value));
}

export function getPointerSplit(
    initialSplit: number,
    pointerDelta: number,
    containerSize: number,
): number {
    if (!Number.isFinite(containerSize) || containerSize <= 0) {
        return clampSplit(initialSplit);
    }

    const percentageDelta = (pointerDelta / containerSize) * 100;

    return clampSplit(initialSplit + percentageDelta);
}

export function normalizeLayout(value: unknown): ProjectPanelLayout {
    if (typeof value !== 'object' || value === null) {
        return DEFAULT_PANEL_LAYOUT;
    }

    const candidate = value as Partial<ProjectPanelLayout>;

    if (
        typeof candidate.columnSplit !== 'number' ||
        typeof candidate.rowSplit !== 'number' ||
        !Number.isFinite(candidate.columnSplit) ||
        !Number.isFinite(candidate.rowSplit)
    ) {
        return DEFAULT_PANEL_LAYOUT;
    }

    return {
        columnSplit: clampSplit(candidate.columnSplit),
        rowSplit: clampSplit(candidate.rowSplit),
    };
}

export function loadLayout(): ProjectPanelLayout {
    try {
        const storedValue = window.localStorage.getItem(PANEL_LAYOUT_STORAGE_KEY);

        if (!storedValue) {
            return DEFAULT_PANEL_LAYOUT;
        }

        return normalizeLayout(JSON.parse(storedValue));
    } catch {
        // use default proportions when storage is unavailable
        return DEFAULT_PANEL_LAYOUT;
    }
}

export function saveLayout(layout: ProjectPanelLayout): void {
    try {
        window.localStorage.setItem(PANEL_LAYOUT_STORAGE_KEY, JSON.stringify(layout));
    } catch {
        // keep resizing available when storage is unavailable
    }
}
