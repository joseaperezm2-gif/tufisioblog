import Section from "@/components/ui/Section";
import Text from "@/components/ui/Text";
import Heading from "@/components/ui/Heading";
import aboutPortada from "@/assets/images/about-portada.webp";

interface AboutHeroProps {
  breadcrumb?: string;
}

export function AboutHero({
  breadcrumb = "Inicio / Quiénes Somos",
}: AboutHeroProps) {
  return (
    <Section
      variant="default"
      size="lg"
      withOverlay
      backgroundImage={aboutPortada}
      className="min-h-[50vh] text-white"
      breadcrumb={breadcrumb}
    >
      <Text variant="eyebrow" className="text-white">
        SOBRE MÍ
      </Text>
      <Heading as="h1" size="4xl" className="mt-2 text-white">
        José Antonio Pérez Marco
      </Heading>
      <Text variant="body-lg" className="mt-4 max-w-2xl text-white/90">
        Fisioterapeuta colegiado y técnico superior en actividades físicas y
        deportivas. Comparto contenido de fisioterapia basado en evidencia para
        ayudarte a entender tu cuerpo y recuperar tu bienestar.
      </Text>
    </Section>
  );
}

export default AboutHero;
