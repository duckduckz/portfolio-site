import { ArrowLeft } from 'lucide-react';

import { routes } from '@/app/routes';

import { ButtonLink } from '@/components/ui/ButtonLink';
import { PageHeading } from '@/components/ui/PageHeading';

export function NotFoundPage() {
    return (
        <section className="section-spacing stack">
            <PageHeading
                sectionLabel="404 / NOT FOUND"
                title="Page not found."
                description="The page you are looking for does not exist."
            />

            <div>
                <ButtonLink to={routes.home}>
                    <ArrowLeft size={20} aria-hidden="true" />
                    Back to Home
                </ButtonLink>
            </div>
        </section>
    );
}
