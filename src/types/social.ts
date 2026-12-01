export type SocialPlatform =
    | 'github'
    | 'linkedin'
    | 'email';

export interface SocialLink {
    readonly id: SocialPlatform;

    readonly label: string;

    readonly href: string;
}