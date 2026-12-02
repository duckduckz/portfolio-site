export type NavigationId = 'home' | 'projects' | 'skills' | 'about' | 'contact';

export interface NavigationItem {
    readonly id: NavigationId;

    readonly label: string;

    readonly path: string;

    readonly end: boolean;
}
