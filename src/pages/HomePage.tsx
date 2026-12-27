import SEO from '@/components/common/SEO';
import HomeHero from '@/components/sections/home/HomeHero';
import FeaturedPosts from '@/components/sections/home/FeaturedPosts';
import CategoryTeaser from '@/components/sections/home/CategoryTeaser';
import RecentPosts from '@/components/sections/home/RecentPosts';
import AuthorTeaser from '@/components/sections/home/AuthorTeaser';
import NewsletterBox from '@/components/ui/NewsletterBox';
import Section from '@/components/ui/Section';
import { siteConfig } from '@/data/site';

function HomePage() {
  return (
    <>
      <SEO
        title="Blog de fisioterapia basada en evidencia"
        description="Artículos prácticos sobre fisioterapia, ejercicio terapéutico y salud. Aprende a entender tu cuerpo y superar el dolor con contenido basado en evidencia científica."
        breadcrumbs={[{ name: 'Inicio', url: siteConfig.url }]}
      />
      <HomeHero />
      <FeaturedPosts />
      <CategoryTeaser />
      <Section variant="default" size="default" className="py-12">
        <div className="max-w-3xl mx-auto">
          <NewsletterBox />
        </div>
      </Section>
      <RecentPosts />
      <AuthorTeaser />
    </>
  );
}

export default HomePage;
