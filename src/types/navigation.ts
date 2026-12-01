export type NavigationId =
    | 'about'
    | 'skills'
    | 'experience'
    | 'projects'
    | 'education'
    | 'contact';

export interface NavigationItem {
    readonly id: NavigationId;

    readonly label: string;

    readonly path: string;

    readonly end: boolean;
}