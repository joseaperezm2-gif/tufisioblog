import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import { cn } from '@/utils/classNames';

type ButtonVariant = 'primary' | 'outline' | 'ghost' | 'white' | 'subtle';
type ButtonSize = 'sm' | 'md' | 'lg';

const base =
  'group relative inline-flex items-center justify-center gap-2 font-semibold rounded-pill transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed hover:-translate-y-0.5 active:translate-y-0';

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-brand-primary text-brand-on-primary shadow-soft hover:bg-brand-primary-strong hover:shadow-card focus-visible:outline-brand-primary text-sm md:text-base tracking-wide',
  outline:
    'border-2 border-brand-primary text-brand-primary bg-transparent hover:bg-brand-primary hover:text-brand-on-primary hover:shadow-card focus-visible:outline-brand-primary text-sm md:text-base tracking-wide',
  ghost:
    'text-brand-primary hover:bg-brand-primary/10 focus-visible:outline-brand-primary text-sm md:text-base',
  subtle:
    'bg-brand-primary/10 text-brand-primary hover:bg-brand-primary/20 focus-visible:outline-brand-primary text-sm md:text-base',
  white:
    'bg-brand-card text-brand-primary shadow-soft hover:bg-brand-surface hover:shadow-card focus-visible:outline-brand-accent text-sm md:text-base tracking-wide',
};

const sizes: Record<ButtonSize, string> = {
  sm: 'px-4 py-2',
  md: 'px-6 py-3',
  lg: 'px-8 py-3.5',
};

interface CommonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  withArrow?: boolean;
  className?: string;
  children: ReactNode;
  'aria-label'?: string;
  /** Tooltip visible en hover. Si no se indica, se usa `aria-label`. */
  title?: string;
}

type ButtonAsButton = CommonProps &
  Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    'className' | 'children' | 'aria-label' | 'title'
  > & {
    as?: 'button';
  };

type ButtonAsLink = CommonProps &
  Omit<
    AnchorHTMLAttributes<HTMLAnchorElement>,
    'className' | 'children' | 'href' | 'aria-label' | 'title'
  > & {
    as: 'link';
    to: string;
    href?: never;
  };

type ButtonAsAnchor = CommonProps &
  Omit<
    AnchorHTMLAttributes<HTMLAnchorElement>,
    'className' | 'children' | 'aria-label' | 'title'
  > & {
    as: 'a';
    href: string;
    external?: boolean;
  };

type ButtonProps = ButtonAsButton | ButtonAsLink | ButtonAsAnchor;

function classes(variant: ButtonVariant, size: ButtonSize, className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    withArrow,
    className,
    children,
    'aria-label': ariaLabel,
    title,
  } = props;
  const resolvedTitle = title ?? ariaLabel;

  const inner = (
    <>
      <span>{children}</span>
      {withArrow && (
        <FaArrowRight
          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </>
  );

  if (props.as === 'link') {
    const {
      as: _as,
      to,
      variant: _v,
      size: _s,
      withArrow: _w,
      className: _c,
      children: _ch,
      title: _t,
      ...rest
    } = props;
    return (
      <Link
        to={to}
        aria-label={ariaLabel}
        title={resolvedTitle}
        className={cn('group', classes(variant, size, className))}
        {...rest}
      >
        {inner}
      </Link>
    );
  }

  if (props.as === 'a') {
    const {
      as: _as,
      href,
      external,
      variant: _v,
      size: _s,
      withArrow: _w,
      className: _c,
      children: _ch,
      title: _t,
      ...rest
    } = props;
    return (
      <a
        href={href}
        aria-label={ariaLabel}
        title={resolvedTitle}
        className={cn('group', classes(variant, size, className))}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        {...rest}
      >
        {inner}
      </a>
    );
  }

  const {
    as: _as,
    variant: _v,
    size: _s,
    withArrow: _w,
    className: _c,
    children: _ch,
    title: _t,
    ...rest
  } = props;
  return (
    <button
      aria-label={ariaLabel}
      title={resolvedTitle}
      className={cn('group', classes(variant, size, className))}
      {...rest}
    >
      {inner}
    </button>
  );
}

export default Button;
