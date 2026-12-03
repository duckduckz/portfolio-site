import { assets } from '@/lib/assets';

import type { Project } from '@/types/project';

export const invariantGuardian: Project = {
    id: 'invariant-guardian',

    slug: 'invariant-guardian',

    name: 'Invariant Guardian',

    tagline: 'AI-assisted verification of system-wide software invariants.',
    githubUrl: 'https://github.com/duckduckz/wuziqi',
    liveUrl: 'https://cloudboard.yayazhang.dev',

    illustration: assets.projects.invariantGuardian,

    illustrationAlt: 'Black-and-white illustration representing multi-agent software verification',

    status: 'completed',

    featuredTechnologies: ['LLMs', 'AI Agents', 'Tool Calling', 'Static Analysis'],

    technologies: [
        {
            name: 'LLMs',
            category: 'ai',
            status: 'reported',
        },
        {
            name: 'AI Agents',
            category: 'ai',
            status: 'reported',
        },
        {
            name: 'Tool Calling',
            category: 'ai',
            status: 'reported',
        },
        {
            name: 'Structured Outputs',
            category: 'ai',
            status: 'reported',
        },
        {
            name: 'Static Analysis',
            category: 'backend',
            status: 'reported',
        },
        {
            name: 'GitHub Integration',
            category: 'infrastructure',
            status: 'reported',
        },
        {
            name: 'Automated Validation',
            category: 'testing',
            status: 'reported',
        },
    ],

    overview:
        'Invariant Guardian is an AI-assisted software verification platform that focuses on detecting global invariant violations and business-rule inconsistencies across software components. The project combines repository analysis, structured invariant definitions, specialized verification agents and deterministic validation to support system-wide correctness.',
    architecture: {
        status: 'design',

        description:
            'The verification pipeline combines repository analysis, explicit invariant definitions, specialized verification agents and deterministic validation to identify cross-component inconsistencies.',

        components: [
            {
                id: 'repository-analysis',
                name: 'Repository Analyzer',
                description:
                    'Collects relevant source code, configuration and contract information.',
            },
            {
                id: 'invariant-registry',
                name: 'Invariant Registry',
                description: 'Stores explicit business rules and system-wide constraints.',
            },
            {
                id: 'verification-agents',
                name: 'Verification Agents',
                description: 'Analyze backend, database, API, frontend and test consistency.',
            },
            {
                id: 'validation',
                name: 'Validation Engine',
                description:
                    'Applies deterministic checks and validates structured agent findings.',
            },
            {
                id: 'aggregation',
                name: 'Finding Aggregator',
                description:
                    'Combines evidence and identifies potential global invariant violations.',
            },
            {
                id: 'reporting',
                name: 'Verification Reports',
                description: 'Presents findings, supporting evidence and affected components.',
            },
        ],
    },

    engineeringFocus: [
        {
            id: 'global-invariants',

            title: 'System-wide invariants',

            description: 'Machine-readable business rules and cross-component constraints.',

            icon: 'layers',

            implementationId: 'invariant-modeling',
        },
        {
            id: 'agent-verification',

            title: 'Multi-agent verification',

            description: 'Specialized agents for analyzing software component consistency.',

            icon: 'ai',

            implementationId: 'agent-verification',
        },
        {
            id: 'evidence-validation',

            title: 'Evidence-based validation',

            description:
                'Structured findings supported by source evidence and deterministic checks.',

            icon: 'validation',

            implementationId: 'evidence-validation',
        },
        {
            id: 'development-workflow',

            title: 'Development integration',

            description: 'Integration of verification into Git-based development workflows.',

            icon: 'code',

            implementationId: 'github-integration',
        },
    ],

    implementation: [
        {
            id: 'invariant-modeling',

            title: 'Invariant Modeling',

            status: 'reported',

            details: [
                'Define machine-readable business rules and global system constraints.',
                'Associate invariants with relevant components and data contracts.',
            ],
        },
        {
            id: 'agent-verification',

            title: 'Multi-Agent Verification',

            status: 'reported',

            details: [
                'Analyze software components through specialized verification agents.',
                'Compare business rules across backend, API, database and frontend implementations.',
            ],
        },
        {
            id: 'evidence-validation',

            title: 'Evidence and Validation',

            status: 'reported',

            details: [
                'Require structured findings with supporting source evidence.',
                'Validate potential violations using deterministic checks where possible.',
            ],
        },
        {
            id: 'github-integration',

            title: 'GitHub Workflow Integration',

            status: 'reported',

            details: [
                'Analyze candidate changes within a Git-based development workflow.',
                'Pull-request verification and structured reporting of detected inconsistencies.',
            ],
        },
    ],
};
