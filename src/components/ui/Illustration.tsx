import type { ImgHTMLAttributes } from 'react';

interface IllustrationProps extends Omit<
    ImgHTMLAttributes<HTMLImageElement>,
    'src' | 'alt' | 'width' | 'height'
> {
    readonly src: string;
    readonly alt: string;
    readonly width: number;
    readonly height: number;
}

export function Illustration({ className = '', ...props }: IllustrationProps) {
    return <img {...props} className={`responsive-image ${className}`} />;
}
