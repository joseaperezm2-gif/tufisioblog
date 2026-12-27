import type { ReactNode } from 'react';
import { cn } from '@/utils/classNames';

type TextVariant =
  | 'lead'
  | 'body'
  | 'body-sm'
  | 'body-lg'
  | 'body-italic'
  | 'small'
  | 'muted'
  | 'eyebrow'
  | 'inverse'
  | 'inverse-muted';

interface TextProps {
  variant?: TextVariant;
  as?: 'p' | 'span' | 'div';
  className?: string;
  children: ReactNode;
}

const variants: Record<TextVariant, string> = {
  lead: 'text-base md:text-lg text-brand-dark',
  body: 'text-body text-brand-dark',
  'body-sm': 'text-body-sm text-brand-muted',
  'body-lg': 'text-body-lg text-brand-dark',
  'body-italic': 'text-body-italic text-brand-muted',
  small: 'text-xs md:text-sm text-brand-muted',
  muted: 'text-sm text-brand-muted',
  eyebrow: 'text-eyebrow uppercase text-brand-primary',
  inverse: 'text-body text-brand-on-primary',
  'inverse-muted': 'text-sm text-brand-on-primary/80',
};

export function Text({ variant = 'body', as: Tag = 'p', className, children }: TextProps) {
  return <Tag className={cn(variants[variant], className)}>{children}</Tag>;
}

export default Text;
