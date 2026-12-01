import type {
    Project,
    ProjectLink,
} from '@/types/project';

export function getProjectLinks(
    project: Project,
): readonly ProjectLink[] {
    const links: ProjectLink[] = [];

    if (project.githubUrl) {
        links.push({
            kind: 'github',
            label: 'GitHub',
            href: project.githubUrl,
        });
    }

    if (project.liveUrl) {
        links.push({
            kind: 'live',
            label: 'Live Site',
            href: project.liveUrl,
        });
    }

    return links;
}