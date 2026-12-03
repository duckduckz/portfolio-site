import { PageHeading } from '@/components/ui/PageHeading';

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
