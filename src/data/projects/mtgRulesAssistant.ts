import { assets } from '@/lib/assets';

import type { Project } from '@/types/project';

export const mtgRulesAssistant: Project = {
    id: 'mtg-rules-assistant',

    slug: 'mtg-rules-assistant',

    name: 'MTG Rules Assistant',

    tagline: 'Retrieval-augmented assistance for Magic: The Gathering rules.',
    githubUrl: 'https://github.com/duckduckz/wuziqi',
    liveUrl: 'https://cloudboard.yayazhang.dev',

    illustration: assets.projects.mtgRulesAssistant,

    illustrationAlt: 'Black-and-white illustration representing a trading-card rules assistant',

    status: 'completed',

    featuredTechnologies: ['Python', 'RAG', 'LLMs'],

    technologies: [
        {
            name: 'Python',
            category: 'backend',
            status: 'reported',
        },
        {
            name: 'FastAPI',
            category: 'backend',
            status: 'reported',
        },
        {
            name: 'Qdrant',
            category: 'database',
            status: 'reported',
        },
        {
            name: 'RAG',
            category: 'ai',
            status: 'reported',
        },
        {
            name: 'LLMs',
            category: 'ai',
            status: 'reported',
        },
        {
            name: 'Vector Embeddings',
            category: 'ai',
            status: 'reported',
        },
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
    ],

    overview:
        'MTG Rules Assistant is a retrieval-augmented question-answering application for Magic: The Gathering rules and card interactions. It retrieves relevant rule information and supplies supporting context to a language model to generate grounded answers. The project focuses on information retrieval, knowledge representation and answer consistency.',

    architecture: {
        status: 'design',

        description:
            'A retrieval-augmented generation pipeline connects user questions to indexed rules and card information, retrieving relevant context before generating an answer.',

        components: [
            {
                id: 'frontend',
                name: 'User Interface',
                description: 'Provides question submission and answer presentation.',
            },
            {
                id: 'api',
                name: 'FastAPI Backend',
                description: 'Coordinates question processing and retrieval workflows.',
            },
            {
                id: 'ingestion',
                name: 'Data Ingestion',
                description: 'Processes game-rule documents and card information for indexing.',
            },
            {
                id: 'vector-store',
                name: 'Qdrant Vector Database',
                description: 'Stores vector representations and supports similarity retrieval.',
            },
            {
                id: 'retrieval',
                name: 'Retrieval Pipeline',
                description: 'Selects relevant source material for the submitted question.',
            },
            {
                id: 'generation',
                name: 'Answer Generation',
                description: 'Uses retrieved context to produce a natural-language answer.',
            },
        ],
    },

    engineeringFocus: [
        {
            id: 'document-indexing',

            title: 'Data indexing',

            description: 'Preparation of game rules and card information for retrieval.',

            icon: 'database',

            implementationId: 'data-processing',
        },
        {
            id: 'context-retrieval',

            title: 'Context retrieval',

            description: 'Retrieval of relevant rule information before answer generation.',

            icon: 'search',

            implementationId: 'retrieval',
        },
        {
            id: 'grounded-generation',

            title: 'Grounded AI responses',

            description: 'Language-model responses supported by retrieved context.',

            icon: 'ai',

            implementationId: 'retrieval',
        },
        {
            id: 'answer-quality',

            title: 'Answer evaluation',

            description: 'Assessment of retrieved context and answer consistency.',

            icon: 'validation',

            implementationId: 'evaluation',
        },
    ],

    implementation: [
        {
            id: 'data-processing',

            title: 'Data Processing and Indexing',

            status: 'reported',

            details: [
                'Processing structured card information and rules documentation.',
                'Preparing document chunks and vector representations for retrieval.',
            ],
        },
        {
            id: 'retrieval',

            title: 'Retrieval-Augmented Generation',

            status: 'reported',

            details: [
                'Retrieving relevant rule information for user questions.',
                'Supplying retrieved context to the language model before answer generation.',
            ],
        },
        {
            id: 'evaluation',

            title: 'Answer Evaluation',

            status: 'reported',

            details: [
                'Evaluating the relevance of retrieved context.',
                'Assessing answer consistency against supporting rule information.',
            ],
        },
    ],
};
