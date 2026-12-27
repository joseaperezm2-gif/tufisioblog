import type { ImgHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/utils/classNames';

interface ImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'alt'> {
  src: string;
  alt: string;
  aspectRatio?: 'square' | 'video' | 'portrait' | 'auto';
  rounded?: 'none' | 'md' | 'full';
  wrapperClassName?: string;
  fallback?: ReactNode;
}

const aspectRatios: Record<NonNullable<ImageProps['aspectRatio']>, string> = {
  square: 'aspect-square',
  video: 'aspect-video',
  portrait: 'aspect-[3/4]',
  auto: '',
};

const roundedClasses: Record<NonNullable<ImageProps['rounded']>, string> = {
  none: '',
  md: 'rounded-card',
  full: 'rounded-full',
};

export function Image({
  src,
  alt,
  aspectRatio = 'auto',
  rounded = 'none',
  className,
  wrapperClassName,
  loading = 'lazy',
  decoding = 'async',
  fallback,
  ...rest
}: ImageProps) {
  return (
    <span
      className={cn(
        'block overflow-hidden',
        aspectRatios[aspectRatio],
        roundedClasses[rounded],
        wrapperClassName,
      )}
    >
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding={decoding}
        className={cn('h-full w-full object-cover', className)}
        onError={(e) => {
          if (fallback) {
            (e.currentTarget as HTMLImageElement).style.display = 'none';
          }
        }}
        {...rest}
      />
    </span>
  );
}

export default Image;
