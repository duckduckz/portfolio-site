export type InterestIconId =
    'code' | 'database' | 'cpu' | 'gamepad' | 'yarn' | 'layers' | 'brain' | 'network';

export interface Interest {
    readonly id: string;

    readonly label: string;

    readonly icon: InterestIconId;
}
