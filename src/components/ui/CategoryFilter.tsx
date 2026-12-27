import { cn } from '@/utils/classNames';
import type { BlogCategory } from '@/lib/posts';

interface CategoryFilterProps {
  categories: BlogCategory[];
  activeCategory: BlogCategory | 'Todas';
  onChange: (category: BlogCategory | 'Todas') => void;
  className?: string;
}

export function CategoryFilter({
  categories,
  activeCategory,
  onChange,
  className,
}: CategoryFilterProps) {
  const items: (BlogCategory | 'Todas')[] = ['Todas', ...categories];

  return (
    <div
      className={cn('flex flex-wrap gap-2', className)}
      role="group"
      aria-label="Filtrar por categoría"
    >
      {items.map((category) => {
        const isActive = category === activeCategory;
        return (
          <button
            key={category}
            type="button"
            onClick={() => onChange(category)}
            aria-pressed={isActive}
            className={cn(
              'rounded-pill px-4 py-2 text-sm font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary',
              isActive
                ? 'bg-brand-primary text-brand-on-primary shadow-soft'
                : 'border border-brand-line bg-brand-card text-brand-muted hover:border-brand-primary hover:text-brand-primary',
            )}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}

export default CategoryFilter;
