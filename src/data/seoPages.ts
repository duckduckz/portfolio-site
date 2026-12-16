export interface PageSeo {
    readonly path?: string;

    readonly title: string;

    readonly description: string;
}

export const homeSeo = {
    path: '/',

    title: 'Yaya Zhang | Full-Stack Engineer',

    description:
        'Software engineering portfolio of Yaya Zhang, showcasing full-stack development, backend systems, real-time applications and applied AI.',
} as const satisfies PageSeo;

export const projectSeo = [
    {
        path: '/projects/cloudboard-arena',

        title: 'CloudBoard Arena | Yaya Zhang',

        description:
            'A real-time Gomoku platform featuring server-authoritative gameplay, heuristic AI, Elo rankings, ASP.NET Core, SignalR and PostgreSQL.',
    },
    {
        path: '/projects/history-assistant',

        title: 'HistoryAssistant | Yaya Zhang',

        description:
            'An AI-assisted analytics project developed during an internship at Televic Healthcare, combining structured planning and historical data analysis.',
    },
    {
        path: '/projects/craftpattern-ai',

        title: 'CraftPattern AI | Yaya Zhang',

        description:
            'An in-development crochet and knitting design platform combining compiler engineering, deterministic pattern engines, constraint solving and applied AI.',
    },
    {
        path: '/projects/mtg-rules-assistant',

        title: 'MTG Rules Assistant | Yaya Zhang',

        description:
            'Bachelor’s thesis on cost-efficient, authority-aware RAG for Magic: The Gathering, combining hybrid retrieval, citation validation and quantitative AI evaluation.',
    },
    {
        path: '/projects/invariant-guardian',

        title: 'Invariant Guardian | Yaya Zhang',

        description:
            'An AI-assisted software verification project focused on system-wide invariants and cross-component consistency.',
    },
] as const satisfies readonly PageSeo[];

export const publicSeoPages = [homeSeo, ...projectSeo] as const;

export const notFoundSeo: PageSeo = {
    title: 'Page not found | Yaya Zhang',

    description: 'The requested portfolio page could not be found.',
};

export function getPageSeo(pathname: string): PageSeo {
    const normalizedPath = pathname.replace(/\/+$/, '') || '/';

    return publicSeoPages.find((page) => page.path === normalizedPath) ?? notFoundSeo;
}

export function getSiteOrigin(value: unknown): string | undefined {
    if (typeof value !== 'string' || !value.trim()) {
        return undefined;
    }

    try {
        const url = new URL(value.trim());

        if (
            url.protocol !== 'https:' ||
            url.pathname !== '/' ||
            url.search ||
            url.hash ||
            url.username ||
            url.password
        ) {
            return undefined;
        }

        return url.origin;
    } catch {
        return undefined;
    }
}

export function getPageCanonicalUrl(
    origin: string | undefined,
    path: string | undefined,
    basePath = '/',
    directoryRoutes = false,
): string | undefined {
    if (!origin || !path) {
        return undefined;
    }

    const normalizedBase = `/${basePath.replace(/^\/+|\/+$/g, '')}`.replace(/\/+$/, '') + '/';

    const normalizedPath = path.replace(/^\/+|\/+$/g, '');

    const suffix = directoryRoutes && normalizedPath ? '/' : '';

    return new URL(`${normalizedBase}${normalizedPath}${suffix}`, origin).href;
}
