export interface NavSubItem {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavSubItem[];
  external?: boolean;
}

export const mainNavigation: NavItem[] = [
  { label: 'Inicio', href: '/' },
  { label: 'Blog', href: '/blog' },
  { label: 'Sobre mí', href: '/quienes-somos' },
];

export const legalNavigation: NavItem[] = [
  { label: 'Aviso Legal', href: '/aviso-legal' },
  { label: 'Términos y Condiciones', href: '/terminos-y-condiciones' },
  { label: 'Política de Privacidad', href: '/politica-de-privacidad' },
  { label: 'Declaración de Accesibilidad', href: '/declaracion-de-accesibilidad' },
  { label: 'Mapa del Sitio', href: '/sitemap.xml', external: true },
];
