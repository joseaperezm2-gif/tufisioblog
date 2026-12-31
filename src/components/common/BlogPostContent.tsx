import ArticleHero from '@/components/common/ArticleHero';
import AuthorBox from '@/components/ui/AuthorBox';
import Button from '@/components/ui/Button';
import Heading from '@/components/ui/Heading';
import NewsletterBox from '@/components/ui/NewsletterBox';
import PostCard from '@/components/ui/PostCard';
import ReadingProgress from '@/components/ui/ReadingProgress';
import Section from '@/components/ui/Section';
import Text from '@/components/ui/Text';
import { ROUTES } from '@/config/routes';
import { getRelatedPosts, type BlogPost } from '@/lib/posts';
import { sanitizeHtml } from '@/utils/sanitizeHtml';

interface BlogPostContentProps {
  post: BlogPost;
  bodyHtml: string;
  headings: BlogPost['headings'];
}

function ArticleTOC({ headings }: { headings: BlogPost['headings'] }) {
  if (headings.length === 0) return null;

  return (
    <nav
      aria-label="Índice del artículo"
      className="rounded-card border border-brand-line bg-brand-card p-6 shadow-soft"
    >
      <Heading as="h2" size="sm">
        En este artículo
      </Heading>
      <ol className="mt-4 space-y-2">
        {headings.map((heading) => (
          <li key={heading.id}>
            <a
              href={`#${heading.id}`}
              className="block text-sm font-medium text-brand-muted transition-colors hover:text-brand-primary"
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

function TagChips({ tags }: { tags: string[] }) {
  if (tags.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-sm font-semibold text-brand-dark">Etiquetas:</span>
      {tags.map((tag) => (
        <a
          key={tag}
          href={`${ROUTES.blog}?q=${encodeURIComponent(tag)}`}
          className="rounded-pill border border-brand-line bg-brand-surface px-3 py-1 text-xs font-semibold text-brand-muted transition-colors hover:border-brand-primary hover:text-brand-primary"
        >
          {tag}
        </a>
      ))}
    </div>
  );
}

export default function BlogPostContent({
  post,
  bodyHtml,
  headings,
}: BlogPostContentProps) {
  const relatedPosts = getRelatedPosts(post.slug, post.category);

  return (
    <>
      <ReadingProgress />
      <ArticleHero post={post} />

      <Section variant="default" size="default">
        <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
          <div>
            <div
              className="markdown-body max-w-none"
              dangerouslySetInnerHTML={{ __html: sanitizeHtml(bodyHtml) }}
            />

            <div className="mt-10">
              <TagChips tags={post.tags} />
            </div>

            <div className="mt-10">
              <AuthorBox name={post.author} title={post.authorTitle} />
            </div>
          </div>

          <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
            <ArticleTOC headings={headings} />
            <NewsletterBox />
          </aside>
        </div>
      </Section>

      {relatedPosts.length > 0 && (
        <Section variant="muted" size="default">
          <div className="mb-10 text-center">
            <Text variant="eyebrow">Sigue leyendo</Text>
            <Heading as="h2" size="2xl" className="mt-3">
              Otros artículos
            </Heading>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {relatedPosts.map((related) => (
              <PostCard key={related.slug} post={related} />
            ))}
          </div>
        </Section>
      )}

      <Section variant="primary" size="sm">
        <div className="mx-auto max-w-2xl text-center">
          <Heading as="h2" size="lg" className="text-brand-on-primary">
            ¿Te ha gustado este artículo?
          </Heading>
          <Text variant="inverse" className="mt-2">
            Explora más contenido sobre fisioterapia y salud en nuestro blog.
          </Text>
          <div className="mt-6">
            <Button as="link" to={ROUTES.blog} variant="white" size="md">
              Ver más artículos
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
