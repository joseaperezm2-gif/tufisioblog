import type { ElementType, ReactNode } from 'react';
import { cn } from '@/utils/classNames';

type HeadingSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl';
type HeadingTag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'div' | 'span' | 'p';

interface HeadingProps {
  as?: HeadingTag;
  size?: HeadingSize;
  className?: string;
  children: ReactNode;
  id?: string;
}

const sizes: Record<HeadingSize, string> = {
  xs: 'text-heading-xs',
  sm: 'text-heading-sm',
  md: 'text-heading-md',
  lg: 'text-heading-lg',
  xl: 'text-heading-xl',
  '2xl': 'text-heading-2xl',
  '3xl': 'text-heading-3xl',
  '4xl': 'text-heading-4xl',
};

export function Heading({ as, size = 'md', className, children, id }: HeadingProps) {
  const Tag = (as ?? defaultTag(size)) as ElementType;
  return (
    <Tag id={id} className={cn('font-heading text-brand-dark', sizes[size], className)}>
      {children}
    </Tag>
  );
}

function defaultTag(size: HeadingSize): HeadingTag {
  switch (size) {
    case '4xl':
    case '3xl':
      return 'h1';
    case '2xl':
    case 'xl':
    case 'lg':
      return 'h2';
    case 'md':
      return 'h3';
    case 'sm':
      return 'h4';
    case 'xs':
      return 'h5';
  }
}

export default Heading;
