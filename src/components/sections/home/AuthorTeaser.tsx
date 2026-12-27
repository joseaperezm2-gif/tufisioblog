import { Text } from '@/components/ui/Text';
import { Button } from '@/components/ui/Button';
import { FaCheckCircle } from 'react-icons/fa';
import { AnimatedOnView } from '@/components/animations/AnimatedOnView';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ROUTES } from '@/config/routes';
import sobreMiImage from '@/assets/images/about-sobre-mi.webp';
import Section from '@/components/ui/Section';

const highlights = [
  'Formación continua en fisioterapia basada en evidencia',
  'Especializado en dolor miofascial, lesiones deportivas y recuperación funcional',
  'Contenido educativo para entender tu cuerpo y prevenir lesiones',
];

export function AuthorTeaser() {
  return (
    <Section variant="cream" size="default" aria-labelledby="author-heading">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <AnimatedOnView type="fade-left" delay={100} className="order-1 md:order-2">
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-card border border-brand-line bg-brand-surface shadow-card">
              <img
                src={sobreMiImage}
                alt="José Antonio Pérez Marco, fisioterapeuta"
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
                width={600}
                height={750}
              />
            </div>
            {/* Marco editorial desplazado */}
            <span
              className="pointer-events-none absolute -bottom-3 -right-3 -z-10 h-full w-full rounded-card bg-brand-primary/10"
              aria-hidden="true"
            />
          </div>
        </AnimatedOnView>
        <AnimatedOnView type="fade-right" className="order-2 md:order-1">
          <SectionHeading
            number="04"
            eyebrow="Sobre mí"
            title="José Antonio Pérez Marco"
            id="author-heading"
            className="mb-6"
          />
          <Text variant="body-lg" className="text-brand-muted">
            Fisioterapeuta colegiado y técnico superior en actividades físicas y deportivas.
            Acompaño a personas con dolor, lesiones y limitaciones funcionales a recuperar su
            movilidad y calidad de vida.
          </Text>
          <ul className="mt-6 space-y-4">
            {highlights.map((highlight) => (
              <li key={highlight} className="flex items-start gap-3 text-brand-dark">
                <FaCheckCircle
                  className="mt-1 h-5 w-5 shrink-0 text-brand-primary"
                  aria-hidden="true"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Button as="link" to={ROUTES.about} variant="primary" size="md" withArrow>
              Conóceme mejor
            </Button>
          </div>
        </AnimatedOnView>
      </div>
    </Section>
  );
}

export default AuthorTeaser;
