import { Button } from '@/components/ui/Button';
import { PostCard } from '@/components/ui/PostCard';
import { AnimatedOnView } from '@/components/animations/AnimatedOnView';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { getFeaturedPosts } from '@/lib/posts';
import { ROUTES } from '@/config/routes';
import Section from '@/components/ui/Section';

export function FeaturedPosts() {
  const posts = getFeaturedPosts(3);

  if (posts.length === 0) return null;

  return (
    <Section variant="default" size="default" aria-labelledby="featured-heading">
      <AnimatedOnView type="fade-up">
        <SectionHeading
          number="01"
          eyebrow="Destacados"
          title="Artículos más leídos"
          id="featured-heading"
          action={
            <Button
              as="link"
              to={ROUTES.blog}
              variant="outline"
              size="sm"
              withArrow
              aria-label="Ver todos los artículos"
            >
              Ver todos
            </Button>
          }
        />
      </AnimatedOnView>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post, index) => (
          <AnimatedOnView
            key={post.slug}
            type="fade-up"
            delay={((index % 3) * 100) as 0 | 100 | 200}
          >
            <PostCard post={post} />
          </AnimatedOnView>
        ))}
      </div>
    </Section>
  );
}

export default FeaturedPosts;
