import Section from "@/components/ui/Section";
import Text from "@/components/ui/Text";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedOnView } from "@/components/animations/AnimatedOnView";
// import sobreMiImg from '@/assets/images/about-sobre-mi.webp';
import sobreMiImg from "@/assets/images/about-portada.webp";

export function AboutStory() {
  return (
    <Section variant="default" size="default">
      <div className="grid gap-12 md:grid-cols-2 md:items-center">
        <AnimatedOnView type="fade-left">
          <div className="relative">
            <div className="aspect-[4/5] w-full overflow-hidden rounded-card border border-brand-line bg-brand-surface">
              <img
                src={sobreMiImg}
                alt="José Antonio Pérez Marco, fisioterapeuta"
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
                width={800}
                height={1000}
              />
            </div>
            <span
              className="pointer-events-none absolute -bottom-3 -left-3 -z-10 h-full w-full rounded-card bg-brand-primary/10"
              aria-hidden="true"
            />
          </div>
        </AnimatedOnView>
        <AnimatedOnView type="fade-right">
          <SectionHeading
            number="01"
            eyebrow="Mi historia"
            title="Deporte y fisioterapia, la mejor combinación"
            className="mb-6"
          />
          <div className="mt-6 space-y-4">
            <Text variant="body">
              Comencé con la carrera de Fisioterapia en la Universidad de
              Murcia, con la firme idea de ayudar a cualquier persona a mejorar
              su calidad de vida.
            </Text>
            <Text variant="body">
              Además soy Técnico superior en actividades físicas y deportivas,
              ya que el deporte desde pequeño forma parte de mi vida. Pero, ¿qué
              mejor combinación que deporte y fisioterapia? Todos sabemos que
              estas dos disciplinas deben ir de la mano para que una lesión sea
              tratada correctamente desde el principio.
            </Text>
            <Text variant="body">
              A través de este blog comparto contenido basado en evidencia para
              que puedas entender tu cuerpo, prevenir lesiones y tomar
              decisiones informadas sobre tu salud.
            </Text>
          </div>
        </AnimatedOnView>
      </div>
    </Section>
  );
}

export default AboutStory;
