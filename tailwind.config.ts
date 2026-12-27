import type { Config } from 'tailwindcss';

/**
 * Los colores referencian variables CSS (globals.css) para soportar
 * tema claro/oscuro y facilitar el cambio de paleta: solo se editan
 * los tokens en globals.css, nunca aquí ni en los componentes.
 */
const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '1.5rem',
        lg: '2rem',
      },
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1200px',
        '2xl': '1300px',
      },
    },
    extend: {
      colors: {
        brand: {
          DEFAULT: 'rgb(var(--color-primary) / <alpha-value>)',
          primary: 'rgb(var(--color-primary) / <alpha-value>)',
          'primary-dark': 'rgb(var(--color-primary-strong) / <alpha-value>)',
          'primary-light': 'rgb(var(--color-primary) / <alpha-value>)',
          dark: 'rgb(var(--color-ink) / <alpha-value>)',
          cream: 'rgb(var(--color-bg) / <alpha-value>)',
          'cream-light': 'rgb(var(--color-bg) / <alpha-value>)',
          beige: 'rgb(var(--color-surface) / <alpha-value>)',
          card: 'rgb(var(--color-card) / <alpha-value>)',
          line: 'rgb(var(--color-line) / <alpha-value>)',
          'line-strong': 'rgb(var(--color-line-strong) / <alpha-value>)',
          accent: 'rgb(var(--color-accent) / <alpha-value>)',
          'accent-dark': 'rgb(var(--color-accent-strong) / <alpha-value>)',
          'on-primary': 'rgb(var(--color-on-primary) / <alpha-value>)',
          'footer-bg': 'rgb(var(--color-footer-bg) / <alpha-value>)',
          'footer-ink': 'rgb(var(--color-footer-ink) / <alpha-value>)',
        },
        neutral: {
          0: 'rgb(var(--color-card) / <alpha-value>)',
          50: 'rgb(var(--color-surface) / <alpha-value>)',
          100: 'rgb(var(--color-surface) / <alpha-value>)',
          150: 'rgb(var(--color-line) / <alpha-value>)',
          200: 'rgb(var(--color-line-strong) / <alpha-value>)',
          300: 'rgb(var(--color-muted) / <alpha-value>)',
          400: 'rgb(var(--color-muted) / <alpha-value>)',
          500: 'rgb(var(--color-muted) / <alpha-value>)',
          600: 'rgb(var(--color-muted) / <alpha-value>)',
          700: 'rgb(var(--color-ink) / <alpha-value>)',
          800: 'rgb(var(--color-ink) / <alpha-value>)',
          900: 'rgb(var(--color-ink) / <alpha-value>)',
          950: 'rgb(var(--color-ink) / <alpha-value>)',
        },
      },
      fontFamily: {
        sans: ['"Public Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['Sora', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', '"SFMono-Regular"', 'monospace'],
      },
      fontSize: {
        'heading-xs': ['0.875rem', { lineHeight: '1.25em', fontWeight: '600', letterSpacing: '-0.01em' }],
        'heading-sm': ['clamp(1rem, 2vw, 1.15rem)', { lineHeight: '1.3em', fontWeight: '600', letterSpacing: '-0.015em' }],
        'heading-md': ['clamp(1.25rem, 3vw, 1.5rem)', { lineHeight: '1.25em', fontWeight: '700', letterSpacing: '-0.02em' }],
        'heading-lg': ['clamp(1.75rem, 4vw, 2.25rem)', { lineHeight: '1.2em', fontWeight: '700', letterSpacing: '-0.025em' }],
        'heading-xl': ['clamp(2rem, 5vw, 2.75rem)', { lineHeight: '1.15em', fontWeight: '700', letterSpacing: '-0.03em' }],
        'heading-2xl': ['clamp(2.5rem, 6vw, 3.5rem)', { lineHeight: '1.1em', fontWeight: '700', letterSpacing: '-0.03em' }],
        'heading-3xl': ['clamp(2.75rem, 7vw, 3.8rem)', { lineHeight: '1.1em', fontWeight: '700', letterSpacing: '-0.035em' }],
        'heading-4xl': ['clamp(2.9rem, 8vw, 4.5rem)', { lineHeight: '1.05em', fontWeight: '700', letterSpacing: '-0.04em' }],
        'eyebrow': ['0.75rem', { lineHeight: '1em', fontWeight: '600', letterSpacing: '0.15em' }],
        'body-sm': ['0.875rem', { lineHeight: '1.6em', fontWeight: '400' }],
        'body': ['1rem', { lineHeight: '1.7em', fontWeight: '400' }],
        'body-lg': ['clamp(1.05rem, 2vw, 1.2rem)', { lineHeight: '1.7em', fontWeight: '400' }],
        'body-italic': ['1.2rem', { lineHeight: '1.6em', fontWeight: '400', fontStyle: 'italic' }],
      },
      maxWidth: {
        'container': '1300px',
        'narrow': '900px',
        'wide': '1400px',
      },
      spacing: {
        'section-y': '5rem',
        'section-y-sm': '3rem',
        'section-y-lg': '7rem',
      },
      borderRadius: {
        'pill': '9999px',
        'card': '1rem',
        'button': '0.625rem',
      },
      boxShadow: {
        'soft': '0 2px 8px rgba(11, 35, 48, 0.06)',
        'card': '0 6px 20px rgba(11, 35, 48, 0.09)',
        'card-hover': '0 14px 36px rgba(11, 35, 48, 0.14)',
        'header': '0 2px 12px rgba(11, 35, 48, 0.06)',
        'glow': '0 0 0 4px rgb(var(--color-primary) / 0.15)',
      },
      transitionTimingFunction: {
        'in-out-soft': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
