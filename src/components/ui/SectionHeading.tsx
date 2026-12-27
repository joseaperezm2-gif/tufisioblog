import type { ReactNode } from 'react';
import { Heading } from '@/components/ui/Heading';
import { cn } from '@/utils/classNames';

interface SectionHeadingProps {
  /** Etiqueta corta de la sección, p. ej. "Destacados" (se muestra como chip) */
  eyebrow: string;
  title: string;
  id?: string;
  className?: string;
  action?: ReactNode;
  /** @deprecated Conservado por compatibilidad; no se usa en el diseño comercial */
  number?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  id,
  className,
  action,
}: SectionHeadingProps) {
  return (
    <div className={cn('mb-10', className)}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="inline-flex items-center gap-2 rounded-pill bg-brand-accent/10 px-3.5 py-1 text-sm font-semibold text-brand-accent-dark">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-accent" aria-hidden="true" />
            {eyebrow}
          </p>
          <Heading as="h2" size="2xl" id={id} className="mt-4">
            {title}
          </Heading>
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
    </div>
  );
}

export default SectionHeading;
