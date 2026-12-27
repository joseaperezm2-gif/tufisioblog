import type { ReactNode } from 'react';
import Section from '@/components/ui/Section';
import Heading from '@/components/ui/Heading';
import Text from '@/components/ui/Text';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description?: string;
  breadcrumb?: string;
  backgroundImage?: string;
  size?: 'default' | 'lg';
  className?: string;
  children?: ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumb,
  backgroundImage,
  size = 'lg',
  className,
  children,
}: PageHeroProps) {
  const withOverlay = Boolean(backgroundImage);
  const titleColor = withOverlay ? 'text-white' : 'text-brand-dark';
  const eyebrowColor = withOverlay ? 'text-white' : 'text-brand-accent';
  const descriptionColor = withOverlay ? 'text-white/90' : 'text-brand-muted';

  return (
    <Section
      variant="default"
      size={size}
      withOverlay={withOverlay}
      backgroundImage={backgroundImage}
      className={className}
      breadcrumb={breadcrumb}
    >
      <Text variant="eyebrow" className={eyebrowColor}>
        {eyebrow}
      </Text>
      <Heading as="h1" size="4xl" className={`mt-2 ${titleColor}`}>
        {title}
      </Heading>
      {description && (
        <Text variant="body-lg" className={`mt-4 max-w-2xl ${descriptionColor}`}>
          {description}
        </Text>
      )}
      {children}
    </Section>
  );
}

export default PageHero;
