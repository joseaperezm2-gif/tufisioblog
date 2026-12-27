import Section from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import IconBox from '@/components/ui/IconBox';
import { AnimatedOnView } from '@/components/animations/AnimatedOnView';
import { FaUserMd, FaUserFriends, FaFlag } from 'react-icons/fa';

const values = [
  {
    icon: <FaUserMd className="h-8 w-8" aria-hidden="true" />,
    title: 'Profesionalidad',
    description: 'Formación continua y evidencia científica aplicada a cada paciente.',
  },
  {
    icon: <FaUserFriends className="h-8 w-8" aria-hidden="true" />,
    title: 'Cercanía',
    description: 'Trato humano, escucha activa y acompañamiento durante todo el proceso.',
  },
  {
    icon: <FaFlag className="h-8 w-8" aria-hidden="true" />,
    title: 'Compromiso',
    description: 'Tu objetivo de recuperación es mi objetivo. Sin atajos.',
  },
];

export function AboutValues() {
  return (
    <Section variant="default" size="default">
      <SectionHeading number="04" eyebrow="Mis valores" title="Lo que me mueve" />
      <div className="grid gap-6 md:grid-cols-3">
        {values.map((v, i) => (
          <AnimatedOnView key={v.title} type="fade-up" delay={((i % 3) * 100) as 0 | 100 | 200}>
            <article className="h-full rounded-card border border-brand-line bg-brand-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-primary/30 hover:shadow-card-hover">
              <IconBox
                icon={v.icon}
                title={v.title}
                description={v.description}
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

export default AboutValues;
