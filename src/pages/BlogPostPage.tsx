import { useParams, Navigate } from 'react-router-dom';
import SEO from '@/components/common/SEO';
import ArticleHero from '@/components/common/ArticleHero';
import Section from '@/components/ui/Section';
import Heading from '@/components/ui/Heading';
import Text from '@/components/ui/Text';
import Button from '@/components/ui/Button';
import AuthorBox from '@/components/ui/AuthorBox';
import NewsletterBox from '@/components/ui/NewsletterBox';
import ReadingProgress from '@/components/ui/ReadingProgress';
import PostCard from '@/components/ui/PostCard';
import { siteConfig } from '@/data/site';
import { getPostBySlug, getRelatedPosts } from '@/lib/posts';
import { ROUTES } from '@/config/routes';
import { sanitizeHtml } from '@/utils/sanitizeHtml';

function ArticleTOC({ headings }: { headings: { id: string; text: string }[] }) {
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
        {headings.map((h) => (
          <li key={h.id}>
            <a
              href={`#${h.id}`}
              className="block text-sm font-medium text-brand-muted transition-colors hover:text-brand-primary"
            >
              {h.text}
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

function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getPostBySlug(slug) : undefined;
  const relatedPosts = post ? getRelatedPosts(post.slug, post.category) : [];

  if (!post) {
    return <Navigate to={ROUTES.blog} replace />;
  }

  return (
    <>
      <SEO
        title={post.title}
        description={post.excerpt}
        image={post.image}
        type="article"
        breadcrumbs={[
          { name: 'Inicio', url: siteConfig.url },
          { name: 'Blog', url: `${siteConfig.url}/blog` },
          { name: post.title, url: `${siteConfig.url}${ROUTES.blogPost(post.slug)}` },
        ]}
        publishedDate={post.date}
        modifiedDate={post.updatedDate}
        author={post.author}
        section={post.category}
        tags={post.tags}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: post.title,
          description: post.excerpt,
          image: `${siteConfig.url}${post.image}`,
          datePublished: post.date,
          dateModified: post.updatedDate,
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': `${siteConfig.url}${ROUTES.blogPost(post.slug)}`,
          },
          author: {
            '@type': 'Person',
            name: post.author,
            jobTitle: post.authorTitle,
            url: `${siteConfig.url}${ROUTES.about}`,
          },
          publisher: {
            '@type': 'Organization',
            name: siteConfig.name,
            logo: {
              '@type': 'ImageObject',
              url: `${siteConfig.url}/favicon-192x192.webp`,
            },
          },
          keywords: post.tags.join(', '),
        }}
      />

      <ReadingProgress />
      <ArticleHero post={post} />

      <Section variant="default" size="default">
        <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
          <div>
            <div
              className="markdown-body max-w-none"
              dangerouslySetInnerHTML={{ __html: sanitizeHtml(post.body) }}
            />

            <div className="mt-10">
              <TagChips tags={post.tags} />
            </div>

            <div className="mt-10">
              <AuthorBox name={post.author} title={post.authorTitle} />
            </div>
          </div>

          <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
            <ArticleTOC headings={post.headings} />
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
            <Button
              as="link"
              to={ROUTES.blog}
              variant="white"
              size="md"
            >
              Ver más artículos
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}

export default BlogPostPage;
