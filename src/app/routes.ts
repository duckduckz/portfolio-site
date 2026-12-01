export const routes = {
    about: '/',
    skills: '/skills',
    experience: '/experience',
    projects: '/projects',
    projectDetails: '/projects/:slug',
    education: '/education',
    contact: '/contact',
} as const;

export function getProjectPath(slug: string): string {
    return `${routes.projects}/${encodeURIComponent(slug)}`;
}
