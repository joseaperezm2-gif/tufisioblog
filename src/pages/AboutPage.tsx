import SEO from "@/components/common/SEO";
import { siteConfig } from "@/data/site";
// import AboutHero from "@/components/sections/about/AboutHero";
import AboutStory from "@/components/sections/about/AboutStory";
import AboutCredentials from "@/components/sections/about/AboutCredentials";
import AboutValues from "@/components/sections/about/AboutValues";
import AboutSkills from "@/components/sections/about/AboutSkills";

function AboutPage() {
  return (
    <>
      <SEO
        title="Sobre mí"
        description="Conoce a José Antonio Pérez Marco, fisioterapeuta colegiado. Contenido de fisioterapia basado en evidencia para ayudarte a entender tu cuerpo."
        breadcrumbs={[
          { name: "Inicio", url: siteConfig.url },
          { name: "Sobre mí", url: `${siteConfig.url}/quienes-somos` },
        ]}
      />
      {/* <AboutHero /> */}
      <AboutStory />
      <AboutCredentials />
      <AboutValues />
      <AboutSkills />
    </>
  );
}

export default AboutPage;
