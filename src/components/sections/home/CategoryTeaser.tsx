import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import { Heading } from '@/components/ui/Heading';
import { AnimatedOnView } from '@/components/animations/AnimatedOnView';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { getAllCategories } from '@/lib/posts';
import { ROUTES } from '@/config/routes';
import { cn } from '@/utils/classNames';
import Section from '@/components/ui/Section';

export function CategoryTeaser() {
  const categories = getAllCategories();

  return (
    <Section variant="beige" size="default" aria-labelledby="categories-heading">
      <AnimatedOnView type="fade-up">
        <SectionHeading
          number="02"
          eyebrow="Explora por temas"
          title="Categorías principales"
          id="categories-heading"
        />
      </AnimatedOnView>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category, index) => (
          <AnimatedOnView
            key={category}
            type="fade-up"
            delay={((index % 3) * 100) as 0 | 100 | 200}
          >
            <Link
              to={`${ROUTES.blog}?categoria=${encodeURIComponent(category)}`}
              className={cn(
                'group flex items-center justify-between rounded-card border border-brand-line bg-brand-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-primary/30 hover:shadow-card-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary',
                index === categories.length - 1 &&
                  categories.length % 3 === 1 &&
                  'lg:col-start-2',
              )}
            >
              <div className="min-w-0">
                <Heading
                  as="h3"
                  size="sm"
                  className="line-clamp-2 transition-colors duration-200 group-hover:text-brand-primary"
                >
                  {category}
                </Heading>
                <p className="mt-1 text-sm font-medium text-brand-muted">Ver artículos</p>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-primary/10 text-brand-primary transition-all duration-200 group-hover:bg-brand-primary group-hover:text-brand-on-primary">
                <FaArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </Link>
          </AnimatedOnView>
        ))}
      </div>
    </Section>
  );
}

export default CategoryTeaser;
