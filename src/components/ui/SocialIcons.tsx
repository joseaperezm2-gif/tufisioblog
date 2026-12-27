import { siteConfig } from '@/data/site';
import { cn } from '@/utils/classNames';

interface SocialIconsProps {
  variant?: 'circular' | 'flat' | 'ghost';
  size?: 'sm' | 'md';
  className?: string;
}

const sizes = {
  sm: 'h-11 w-11',
  md: 'h-11 w-11',
};

const iconSizes = {
  sm: 'h-4 w-4',
  md: 'h-4 w-4',
};

export function SocialIcons({ variant = 'circular', size = 'md', className }: SocialIconsProps) {
  const base =
    variant === 'circular'
      ? 'rounded-full border border-brand-footer-ink/40 text-brand-footer-ink/80 hover:border-brand-footer-ink hover:bg-brand-footer-ink hover:text-brand-footer-bg'
      : variant === 'flat'
        ? 'rounded-button text-brand-on-primary hover:bg-brand-primary-strong'
        : 'rounded-full border border-brand-line-strong text-brand-muted hover:border-brand-primary hover:text-brand-primary';

  return (
    <ul className={cn('flex flex-wrap gap-3', className)} aria-label="Redes sociales">
      {siteConfig.social.map((s) => (
        <li key={s.name}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={s.name}
            className={cn(
              'inline-flex items-center justify-center transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent',
              sizes[size],
              base,
            )}
          >
            <s.icon className={iconSizes[size]} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}

export default SocialIcons;
