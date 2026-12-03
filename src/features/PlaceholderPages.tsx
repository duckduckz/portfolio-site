import { PageHeading } from '@/components/ui/PageHeading';

export function SkillsPlaceholder() {
    return (
        <div>
            <PageHeading
                sectionLabel="03 / SKILLS"
                title="What I Work With."
                headingLevel={2}
                description=""
            />
        </div>
    );
}

export function AboutPlaceholder() {
    return (
        <div>
            <PageHeading sectionLabel="04 / ABOUT" title="A little about me." headingLevel={2} />
        </div>
    );
}

export function ContactPlaceholder() {
    return (
        <div>
            <PageHeading
                sectionLabel="05 / CONTACT"
                title="Contact Me."
                headingLevel={2}
                description=""
            />
        </div>
    );
}
