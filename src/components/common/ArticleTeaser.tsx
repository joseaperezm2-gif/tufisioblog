import { Heading } from '@/components/ui/Heading';
import TeaserCover from '@/components/common/TeaserCover';
import Section from '@/components/ui/Section';
import type { BlogPost } from '@/lib/posts';

interface ArticleTeaserProps {
  post: BlogPost;
}

export function ArticleTeaser({ post }: ArticleTeaserProps) {
  return (
    <Section variant="default" size="default">
      <div className="mx-auto max-w-4xl text-center">
        <Heading as="h1" size="4xl">
          {post.title}
        </Heading>
        <TeaserCover
          post={post}
          className="mt-8 aspect-video rounded-card border border-brand-line shadow-card"
        />
      </div>
    </Section>
  );
}

export default ArticleTeaser;
