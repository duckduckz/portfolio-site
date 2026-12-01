export type EducationKind = 'degree-programme' | 'professional-training';

export type EducationStatus =
    | 'completed'
    | 'in-progress'
    | 'previous-study'
    | 'unconfirmed';

export interface Education {
    readonly id: string;

    readonly qualification: string;

    readonly institution: string;

    readonly kind: EducationKind;

    readonly status: EducationStatus;

    readonly location?: string;

    readonly startDate?: string;

    readonly endDate?: string;
}