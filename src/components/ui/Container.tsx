import type { ElementType, HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/utils/classNames';

interface ContainerProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  size?: 'default' | 'narrow' | 'wide';
  children: ReactNode;
}

export function Container({
  as: Tag = 'div',
  size = 'default',
  className,
  children,
  ...rest
}: ContainerProps) {
  const sizes = {
    narrow: 'max-w-narrow',
    default: 'max-w-container',
    wide: 'max-w-wide',
  };
  return (
    <Tag className={cn('mx-auto w-full px-4 sm:px-6 lg:px-8', sizes[size], className)} {...rest}>
      {children}
    </Tag>
  );
}

export default Container;
