import { Link } from 'react-router-dom';
import { siteConfig } from '@/data/site';
import { mainNavigation } from '@/data/navigation';
import Logo from '@/components/ui/Logo';
import SocialIcons from '@/components/ui/SocialIcons';

function FooterLink({
  to,
  children,
}: {
  to: string;
  children: React.ReactNode;
}) {
  return (
    <li>
      <Link
        to={to}
        className="group/link relative inline-block text-base text-brand-footer-ink/70 transition-colors duration-200 hover:text-brand-footer-ink link-underline"
      >
        {children}
      </Link>
    </li>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-brand-footer-bg text-brand-footer-ink">
      <div className="container grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <div className="transition-transform duration-200 hover:scale-105">
            <Logo variant="white" size="md" showText={false} />
          </div>
          <p className="mt-5 max-w-xs text-base leading-relaxed text-brand-footer-ink/80">
            Fisioterapia basada en evidencia para ayudarte a entender tu cuerpo y recuperar tu
            bienestar.
          </p>
          <div className="mt-6">
            <SocialIcons variant="circular" />
          </div>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-brand-footer-ink">
            Índice
          </h2>
          <ul className="mt-5 space-y-3">
            {mainNavigation.map((item) => (
              <FooterLink key={item.href} to={item.href}>
                {item.label}
              </FooterLink>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-brand-footer-ink">
            Contacto
          </h2>
          <ul className="mt-5 space-y-3 text-base text-brand-footer-ink/70">
            <li>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="transition-colors duration-200 hover:text-brand-footer-ink link-underline"
              >
                {siteConfig.contact.email}
              </a>
            </li>
            <li className="text-brand-footer-ink/50">{siteConfig.contact.address}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-brand-footer-ink/10">
        <div className="container flex flex-col items-center justify-between gap-3 py-6 text-center text-sm text-brand-footer-ink/50 md:flex-row md:text-left">
          <p>
            &copy; {year} {siteConfig.name}. Todos los derechos reservados.
          </p>
          <p>Contenido de salud con criterios de autoridad y evidencia.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
