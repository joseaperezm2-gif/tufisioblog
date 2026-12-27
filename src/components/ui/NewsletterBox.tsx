import { FaEnvelope } from 'react-icons/fa';
import { Heading } from '@/components/ui/Heading';
import { Text } from '@/components/ui/Text';
import { cn } from '@/utils/classNames';

interface NewsletterBoxProps {
  className?: string;
}

export function NewsletterBox({ className }: NewsletterBoxProps) {
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-card p-8 text-white shadow-card',
        className,
      )}
      style={{ backgroundImage: 'var(--gradient-primary)' }}
    >
      {/* Círculos decorativos */}
      <div
        className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-white/5"
        aria-hidden="true"
      />

      <div className="relative flex items-start gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm animate-float">
          <FaEnvelope className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <Heading as="h3" size="md" className="text-white">
            Suscríbete al boletín
          </Heading>
          <p className="mt-1 inline-flex rounded-pill bg-white/20 px-2.5 py-0.5 text-xs font-semibold">
            Próximamente
          </p>
        </div>
      </div>
      <Text variant="inverse" className="relative mt-4 text-base leading-relaxed">
        Recibe consejos de fisioterapia, novedades sobre salud y contenido exclusivo directamente en
        tu correo.
      </Text>
    </div>
  );
}

export default NewsletterBox;
