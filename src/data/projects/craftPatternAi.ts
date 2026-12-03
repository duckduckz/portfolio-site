import { assets } from '@/lib/assets';

import type { Project } from '@/types/project';

export const craftPatternAi: Project = {
    id: 'craftpattern-ai',

    slug: 'craftpattern-ai',

    name: 'CraftPattern AI',

    tagline: 'AI-assisted craft pattern creation and adaptation.',
    githubUrl: 'https://github.com/duckduckz/wuziqi',
    liveUrl: 'https://cloudboard.yayazhang.dev',

    illustration: assets.projects.craftPatternAi,

    illustrationAlt: 'Black-and-white illustration representing AI-assisted craft patterns',

    status: 'unconfirmed',

    featuredTechnologies: ['React', 'ASP.NET Core', 'PostgreSQL', 'LLMs'],

    technologies: [
        {
            name: 'React',
            category: 'frontend',
            status: 'unconfirmed',
        },
        {
            name: 'TypeScript',
            category: 'frontend',
            status: 'unconfirmed',
        },
        {
            name: 'C#',
            category: 'backend',
            status: 'unconfirmed',
        },
        {
            name: 'ASP.NET Core',
            category: 'backend',
            status: 'unconfirmed',
        },
        {
            name: 'PostgreSQL',
            category: 'database',
            status: 'unconfirmed',
        },
        {
            name: 'LLMs',
            category: 'ai',
            status: 'unconfirmed',
        },
    ],

    overview:
        'CraftPattern AI is an AI-assisted craft-pattern application designed to combine structured pattern calculations with natural-language assistance. The project aims to make pattern creation and adaptation more practical, understandable and consistent.',

    architecture: {
        status: 'design',

        description:
            'The proposed architecture separates user interaction, deterministic pattern calculations, AI-generated explanations and persistent application data.',

        components: [
            {
                id: 'frontend',
                name: 'Web Interface',
                description:
                    'User inputs, pattern configuration and presentation of generated results.',
            },
            {
                id: 'api',
                name: 'Application API',
                description: 'Coordinates requests, validation and pattern-generation workflows.',
            },
            {
                id: 'pattern-engine',
                name: 'Pattern Calculation Engine',
                description: 'Applies deterministic calculations and craft-specific rules.',
            },
            {
                id: 'ai-service',
                name: 'AI Assistance',
                description: 'Provides natural-language explanations and contextual guidance.',
            },
            {
                id: 'persistence',
                name: 'Persistent Storage',
                description: 'Stores relevant pattern and application data.',
            },
        ],
    },

    engineeringFocus: [
        {
            id: 'pattern-calculations',

            title: 'Pattern calculations',

            description: 'Deterministic calculations for structured craft patterns.',

            icon: 'code',

            implementationId: 'pattern-generation',
        },
        {
            id: 'ai-guidance',

            title: 'AI-assisted guidance',

            description: 'Contextual explanations based on structured pattern information.',

            icon: 'ai',

            implementationId: 'ai-assistance',
        },
        {
            id: 'pattern-validation',

            title: 'Validation and consistency',

            description: 'Consistency checks between pattern calculations and AI explanations.',

            icon: 'validation',

            implementationId: 'validation',
        },
    ],

    implementation: [
        {
            id: 'pattern-generation',

            title: 'Pattern Calculation',

            status: 'unconfirmed',

            details: [
                'Structured calculation of craft-pattern parameters.',
                'Separation of deterministic pattern rules from AI-generated explanations.',
            ],
        },
        {
            id: 'ai-assistance',

            title: 'AI-Assisted Guidance',

            status: 'unconfirmed',

            details: [
                'Natural-language assistance for interpreting pattern results.',
                'Contextual explanations based on structured pattern information.',
            ],
        },
        {
            id: 'validation',

            title: 'Validation and Consistency',

            status: 'planned',

            details: [
                'Validation of user-provided pattern parameters.',
                'Consistency checks between calculated results and generated explanations.',
            ],
        },
    ],
};
