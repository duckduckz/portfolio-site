export function readStorage(key: string): unknown {
    if (typeof window === 'undefined') {
        return undefined;
    }

    try {
        const value = window.localStorage.getItem(key);

        if (value === null) {
            return undefined;
        }

        return JSON.parse(value) as unknown;
    } catch {
        return undefined;
    }
}

export function writeStorage(key: string, value: unknown): boolean {
    if (typeof window === 'undefined') {
        return false;
    }

    try {
        const serialized = JSON.stringify(value);

        if (serialized === undefined) {
            return false;
        }

        window.localStorage.setItem(key, serialized);

        return true;
    } catch {
        return false;
    }
}
