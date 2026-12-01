export type ExperienceStatus = 'current' | 'past';

export type EmploymentType =
    | 'internship'
    | 'contract'
    | 'full-time'
    | 'part-time'
    | 'freelance';

export interface Experience {
    readonly id: string;

    readonly title: string;

    readonly organization: string;

    readonly employmentType: EmploymentType;

    readonly status: ExperienceStatus;

    readonly location?: string;

    readonly startDate?: string;

    readonly endDate?: string;

    readonly highlights: readonly string[];

    readonly technologies?: readonly string[];
}