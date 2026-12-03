import type { SkillCategory } from '@/types/skill';

export const skillCategories: readonly SkillCategory[] = [
    {
        id: 'backend',

        title: 'Backend Engineering',

        icon: 'server',

        skills: [
            {
                id: 'csharp',
                name: 'C#',
                icon: 'csharp',
                featured: true,
            },
            {
                id: 'python',
                name: 'Python',
                icon: 'python',
                featured: true,
            },
            {
                id: 'aspnet-core',
                name: 'ASP.NET Core',
                icon: 'dotnet',
                featured: true,
            },
            {
                id: 'rest-apis',
                name: 'REST APIs',
                icon: 'api',
                featured: true,
            },
            {
                id: 'signalr',
                name: 'SignalR',
                icon: 'signalr',
                featured: true,
            },
            {
                id: 'java',
                name: 'Java',
                icon: 'java',
            },
            {
                id: 'entity-framework-core',
                name: 'Entity Framework Core',
                icon: 'dotnet',
            },
        ],

        relatedWork: [
            {
                kind: 'project',
                projectSlug: 'cloudboard-arena',
            },
            {
                kind: 'project',
                projectSlug: 'history-assistant',
            },
        ],
    },
    {
        id: 'frontend',

        title: 'Frontend Development',

        icon: 'browser',

        skills: [
            {
                id: 'react',
                name: 'React',
                icon: 'react',
                featured: true,
            },
            {
                id: 'typescript',
                name: 'TypeScript',
                icon: 'typescript',
                featured: true,
            },
            {
                id: 'css',
                name: 'CSS',
                icon: 'css',
                featured: true,
            },
            {
                id: 'vite',
                name: 'Vite',
                icon: 'vite',
                featured: true,
            },
            {
                id: 'javascript',
                name: 'JavaScript',
                icon: 'javascript',
            },
            {
                id: 'html',
                name: 'HTML',
                icon: 'html',
            },
        ],

        relatedWork: [
            {
                kind: 'project',
                projectSlug: 'cloudboard-arena',
            },
            {
                kind: 'project',
                projectSlug: 'history-assistant',
            },
            {
                kind: 'portfolio',
            },
        ],
    },
    {
        id: 'data',

        title: 'Data & Infrastructure',

        icon: 'database',

        skills: [
            {
                id: 'sql',
                name: 'SQL',
                icon: 'sql',
                featured: true,
            },
            {
                id: 'postgresql',
                name: 'PostgreSQL',
                icon: 'postgresql',
                featured: true,
            },
            {
                id: 'azure',
                name: 'Azure',
                icon: 'azure',
                featured: true,
            },
            {
                id: 'docker',
                name: 'Docker',
                icon: 'docker',
                featured: true,
            },
            {
                id: 'azure-data-factory',
                name: 'Azure Data Factory',
                icon: 'azure',
            },
            {
                id: 'azure-databricks',
                name: 'Azure Databricks',
                icon: 'azure',
            },
            {
                id: 'azure-cosmos-db',
                name: 'Azure Cosmos DB',
                icon: 'azure',
            },
            {
                id: 'docker-compose',
                name: 'Docker Compose',
                icon: 'docker',
            },
            {
                id: 'elasticsearch',
                name: 'Elasticsearch',
                icon: 'sql',
                featured: true,
            },
        ],

        relatedWork: [
            {
                kind: 'project',
                projectSlug: 'cloudboard-arena',
            },
            {
                kind: 'project',
                projectSlug: 'history-assistant',
            },
        ],
    },
    {
        id: 'ai',

        title: 'AI Engineering',

        icon: 'brain',

        skills: [
            {
                id: 'llms',
                name: 'LLMs',
                icon: 'llm',
                featured: true,
            },
            {
                id: 'rag',
                name: 'RAG',
                icon: 'rag',
                featured: true,
            },
            {
                id: 'ai-agents',
                name: 'AI Agents',
                icon: 'agent',
                featured: true,
            },
            {
                id: 'structured-outputs',
                name: 'Structured Outputs',
                icon: 'structured-output',
                featured: true,
            },
            {
                id: 'prompt-engineering',
                name: 'Prompt Engineering',
                icon: 'llm',
            },
            {
                id: 'tool-calling',
                name: 'Tool Calling',
                icon: 'agent',
            },
        ],

        relatedWork: [
            {
                kind: 'project',
                projectSlug: 'history-assistant',
            },
            {
                kind: 'project',
                projectSlug: 'mtg-rules-assistant',
            },
            {
                kind: 'project',
                projectSlug: 'craftpattern-ai',
            },
            {
                kind: 'project',
                projectSlug: 'invariant-guardian',
            },
        ],
    },
    {
        id: 'engineering',

        title: 'Software Quality',

        icon: 'layers',

        skills: [
            {
                id: 'git',
                name: 'Git',
                icon: 'git',
                featured: true,
            },
            {
                id: 'xunit',
                name: 'xUnit',
                icon: 'xunit',
                featured: true,
            },
            {
                id: 'vitest',
                name: 'Vitest',
                icon: 'vitest',
                featured: true,
            },
            {
                id: 'playwright',
                name: 'Playwright',
                icon: 'playwright',
                featured: true,
            },
            {
                id: 'github',
                name: 'GitHub',
                icon: 'github',
            },
            {
                id: 'unit-testing',
                name: 'Unit Testing',
                icon: 'testing',
            },
            {
                id: 'integration-testing',
                name: 'Integration Testing',
                icon: 'testing',
            },
            {
                id: 'end-to-end-testing',
                name: 'End-to-End Testing',
                icon: 'testing',
            },
            {
                id: 'system-design',
                name: 'System Design',
                icon: 'architecture',
            },
            {
                id: 'azure-devops',
                name: 'Azure DevOps',
                icon: 'azure',
                featured: true,
            },
        ],

        relatedWork: [
            {
                kind: 'project',
                projectSlug: 'cloudboard-arena',
            },
            {
                kind: 'project',
                projectSlug: 'history-assistant',
            },
            {
                kind: 'portfolio',
            },
        ],
    },
];
