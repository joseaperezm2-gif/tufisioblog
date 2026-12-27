import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import SEO from '@/components/common/SEO';
import PageHero from '@/components/common/PageHero';
import Section from '@/components/ui/Section';
import Heading from '@/components/ui/Heading';
import Text from '@/components/ui/Text';
import SearchInput from '@/components/ui/SearchInput';
import CategoryFilter from '@/components/ui/CategoryFilter';
import NewsletterBox from '@/components/ui/NewsletterBox';
import PostCard from '@/components/ui/PostCard';
import { siteConfig } from '@/data/site';
import { getAllCategories, searchPosts, type BlogCategory } from '@/lib/posts';

function BlogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const initialCategory = searchParams.get('categoria') || 'Todas';

  const [query, setQuery] = useState(initialQuery);
  const [activeCategory, setActiveCategory] = useState<BlogCategory | 'Todas'>(
    (initialCategory as BlogCategory | 'Todas') || 'Todas',
  );

  const categories = getAllCategories();

  const filteredPosts = useMemo(() => {
    let posts = searchPosts(query);
    if (activeCategory !== 'Todas') {
      posts = posts.filter((post) => post.category === activeCategory);
    }
    return posts;
  }, [query, activeCategory]);

  const handleQueryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    updateSearchParams(value, activeCategory);
  };

  const handleCategoryChange = (category: BlogCategory | 'Todas') => {
    setActiveCategory(category);
    updateSearchParams(query, category);
  };

  const updateSearchParams = (q: string, category: BlogCategory | 'Todas') => {
    const params = new URLSearchParams();
    if (q.trim()) params.set('q', q.trim());
    if (category !== 'Todas') params.set('categoria', category);
    setSearchParams(params, { replace: true });
  };

  return (
    <>
      <SEO
        title="Blog"
        description="Artículos sobre fisioterapia, salud, recuperación de lesiones y consejos prácticos para mejorar tu calidad de vida."
        breadcrumbs={[
          { name: 'Inicio', url: siteConfig.url },
          { name: 'Blog', url: `${siteConfig.url}/blog` },
        ]}
      />

      <div className="bg-brand-cream">
        <PageHero
          eyebrow="BLOG"
          title="Aprende sobre fisioterapia"
          description="Artículos, consejos y reflexiones para cuidar tu salud y entender tu cuerpo."
          size="default"
          className="py-20"
        />
      </div>

      <Section variant="default" size="default">
        <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
          <div>
            <div className="mb-8 flex flex-col gap-6">
              <SearchInput
                value={query}
                onChange={handleQueryChange}
                placeholder="Buscar por dolor, ejercicio, lesión..."
                className="max-w-xl"
              />
              <CategoryFilter
                categories={categories}
                activeCategory={activeCategory}
                onChange={handleCategoryChange}
              />
            </div>

            <div className="mb-6 flex items-center justify-between">
              <Heading as="h2" size="lg">
                {query || activeCategory !== 'Todas' ? 'Resultados' : 'Todos los artículos'}
              </Heading>
              <Text variant="small" className="font-semibold text-brand-muted">
                {filteredPosts.length} {filteredPosts.length === 1 ? 'artículo' : 'artículos'}
              </Text>
            </div>

            {filteredPosts.length > 0 ? (
              <div className="grid gap-8 md:grid-cols-2">
                {filteredPosts.map((post) => (
                  <PostCard key={post.slug} post={post} />
                ))}
              </div>
            ) : (
              <div className="rounded-card border border-brand-line bg-brand-surface p-8 text-center">
                <Text variant="body-lg" className="text-brand-dark">
                  No encontramos artículos con esos criterios.
                </Text>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setActiveCategory('Todas');
                    setSearchParams({}, { replace: true });
                  }}
                  className="mt-4 text-sm font-semibold text-brand-primary underline decoration-brand-primary/40 underline-offset-4 transition-colors hover:text-brand-accent"
                >
                  Limpiar filtros
                </button>
              </div>
            )}
          </div>

          <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
            <NewsletterBox />
            <div className="rounded-card border border-brand-line bg-brand-card p-6 shadow-soft">
              <Heading as="h3" size="sm">
                Categorías
              </Heading>
              <div className="mt-4 flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => handleCategoryChange(category)}
                    className={`rounded-pill px-3 py-1.5 text-xs font-semibold transition-all duration-200 ${
                      activeCategory === category
                        ? 'bg-brand-primary text-brand-on-primary shadow-soft'
                        : 'bg-brand-surface text-brand-muted hover:bg-brand-primary/10 hover:text-brand-primary'
                    }`}
                    aria-pressed={activeCategory === category}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}

export default BlogPage;
