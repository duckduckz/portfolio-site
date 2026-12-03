export type ProjectStatus =
    'planned' | 'in-development' | 'prototype' | 'completed' | 'unconfirmed';

export type ProjectTechnologyCategory =
    'frontend' | 'backend' | 'database' | 'realtime' | 'ai' | 'infrastructure' | 'testing';

export type TechnicalContentStatus = 'reported' | 'planned' | 'unconfirmed';

export type ProjectLinkKind = 'github' | 'live';

export interface ProjectLink {
    readonly kind: ProjectLinkKind;

    readonly label: string;

    readonly href: string;
}

export interface ProjectTechnology {
    readonly name: string;

    readonly category: ProjectTechnologyCategory;

    readonly status: TechnicalContentStatus;
}

export interface ArchitectureComponent {
    readonly id: string;

    readonly name: string;

    readonly description: string;
}

export interface ArchitectureDiagram {
    readonly status: 'design' | 'verified';

    readonly description: string;

    readonly components: readonly ArchitectureComponent[];

    readonly image?: {
        readonly src: string;

        readonly alt: string;
    };
}

export interface ImplementationSection {
    readonly id: string;

    readonly title: string;

    readonly status: TechnicalContentStatus;

    readonly details: readonly string[];
}

export type EngineeringFocusIcon =
    | 'gameplay'
    | 'layers'
    | 'rankings'
    | 'security'
    | 'deployment'
    | 'ai'
    | 'database'
    | 'search'
    | 'code'
    | 'validation';

export interface EngineeringFocusItem {
    readonly id: string;

    readonly title: string;

    readonly description: string;

    readonly icon: EngineeringFocusIcon;

    readonly implementationId: string;
}

export interface ProjectHeaderIllustration {
    readonly src: string;

    readonly alt: string;
}

export interface ProjectInternship {
    readonly organization: string;

    readonly period: string;
}

export interface Project {
    readonly id: string;

    readonly slug: string;

    readonly name: string;

    readonly tagline: string;

    readonly illustration: string;

    readonly illustrationAlt: string;

    readonly headerIllustration?: ProjectHeaderIllustration;

    readonly internship?: ProjectInternship;

    readonly status: ProjectStatus;

    readonly featuredTechnologies: readonly string[];

    readonly technologies: readonly ProjectTechnology[];

    readonly overview: string;

    readonly architecture: ArchitectureDiagram;

    readonly engineeringFocus: readonly EngineeringFocusItem[];

    readonly implementation: readonly ImplementationSection[];

    readonly githubUrl?: string;

    readonly liveUrl?: string;
}
