/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly DEV: boolean;
  readonly PROD: boolean;
  readonly MODE: string;

  // Google Analytics
  readonly VITE_GA_MEASUREMENT_ID?: string;

  // Formspree Contact Form
  readonly VITE_FORMSPREE_FORM_ID?: string;

  // Contentful CMS
  readonly VITE_CONTENTFUL_SPACE_ID?: string;
  readonly VITE_CONTENTFUL_ACCESS_TOKEN?: string;
  readonly VITE_USE_CMS?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
