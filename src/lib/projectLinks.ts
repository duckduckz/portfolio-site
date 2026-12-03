import type {
    Project,
    ProjectLink,
} from '@/types/project';

export function getProjectLinks(
    project: Project,
): readonly ProjectLink[] {
    if (project.internship) {
        return [];
    }

    const links: ProjectLink[] = [];

    if (project.liveUrl) {
        links.push({
            kind: 'live',
            label: 'Live Website',
            href: project.liveUrl,
        });
    }

    if (project.githubUrl) {
        links.push({
            kind: 'github',
            label: 'GitHub',
            href: project.githubUrl,
        });
    }

    return links;
}