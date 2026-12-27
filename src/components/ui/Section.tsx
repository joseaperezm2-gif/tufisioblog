import type { ElementType, HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/utils/classNames';
import Container from './Container';

type SectionVariant = 'default' | 'muted' | 'dark' | 'primary' | 'cream' | 'beige' | 'classic';

interface SectionProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  as?: ElementType;
  variant?: SectionVariant;
  size?: 'sm' | 'default' | 'lg';
  contained?: boolean;
  withOverlay?: boolean;
  backgroundImage?: string;
  backgroundPosition?: string;
  overlayVariant?: 'dark-left' | 'soft' | 'none';
  breadcrumb?: string;
  children: ReactNode;
}

const variants: Record<SectionVariant, string> = {
  default: 'bg-brand-cream text-brand-dark',
  muted: 'bg-brand-surface text-brand-dark',
  dark: 'bg-brand-footer-bg text-brand-footer-ink',
  primary: 'bg-brand-primary text-brand-on-primary',
  cream: 'bg-brand-cream text-brand-dark',
  beige: 'bg-brand-surface text-brand-dark',
  classic: 'bg-brand-cream text-brand-dark',
};

const sizes = {
  sm: 'py-12 md:py-16',
  default: 'py-16 md:py-20',
  lg: 'py-20 md:py-28',
};

const overlays: Record<NonNullable<SectionProps['overlayVariant']>, string> = {
  none: '',
  'dark-left':
    'bg-[linear-gradient(90deg,rgba(11,35,48,0.85)_0%,rgba(11,35,48,0.60)_40%,rgba(11,35,48,0.20)_75%,rgba(11,35,48,0)_100%)]',
  soft: 'bg-[linear-gradient(180deg,rgba(11,35,48,0.60)_0%,rgba(11,35,48,0.30)_45%,rgba(11,35,48,0.60)_100%)]',
};

export function Section({
  as: Tag = 'section',
  variant = 'default',
  size = 'default',
  contained = true,
  withOverlay = false,
  backgroundImage,
  backgroundPosition = 'center',
  overlayVariant = 'dark-left',
  breadcrumb,
  className,
  children,
  ...rest
}: SectionProps) {
  const style = backgroundImage
    ? {
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition,
      }
    : undefined;

  return (
    <Tag
      className={cn('relative', variants[variant], sizes[size], className)}
      style={style}
      {...rest}
    >
      {withOverlay && (
        <div aria-hidden="true" className={cn('absolute inset-0', overlays[overlayVariant])} />
      )}
      {breadcrumb && (
        <div className="absolute left-0 right-0 top-0 z-10">
          <Container className="pt-4">
            <p className="text-xs uppercase tracking-[0.18em] text-white/80">{breadcrumb}</p>
          </Container>
        </div>
      )}
      {contained ? <Container className="relative z-10">{children}</Container> : children}
    </Tag>
  );
}

export default Section;
