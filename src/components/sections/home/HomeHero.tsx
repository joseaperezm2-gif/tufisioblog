import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSearch, FaCheckCircle, FaUserMd } from 'react-icons/fa';
import { FiArrowRight } from 'react-icons/fi';
import { Heading } from '@/components/ui/Heading';
import { Text } from '@/components/ui/Text';
import { searchPosts } from '@/lib/posts';
import { ROUTES } from '@/config/routes';

const trustChips = [
  { icon: FaUserMd, label: 'Escrito por fisioterapeuta colegiado' },
  { icon: FaCheckCircle, label: 'Basado en evidencia científica' },
];

export function HomeHero() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const results = useMemo(() => searchPosts(query).slice(0, 4), [query]);
  const showResults = query.trim().length > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`${ROUTES.blog}?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <section
      className="relative overflow-hidden bg-brand-cream py-20 md:py-28"
      aria-label="Presentación principal"
    >
      {/* Gradiente radial de fondo */}
      <div
        className="absolute inset-0"
        style={{ backgroundImage: 'var(--gradient-hero)' }}
        aria-hidden="true"
      />

      <div className="container relative">
        <div className="mx-auto max-w-3xl text-center">
          <p className="animate-fade-in-up-1 mx-auto inline-flex items-center gap-2 rounded-pill border border-brand-primary/25 bg-brand-card px-4 py-1.5 text-sm font-semibold text-brand-primary shadow-soft">
            <span className="h-2 w-2 rounded-full bg-brand-accent animate-pulse-soft" aria-hidden="true" />
            Nuevo artículo cada semana
          </p>

          <Heading as="h1" size="4xl" className="mt-6 animate-fade-in-up-2">
            Entiende y supera tu{' '}
            <span className="bg-gradient-to-r from-brand-primary to-brand-accent bg-clip-text text-transparent">
              dolor
            </span>
          </Heading>

          <div className="animate-fade-in-up-3">
            <Text variant="body-lg" className="mx-auto mt-6 max-w-2xl text-brand-muted">
              Artículos prácticos sobre fisioterapia, ejercicio terapéutico y salud para que
              recuperes el control de tu cuerpo.
            </Text>
          </div>

          {/* Chips de confianza */}
          <div className="animate-fade-in-up-3 mt-6 flex flex-wrap items-center justify-center gap-3">
            {trustChips.map((chip) => (
              <span
                key={chip.label}
                className="inline-flex items-center gap-2 rounded-pill bg-brand-primary/10 px-3.5 py-1.5 text-sm font-semibold text-brand-primary"
              >
                <chip.icon className="h-4 w-4" aria-hidden="true" />
                {chip.label}
              </span>
            ))}
          </div>

          <form
            onSubmit={handleSubmit}
            className="relative mx-auto mt-10 max-w-xl animate-fade-in-up-4"
          >
            <label htmlFor="home-search" className="sr-only">
              Buscar artículos
            </label>
            <div
              className={`group relative rounded-pill bg-brand-card shadow-soft transition-all duration-300 ${
                isFocused ? 'shadow-glow ring-2 ring-brand-primary/30' : 'hover:shadow-card'
              }`}
            >
              <FaSearch
                className={`pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 transition-colors duration-300 ${
                  isFocused ? 'text-brand-primary' : 'text-brand-muted'
                }`}
                aria-hidden="true"
              />
              <input
                id="home-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                placeholder="Busca tu dolor: espalda, rodilla, cuello…"
                className="w-full rounded-pill border-0 bg-transparent py-4 pl-14 pr-32 text-brand-dark placeholder:text-brand-muted focus:outline-none"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 inline-flex -translate-y-1/2 items-center gap-1.5 rounded-pill bg-brand-primary px-5 py-2.5 text-sm font-semibold text-brand-on-primary transition-all duration-200 hover:bg-brand-primary-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
              >
                Buscar
                <FiArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {showResults && (
              <div className="absolute inset-x-0 top-full z-20 mt-3 overflow-hidden rounded-card border border-brand-line bg-brand-card text-left shadow-card animate-fade-in-up">
                {results.length > 0 ? (
                  <ul>
                    {results.map((post) => (
                      <li key={post.slug} className="border-b border-brand-line last:border-0">
                        <a
                          href={ROUTES.blogPost(post.slug)}
                          className="group/item flex items-start gap-3 px-5 py-4 transition-colors hover:bg-brand-surface"
                        >
                          <span
                            className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand-primary/50 transition-colors group-hover/item:bg-brand-primary"
                            aria-hidden="true"
                          />
                          <div className="min-w-0 flex-1">
                            <span className="block text-sm font-semibold text-brand-dark transition-colors group-hover/item:text-brand-primary">
                              {post.title}
                            </span>
                            <span className="mt-0.5 block text-xs font-medium text-brand-muted">
                              {post.category}
                            </span>
                          </div>
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="px-5 py-4 text-sm text-brand-muted">
                    No encontramos artículos. Prueba con otra palabra.
                  </p>
                )}
                {results.length > 0 && (
                  <button
                    type="submit"
                    className="block w-full bg-brand-surface px-5 py-3 text-sm font-semibold text-brand-primary transition-colors hover:bg-brand-primary hover:text-brand-on-primary"
                  >
                    Ver todos los resultados
                  </button>
                )}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export default HomeHero;
