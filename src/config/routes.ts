export const ROUTES = {
  home: '/',
  about: '/quienes-somos',
  blog: '/blog',
  blogPost: (slug: string) => `/blog/${slug}`,
} as const;
