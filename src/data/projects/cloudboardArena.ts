import { assets } from '@/lib/assets';

import type { Project } from '@/types/project';

export const cloudboardArena: Project = {
    id: 'cloudboard-arena',

    slug: 'cloudboard-arena',

    name: 'CloudBoard Arena',

    tagline: 'Real-time multiplayer Gomoku platform.',
    githubUrl: 'https://github.com/duckduckz/wuziqi',
    liveUrl: 'https://cloudboard.yayazhang.be/lobby',

    illustration: assets.projects.cloudboardArena,

    illustrationAlt: 'Black-and-white illustration representing an online Gomoku game',

    status: 'completed',

    featuredTechnologies: ['C#', 'ASP.NET Core', 'React'],

    technologies: [
        {
            name: 'React',
            category: 'frontend',
            status: 'reported',
        },
        {
            name: 'TypeScript',
            category: 'frontend',
            status: 'reported',
        },
        {
            name: 'Vite',
            category: 'frontend',
            status: 'reported',
        },
        {
            name: 'Tailwind CSS',
            category: 'frontend',
            status: 'reported',
        },
        {
            name: 'C#',
            category: 'backend',
            status: 'reported',
        },
        {
            name: 'ASP.NET Core',
            category: 'backend',
            status: 'reported',
        },
        {
            name: 'Entity Framework Core',
            category: 'backend',
            status: 'reported',
        },
        {
            name: 'PostgreSQL',
            category: 'database',
            status: 'reported',
        },
        {
            name: 'SignalR',
            category: 'realtime',
            status: 'reported',
        },
        {
            name: 'Docker',
            category: 'infrastructure',
            status: 'reported',
        },
        {
            name: 'Docker Compose',
            category: 'infrastructure',
            status: 'reported',
        },
        {
            name: 'xUnit',
            category: 'testing',
            status: 'reported',
        },
        {
            name: 'Vitest',
            category: 'testing',
            status: 'reported',
        },
        {
            name: 'GitHub Actions',
            category: 'infrastructure',
            status: 'reported',
        },
    ],

    overview:
        'CloudBoard Arena is a full-stack online Gomoku platform designed for real-time multiplayer gameplay, AI opponents, social interaction and competitive player rankings. The project focuses on reliable game-state management, secure authentication and consistent communication between connected players.',

    architecture: {
        status: 'design',

        description:
            'A React frontend communicates with an ASP.NET Core backend through REST APIs and SignalR. Application and domain logic manage game rules and account behavior, while PostgreSQL provides persistent storage through Entity Framework Core.',

        components: [
            {
                id: 'frontend',
                name: 'React Frontend',
                description:
                    'Player interfaces, room management, game boards, profiles and social features.',
            },
            {
                id: 'api',
                name: 'ASP.NET Core API',
                description:
                    'REST endpoints, authentication, authorization and application services.',
            },
            {
                id: 'realtime',
                name: 'SignalR Hubs',
                description: 'Real-time room updates, game moves, chat messages and player events.',
            },
            {
                id: 'domain',
                name: 'Game and Domain Logic',
                description:
                    'Move validation, game rules, state transitions and domain invariants.',
            },
            {
                id: 'database',
                name: 'PostgreSQL',
                description: 'Persistent user, room, game, move, friendship and ranking data.',
            },
            {
                id: 'deployment',
                name: 'Docker and Caddy',
                description: 'Containerized application environments and static frontend serving.',
            },
        ],
    },

    implementation: [
        {
            id: 'authentication',

            title: 'Authentication and Authorization',

            status: 'reported',

            details: [
                'JWT-based authentication and refresh-token management.',
                'Account-level authorization and protected application operations.',
            ],
        },
        {
            id: 'game-engine',

            title: 'Game Logic and State Management',

            status: 'reported',

            details: [
                '15-by-15 Gomoku board with player-turn enforcement and move validation.',
                'Win detection, draw handling and game-state transitions.',
                'Persistent move history and game results.',
            ],
        },
        {
            id: 'multiplayer',

            title: 'Real-Time Multiplayer',

            status: 'reported',

            details: [
                'SignalR communication for connected players and room updates.',
                'Room-based multiplayer sessions and real-time game synchronization.',
                'Reconnect handling and multiplayer state consistency.',
            ],
        },
        {
            id: 'data-integrity',

            title: 'Database and Data Integrity',

            status: 'reported',

            details: [
                'Relational data modeling with PostgreSQL and Entity Framework Core.',
                'Database constraints, transactions and concurrency protection.',
            ],
        },
        {
            id: 'social',

            title: 'Social and Competitive Features',

            status: 'reported',

            details: [
                'Player profiles, friendships, invitations and chat functionality.',
                'Game history, player statistics and ranking information.',
            ],
        },
        {
            id: 'testing',

            title: 'Testing and Deployment',

            status: 'reported',

            details: [
                'Backend domain and integration testing.',
                'Frontend component testing with Vitest.',
                'Separate Docker-based development, testing and production environments.',
            ],
        },
        {
            id: 'production-release',

            title: 'Production Release',

            status: 'reported',

            details: [
                'Public HTTPS deployment on a shared VPS infrastructure.',
                'Automated deployment through GitHub Actions.',
                'Production monitoring and database backup procedures.',
            ],
        },
    ],

    engineeringFocus: [
        {
            id: 'real-time-gameplay',

            title: 'Real-time gameplay',

            description: 'Consistent game-state synchronization through SignalR.',

            icon: 'gameplay',

            implementationId: 'multiplayer',
        },
        {
            id: 'room-management',

            title: 'Room management',

            description: 'Room-based multiplayer sessions and player coordination.',

            icon: 'layers',

            implementationId: 'multiplayer',
        },
        {
            id: 'competitive-rankings',

            title: 'Rankings',

            description: 'Player statistics, game results and competitive rankings.',

            icon: 'rankings',

            implementationId: 'social',
        },
        {
            id: 'account-security',

            title: 'Authentication',

            description: 'JWT authentication, refresh tokens and protected operations.',

            icon: 'security',

            implementationId: 'authentication',
        },
        {
            id: 'containerized-environments',

            title: 'Dockerized deployment',

            description: 'Separate containerized development, testing and production environments.',

            icon: 'deployment',

            implementationId: 'testing',
        },
    ],
};
