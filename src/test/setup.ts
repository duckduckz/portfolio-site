import '@testing-library/jest-dom/vitest';

import { cleanup } from '@testing-library/react';

import { afterEach, vi } from 'vitest';

/* mock browser scrolling in jsdom */
Object.defineProperty(window, 'scrollTo', {
    configurable: true,
    writable: true,
    value: vi.fn(),
});

Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', {
    configurable: true,
    writable: true,
    value: vi.fn(),
});

afterEach(() => {
    cleanup();
});
