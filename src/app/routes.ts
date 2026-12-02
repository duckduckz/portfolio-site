export const routes = {
    home: '/',
    projects: '/projects',
    projectDetails: '/projects/:slug',
    skills: '/skills',
    about: '/about',
    contact: '/contact',
} as const;

export function getProjectPath(slug: string): string {
    return `${routes.projects}/${encodeURIComponent(slug)}`;
}
