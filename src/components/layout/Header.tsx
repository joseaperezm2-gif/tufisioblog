import { cn } from '@/utils/classNames';
import { Link } from 'react-router-dom';
import useScrollPosition from '@/hooks/useScrollPosition';
import { useTheme } from '@/hooks/useTheme';
import Logo from '@/components/ui/Logo';
import NavMenu from './NavMenu';
import ThemeToggle from '@/components/ui/ThemeToggle';

export function Header() {
  const { isScrolled } = useScrollPosition();
  const { theme } = useTheme();

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full border-b border-brand-line bg-brand-cream/95 backdrop-blur-md transition-shadow duration-300',
        isScrolled && 'shadow-header',
      )}
    >
      <div className="container flex h-20 items-center justify-between gap-4">
        <div className="flex shrink-0 items-center gap-3">
          <Logo size="sm" variant={theme === 'dark' ? 'white' : 'color'} showText={false} />
          <Link
            to="/"
            className="font-heading text-[1.4rem] font-bold leading-none tracking-tight text-brand-dark"
            aria-label="TuFisioBlog — Inicio"
          >
            TuFisio<span className="text-brand-primary">Blog</span>
          </Link>
        </div>

        <div className="hidden flex-1 justify-center md:flex">
          <NavMenu />
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <ThemeToggle />
          <div className="md:hidden">
            <NavMenu />
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
