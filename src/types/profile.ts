export interface Profile {
    readonly name: string;

    // readonly jobTitle: string;

    readonly introduction: string;

    readonly aboutParagraphs: readonly string[];

    readonly country: string;

    readonly professionalFocus: string;

    readonly technicalInterest: string;

    readonly heroIllustration: string;

    readonly heroIllustrationAlt: string;

    readonly heroIllustrationWidth: number;

    readonly heroIllustrationHeight: number;

    readonly resumeUrl?: string;
}
