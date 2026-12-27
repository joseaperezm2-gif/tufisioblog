import { Helmet } from 'react-helmet-async';
import { siteConfig } from '@/data/site';
import { defaultSEO } from '@/config/seo';
import {
  buildOrganizationSchema,
  buildWebSiteSchema,
  buildPersonSchema,
  buildBreadcrumbSchema,
} from '@/utils/seo';
import { useLocation } from 'react-router-dom';

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  type?: 'website' | 'article';
  noindex?: boolean;
  breadcrumbs?: { name: string; url: string }[];
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
  publishedDate?: string;
  modifiedDate?: string;
  author?: string;
  section?: string;
  tags?: string[];
}

export function SEO({
  title,
  description = defaultSEO.description,
  image = defaultSEO.image,
  type = 'website',
  noindex = false,
  breadcrumbs,
  jsonLd,
  publishedDate,
  modifiedDate,
  author,
  section,
  tags,
}: SEOProps) {
  const { pathname } = useLocation();
  const url = `${siteConfig.url}${pathname}`;
  const fullTitle = title ? defaultSEO.titleTemplate.replace('%s', title) : defaultSEO.title;

  const schemas: Record<string, unknown>[] = [
    buildOrganizationSchema() as Record<string, unknown>,
    buildWebSiteSchema() as Record<string, unknown>,
    buildPersonSchema() as Record<string, unknown>,
  ];
  if (breadcrumbs && breadcrumbs.length) {
    schemas.push(buildBreadcrumbSchema(breadcrumbs) as Record<string, unknown>);
  }
  if (jsonLd) {
    if (Array.isArray(jsonLd)) {
      schemas.push(...jsonLd);
    } else {
      schemas.push(jsonLd);
    }
  }

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={`${noindex ? 'noindex,nofollow' : 'index,follow'}, max-snippet:-1, max-image-preview:large`} />
      <link rel="canonical" href={url} />

      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={`${siteConfig.url}${image}`} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:locale" content={defaultSEO.locale} />
      <meta property="og:site_name" content={siteConfig.name} />
      {type === 'article' && publishedDate && (
        <meta property="article:published_time" content={publishedDate} />
      )}
      {type === 'article' && modifiedDate && (
        <meta property="article:modified_time" content={modifiedDate} />
      )}
      {type === 'article' && author && (
        <meta property="article:author" content={author} />
      )}
      {type === 'article' && section && (
        <meta property="article:section" content={section} />
      )}
      {type === 'article' && tags?.map((tag) => (
        <meta key={tag} property="article:tag" content={tag} />
      ))}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={`${siteConfig.url}${image}`} />

      {schemas.map((schema, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
}

export default SEO;
