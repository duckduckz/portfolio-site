import { assets } from '@/lib/assets';

import type {
    Project,
    ProjectTechnology,
    ProjectTechnologyCategory,
    TechnicalContentStatus,
} from '@/types/project';

// create technology entries with a shared category and status
function createTechnologies(
    names: readonly string[],
    category: ProjectTechnologyCategory,
    status: TechnicalContentStatus,
): ProjectTechnology[] {
    return names.map((name) => ({
        name,
        category,
        status,
    }));
}

export const craftPatternAi: Project = {
    id: 'craftpattern-ai',

    slug: 'craftpattern-ai',

    name: 'CraftPattern AI',

    tagline: 'Compiler-driven crochet and knitting design with applied AI.',

    githubUrl: 'https://github.com/duckduckz/craftpattern-ai',

    illustration: assets.projects.craftPatternAi,

    illustrationAlt: 'Black-and-white illustration representing AI-assisted craft pattern design',

    status: 'in-development',

    featuredTechnologies: ['C#', 'React', 'Python', 'PostgreSQL'],

    technologies: [
        ...createTechnologies(
            ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Zustand', 'TanStack Query', 'PDF.js'],
            'frontend',
            'reported',
        ),

        ...createTechnologies(
            ['SVG', 'Canvas', 'IndexedDB', 'Dexie.js', 'PWA', 'Web Speech API'],
            'frontend',
            'planned',
        ),

        ...createTechnologies(
            [
                'C#',
                '.NET 10',
                'ASP.NET Core',
                'ASP.NET Core Identity',
                'Entity Framework Core',
                'REST API',
                'OpenAPI',
            ],
            'backend',
            'reported',
        ),

        ...createTechnologies(
            ['Python', 'FastAPI', 'Google OR-Tools', 'PyMuPDF'],
            'backend',
            'planned',
        ),

        ...createTechnologies(['PostgreSQL'], 'database', 'reported'),

        ...createTechnologies(['PostgreSQL JSONB', 'pgvector'], 'database', 'planned'),

        ...createTechnologies(
            [
                'LLMs',
                'Multimodal AI',
                'RAG',
                'Embeddings',
                'Semantic Search',
                'Structured Output',
                'Tool Calling',
                'OpenCV',
            ],
            'ai',
            'planned',
        ),

        ...createTechnologies(
            ['Docker', 'Docker Compose', 'GitHub Actions'],
            'infrastructure',
            'reported',
        ),

        ...createTechnologies(
            ['Caddy', 'S3-compatible Object Storage'],
            'infrastructure',
            'planned',
        ),

        ...createTechnologies(['xUnit', 'Vitest'], 'testing', 'reported'),

        ...createTechnologies(['FsCheck', 'pytest'], 'testing', 'planned'),
    ],

    overview:
        'CraftPattern AI is an intelligent crochet and knitting workspace that combines full-stack development, compiler engineering, computational garment design and applied artificial intelligence. Currently in V1 development, the project is evolving toward a V3 craft design platform that will support pattern understanding, interactive chart editing, structural validation, parametric garment generation, pattern adaptation, bidirectional craft conversion and guided crafting. Its core architectural principle is to separate probabilistic AI interpretation from deterministic domain engines responsible for stitch calculations and structural correctness. The architecture and technology stack presented here include both the current application foundation and planned V3 capabilities.',

    architecture: {
        status: 'design',

        description:
            'The planned V3 architecture uses a neuro-symbolic approach that combines multimodal AI interpretation with deterministic compiler and constraint-solving engines. User-provided documents, charts, written instructions and natural-language requirements are transformed into structured intermediate representations. Specialized crochet and knitting engines validate and reconstruct patterns before generating symbol charts, written instructions and executable crafting guidance.',

        image: {
            src: assets.projectDiagrams.craftPatternAi,

            alt: 'Conceptual CraftPattern AI V3 architecture showing multimodal input, AI interpretation, craft design representation, constraint solving, crochet and knitting engines, pattern validation and crafting outputs',
        },

        components: [
            {
                id: 'frontend',

                name: 'Interactive Crafting Workspace',

                description:
                    'React and TypeScript interfaces for project management, pattern libraries, document reading, interactive chart editing and guided crafting.',
            },
            {
                id: 'application-api',

                name: 'ASP.NET Core Application API',

                description:
                    'REST APIs coordinate authentication, project operations, pattern management, validation workflows and application services.',
            },
            {
                id: 'ai-understanding',

                name: 'Multimodal AI Understanding',

                description:
                    'A planned Python-based AI service interprets written instructions, PDF documents, images and graphical charts using existing multimodal models, document extraction and computer vision.',
            },
            {
                id: 'craft-design-ir',

                name: 'Craft Design IR',

                description:
                    'A planned craft-independent intermediate representation captures design intent, garment dimensions, geometry, motifs and structural requirements.',
            },
            {
                id: 'constraint-solver',

                name: 'Parametric Design and Constraint Solver',

                description:
                    'Planned computational algorithms and constraint solving translate measurements, gauge, shaping rules and garment requirements into valid pattern structures.',
            },
            {
                id: 'craft-pattern-ir',

                name: 'Craft Pattern IR',

                description:
                    'A planned structured pattern representation describes craft-specific stitches, rows, rounds, repetitions and execution instructions.',
            },
            {
                id: 'crochet-engine',

                name: 'Crochet Stitch Graph Engine',

                description:
                    'A planned graph-based engine models crochet stitches, anchor relationships, connectivity and structural dependencies.',
            },
            {
                id: 'knitting-engine',

                name: 'Knitting Live-Loop Engine',

                description:
                    'A planned state-machine engine models active loops, stitch operations, increases, decreases and knitting state transitions.',
            },
            {
                id: 'compiler-validator',

                name: 'Pattern Compiler and Validator',

                description:
                    'A planned domain-specific parser, syntax representation and validation engine transform pattern definitions into executable instructions and identify structural inconsistencies.',
            },
            {
                id: 'knowledge-retrieval',

                name: 'Craft Knowledge and Semantic Retrieval',

                description:
                    'Planned retrieval-augmented generation combines stitch definitions, terminology, validated motifs and contextual pattern information with semantic search.',
            },
            {
                id: 'craft-output',

                name: 'Pattern Output and Craft Along',

                description:
                    'Planned output services generate symbol charts, written patterns, exportable documents and step-by-step crafting guidance.',
            },
            {
                id: 'persistence',

                name: 'Persistence and Offline Synchronization',

                description:
                    'PostgreSQL and Entity Framework Core provide application persistence, while planned IndexedDB-based offline storage and synchronization support continued crafting without a network connection.',
            },
        ],
    },

    implementation: [
        {
            id: 'application-foundation',

            title: 'Application and Domain Foundation',

            status: 'reported',

            details: [
                'Layered .NET application architecture separating domain, application, infrastructure and API responsibilities.',
                'ASP.NET Core Identity, cookie authentication, account management and server-side session management.',
                'Deterministic domain models for crafting projects, sections, progress counters, document locations and guide mappings.',
                'Gauge normalization, unit conversion and reusable stitch, row and dimension calculations.',
                'Private project management and pattern library foundations backed by PostgreSQL and Entity Framework Core.',
                'React and TypeScript frontend with TanStack Query, Zustand and PDF.js integration.',
            ],
        },
        {
            id: 'pattern-understanding',

            title: 'Multimodal Pattern Understanding',

            status: 'planned',

            details: [
                'Planned interpretation of PDF documents, images, written patterns and natural-language design requirements.',
                'Extraction of document text, tables and graphical pattern information using PyMuPDF and multimodal AI.',
                'Recognition of supported graphical crochet and knitting symbols using computer vision and vision-language models.',
                'Normalization of crafting terminology, stitch abbreviations and multilingual pattern instructions.',
                'Transformation of interpreted information into structured representations for deterministic processing.',
            ],
        },
        {
            id: 'pattern-design-studio',

            title: 'Interactive Pattern Design Studio',

            status: 'planned',

            details: [
                'Planned interactive SVG-based editors for crochet and knitting symbol charts.',
                'Bidirectional conversion between supported written instructions and graphical charts.',
                'Automatic symbol placement, pattern repetition, mirroring and reusable motif composition.',
                'Natural-language design assistance and semantic or visual motif matching.',
                'Pattern version history and export to SVG, PNG, PDF and written instructions.',
            ],
        },
        {
            id: 'pattern-compiler',

            title: 'Domain-Specific Pattern Compiler',

            status: 'planned',

            details: [
                'Planned custom parser for supported crochet and knitting pattern instructions.',
                'Abstract Syntax Tree representation for stitch operations, repetitions and nested pattern structures.',
                'Craft Design IR and Craft Pattern IR to separate design intent from craft-specific execution.',
                'Compilation of structured pattern instructions into an executable representation for guided crafting.',
                'Separation of parsing, semantic analysis, validation and output generation.',
            ],
        },
        {
            id: 'crafting-engines',

            title: 'Crochet and Knitting Domain Engines',

            status: 'planned',

            details: [
                'Planned crochet stitch graphs representing stitches, anchor relationships and structural dependencies.',
                'Knitting live-loop models that track active stitches and valid state transitions.',
                'Graph-based analysis of stitch connectivity and supported structural relationships.',
                'State-machine processing of knitting operations, increases, decreases and loop transformations.',
                'Deterministic execution of supported crafting operations independently of LLM-generated text.',
            ],
        },
        {
            id: 'pattern-validation',

            title: 'Structural Pattern Validation',

            status: 'planned',

            details: [
                'Planned validation of stitch counts, row counts, repeat structures and shaping operations.',
                'Connectivity checks for crochet stitch anchors and knitting live-loop consistency.',
                'Compatibility validation between garment sections and supported stitch structures.',
                'Rule-based diagnostics for invalid or inconsistent pattern instructions.',
                'AI-assisted explanations and correction suggestions grounded in deterministic validation results.',
            ],
        },
        {
            id: 'computational-design',

            title: 'Parametric Garment Design and Adaptation',

            status: 'planned',

            details: [
                'Planned parametric garment generation based on body measurements, gauge and supported garment structures.',
                'Constraint-based generation of stitch counts, row counts and shaping instructions using Google OR-Tools.',
                'Multi-size pattern generation and automatic recalculation of garment dimensions.',
                'Gauge-based resizing, yarn and needle substitution, neckline adjustment and sleeve modification.',
                'Mathematical modeling of increases, decreases, garment shaping and finished dimensions.',
                'Extension of deterministic crafting calculators for material consumption and pattern adaptation.',
            ],
        },
        {
            id: 'cross-craft-conversion',

            title: 'Bidirectional Cross-Craft Conversion',

            status: 'planned',

            details: [
                'Planned conversion between supported crochet and knitting designs.',
                'Craft-independent design representation that preserves geometry, dimensions and motif intent.',
                'Semantic and visual matching of motifs available in the target craft.',
                'Constraint-based reconstruction of feasible target patterns rather than direct stitch substitution.',
                'Validation of reconstructed instructions using the target craft engine.',
            ],
        },
        {
            id: 'ai-assistance',

            title: 'Neuro-Symbolic AI and Knowledge Retrieval',

            status: 'planned',

            details: [
                'Planned integration with existing LLM and vision-language model APIs without custom large-model training.',
                'Retrieval-augmented generation using PostgreSQL, pgvector, embeddings and semantic search.',
                'Context-aware question answering grounded in stitch definitions, crafting terminology and pattern information.',
                'Structured model outputs and tool calling for interaction with deterministic crafting services.',
                'AI-assisted pattern explanation, design recommendations and validation diagnostics.',
                'A reusable knowledge library containing stitch symbols, abbreviations and validated motifs.',
            ],
        },
        {
            id: 'craft-along',

            title: 'Smart Craft Along and Progress Tracking',

            status: 'planned',

            details: [
                'Planned row-by-row, round-by-round and stitch-by-stitch guidance from executable pattern representations.',
                'Automatic chart highlighting and synchronization between instructions and crafting progress.',
                'Voice-controlled navigation using the Web Speech API.',
                'Repeat tracking and independent progress management for garment sections.',
                'Undo and unraveling recovery workflows that preserve consistent crafting state.',
            ],
        },
        {
            id: 'offline-synchronization',

            title: 'Offline-First Crafting and Synchronization',

            status: 'planned',

            details: [
                'Planned Progressive Web App support for crafting without continuous network access.',
                'IndexedDB-based local storage using Dexie.js for supported offline data and progress operations.',
                'Versioned progress updates and operation identities to support synchronization.',
                'Conflict detection and resolution when local changes differ from server-side state.',
                'Recovery of crafting progress after reconnecting to the application.',
            ],
        },
        {
            id: 'project-management',

            title: 'Crafting Project and Resource Management',

            status: 'reported',

            details: [
                'Project lifecycle and section-management foundations for crochet and knitting workflows.',
                'Private pattern library and pattern-document management.',
                'Project notes, photographs, pattern annotations and reading-position APIs.',
                'Planned extensions for yarn inventory, tool inventory, gauge swatches and body measurement profiles.',
            ],
        },
        {
            id: 'testing-deployment',

            title: 'Testing and Containerized Deployment',

            status: 'reported',

            details: [
                'Backend domain, application and API integration tests using xUnit.',
                'Frontend component and application testing using Vitest.',
                'Shared behavioral fixtures for consistent crafting-domain validation.',
                'Docker Compose development environments with PostgreSQL and supporting services.',
                'GitHub Actions workflows for backend, frontend and shared-fixture verification.',
                'Planned property-based testing using FsCheck and Python AI-service testing using pytest.',
                'Planned AI evaluation datasets for measuring interpretation, retrieval and structured-output quality.',
                'Planned multi-service production deployment using Docker Compose, Caddy and a VPS.',
            ],
        },
    ],

    engineeringFocus: [
        {
            id: 'compiler-engineering',

            title: 'Compiler engineering',

            description:
                'Domain-specific parsing, syntax trees, intermediate representations and executable pattern instructions.',

            icon: 'code',

            implementationId: 'pattern-compiler',
        },
        {
            id: 'graph-algorithms',

            title: 'Graph and state-machine algorithms',

            description:
                'Crochet stitch graphs and knitting live-loop models for deterministic structural processing.',

            icon: 'layers',

            implementationId: 'crafting-engines',
        },
        {
            id: 'structural-correctness',

            title: 'Structural validation',

            description:
                'Rule-based verification of stitch relationships, repetitions, shaping and garment consistency.',

            icon: 'validation',

            implementationId: 'pattern-validation',
        },
        {
            id: 'constraint-solving',

            title: 'Computational garment design',

            description:
                'Parametric geometry, constraint solving and mathematical pattern adaptation.',

            icon: 'code',

            implementationId: 'computational-design',
        },
        {
            id: 'cross-craft-engineering',

            title: 'Cross-craft conversion',

            description:
                'Craft-independent design modeling and constraint-based reconstruction of target patterns.',

            icon: 'layers',

            implementationId: 'cross-craft-conversion',
        },
        {
            id: 'neuro-symbolic-ai',

            title: 'Neuro-symbolic AI',

            description:
                'Multimodal AI interpretation combined with deterministic domain engines and retrieval-augmented generation.',

            icon: 'ai',

            implementationId: 'ai-assistance',
        },
        {
            id: 'offline-architecture',

            title: 'Offline-first architecture',

            description:
                'Local persistence, versioned progress operations and conflict-aware synchronization.',

            icon: 'database',

            implementationId: 'offline-synchronization',
        },
        {
            id: 'software-quality',

            title: 'Software quality and deployment',

            description:
                'Domain testing, behavioral fixtures, automated CI and reproducible application environments.',

            icon: 'deployment',

            implementationId: 'testing-deployment',
        },
    ],
};
