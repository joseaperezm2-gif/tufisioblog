import { Button } from '@/components/ui/Button';
import { PostCard } from '@/components/ui/PostCard';
import { AnimatedOnView } from '@/components/animations/AnimatedOnView';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { getAllPosts } from '@/lib/posts';
import { ROUTES } from '@/config/routes';
import Section from '@/components/ui/Section';

export function RecentPosts() {
  const posts = getAllPosts().slice(0, 6);

  if (posts.length === 0) return null;

  return (
    <Section variant="default" size="default" aria-labelledby="recent-heading">
      <AnimatedOnView type="fade-up">
        <SectionHeading
          number="03"
          eyebrow="Últimas publicaciones"
          title="Todo el contenido del blog"
          id="recent-heading"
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
      <AnimatedOnView type="fade-up" delay={200} className="mt-12 flex justify-center">
        <Button
          as="link"
          to={ROUTES.blog}
          variant="primary"
          size="md"
          withArrow
          aria-label="Ver todos los artículos"
        >
          Ver todos los artículos
        </Button>
      </AnimatedOnView>
    </Section>
  );
}

export default RecentPosts;
