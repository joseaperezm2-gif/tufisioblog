import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import TeaserCover from '@/components/common/TeaserCover';
import { Image } from '@/components/ui/Image';
import { Heading } from '@/components/ui/Heading';
import { Text } from '@/components/ui/Text';
import { ROUTES } from '@/config/routes';
import { formatDate } from '@/utils/formatDate';
import { cn } from '@/utils/classNames';
import type { BlogPost } from '@/lib/posts';

interface PostCardProps {
  post: BlogPost;
  className?: string;
}

export function PostCard({ post, className }: PostCardProps) {
  const href = ROUTES.blogPost(post.slug);

  return (
    <article
      className={cn(
        'group flex h-full flex-col overflow-hidden rounded-card border border-brand-line bg-brand-card shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-primary/30 hover:shadow-card-hover',
        className,
      )}
    >
      <Link
        to={href}
        aria-label={`Leer artículo: ${post.title}`}
        className="flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary"
      >
        <div className="relative overflow-hidden">
          {post.teaser ? (
            <TeaserCover post={post} imageAlt="" className="h-52 w-full" />
          ) : (
            <>
              <Image
                src={post.image}
                alt=""
                aspectRatio="video"
                className="h-52 w-full transition-transform duration-500 ease-in-out group-hover:scale-105"
                wrapperClassName="rounded-none"
              />
              <span className="absolute bottom-3 left-3 rounded-pill bg-brand-primary px-3 py-1 text-xs font-semibold text-brand-on-primary shadow-soft">
                {post.category}
              </span>
            </>
          )}
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-3 p-6 text-left md:p-7">
          <Heading
            as="h3"
            size="md"
            className="line-clamp-2 transition-colors duration-200 group-hover:text-brand-primary"
          >
            {post.title}
          </Heading>
          {!post.teaser && (
            <Text variant="body" className="line-clamp-3 text-brand-muted">
              {post.excerpt}
            </Text>
          )}
          <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-brand-line pt-4 text-sm text-brand-muted">
            {!post.teaser && (
              <div className="flex items-center gap-2">
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                <span aria-hidden="true">·</span>
                <span>{post.readTime} min</span>
              </div>
            )}
            <span
              className={cn(
                'inline-flex items-center gap-1.5 font-semibold text-brand-primary transition-transform duration-200 group-hover:translate-x-1',
                post.teaser && 'ml-auto',
              )}
            >
              {post.teaser ? 'Ver avance' : 'Leer'}
              <FaArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}

export default PostCard;
