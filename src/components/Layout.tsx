import { useEffect, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Header } from './Header';
import { Footer } from './Footer';
import { CartDrawer } from './CartDrawer';
import { SearchOverlay } from './SearchOverlay';
import { QuickViewModal } from './QuickViewModal';
import { ToastStack } from './ToastStack';
import { Logo } from './ui';
import { initSmoothScroll, scrollToTop } from '../lib/scroll';
import { useStore } from '../store/StoreContext';

export function Layout({ children }: { children: ReactNode }) {
  const location = useLocation();
  const { settings } = useStore();
  const minimal = location.pathname === '/checkout';

  useEffect(() => initSmoothScroll(), []);

  useEffect(() => {
    const timers: number[] = [];
    if (location.hash) {
      timers.push(
        window.setTimeout(() => {
          const el = document.getElementById(location.hash.slice(1));
          if (el) {
            const y = el.getBoundingClientRect().top + window.scrollY - 68;
            window.scrollTo({ top: Math.max(0, y), behavior: 'auto' });
          }
          ScrollTrigger.refresh();
        }, 420),
      );
      timers.push(window.setTimeout(() => ScrollTrigger.refresh(), 900));
    } else {
      scrollToTop(true);
      timers.push(window.setTimeout(() => ScrollTrigger.refresh(), 520));
    }
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [location.pathname, location.hash]);

  if (minimal) {
    return (
      <div className="flex min-h-[100svh] flex-col bg-ivory">
        <header className="border-b border-line bg-ivory">
          <div className="container-x flex h-[72px] items-center justify-between">
            <Logo />
            <span className="inline-flex items-center gap-2 text-[9.5px] font-bold uppercase tracking-[0.2em] text-forest-800">
              <Lock className="h-3.5 w-3.5" strokeWidth={1.7} /> Secure checkout
            </span>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-line py-5">
          <div className="container-x flex flex-col items-center justify-between gap-2 text-[11px] text-muted sm:flex-row">
            <p>© {new Date().getFullYear()} Green Plum · Premium Triply Stainless Steel Cookware</p>
            <div className="flex gap-5">
              <Link to="/#faq" className="link-line">Shipping & returns</Link>
              <a href={`mailto:${settings.supportEmail}`} className="link-line">Need help?</a>
            </div>
          </div>
        </footer>
        <ToastStack />
      </div>
    );
  }

  return (
    <div className="flex min-h-[100svh] flex-col">
      <div className="bg-forest-900 text-ivory">
        <div className="container-x flex min-h-[34px] items-center justify-center py-1.5 text-center">
          <p className="text-[9.5px] font-semibold uppercase leading-relaxed tracking-[0.16em] text-ivory/80 sm:text-[10px] sm:tracking-[0.2em]">
            {settings.announcement}
          </p>
        </div>
      </div>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <CartDrawer />
      <SearchOverlay />
      <QuickViewModal />
      <ToastStack />
    </div>
  );
}

/* ── Small page header used by inner pages ── */

export function PageHero({
  eyebrow,
  title,
  copy,
  crumb,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  copy?: string;
  crumb?: { label: string; to?: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-[#f2ede4] pb-14 pt-12 sm:pb-16 sm:pt-14 lg:pb-20 lg:pt-16">
      <div className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-champagne/10 blur-[100px]" />
      <div className="container-x relative">
        {crumb ? (
          <nav aria-label="Breadcrumb" className="mb-9 flex flex-wrap items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
            <Link to="/" className="transition-colors hover:text-forest-800">Home</Link>
            {crumb.map((item) => (
              <span key={item.label} className="flex items-center gap-2">
                <span className="text-sand-dark">/</span>
                {item.to ? (
                  <Link to={item.to} className="transition-colors hover:text-forest-800">{item.label}</Link>
                ) : (
                  <span className="text-forest-800">{item.label}</span>
                )}
              </span>
            ))}
          </nav>
        ) : null}
        <span className="eyebrow text-champagne-dark">{eyebrow}</span>
        <div className="mt-5 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <h1 className="display max-w-4xl text-[clamp(2.8rem,6.5vw,6rem)] text-forest-900">{title}</h1>
          {copy ? <p className="max-w-md text-[14px] leading-[1.85] text-muted lg:pb-1.5">{copy}</p> : null}
        </div>
        {children}
      </div>
    </section>
  );
}
