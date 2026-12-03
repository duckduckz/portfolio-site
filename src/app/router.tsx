import { Route, Routes } from 'react-router';

import { routes } from '@/app/routes';

import { RootLayout } from '@/components/layout/RootLayout';

import { HomePage } from '@/features/home/pages/HomePage';

import { ProjectsPage } from '@/features/projects/pages/ProjectsPage';

import { ProjectDetailsPage } from '@/features/projects/pages/ProjectDetailsPage';

import { NotFoundPage } from '@/features/errors/NotFoundPage';

import {
    AboutPlaceholder,
    ContactPlaceholder,
    SkillsPlaceholder,
} from '@/features/PlaceholderPages';

export function AppRoutes() {
    return (
        <Routes>
            <Route element={<RootLayout />}>
                <Route index element={<HomePage />} />

                <Route path={routes.projects} element={<ProjectsPage />} />

                <Route path={routes.projectDetails} element={<ProjectDetailsPage />} />

                <Route path={routes.skills} element={<SkillsPlaceholder />} />

                <Route path={routes.about} element={<AboutPlaceholder />} />

                <Route path={routes.contact} element={<ContactPlaceholder />} />

                <Route path="*" element={<NotFoundPage />} />
            </Route>
        </Routes>
    );
}
