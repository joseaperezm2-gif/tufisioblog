import type { BlogPost } from '@/lib/posts';
import { formatDate, formatPublicationDate } from '@/utils/formatDate';
import { cn } from '@/utils/classNames';

interface TeaserCoverProps {
  post: BlogPost;
  className?: string;
  imageAlt?: string;
}

export default function TeaserCover({
  post,
  className,
  imageAlt = `Portada del artículo: ${post.title}`,
}: TeaserCoverProps) {
  const publicationDate = post.publishAt
    ? formatPublicationDate(post.publishAt)
    : formatDate(post.date);

  return (
    <div className={cn('relative isolate overflow-hidden bg-brand-surface', className)}>
      <img
        src={post.image}
        alt={imageAlt}
        className="h-full w-full scale-110 object-cover blur-sm"
        width={1200}
        height={675}
      />
      <div className="absolute inset-0 bg-brand-dark/20" aria-hidden="true" />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-4 text-center">
        <p className="rounded-pill bg-brand-card/95 px-5 py-2 font-heading text-xl font-bold text-brand-accent-dark shadow-card sm:text-2xl">
          Próximamente
        </p>
        <time
          dateTime={post.publishAt || post.date}
          className="rounded-pill bg-brand-card/95 px-4 py-1.5 text-sm font-semibold text-brand-accent-dark shadow-soft sm:text-base"
        >
          {publicationDate}
        </time>
      </div>
    </div>
  );
}
