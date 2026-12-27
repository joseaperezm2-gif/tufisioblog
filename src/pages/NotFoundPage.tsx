import { Link } from 'react-router-dom';
import { ROUTES } from '@/config/routes';
import SEO from '@/components/common/SEO';

function NotFoundPage() {
  return (
    <>
      <SEO title="Página no encontrada" noindex />
      <div className="relative flex min-h-[70vh] flex-col items-center justify-center overflow-hidden bg-brand-cream py-16 text-center">
        <div
          className="absolute inset-0"
          style={{ backgroundImage: 'var(--gradient-hero)' }}
          aria-hidden="true"
        />
        <div className="container relative">
          <p className="mx-auto inline-flex items-center gap-2 rounded-pill border border-brand-accent/30 bg-brand-accent/10 px-4 py-1.5 text-sm font-semibold text-brand-accent-dark">
            Error 404
          </p>
          <h1 className="mt-6 font-heading text-heading-4xl text-brand-dark">
            Página{' '}
            <span className="bg-gradient-to-r from-brand-primary to-brand-accent bg-clip-text text-transparent">
              no encontrada
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-md text-brand-muted">
            La página que buscas no existe o ha sido movida. Vuelve al inicio o explora el blog.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to={ROUTES.home}
              className="inline-flex min-h-[2.75rem] items-center rounded-pill bg-brand-primary px-6 py-3 text-sm font-semibold tracking-wide text-brand-on-primary shadow-soft transition-all hover:-translate-y-0.5 hover:bg-brand-primary-strong hover:shadow-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
            >
              Volver al inicio
            </Link>
            <Link
              to={ROUTES.blog}
              className="inline-flex min-h-[2.75rem] items-center rounded-pill border-2 border-brand-line px-6 py-3 text-sm font-semibold tracking-wide text-brand-dark transition-all hover:-translate-y-0.5 hover:border-brand-primary hover:text-brand-primary"
            >
              Ir al blog
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default NotFoundPage;
