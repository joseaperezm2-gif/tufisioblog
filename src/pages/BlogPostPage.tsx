import { lazy, Suspense } from 'react';
import { useLocation, useParams, Navigate } from 'react-router-dom';
import BlogPostContent from '@/components/common/BlogPostContent';
import SEO from '@/components/common/SEO';
import ArticleTeaser from '@/components/common/ArticleTeaser';
import { siteConfig } from '@/data/site';
import { getPostBySlug } from '@/lib/posts';
import { ROUTES } from '@/config/routes';

const LocalArticleDraftPreview = import.meta.env.DEV
  ? lazy(() => import('@/components/common/LocalArticleDraftPreview'))
  : null;

function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const { search } = useLocation();
  const post = slug ? getPostBySlug(slug) : undefined;

  if (!post) {
    return <Navigate to={ROUTES.blog} replace />;
  }

  const showDraftPreview =
    import.meta.env.DEV &&
    post.teaser &&
    new URLSearchParams(search).get('preview') === 'full';

  if (showDraftPreview && LocalArticleDraftPreview) {
    return (
      <Suspense
        fallback={
          <p role="status" className="container py-16 text-center text-brand-muted">
            Cargando la vista previa del artículo…
          </p>
        }
      >
        <LocalArticleDraftPreview post={post} />
      </Suspense>
    );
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

      {post.teaser ? (
        <ArticleTeaser post={post} />
      ) : (
        <BlogPostContent post={post} bodyHtml={post.body} headings={post.headings} />
      )}
    </>
  );
}

export default BlogPostPage;
