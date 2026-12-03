import type { ProjectStatus, TechnicalContentStatus } from '@/types/project';

export const projectStatusLabels: Record<ProjectStatus, string> = {
    planned: 'Planned',
    'in-development': 'In development',
    prototype: 'Prototype',
    completed: 'Completed',
    unconfirmed: 'Unconfirmed',
};

export const technicalStatusLabels: Record<TechnicalContentStatus, string> = {
    reported: 'Reported',
    planned: 'Planned',
    unconfirmed: 'Unconfirmed',
};
