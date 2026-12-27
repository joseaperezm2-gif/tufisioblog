import { useEffect, useRef } from 'react';
import { useLocation, Outlet } from 'react-router-dom';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { ThemeProvider } from '@/hooks/useTheme';

function RootLayout() {
  const { pathname } = useLocation();
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    const main = mainRef.current;
    if (main) {
      main.focus({ preventScroll: true });
    }
  }, [pathname]);

  return (
    <ThemeProvider>
      <a href="#main-content" className="skip-link">
        Saltar al contenido principal
      </a>
      <Header />
      <main id="main-content" ref={mainRef} tabIndex={-1} className="min-h-[60vh] outline-none">
        <Outlet />
      </main>
      <Footer />
    </ThemeProvider>
  );
}

export default RootLayout;
