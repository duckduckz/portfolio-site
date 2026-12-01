import type { SkillCategory } from '@/types/skill';

export const skillCategories: readonly SkillCategory[] = [
    {
        id: 'backend',
        title: 'Backend & APIs',
        skills: [
            { name: 'C#' },
            { name: 'Python' },
            { name: 'Java' },
            { name: 'ASP.NET Core' },
            { name: 'REST APIs' },
            { name: 'Entity Framework Core' },
            { name: 'SignalR' },
        ],
    },
    {
        id: 'frontend',
        title: 'Frontend',
        skills: [
            { name: 'React' },
            { name: 'TypeScript' },
            { name: 'JavaScript' },
            { name: 'HTML' },
            { name: 'CSS' },
            { name: 'Vite' },
        ],
    },
    {
        id: 'data',
        title: 'Data & Infrastructure',
        skills: [
            { name: 'SQL' },
            { name: 'PostgreSQL' },
            { name: 'Azure Data Factory' },
            { name: 'Azure Databricks' },
            { name: 'Azure Cosmos DB' },
            { name: 'Docker' },
            { name: 'Docker Compose' },
        ],
    },
    {
        id: 'ai',
        title: 'AI & LLMs',
        skills: [
            { name: 'Large Language Models' },
            { name: 'Retrieval-Augmented Generation' },
            { name: 'Prompt Engineering' },
            { name: 'AI Agents' },
            { name: 'Tool Calling' },
            { name: 'Structured Outputs' },
        ],
    },
    {
        id: 'engineering',
        title: 'Software Engineering',
        skills: [
            { name: 'Git' },
            { name: 'GitHub' },
            { name: 'Unit Testing' },
            { name: 'Integration Testing' },
            { name: 'End-to-End Testing' },
            { name: 'System Design' },
        ],
    },
];
