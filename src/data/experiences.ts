import type { Experience } from '@/types/experience';

export const experiences: readonly Experience[] = [
    {
        id: 'nanjing-jiyin-ai-contractor',

        title: 'AI Agent Development Contractor',

        organization: 'Jiyin Information Technology Co., Ltd',

        employmentType: 'contract',

        status: 'current',

        highlights: [
            'Co-developing a multi-agent system for identifying global invariant violations across software components.',
            'Working with LLM reasoning, tool calling and structured outputs.',
            'Developing automated validation approaches across backend services, APIs, databases, frontend components and tests.',
            'Contributing to Git-based collaborative development workflows.',
        ],

        technologies: [
            'AI Agents',
            'Large Language Models',
            'Tool Calling',
            'Structured Outputs',
            'Git',
        ],
    },
    {
        id: 'televic-ai-data-internship',

        title: 'AI / Data Intern',

        organization: 'Televic',

        employmentType: 'internship',

        status: 'past',

        location: 'Belgium',

        startDate: '2026-02',

        endDate: '2026-06',

        highlights: [
            'Worked on an internship project focused on using large language models to create valuable insights from historical data or dashboards.',
            'Explored the application of LLMs to data interpretation and insight generation.',
        ],

        technologies: ['Large Language Models', 'Data Analysis'],
    },
];
