import { siteConfig } from '@/data/site';

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/favicon-192x192.webp`,
    contactPoint: {
      '@type': 'ContactPoint',
      email: siteConfig.contact.email,
      contactType: 'customer service',
      areaServed: 'ES',
      availableLanguage: 'Spanish',
    },
    sameAs: siteConfig.social.map((s) => s.href),
  };
}

export function buildWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.name,
    url: siteConfig.url,
    inLanguage: 'es-ES',
    publisher: {
      '@type': 'Person',
      name: 'José Antonio Pérez Marco',
      url: `${siteConfig.url}/quienes-somos`,
    },
  };
}

export function buildPersonSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${siteConfig.url}/#person`,
    name: 'José Antonio Pérez Marco',
    jobTitle: 'Fisioterapeuta colegiado',
    description: 'Fisioterapeuta y autor de TuFisioBlog. Comparte contenido sobre fisioterapia basada en evidencia.',
    url: `${siteConfig.url}/quienes-somos`,
    image: `${siteConfig.url}/og-image.jpg`,
    sameAs: siteConfig.social.map((s) => s.href),
  };
}

export function buildBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
