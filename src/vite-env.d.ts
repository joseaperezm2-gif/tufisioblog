/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SITE_URL: string;
  readonly VITE_SITE_NAME: string;
  readonly VITE_SITE_LANG: string;
  readonly VITE_SITE_DESCRIPTION: string;
  readonly VITE_CONTACT_EMAIL: string;
  readonly VITE_LEGAL_ADDRESS: string;
  readonly VITE_LEGAL_NIF: string;
  readonly VITE_SOCIAL_FACEBOOK: string;
  readonly VITE_SOCIAL_INSTAGRAM: string;
  readonly VITE_SOCIAL_TIKTOK: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
