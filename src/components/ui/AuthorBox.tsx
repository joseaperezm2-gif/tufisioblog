import { Heading } from '@/components/ui/Heading';
import { Text } from '@/components/ui/Text';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/config/routes';
import { cn } from '@/utils/classNames';

interface AuthorBoxProps {
  name: string;
  title: string;
  className?: string;
}

export function AuthorBox({ name, title, className }: AuthorBoxProps) {
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className={cn('rounded-card border border-brand-line bg-brand-card p-8 shadow-soft', className)}>
      <div className="flex items-start gap-4">
        <div
          className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-primary to-brand-primary-strong font-heading text-lg font-bold text-white shadow-soft"
          aria-hidden="true"
        >
          {initials}
        </div>
        <div className="flex-1">
          <Heading as="h3" size="sm" className="text-brand-dark">
            {name}
          </Heading>
          <Text variant="small" className="mt-1 font-semibold text-brand-primary">
            {title}
          </Text>
          <Text variant="body-sm" className="mt-3">
            Fisioterapeuta colegiado. Comparto contenido basado en evidencia para ayudarte a entender tu cuerpo y prevenir lesiones.
          </Text>
          <div className="mt-4">
            <Button as="link" to={ROUTES.about} variant="ghost" size="sm">
              Más sobre mí
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AuthorBox;
