import {
  FaFacebookF,
  FaInstagram,
  FaTiktok,
  FaEnvelope,
  FaMapMarkerAlt,
} from 'react-icons/fa';

export interface SocialLink {
  name: string;
  href: string;
  icon: typeof FaFacebookF;
  hoverColor: string;
}

export interface ContactChannel {
  type: 'email' | 'address' | 'phone';
  label: string;
  value: string;
  href: string | null;
  icon: typeof FaEnvelope;
}

const env = import.meta.env;

export const siteConfig = {
  url: env.VITE_SITE_URL || 'https://tufisioblog.com',
  name: env.VITE_SITE_NAME || 'TuFisioBlog',
  lang: env.VITE_SITE_LANG || 'es',
  description:
    env.VITE_SITE_DESCRIPTION ||
    'Blog educativo de fisioterapia basada en evidencia. Artículos prácticos sobre salud, ejercicio terapéutico, lesiones y recuperación.',

  contact: {
    email: env.VITE_CONTACT_EMAIL || 'joseaperezm2@gmail.com',
    address: 'Murcia, España',
  },

  legal: {
    address: env.VITE_LEGAL_ADDRESS || 'C/Licenciado Cascales Nº2AC, Fortuna – Murcia 30620',
    nif: env.VITE_LEGAL_NIF || '77840177N',
    email: env.VITE_CONTACT_EMAIL || 'joseaperezm2@gmail.com',
  },

  social: [
    {
      name: 'Facebook',
      href: env.VITE_SOCIAL_FACEBOOK || 'https://www.facebook.com/FisioterapiaJPerez',
      icon: FaFacebookF,
      hoverColor: 'hover:bg-accent-facebook',
    },
    {
      name: 'Instagram',
      href: env.VITE_SOCIAL_INSTAGRAM || 'https://www.instagram.com/jperezfisioterapia/',
      icon: FaInstagram,
      hoverColor: 'hover:bg-gradient-to-br hover:from-purple-500 hover:to-pink-500',
    },
    {
      name: 'TikTok',
      href: env.VITE_SOCIAL_TIKTOK || 'https://www.tiktok.com/@fisioterapiajperez',
      icon: FaTiktok,
      hoverColor: 'hover:bg-black',
    },
  ] satisfies SocialLink[],

  contactChannels: [
    {
      type: 'email' as const,
      label: 'Email',
      value: env.VITE_CONTACT_EMAIL || 'joseaperezm2@gmail.com',
      href: `mailto:${env.VITE_CONTACT_EMAIL || 'joseaperezm2@gmail.com'}`,
      icon: FaEnvelope,
    },
    {
      type: 'address' as const,
      label: 'Ubicación',
      value: 'Murcia, España',
      href: null,
      icon: FaMapMarkerAlt,
    },
  ] satisfies ContactChannel[],
};

export default siteConfig;
