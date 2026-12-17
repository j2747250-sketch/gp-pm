import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Heart,
  Menu,
  MessageCircle,
  Search,
  ShoppingBag,
  UserRound,
  X,
} from 'lucide-react';
import { CATEGORIES, getCategory } from '../data/catalog';
import { asset, inr, productPriceRange } from '../lib/asset';
import { useScrollLock } from '../lib/scroll';
import { useStore } from '../store/StoreContext';
import { Logo } from './ui';

interface NavItem {
  label: string;
  short?: string;
  to: string;
  mega?: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Shop All', to: '/shop', mega: 'all' },
  { label: 'Casseroles & Biryani Pots', short: 'Casseroles & Biryani', to: '/shop/casseroles-biryani-pots', mega: 'casseroles-biryani-pots' },
  { label: 'Kadhai & Woks', to: '/shop/kadhais', mega: 'kadhais' },
  { label: 'Saucepans', to: '/shop/saucepans', mega: 'saucepans' },
  { label: 'Tope & Stockpots', short: 'Tope & Stockpots', to: '/shop/tope-stockpots', mega: 'tope-stockpots' },
  { label: 'Cookware Sets', to: '/shop/cookware-sets', mega: 'cookware-sets' },
  { label: 'Our Story', to: '/our-story' },
  { label: 'Contact Us', to: '/contact' },
];

export function Header() {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const { cartCount, wishlist, setCartOpen, setSearchOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMega(null);
    setMobileOpen(false);
  }, [location.pathname, location.search, location.hash]);

  useEffect(
    () => () => {
      if (closeTimer.current) window.clearTimeout(closeTimer.current);
    },
    [],
  );

  useEffect(() => {
    if (!mega) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMega(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mega]);

  const cancelClose = () => {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = window.setTimeout(() => setMega(null), 160);
  };

  const solid = scrolled || !isHome || mega !== null;

  return (
    <>
      <header
        className={`sticky top-0 z-[70] w-full transition-[background-color,color,box-shadow,backdrop-filter] duration-500 ease-[var(--ease-lux)] ${
          solid
            ? 'bg-ivory/93 text-forest-900 shadow-[0_1px_0_rgba(20,53,42,0.08),0_14px_40px_-30px_rgba(8,29,22,0.35)] backdrop-blur-xl'
            : 'bg-transparent text-ivory'
        }`}
        onMouseLeave={scheduleClose}
        onMouseEnter={cancelClose}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setMega(null);
        }}
      >
        <div className="container-x flex h-[70px] items-center justify-between gap-4 lg:h-[82px]">
          <Logo light={!solid} />

          <nav aria-label="Primary" className="hidden items-center gap-x-4 xl:flex 2xl:gap-x-6">
            {NAV_ITEMS.map((item) => {
              const active =
                item.to === '/'
                  ? location.pathname === '/'
                  : location.pathname === item.to || (item.to !== '/shop' && location.pathname.startsWith(`${item.to}/`));
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onMouseEnter={() => {
                    cancelClose();
                    setMega(item.mega ?? null);
                  }}
                  onFocus={() => {
                    if (item.mega) setMega(item.mega);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`group relative whitespace-nowrap py-2 text-[10px] font-bold uppercase tracking-[0.11em] transition-colors duration-300 2xl:text-[10.5px] 2xl:tracking-[0.14em] ${
                    active ? 'opacity-100' : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  <span className="2xl:hidden">{item.short ?? item.label}</span>
                  <span className="hidden 2xl:inline">{item.label}</span>
                  <span
                    className={`absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-500 ease-[var(--ease-lux)] group-hover:origin-left group-hover:scale-x-100 ${
                      active ? '!origin-left !scale-x-100 opacity-60' : ''
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-0 sm:gap-1">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search products"
              className="icon-btn"
            >
              <Search className="h-[18px] w-[18px]" strokeWidth={1.5} />
            </button>
            <Link to="/account" aria-label="Your account" className="icon-btn hidden sm:inline-flex">
              <UserRound className="h-[18px] w-[18px]" strokeWidth={1.5} />
            </Link>
            <Link to="/wishlist" aria-label={`Wishlist, ${wishlist.length} ${wishlist.length === 1 ? 'item' : 'items'}`} className="icon-btn relative">
              <Heart className="h-[18px] w-[18px]" strokeWidth={1.5} />
              {wishlist.length > 0 ? <span className="count-badge">{wishlist.length}</span> : null}
            </Link>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Open shopping bag, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
              className="icon-btn relative"
            >
              <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.5} />
              {cartCount > 0 ? (
                <motion.span
                  key={cartCount}
                  className="count-badge"
                  initial={{ scale: 0.6 }}
                  animate={{ scale: [1, 1.28, 1] }}
                  transition={{ duration: 0.45, ease: 'easeOut' }}
                >
                  {cartCount}
                </motion.span>
              ) : null}
            </button>
            <button
              type="button"
              onClick={() => {
                setMega(null);
                setMobileOpen(true);
              }}
              aria-label="Open menu"
              className="icon-btn xl:hidden"
            >
              <Menu className="h-[20px] w-[20px]" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mega ? <MegaMenu megaKey={mega} onClose={() => setMega(null)} /> : null}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {mobileOpen ? <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} /> : null}
      </AnimatePresence>
    </>
  );
}

/* ─────────────────────────── Mega menu ─────────────────────────── */

function MegaMenu({ megaKey, onClose }: { megaKey: string; onClose: () => void }) {
  const { catalog } = useStore();
  const isAll = megaKey === 'all';
  const isGroup = megaKey === 'casseroles-biryani-pots';
  const group = isGroup ? getCategory('casseroles-biryani-pots') : null;
  const category = CATEGORIES.find((c) => c.id === megaKey);

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className="absolute left-0 right-0 top-full hidden border-t border-line/70 bg-ivory text-ink shadow-[0_36px_80px_-30px_rgba(8,29,22,0.35)] xl:block"
    >
      <div className="container-x py-9">
        {isAll && <MegaAll onClose={onClose} />}

        {isGroup && group && (
          <div className="grid grid-cols-12 gap-8">
            <div className="col-span-3">
              <span className="eyebrow text-champagne-dark">The collection</span>
              <h3 className="mt-4 font-display text-[2.3rem] leading-[1.02] text-forest-900">{group.name}</h3>
              <p className="mt-4 text-[13px] leading-relaxed text-muted">{group.description}</p>
              <Link to={`/shop/${group.slug}`} onClick={onClose} className="link-line mt-6 text-[10.5px] font-bold uppercase tracking-[0.18em] text-forest-800">
                Explore both ranges <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            {group.members.map((id) => {
              const cat = CATEGORIES.find((c) => c.id === id)!;
              return (
                <Link key={cat.id} to={`/shop/${cat.slug}`} onClick={onClose} className="group col-span-3 block">
                  <div className="relative aspect-[4/3.1] overflow-hidden bg-ivory-2">
                    <img src={asset(cat.image)} alt={cat.name} className="h-full w-full object-cover transition-transform duration-[1.1s] ease-[var(--ease-lux)] group-hover:scale-[1.05]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-950/55 via-transparent to-transparent" />
                    <span className="absolute bottom-4 left-4 font-display text-[1.7rem] leading-none text-ivory">{cat.shortName}</span>
                  </div>
                  <p className="mt-3 text-[12px] leading-relaxed text-muted">{cat.description}</p>
                </Link>
              );
            })}
            <div className="col-span-3 border-l border-line pl-8">
              <span className="eyebrow no-rule text-champagne-dark">In this range</span>
              <ul className="mt-4 space-y-2.5">
                {catalog
                  .filter((p) => p.active && group.members.includes(p.category))
                  .slice(0, 5)
                  .map((p) => (
                    <li key={p.id}>
                      <Link to={`/product/${p.slug}`} onClick={onClose} className="group flex items-center justify-between gap-3 text-[12.5px] text-charcoal transition-colors hover:text-forest-700">
                        <span>{p.name.replace('Triply ', '')}</span>
                        <span className="text-[11px] text-muted">{p.variants.length > 1 ? `From ${inr(productPriceRange(p).min)}` : inr(productPriceRange(p).min)}</span>
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          </div>
        )}

        {category && !isGroup && !isAll && (
          <div className="grid grid-cols-12 gap-8">
            <Link to={`/shop/${category.slug}`} onClick={onClose} className="group relative col-span-5 block aspect-[16/9] overflow-hidden bg-ivory-2">
              <img src={asset(category.secondaryImage)} alt={category.name} className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-lux)] group-hover:scale-[1.04]" />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-forest-950/15 to-transparent" />
              <div className="absolute inset-x-6 bottom-6 text-ivory">
                <span className="eyebrow no-rule text-champagne-light">{category.eyebrow}</span>
                <h3 className="mt-2 font-display text-[2rem] leading-none">{category.name}</h3>
                <span className="mt-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em]">
                  Explore the range <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
            <div className="col-span-4">
              <span className="eyebrow text-champagne-dark">From this collection</span>
              <div className="mt-4 space-y-3">
                {catalog
                  .filter((p) => p.active && p.category === category.id)
                  .slice(0, 3)
                  .map((p) => (
                    <Link key={p.id} to={`/product/${p.slug}`} onClick={onClose} className="group flex items-center gap-4">
                      <div className="h-[68px] w-[68px] shrink-0 overflow-hidden bg-ivory-2">
                        <img src={asset(p.images[0].src)} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-display text-[1.18rem] leading-tight text-forest-900 transition-colors group-hover:text-forest-600">{p.name}</p>
                        <p className="mt-1 text-[11px] text-muted">
                          {inr(productPriceRange(p).min)} · {p.variants.length} {p.variants.length > 1 ? 'sizes' : 'option'}
                        </p>
                      </div>
                    </Link>
                  ))}
              </div>
            </div>
            <div className="col-span-3 border-l border-line pl-8">
              <p className="text-[12.5px] leading-[1.8] text-muted">{category.longDescription}</p>
              <Link to={`/shop/${category.slug}`} onClick={onClose} className="link-line mt-5 text-[10.5px] font-bold uppercase tracking-[0.18em] text-forest-800">
                Shop all {category.shortName}
              </Link>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}

function MegaAll({ onClose }: { onClose: () => void }) {
  const { catalog, settings } = useStore();
  return (
    <div className="grid grid-cols-12 gap-9">
      <div className="col-span-9">
        <div className="flex items-end justify-between">
          <div>
            <span className="eyebrow text-champagne-dark">The full collection</span>
            <h3 className="mt-3 font-display text-[2.2rem] leading-none text-forest-900">Everything for the everyday cook.</h3>
          </div>
          <Link to="/shop" onClick={onClose} className="link-line text-[10.5px] font-bold uppercase tracking-[0.18em] text-forest-800">
            Shop all cookware
          </Link>
        </div>
        <div className="mt-7 grid grid-cols-3 gap-x-7 gap-y-6">
          {CATEGORIES.map((cat) => (
            <Link key={cat.id} to={`/shop/${cat.slug}`} onClick={onClose} className="group flex items-center gap-4">
              <div className="h-[78px] w-[78px] shrink-0 overflow-hidden rounded-full bg-ivory-2">
                <img src={asset(cat.image)} alt="" className="h-full w-full object-cover transition-transform duration-[0.9s] ease-[var(--ease-lux)] group-hover:scale-110" />
              </div>
              <div className="min-w-0">
                <p className="font-display text-[1.32rem] leading-tight text-forest-900 transition-colors group-hover:text-forest-600">{cat.shortName}</p>
                <p className="mt-1 line-clamp-1 text-[11.5px] text-muted">{cat.eyebrow}</p>
                <span className="mt-1.5 inline-flex items-center gap-1.5 text-[9.5px] font-bold uppercase tracking-[0.16em] text-champagne-dark">
                  {catalog.filter((p) => p.active && p.category === cat.id).length} pieces <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
      <Link to="/product/the-everyday-triply-cookware-set" onClick={onClose} className="group relative col-span-3 block min-h-[310px] overflow-hidden bg-forest-900">
        <img src={asset('images/feast-table.webp')} alt="The Everyday Triply Cookware Set on a festive table" className="absolute inset-0 h-full w-full object-cover opacity-80 transition-all duration-[1.3s] ease-[var(--ease-lux)] group-hover:scale-[1.05] group-hover:opacity-95" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/35 to-transparent" />
        <div className="absolute inset-x-6 bottom-6 text-ivory">
          <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-champagne-light">The complete kitchen</span>
          <p className="mt-2 font-display text-[1.9rem] leading-[1.02]">The Everyday Triply Set</p>
          <p className="mt-2 text-[11.5px] text-ivory/65">4 essential pieces · from {inr(7999)}</p>
          <span className="mt-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em]">
            Discover the set <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
        <span className="absolute right-5 top-5 rounded-full border border-white/25 bg-forest-950/40 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-ivory backdrop-blur">
          Free shipping over {inr(settings.freeShippingThreshold)}
        </span>
      </Link>
    </div>
  );
}

/* ─────────────────────────── Mobile menu ─────────────────────────── */

function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { cartCount, wishlist, settings } = useStore();
  useScrollLock(open);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[110] overflow-y-auto bg-forest-950 text-ivory grain xl:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
    >
      <div className="pointer-events-none absolute -right-24 top-10 h-[360px] w-[360px] rounded-full bg-forest-700/30 blur-[110px]" />
      <div className="container-x relative flex min-h-[100svh] flex-col py-5">
        <div className="flex items-center justify-between">
          <Logo light />
          <button type="button" onClick={onClose} aria-label="Close menu" className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-ivory">
            <X className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>

        <nav aria-label="Mobile" className="mt-10 flex-1">
          <ul className="space-y-1">
            {NAV_ITEMS.map((item, i) => (
              <motion.li
                key={item.to}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 + i * 0.035, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="border-b border-white/8"
              >
                <Link
                  to={item.to}
                  onClick={onClose}
                  className="group flex items-center justify-between gap-4 py-3.5"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="text-[9px] font-bold tracking-[0.18em] text-champagne/70">0{i + 1}</span>
                    <span className={`font-display leading-none ${item.label === 'Home' ? 'text-[2rem]' : 'text-[1.7rem]'} text-ivory transition-colors group-hover:text-champagne-light`}>
                      {item.label}
                    </span>
                  </span>
                  <ChevronDown className="h-4 w-4 -rotate-90 text-ivory/35 transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
                </Link>
              </motion.li>
            ))}
          </ul>
        </nav>

        <div className="mt-8 space-y-4">
          <div className="flex flex-wrap gap-2.5">
            <Link to="/account" onClick={onClose} className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 px-4 text-[10px] font-bold uppercase tracking-[0.16em] text-ivory/85">
              <UserRound className="h-4 w-4" /> Account
            </Link>
            <Link to="/wishlist" onClick={onClose} className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 px-4 text-[10px] font-bold uppercase tracking-[0.16em] text-ivory/85">
              <Heart className="h-4 w-4" /> Wishlist {wishlist.length ? `(${wishlist.length})` : ''}
            </Link>
            <Link to="/cart" onClick={onClose} className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 px-4 text-[10px] font-bold uppercase tracking-[0.16em] text-ivory/85">
              <ShoppingBag className="h-4 w-4" /> Bag {cartCount ? `(${cartCount})` : ''}
            </Link>
          </div>
          <div className="flex flex-col gap-2 border-t border-white/10 pt-5 text-[12px] text-ivory/55 sm:flex-row sm:items-center sm:justify-between">
            <a href={`https://wa.me/${settings.supportWhatsapp}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-champagne-light">
              <MessageCircle className="h-4 w-4" /> WhatsApp support
            </a>
            <span>{settings.supportHours}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

