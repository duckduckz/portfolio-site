import { assets } from '@/lib/assets';

import type {
    Project,
    ProjectTechnology,
    ProjectTechnologyCategory,
} from '@/types/project';

// create technology entries with a shared category
function createTechnologies(
    names: readonly string[],
    category: ProjectTechnologyCategory,
): ProjectTechnology[] {
    return names.map((name) => ({
        name,
        category,
        status: 'reported',
    }));
}

export const cloudboardArena: Project = {
    id: 'cloudboard-arena',

    slug: 'cloudboard-arena',

    name: 'CloudBoard Arena',

    tagline:
        'A real-time multiplayer Gomoku platform with heuristic AI and competitive rankings.',

    githubUrl: 'https://github.com/duckduckz/wuziqi',

    liveUrl: 'https://cloudboard.yayazhang.be/lobby',

    illustration: assets.projects.cloudboardArena,

    illustrationAlt:
        'Black-and-white illustration representing an online Gomoku game',

    status: 'completed',

    featuredTechnologies: [
        'C#',
        'ASP.NET Core',
        'React',
        'SignalR',
    ],

    technologies: [
        ...createTechnologies(
            [
                'React',
                'TypeScript',
                'Vite',
                'Tailwind CSS',
                'TanStack Query',
                'Zustand',
                'React Router',
                'React Hook Form',
                'Zod',
                'Axios',
            ],
            'frontend',
        ),

        ...createTechnologies(
            [
                'C#',
                '.NET 10',
                'ASP.NET Core',
                'ASP.NET Core Identity',
                'Entity Framework Core',
                'REST API',
                'JWT',
            ],
            'backend',
        ),

        ...createTechnologies(
            [
                'SignalR',
            ],
            'realtime',
        ),

        ...createTechnologies(
            [
                'PostgreSQL',
            ],
            'database',
        ),

        ...createTechnologies(
            [
                'Heuristic AI',
            ],
            'ai',
        ),

        ...createTechnologies(
            [
                'Docker',
                'Docker Compose',
                'Caddy',
                'GitHub Actions',
                'Linux',
            ],
            'infrastructure',
        ),

        ...createTechnologies(
            [
                'xUnit',
                'Vitest',
                'React Testing Library',
            ],
            'testing',
        ),
    ],

    overview:
        'CloudBoard Arena is a full-stack online Gomoku platform inspired by traditional Chinese strategy games and ink-wash painting. It combines real-time multiplayer gameplay, automatic matchmaking, heuristic AI opponents, competitive Elo rankings and social interaction. The project emphasizes server-authoritative game logic, concurrent transaction processing, secure account management and reliable communication between connected players. Its layered ASP.NET Core backend and feature-based React frontend are supported by PostgreSQL, SignalR, automated testing and containerized production infrastructure.',

    architecture: {
        status: 'design',

        description:
            'CloudBoard Arena uses a layered backend architecture consisting of Domain, Application, Infrastructure and API layers. A React frontend communicates with the backend through REST APIs and SignalR. Game operations are validated and persisted on the server before relevant updates are distributed to connected clients. PostgreSQL transactions, database constraints and advisory locks protect shared application state. A Caddy gateway routes HTTPS and real-time traffic to the containerized frontend and backend services.',

        image: {
            src: assets.projectDiagrams.cloudboardArena,

            alt:
                'Conceptual CloudBoard Arena architecture showing React, Caddy, REST APIs, SignalR, application services, domain engines, infrastructure and PostgreSQL',
        },

        components: [
            {
                id: 'frontend',

                name: 'React Frontend',

                description:
                    'Feature-based React and TypeScript interfaces for the lobby, gameplay, matchmaking, AI matches, profiles, rankings and social interaction.',
            },
            {
                id: 'client-state',

                name: 'Client State Management',

                description:
                    'TanStack Query manages server-state retrieval and caching, while Zustand supports shared client-side application state.',
            },
            {
                id: 'gateway',

                name: 'Caddy HTTPS Gateway',

                description:
                    'Routes public HTTPS requests to the frontend service and forwards API and SignalR traffic to the ASP.NET Core backend.',
            },
            {
                id: 'api',

                name: 'ASP.NET Core API',

                description:
                    'Provides REST endpoints, authentication, authorization, request validation, rate limiting and application-level error handling.',
            },
            {
                id: 'realtime',

                name: 'SignalR Communication Layer',

                description:
                    'Lobby, Game, Presence and User hubs distribute room events, game updates, presence information and user-specific notifications.',
            },
            {
                id: 'application',

                name: 'Application Services',

                description:
                    'Coordinates game operations, room management, matchmaking, authentication, messaging, invitations and competitive game settlement.',
            },
            {
                id: 'domain',

                name: 'Game and Domain Engine',

                description:
                    'Enforces Gomoku rules, legal moves, room and game lifecycle transitions, player-turn consistency and domain invariants.',
            },
            {
                id: 'ai-engine',

                name: 'Heuristic AI Engine',

                description:
                    'Evaluates legal board positions using immediate win detection, defensive blocking and weighted line-building heuristics.',
            },
            {
                id: 'rating-engine',

                name: 'Elo Rating Engine',

                description:
                    'Calculates competitive rating changes from expected scores and game outcomes, including wins, losses and draws.',
            },
            {
                id: 'security',

                name: 'Identity and Session Security',

                description:
                    'ASP.NET Core Identity, JWT access tokens, hashed refresh tokens, token rotation, session versioning and role-based access control.',
            },
            {
                id: 'infrastructure',

                name: 'Persistence and Infrastructure',

                description:
                    'Entity Framework Core repositories, transaction management and PostgreSQL-specific concurrency mechanisms implement application persistence.',
            },
            {
                id: 'database',

                name: 'PostgreSQL',

                description:
                    'Stores accounts, rooms, games, moves, ratings, rating history, friendships, messages, notifications and moderation records.',
            },
            {
                id: 'deployment',

                name: 'Containerized Infrastructure',

                description:
                    'Docker Compose separates application services, database services and migration execution, with Caddy providing the public routing layer.',
            },
        ],
    },

    implementation: [
        {
            id: 'authentication',

            title: 'Authentication and Authorization',

            status: 'reported',

            details: [
                'ASP.NET Core Identity for account creation, credential management and role assignment.',
                'JWT-based access authentication with refresh-token rotation and hashed refresh-token persistence.',
                'HttpOnly refresh-token cookies and server-side session version validation.',
                'Role-based authorization for registered players, guests and administrators.',
                'Password recovery, password changes, email changes and logout-all functionality.',
                'Rate limiting for authentication, token refresh and other abuse-sensitive operations.',
            ],
        },
        {
            id: 'game-engine',

            title: 'Game Logic and State Management',

            status: 'reported',

            details: [
                'Server-authoritative 15-by-15 Gomoku game engine.',
                'Board-boundary validation, occupied-position checks and player-turn enforcement.',
                'Five-in-a-row detection across horizontal, vertical and diagonal directions.',
                'Game-state transitions for wins, draws, resignations and forfeits.',
                'Draw negotiation with offer, acceptance, rejection and cancellation operations.',
                'Persistent move history and game outcomes.',
                'Transactional game-state updates and competitive game settlement.',
            ],
        },
        {
            id: 'multiplayer',

            title: 'Real-Time Multiplayer',

            status: 'reported',

            details: [
                'SignalR-based communication between connected players and spectators.',
                'Dedicated Lobby, Game, Presence and User hubs.',
                'Real-time synchronization of room events, game moves, player presence and notifications.',
                'Connection tracking and game reconnection handling.',
                'Player-disconnection events and reconnect grace-period tracking.',
                'Real-time event publication following successful game-operation transactions.',
                'Server-side validation of game and room access.',
            ],
        },
        {
            id: 'room-management',

            title: 'Room Management and Rematches',

            status: 'reported',

            details: [
                'Public and private two-player rooms with optional spectator access.',
                'Password-protected private rooms and controlled room enrollment.',
                'Room lifecycle management across waiting, playing, finished and closed states.',
                'Host management and room-setting updates.',
                'Rematch support through reusable room sessions.',
                'Room-based messaging and spectator gameplay views.',
                'Forfeit handling when a player leaves an active match.',
            ],
        },
        {
            id: 'matchmaking',

            title: 'Concurrent Matchmaking',

            status: 'reported',

            details: [
                'Automatic opponent matching through a persistent matchmaking queue.',
                'Selection of the oldest eligible waiting opponent.',
                'Search initiation, status retrieval and cancellation workflows.',
                'Recovery of an already-created active match.',
                'PostgreSQL transaction-scoped advisory locks to coordinate concurrent queue operations.',
                'User-membership locking to protect room enrollment consistency.',
            ],
        },
        {
            id: 'ai-opponents',

            title: 'Heuristic AI Opponents',

            status: 'reported',

            details: [
                'Dedicated solo gameplay with Beginner, Intermediate and Advanced difficulty levels.',
                'Random legal-move selection for beginner opponents.',
                'Immediate winning-move detection and defensive blocking for stronger opponents.',
                'Heuristic scoring of potential horizontal, vertical and diagonal lines.',
                'Difficulty-dependent weighting of offensive and defensive evaluations.',
                'Board-center preference when candidate moves receive equal scores.',
                'Server-side AI match processing with transactional human and computer move persistence.',
            ],
        },
        {
            id: 'competitive-ranking',

            title: 'Elo Rating and Competitive Ranking',

            status: 'reported',

            details: [
                'Elo rating calculation based on expected scores and actual game outcomes.',
                'Rating adjustments using a configurable K-factor with a default value of 32.',
                'Competitive game settlement with win, loss and draw statistics.',
                'Persistent player rating history associated with completed games.',
                'Leaderboards, player performance information and match history.',
                'Separation of ranked game settlement from casual gameplay.',
            ],
        },
        {
            id: 'guest-access',

            title: 'Guest Access and Casual Gameplay',

            status: 'reported',

            details: [
                'Guest session creation without conventional account registration.',
                'Dedicated Guest role and restricted access to registered-player functionality.',
                'JWT access tokens and refresh-token cookies for guest sessions.',
                'Automatic classification of matches involving guests as casual games.',
                'Protection of competitive ratings from guest-match outcomes.',
                'Rate-limited guest session creation.',
            ],
        },
        {
            id: 'social',

            title: 'Social Interaction and Messaging',

            status: 'reported',

            details: [
                'Player profiles and friendship management.',
                'Friend requests, user blocking and game invitations.',
                'Lobby chat, room messaging and private conversations.',
                'Real-time player notifications and invitation updates.',
                'Profile visibility settings and account-level privacy controls.',
                'Access restrictions for private messaging and social functionality.',
            ],
        },
        {
            id: 'moderation',

            title: 'Moderation and Application Security',

            status: 'reported',

            details: [
                'User reporting and administrator-protected moderation endpoints.',
                'Report retrieval, review, resolution and dismissal workflows.',
                'Role-based authorization for administrative operations.',
                'Request rate limiting for messaging, social interactions and invitations.',
                'Server-side resource access checks and application error handling.',
                'Account deletion functionality exists in the backend but is disabled in the current production configuration.',
            ],
        },
        {
            id: 'data-integrity',

            title: 'Database Integrity and Concurrency',

            status: 'reported',

            details: [
                'Relational data modeling with PostgreSQL and Entity Framework Core.',
                'Database check constraints for board coordinates and valid move numbers.',
                'Unique indexes preventing duplicate board positions and move numbers within a game.',
                'A filtered unique index enforcing one active game per room.',
                'Transactional processing of game moves, game completion and rating changes.',
                'PostgreSQL advisory locking for coordinated matchmaking operations.',
                'Separate domain models, repository abstractions and persistence configurations.',
            ],
        },
        {
            id: 'frontend-engineering',

            title: 'Frontend Architecture and User Experience',

            status: 'reported',

            details: [
                'Feature-based React and TypeScript application architecture.',
                'TanStack Query for server-state management and cached API data.',
                'Zustand for shared client-side state.',
                'React Hook Form and Zod for structured form handling and validation.',
                'React Router for application navigation and protected routes.',
                'SignalR client integration for real-time gameplay and social updates.',
                'Chinese ink-wash-inspired visual design with reusable interface components and artwork.',
            ],
        },
        {
            id: 'testing',

            title: 'Automated Testing and Continuous Integration',

            status: 'reported',

            details: [
                'xUnit domain tests for game rules, rating calculations and domain behavior.',
                'Application-layer tests for service coordination and business workflows.',
                'ASP.NET Core API integration testing backed by a dedicated PostgreSQL database.',
                'Guest gameplay tests covering casual-match classification and rating protection.',
                'Frontend component and application tests using Vitest and React Testing Library.',
                'Separate GitHub Actions workflows for backend and frontend verification.',
                'Automated compilation, testing and production Docker image builds.',
            ],
        },
        {
            id: 'production-release',

            title: 'Containerization and Production Infrastructure',

            status: 'reported',

            details: [
                'Separate Docker Compose configurations for development, integration testing and production.',
                'Multi-service container architecture for React, ASP.NET Core and PostgreSQL.',
                'Dedicated database migration service and restricted production database permissions.',
                'Private database network and isolated application-service communication.',
                'Caddy reverse proxy for HTTPS, API routing and SignalR traffic.',
                'VPS deployment configuration using a shared public gateway network.',
                'Application health endpoints and persistent database volumes.',
            ],
        },
    ],

    engineeringFocus: [
        {
            id: 'server-authoritative-gameplay',

            title: 'Server-authoritative game engine',

            description:
                'Deterministic game rules, move validation and consistent game-state transitions.',

            icon: 'gameplay',

            implementationId: 'game-engine',
        },
        {
            id: 'real-time-communication',

            title: 'Real-time communication',

            description:
                'SignalR event distribution, connection tracking and multiplayer synchronization.',

            icon: 'layers',

            implementationId: 'multiplayer',
        },
        {
            id: 'concurrent-matchmaking',

            title: 'Concurrent matchmaking',

            description:
                'Transaction-scoped PostgreSQL advisory locks and consistent queue processing.',

            icon: 'database',

            implementationId: 'matchmaking',
        },
        {
            id: 'algorithmic-opponents',

            title: 'Heuristic AI',

            description:
                'Board evaluation, immediate win detection, defensive blocking and difficulty-specific move selection.',

            icon: 'ai',

            implementationId: 'ai-opponents',
        },
        {
            id: 'competitive-systems',

            title: 'Competitive ranking algorithms',

            description:
                'Elo rating calculation, game settlement and persistent rating history.',

            icon: 'rankings',

            implementationId: 'competitive-ranking',
        },
        {
            id: 'transactional-consistency',

            title: 'Transactional data integrity',

            description:
                'Database constraints, unique indexes and coordinated persistence of game results.',

            icon: 'validation',

            implementationId: 'data-integrity',
        },
        {
            id: 'account-security',

            title: 'Authentication and session security',

            description:
                'JWT, refresh-token rotation, session versioning and role-based authorization.',

            icon: 'security',

            implementationId: 'authentication',
        },
        {
            id: 'software-quality',

            title: 'Automated software verification',

            description:
                'Domain, application, API integration and frontend component testing.',

            icon: 'code',

            implementationId: 'testing',
        },
        {
            id: 'production-infrastructure',

            title: 'Containerized production infrastructure',

            description:
                'Isolated services, controlled database migrations and Caddy-based HTTPS routing.',

            icon: 'deployment',

            implementationId: 'production-release',
        },
    ],
};