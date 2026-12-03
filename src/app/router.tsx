import { Navigate, Route, Routes } from 'react-router';

import { routes, sectionPaths } from '@/app/routes';

import { RootLayout } from '@/components/layout/RootLayout';

import { PortfolioPage } from '@/features/portfolio/pages/PortfolioPage';

import { ProjectDetailsPage } from '@/features/projects/pages/ProjectDetailsPage';

import { NotFoundPage } from '@/features/errors/NotFoundPage';

export function AppRoutes() {
    return (
        <Routes>
            <Route element={<RootLayout />}>
                <Route index element={<PortfolioPage />} />

                <Route
                    path={routes.projects}
                    element={<Navigate to={sectionPaths.projects} replace />}
                />

                <Route path={routes.projectDetails} element={<ProjectDetailsPage />} />

                <Route
                    path={routes.skills}
                    element={<Navigate to={sectionPaths.skills} replace />}
                />

                <Route path={routes.about} element={<Navigate to={sectionPaths.about} replace />} />

                <Route
                    path={routes.contact}
                    element={<Navigate to={sectionPaths.contact} replace />}
                />

                <Route path="*" element={<NotFoundPage />} />
            </Route>
        </Routes>
    );
}
