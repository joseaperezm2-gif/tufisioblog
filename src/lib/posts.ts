import { marked } from 'marked';
import { parseFrontmatter } from './frontmatter';

export const BLOG_CATEGORIES = [
  'Cuello',
  'Espalda',
  'Hombro',
  'Muñeca y codo',
  'Cadera',
  'Rodilla',
  'Tobillo',
  'Aparatología',
  'Ejercicio terapéutico',
] as const;

export type BlogCategory = (typeof BLOG_CATEGORIES)[number];

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  updatedDate: string;
  publishAt?: string;
  category: BlogCategory;
  featured: boolean;
  teaser: boolean;
  readTime: number;
  author: string;
  authorTitle: string;
  tags: string[];
  body: string;
  headings: { id: string; text: string }[];
}

const modules = import.meta.glob<string>('/src/content/posts/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
});

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function injectHeadingIds(
  body: string,
): { body: string; headings: { id: string; text: string }[] } {
  const headings: { id: string; text: string }[] = [];
  let counter = 0;
  const used = new Set<string>();

  const newBody = body.replace(/<h2>(.*?)<\/h2>/gi, (_, rawText) => {
    const text = rawText.replace(/<[^>]+>/g, '').trim();
    let id = slugify(text);
    if (!id) {
      id = `seccion-${++counter}`;
    } else {
      while (used.has(id)) {
        id = `${id}-${++counter}`;
      }
    }
    used.add(id);
    headings.push({ id, text });
    return `<h2 id="${id}">${rawText}</h2>`;
  });

  return { body: newBody, headings };
}

function parsePost(raw: string): BlogPost {
  const { data, content } = parseFrontmatter<BlogPost>(raw);
  const htmlBody = marked.parse(content, { async: false }) as string;
  const { body, headings } = injectHeadingIds(htmlBody);

  return {
    slug: data.slug,
    title: data.title,
    excerpt: data.excerpt,
    image: data.image,
    date: data.date,
    updatedDate: data.updatedDate || data.date,
    publishAt: data.publishAt,
    category: data.category,
    featured: data.featured ?? false,
    teaser: data.teaser ?? false,
    readTime: data.readTime ?? 5,
    author: data.author,
    authorTitle: data.authorTitle,
    tags: data.tags ?? [],
    body,
    headings,
  } as BlogPost;
}

export function getAllPosts(): BlogPost[] {
  const posts = Object.values(modules).map((mod) => parsePost(mod));
  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return getAllPosts().find((post) => post.slug === slug);
}

export function getFeaturedPosts(limit?: number): BlogPost[] {
  const posts = getAllPosts().filter((post) => post.featured);
  return limit ? posts.slice(0, limit) : posts;
}

export function getPostsByCategory(category: BlogCategory): BlogPost[] {
  return getAllPosts().filter((post) => post.category === category);
}

export function getAllCategories(): BlogCategory[] {
  return [...BLOG_CATEGORIES];
}

export function searchPosts(query: string): BlogPost[] {
  const normalized = query.toLowerCase().trim();
  if (!normalized) return getAllPosts();

  return getAllPosts().filter(
    (post) =>
      post.title.toLowerCase().includes(normalized) ||
      post.excerpt.toLowerCase().includes(normalized) ||
      post.category.toLowerCase().includes(normalized) ||
      post.tags.some((tag) => tag.toLowerCase().includes(normalized)),
  );
}

export function getRelatedPosts(
  currentSlug: string,
  category: BlogCategory,
  limit = 3,
): BlogPost[] {
  const posts = getAllPosts().filter((post) => post.slug !== currentSlug);
  const sameCategory = posts.filter((post) => post.category === category);
  const otherPosts = posts.filter((post) => post.category !== category);

  return [...sameCategory, ...otherPosts].slice(0, limit);
}
