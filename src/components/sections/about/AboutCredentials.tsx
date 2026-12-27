import Section from '@/components/ui/Section';
import Text from '@/components/ui/Text';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { FaGraduationCap, FaCertificate, FaClinicMedical } from 'react-icons/fa';
import IconBox from '@/components/ui/IconBox';
import { AnimatedOnView } from '@/components/animations/AnimatedOnView';

const credentials = [
  {
    icon: <FaGraduationCap className="h-8 w-8" aria-hidden="true" />,
    title: 'Grado en Fisioterapia',
    description:
      'Formación universitaria en Fisioterapia con enfoque en terapia manual, ejercicio terapéutico y atención al paciente.',
  },
  {
    icon: <FaCertificate className="h-8 w-8" aria-hidden="true" />,
    title: 'Técnico Superior en A.F.D.',
    description:
      'Técnico Superior en Animación de Actividades Físicas y Deportivas, vinculando la rehabilitación con el movimiento.',
  },
  {
    icon: <FaClinicMedical className="h-8 w-8" aria-hidden="true" />,
    title: 'Colegiado y en formación continua',
    description:
      'Colegiado como fisioterapeuta y en constante actualización para ofrecer un abordaje basado en la mejor evidencia disponible.',
  },
];

export function AboutCredentials() {
  return (
    <Section variant="beige" size="default">
      <SectionHeading
        number="02"
        eyebrow="Credenciales"
        title="¿Por qué puedo hablar de fisioterapia?"
      />
      <Text variant="body-lg" className="-mt-4 mb-10 max-w-2xl text-brand-muted">
        En temas de salud, la autoridad del autor es fundamental. Esta información te ayuda a
        valorar la fiabilidad de los contenidos que comparto.
      </Text>
      <div className="grid gap-6 md:grid-cols-3">
        {credentials.map((c, i) => (
          <AnimatedOnView key={c.title} type="fade-up" delay={((i % 3) * 100) as 0 | 100 | 200}>
            <article className="h-full rounded-card border border-brand-line bg-brand-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-primary/30 hover:shadow-card-hover">
              <IconBox
                icon={c.icon}
                title={c.title}
                description={c.description}
                titleAs="h3"
                layout="left"
              />
            </article>
          </AnimatedOnView>
        ))}
      </div>
    </Section>
  );
}

export default AboutCredentials;
