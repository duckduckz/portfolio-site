export interface Profile {
    readonly name: string;

    readonly jobTitle: string;

    readonly jobTitleParts: readonly [
        prefix: string,
        emphasis: string,
        suffix: string,
    ];

    readonly introduction: string;

    readonly country: string;

    readonly heroIllustration: string;

    readonly heroIllustrationAlt: string;

    readonly resumeUrl?: string;
}