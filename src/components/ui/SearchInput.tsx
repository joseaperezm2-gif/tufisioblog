import type { InputHTMLAttributes } from 'react';
import { FaSearch } from 'react-icons/fa';
import { cn } from '@/utils/classNames';

interface SearchInputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'className' | 'type'
> {
  className?: string;
  label?: string;
  placeholder?: string;
}

export function SearchInput({
  className,
  label,
  placeholder = 'Buscar artículos...',
  value,
  onChange,
  ...rest
}: SearchInputProps) {
  return (
    <div className={cn('relative', className)}>
      {label && (
        <label htmlFor="search-input" className="mb-2 block text-sm font-medium text-brand-dark">
          {label}
        </label>
      )}
      <div className="relative">
        <FaSearch
          className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-muted"
          aria-hidden="true"
        />
        <input
          id="search-input"
          type="search"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          aria-label={label || placeholder}
          className="w-full rounded-card border border-brand-line bg-brand-card py-3 pl-11 pr-4 text-brand-dark shadow-soft transition-all placeholder:text-brand-muted focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/25"
          {...rest}
        />
      </div>
    </div>
  );
}

export default SearchInput;
