import { useParams } from 'react-router';

import { ArrowLeft } from 'lucide-react';

import { routes } from '@/app/routes';

import { projects } from '@/data/projects';

import { PageHeading } from '@/components/ui/PageHeading';
import { ButtonLink } from '@/components/ui/ButtonLink';

import { NotFoundPage } from '@/features/errors/NotFoundPage';

export function ProjectsPlaceholder() {
    return (
        <section className="section-spacing">
            <PageHeading
                sectionLabel="02 / PROJECTS"
                title="My Projects."
                description="A collection of projects that explore full-stack development, AI applications and system design."
            />
        </section>
    );
}

export function SkillsPlaceholder() {
    return (
        <section className="section-spacing">
            <PageHeading
                sectionLabel="03 / SKILLS"
                title="What I Work With."
                description="Technologies and tools I use to build reliable, scalable and user-friendly applications."
            />
        </section>
    );
}

export function AboutPlaceholder() {
    return (
        <section className="section-spacing">
            <PageHeading sectionLabel="04 / ABOUT" title="A little about me." />
        </section>
    );
}

export function ContactPlaceholder() {
    return (
        <section className="section-spacing">
            <PageHeading
                sectionLabel="05 / CONTACT"
                title="Contact Me."
                description="Feel free to reach out for collaboration, opportunities or just a technical discussion."
            />
        </section>
    );
}

export function ProjectDetailsPlaceholder() {
    const { slug } = useParams<{ slug: string }>();

    const project = projects.find((item) => item.slug === slug);

    if (!project) {
        return <NotFoundPage />;
    }

    return (
        <section className="section-spacing stack">
            <div>
                <ButtonLink to={routes.projects} variant="text">
                    <ArrowLeft size={20} aria-hidden="true" />
                    All Projects
                </ButtonLink>
            </div>

            <PageHeading title={project.name} description={project.tagline} />
        </section>
    );
}
