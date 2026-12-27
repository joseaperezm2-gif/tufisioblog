import { FaMoon, FaSun } from 'react-icons/fa';
import { useTheme } from '@/hooks/useTheme';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Activar tema claro' : 'Activar tema oscuro'}
      aria-pressed={isDark}
      title={isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-line bg-brand-card text-brand-muted transition-all duration-200 hover:border-brand-primary hover:text-brand-primary"
    >
      {isDark ? (
        <FaSun className="h-4 w-4" aria-hidden="true" />
      ) : (
        <FaMoon className="h-4 w-4" aria-hidden="true" />
      )}
    </button>
  );
}

export default ThemeToggle;
