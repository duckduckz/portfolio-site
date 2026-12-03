import { assets } from '@/lib/assets';

import type { Project } from '@/types/project';

export const historyAssistant: Project = {
    id: 'history-assistant',

    slug: 'history-assistant',

    name: 'HistoryAssistant',

    tagline: 'Natural-language analytics for healthcare operational data.',

    illustration: assets.projects.historyAssistant,

    illustrationAlt:
        'Monochrome illustration of a conversational analytics interface with charts and structured data',

    internship: {
        organization: 'Televic Healthcare',

        period: 'February – June 2026',
    },

    status: 'completed',

    featuredTechnologies: ['Python', 'LLMs', 'Elasticsearch', 'React'],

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
            name: 'Python',
            category: 'backend',
            status: 'reported',
        },
        {
            name: 'Elasticsearch',
            category: 'database',
            status: 'reported',
        },
        {
            name: 'LLMs',
            category: 'ai',
            status: 'reported',
        },
        {
            name: 'Structured Outputs',
            category: 'ai',
            status: 'reported',
        },
        {
            name: 'Azure DevOps',
            category: 'infrastructure',
            status: 'reported',
        },
    ],

    overview:
        'HistoryAssistant is an AI-assisted healthcare analytics prototype developed during my internship at Televic Healthcare. The project enables users to explore historical operational data through natural-language questions. My work focused on modular AI orchestration, structured analytical planning, validation, deterministic query execution and presenting results through conversational responses, tables and charts.',

    architecture: {
        status: 'design',

        description:
            'The system follows a modular analytics pipeline that separates question understanding, source selection, structured planning, validation, query execution and result presentation. This approach combines language-model capabilities with deterministic backend logic to improve reliability and traceability. The diagram represents a simplified conceptual architecture suitable for public presentation.',

        image: {
            src: assets.projectDiagrams.historyAssistant,

            alt: 'Conceptual analytics architecture connecting user questions, intent and source selection, structured planning, validation, Elasticsearch execution and result presentation',
        },

        components: [
            {
                id: 'frontend',

                name: 'Conversational Interface',

                description:
                    'A React and TypeScript interface for submitting questions and presenting analytical results.',
            },
            {
                id: 'intent-classification',

                name: 'Intent Understanding',

                description:
                    'Identifies the analytical purpose of a natural-language question and the expected type of result.',
            },
            {
                id: 'source-routing',

                name: 'Source Selection',

                description:
                    'Selects relevant categories of historical operational data according to the analytical request.',
            },
            {
                id: 'structured-planning',

                name: 'Structured Analytical Planning',

                description:
                    'Converts natural-language questions into structured representations of analytical operations.',
            },
            {
                id: 'validation',

                name: 'Validation and Repair',

                description:
                    'Checks analytical plans against supported operations and applies correction or fallback handling when necessary.',
            },
            {
                id: 'execution',

                name: 'Deterministic Query Execution',

                description:
                    'Uses backend logic to execute validated analytical operations against Elasticsearch.',
            },
            {
                id: 'presentation',

                name: 'Result Presentation',

                description:
                    'Transforms analytical results into readable explanations, tables, visualizations and supported exports.',
            },
        ],
    },

    engineeringFocus: [
        {
            id: 'ai-orchestration',

            title: 'Modular AI orchestration',

            description:
                'Separation of question understanding, planning, validation and execution.',

            icon: 'ai',

            implementationId: 'intent-and-routing',
        },
        {
            id: 'controlled-execution',

            title: 'Controlled LLM execution',

            description:
                'Structured and validated analytical plans instead of unrestricted query generation.',

            icon: 'security',

            implementationId: 'planning-and-validation',
        },
        {
            id: 'multi-source-analytics',

            title: 'Multi-source analytics',

            description:
                'Consistent analytical workflows across different categories of historical operational data.',

            icon: 'database',

            implementationId: 'data-processing',
        },
        {
            id: 'conversational-analysis',

            title: 'Conversational analytics',

            description:
                'Natural-language questions, clarification and contextual follow-up interactions.',

            icon: 'search',

            implementationId: 'conversation',
        },
        {
            id: 'result-visualization',

            title: 'Data visualization',

            description:
                'Readable analytical results through explanations, tables, charts and exports.',

            icon: 'rankings',

            implementationId: 'result-presentation',
        },
        {
            id: 'reliable-analytics',

            title: 'Reliability and evaluation',

            description:
                'Validation, diagnostic information, fallback handling and representative test scenarios.',

            icon: 'validation',

            implementationId: 'evaluation',
        },
    ],

    implementation: [
        {
            id: 'data-processing',

            title: 'Data Processing and Normalization',

            status: 'reported',

            details: [
                'Investigated historical operational datasets and their analytical requirements.',
                'Normalized relevant fields and prepared data for consistent analytical processing.',
                'Worked with multiple categories of structured historical data.',
                'Used Elasticsearch to support historical searches and aggregations.',
            ],
        },
        {
            id: 'intent-and-routing',

            title: 'Intent Classification and Source Routing',

            status: 'reported',

            details: [
                'Implemented question-processing workflows to identify analytical intent.',
                'Separated source selection from analytical query execution.',
                'Mapped natural-language terminology to supported analytical concepts.',
                'Handled unsupported or ambiguous analytical requests through controlled workflows.',
            ],
        },
        {
            id: 'planning-and-validation',

            title: 'Structured Planning and Validation',

            status: 'reported',

            details: [
                'Used structured analytical plans to represent requested operations.',
                'Combined LLM-assisted planning with deterministic backend validation.',
                'Checked analytical operations against supported fields and constraints.',
                'Implemented repair and fallback mechanisms for incomplete or invalid plans.',
            ],
        },
        {
            id: 'query-execution',

            title: 'Elasticsearch Query Execution',

            status: 'reported',

            details: [
                'Separated query execution from natural-language response generation.',
                'Executed validated analytical operations using Python backend logic.',
                'Processed aggregation and search results into structured analytical responses.',
                'Investigated incorrect results and execution failures.',
            ],
        },
        {
            id: 'conversation',

            title: 'Conversation and Follow-up Handling',

            status: 'reported',

            details: [
                'Supported conversational interactions for natural-language analytics.',
                'Handled clarification when an analytical request required additional information.',
                'Worked on contextual follow-up questions.',
                'Maintained separation between conversation handling and analytical execution.',
            ],
        },
        {
            id: 'result-presentation',

            title: 'Result Processing and Visualization',

            status: 'reported',

            details: [
                'Developed a React and TypeScript interface for analytical interactions.',
                'Presented analytical results through readable natural-language explanations.',
                'Supported structured tables and charts for different analytical questions.',
                'Supported data export workflows where appropriate.',
            ],
        },
        {
            id: 'evaluation',

            title: 'Testing, Debugging and Reliability',

            status: 'reported',

            details: [
                'Evaluated representative analytical questions and expected results.',
                'Investigated invalid plans, unsupported requests and execution failures.',
                'Used diagnostic information to trace analytical processing stages.',
                'Improved validation and fallback behavior to support more reliable results.',
            ],
        },
        {
            id: 'development-workflow',

            title: 'Development Workflow and Documentation',

            status: 'reported',

            details: [
                'Worked with Azure DevOps for source control and development workflows.',
                'Used continuous integration and delivery workflows during the internship.',
                'Documented system architecture, analytical processing and technical limitations.',
                'Refined the prototype based on technical evaluation and internship feedback.',
            ],
        },
    ],
};
