import { Link } from 'react-router-dom';
import { FaArrowLeft, FaCalendarAlt, FaClock, FaUserMd } from 'react-icons/fa';
import { Heading } from '@/components/ui/Heading';
import { Text } from '@/components/ui/Text';
import { ShareButton } from '@/components/ui/ShareButton';
import { ROUTES } from '@/config/routes';
import { formatDate } from '@/utils/formatDate';
import type { BlogPost } from '@/lib/posts';

interface ArticleHeroProps {
  post: BlogPost;
}

function initials(name: string) {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export function ArticleHero({ post }: ArticleHeroProps) {
  return (
    <section className="relative overflow-hidden bg-brand-cream pb-8 pt-10 md:pb-12 md:pt-16">
      <div
        className="absolute inset-0 opacity-40"
        style={{ backgroundImage: 'var(--gradient-hero)' }}
        aria-hidden="true"
      />
      <div className="container relative">
        <Link
          to={ROUTES.blog}
          className="inline-flex items-center gap-2 text-sm font-semibold text-brand-muted transition-colors hover:text-brand-primary"
        >
          <FaArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Volver al blog
        </Link>

        <div className="mx-auto mt-6 max-w-3xl text-center">
          <Link
            to={`${ROUTES.blog}?categoria=${encodeURIComponent(post.category)}`}
            className="inline-flex items-center gap-2 rounded-pill bg-brand-primary/10 px-4 py-1.5 text-sm font-semibold text-brand-primary transition-colors hover:bg-brand-primary/20"
          >
            {post.category}
          </Link>

          <Heading as="h1" size="4xl" className="mt-5">
            {post.title}
          </Heading>

          {post.excerpt && (
            <Text variant="body-lg" className="mx-auto mt-4 max-w-2xl text-brand-muted">
              {post.excerpt}
            </Text>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm text-brand-muted">
            <span className="flex items-center gap-2">
              <span
                className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-brand-primary to-brand-primary-strong font-heading text-xs font-bold text-white shadow-soft"
                aria-hidden="true"
              >
                {initials(post.author)}
              </span>
              <span className="text-left">
                <span className="block font-semibold text-brand-dark">{post.author}</span>
                <span className="block text-xs">{post.authorTitle}</span>
              </span>
            </span>
            <span className="hidden h-4 w-px bg-brand-line md:block" aria-hidden="true" />
            <span className="flex items-center gap-1.5">
              <FaCalendarAlt className="h-3.5 w-3.5" aria-hidden="true" />
              <time dateTime={post.date}>{formatDate(post.date)}</time>
            </span>
            <span className="hidden h-4 w-px bg-brand-line md:block" aria-hidden="true" />
            <span className="flex items-center gap-1.5">
              <FaClock className="h-3.5 w-3.5" aria-hidden="true" />
              {post.readTime} min de lectura
            </span>
          </div>

          <div className="mt-6">
            <ShareButton title={post.title} />
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-4xl">
          <div className="relative">
            <div className="aspect-video overflow-hidden rounded-card border border-brand-line bg-brand-surface shadow-card">
              {post.image ? (
                <img
                  src={post.image}
                  alt={`Imagen destacada del artículo: ${post.title}`}
                  className="h-full w-full object-cover"
                  width={1200}
                  height={675}
                />
              ) : (
                <div className="flex h-full items-center justify-center text-brand-muted">
                  <FaUserMd className="h-16 w-16 opacity-20" aria-hidden="true" />
                </div>
              )}
            </div>
            <span
              className="pointer-events-none absolute -bottom-3 -right-3 -z-10 h-full w-full rounded-card bg-brand-primary/10"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default ArticleHero;
