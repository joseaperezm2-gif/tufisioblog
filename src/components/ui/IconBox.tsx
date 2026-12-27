import type { ReactNode } from 'react';
import { cn } from '@/utils/classNames';
import Heading from './Heading';
import Text from './Text';

type IconBoxLayout = 'left' | 'top' | 'top-center';

interface IconBoxProps {
  icon: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  titleAs?: 'h2' | 'h3' | 'h4' | 'h5';
  layout?: IconBoxLayout;
  className?: string;
  iconClassName?: string;
  invert?: boolean;
}

const layouts: Record<IconBoxLayout, string> = {
  left: 'flex flex-row items-start gap-4 text-left',
  top: 'flex flex-col items-start gap-3 text-left',
  'top-center': 'flex flex-col items-center gap-3 text-center',
};

const titleColor = (invert: boolean) => (invert ? 'text-brand-footer-ink' : 'text-brand-dark');

export function IconBox({
  icon,
  title,
  description,
  titleAs = 'h4',
  layout = 'top',
  className,
  iconClassName,
  invert = false,
}: IconBoxProps) {
  return (
    <div className={cn(layouts[layout], className)}>
      <span
        className={cn(
          'inline-flex flex-shrink-0 items-center justify-center text-brand-primary',
          iconClassName,
        )}
      >
        {icon}
      </span>
      <div className="flex-1">
        <Heading as={titleAs} size="md" className={cn('leading-snug', titleColor(invert))}>
          {title}
        </Heading>
        {description && (
          <Text variant={invert ? 'inverse-muted' : 'body'} className="mt-1">
            {description}
          </Text>
        )}
      </div>
    </div>
  );
}

export default IconBox;
