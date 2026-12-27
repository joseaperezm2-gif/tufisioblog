import { useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiMenu, FiX, FiChevronDown } from 'react-icons/fi';
import { mainNavigation } from '@/data/navigation';
import { cn } from '@/utils/classNames';
import { useDialogA11y } from '@/hooks/useDialogA11y';

const baseLink =
  'relative rounded-pill px-4 py-2 text-sm font-semibold transition-all duration-200';

export function NavMenu() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);
  const { pathname } = useLocation();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useDialogA11y(mobileOpen, closeAll, triggerRef);

  function closeAll() {
    setMobileOpen(false);
    setOpenSubmenu(null);
  }

  return (
    <nav aria-label="Navegación principal" className="flex items-center">
      <ul className="hidden items-center gap-2 md:flex">
        {mainNavigation.map((item) => {
          const isActive =
            pathname === item.href || (item.children ? pathname.startsWith(item.href) : false);
          const linkClass = cn(
            baseLink,
            isActive
              ? 'bg-brand-primary/10 text-brand-primary'
              : 'text-brand-muted hover:bg-brand-surface hover:text-brand-dark',
          );
          if (!item.children) {
            return (
              <li key={item.href}>
                <Link to={item.href} className={linkClass} title={`Ir a ${item.label}`}>
                  {item.label}
                </Link>
              </li>
            );
          }
          return (
            <li key={item.href} className="group relative">
              <button
                type="button"
                className={cn(baseLink, 'inline-flex items-center gap-1', linkClass)}
                aria-haspopup="true"
                aria-expanded={openSubmenu === item.href}
                onClick={() => setOpenSubmenu(openSubmenu === item.href ? null : item.href)}
                title={`Ver ${item.label}`}
              >
                {item.label}
                <FiChevronDown
                  className="h-3.5 w-3.5 transition-transform group-hover:rotate-180"
                  aria-hidden="true"
                />
              </button>
              <ul
                className={cn(
                  'invisible absolute left-0 top-full z-30 min-w-[260px] origin-top rounded-card border border-brand-line bg-brand-card p-2 opacity-0 shadow-card transition-all duration-200',
                  'group-hover:visible group-hover:translate-y-0 group-hover:opacity-100',
                  openSubmenu === item.href && 'visible translate-y-0 opacity-100',
                )}
                role="menu"
              >
                {item.children.map((sub) => {
                  const subActive = pathname === sub.href;
                  return (
                    <li key={sub.href} role="none">
                      <Link
                        to={sub.href}
                        role="menuitem"
                        onClick={closeAll}
                        title={`Ir a ${sub.label}`}
                        className={cn(
                          'block rounded-button px-4 py-2.5 text-sm font-medium transition-colors hover:bg-brand-primary/10 hover:text-brand-primary',
                          subActive
                            ? 'bg-brand-primary/10 font-semibold text-brand-primary'
                            : 'text-brand-muted',
                        )}
                      >
                        {sub.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </li>
          );
        })}
      </ul>

      <button
        ref={triggerRef}
        type="button"
        className="ml-auto inline-flex h-11 w-11 items-center justify-center rounded-button text-brand-muted transition-colors hover:bg-brand-surface hover:text-brand-dark md:hidden"
        aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
        aria-expanded={mobileOpen}
        aria-controls="mobile-menu"
        onClick={() => setMobileOpen((v) => !v)}
      >
        {mobileOpen ? <FiX className="h-6 w-6" /> : <FiMenu className="h-6 w-6" />}
      </button>

      {mobileOpen && (
        <div
          ref={dialogRef}
          id="mobile-menu"
          className="fixed inset-x-0 top-20 z-40 border-t border-b border-brand-line bg-brand-card text-brand-dark shadow-card md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menú móvil"
        >
          <ul className="container flex flex-col gap-1 py-4">
            {mainNavigation.map((item) => {
              if (!item.children) {
                return (
                  <li key={item.href}>
                    <Link
                      to={item.href}
                      onClick={closeAll}
                      className="block rounded-button px-4 py-3 text-base font-semibold text-brand-muted transition-colors hover:bg-brand-surface hover:text-brand-dark"
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              }
              return (
                <li key={item.href}>
                  <button
                    type="button"
                    onClick={() => setOpenSubmenu(openSubmenu === item.href ? null : item.href)}
                    className="flex w-full items-center justify-between rounded-button px-4 py-3 text-base font-semibold text-brand-muted transition-colors hover:bg-brand-surface hover:text-brand-dark"
                    aria-expanded={openSubmenu === item.href}
                  >
                    {item.label}
                    <FiChevronDown
                      className={cn(
                        'h-4 w-4 transition-transform',
                        openSubmenu === item.href && 'rotate-180',
                      )}
                      aria-hidden="true"
                    />
                  </button>
                  {openSubmenu === item.href && (
                    <ul className="ml-4 flex flex-col border-l-2 border-brand-line pl-3">                      {item.children.map((sub) => (
                        <li key={sub.href}>
                          <Link
                            to={sub.href}
                            onClick={closeAll}
                            className="block rounded-button px-4 py-3 text-sm text-brand-muted transition-colors hover:bg-brand-surface hover:text-brand-dark"
                          >
                            {sub.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </nav>
  );
}

export default NavMenu;
