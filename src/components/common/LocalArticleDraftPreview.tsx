import { marked } from 'marked';
import BlogPostContent from '@/components/common/BlogPostContent';
import SEO from '@/components/common/SEO';
import Section from '@/components/ui/Section';
import type { BlogPost } from '@/lib/posts';
import { injectHeadingIds } from '@/lib/posts';
import { parseFrontmatter } from '@/lib/frontmatter';
import draftMarkdown from '@/content/drafts/pistola-de-masaje-para-que-sirve.md?raw';

interface DraftMetadata {
  excerpt: string;
  readTime: number;
}

interface LocalArticleDraftPreviewProps {
  post: BlogPost;
}

const { data, content } = parseFrontmatter<DraftMetadata>(draftMarkdown);
const { body, headings } = injectHeadingIds(marked.parse(content, { async: false }) as string);

export default function LocalArticleDraftPreview({
  post,
}: LocalArticleDraftPreviewProps) {
  const previewPost = {
    ...post,
    excerpt: data.excerpt,
    readTime: data.readTime,
    teaser: false,
  };

  return (
    <>
      <SEO
        title={post.title}
        description={data.excerpt}
        image={post.image}
        type="article"
        noindex
      />
      <Section variant="primary" size="sm">
        <p className="text-center font-semibold">
          Vista previa local: este borrador completo no está publicado.
        </p>
      </Section>
      <BlogPostContent post={previewPost} bodyHtml={body} headings={headings} />
    </>
  );
}
