import Section from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import ProgressBar from '@/components/ui/ProgressBar';

const skills = [
  { value: 95, label: 'Terapia manual' },
  { value: 90, label: 'Ejercicio terapéutico' },
  { value: 88, label: 'Educación al dolor' },
  { value: 85, label: 'Readaptación deportiva' },
];

export function AboutSkills() {
  return (
    <Section variant="default" size="default">
      <SectionHeading number="03" eyebrow="Formación y habilidades" title="Mi formación" />
      <div className="grid gap-x-12 gap-y-8 md:grid-cols-2">
        {skills.map((s) => (
          <ProgressBar key={s.label} value={s.value} label={s.label} />
        ))}
      </div>
    </Section>
  );
}

export default AboutSkills;
