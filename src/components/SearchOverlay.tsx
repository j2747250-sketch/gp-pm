import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Search, X } from 'lucide-react';
import { CATEGORIES } from '../data/catalog';
import { asset, inr, productPriceRange } from '../lib/asset';
import { useScrollLock } from '../lib/scroll';
import { useStore } from '../store/StoreContext';

const POPULAR = ['Casserole', 'Biryani Pot', 'Kadhai', 'Saucepan', 'Cookware Set'];

export function SearchOverlay() {
  const { searchOpen, setSearchOpen, catalog } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  useScrollLock(searchOpen);

  useEffect(() => {
    if (!searchOpen) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 240);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
    };
  }, [searchOpen, setSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const active = catalog.filter((p) => p.active);
    if (!q) return [];
    const tokens = q.split(/\s+/);
    return active
      .filter((p) => {
        const haystack = [p.name, p.category, p.tagline, p.description, ...(p.keywords ?? [])].join(' ').toLowerCase();
        return tokens.every((t) => haystack.includes(t));
      })
      .sort((a, b) => Number(Boolean(b.bestseller)) - Number(Boolean(a.bestseller)))
      .slice(0, 5);
  }, [query, catalog]);

  const submit = (value?: string) => {
    const q = (value ?? query).trim();
    setSearchOpen(false);
    navigate(q ? `/shop?q=${encodeURIComponent(q)}` : '/shop');
    setQuery('');
  };

  return (
    <AnimatePresence>
      {searchOpen ? (
        <motion.div
          className="fixed inset-0 z-[108] flex justify-center bg-forest-950/70 backdrop-blur-[5px] sm:px-6 sm:pt-24"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          role="dialog"
          aria-modal="true"
          aria-label="Search Green Plum"
        >
          <button type="button" aria-label="Close search" className="absolute inset-0 cursor-default" onClick={() => setSearchOpen(false)} />
          <motion.div
            initial={{ y: 22, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 12, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-h-[100svh] w-full max-w-[820px] flex-col self-start overflow-y-auto bg-ivory shadow-[0_40px_100px_-20px_rgba(0,0,0,0.6)] sm:max-h-[78svh] sm:rounded-[3px]"
          >
            <form
              onSubmit={(e) => {
                e.preventDefault();
                submit();
              }}
              className="flex items-center gap-3 border-b border-line px-5 py-4 sm:px-7 sm:py-5"
            >
              <Search className="h-5 w-5 shrink-0 text-champagne-dark" strokeWidth={1.5} />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search casseroles, kadhais, sets…"
                aria-label="Search products"
                className="h-10 min-w-0 flex-1 bg-transparent font-display text-[1.5rem] text-forest-900 outline-none placeholder:font-sans placeholder:text-[14px] placeholder:text-muted sm:text-[1.8rem] sm:placeholder:text-[15px]"
              />
              <button type="button" onClick={() => setSearchOpen(false)} aria-label="Close search" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line transition-colors hover:bg-sand/50">
                <X className="h-4 w-4" strokeWidth={1.6} />
              </button>
            </form>

            <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7 sm:py-7">
              {query.trim() === '' ? (
                <>
                  <p className="eyebrow text-champagne-dark">Popular searches</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {POPULAR.map((term) => (
                      <button key={term} type="button" className="chip" onClick={() => setQuery(term)}>
                        {term}
                      </button>
                    ))}
                  </div>
                  <p className="eyebrow mt-9 text-champagne-dark">Browse collections</p>
                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    {CATEGORIES.map((cat) => (
                      <Link
                        key={cat.id}
                        to={`/shop/${cat.slug}`}
                        onClick={() => setSearchOpen(false)}
                        className="group flex items-center gap-3.5 rounded-[2px] border border-line/80 p-2.5 transition-colors hover:border-forest-700/40 hover:bg-[#fbf8f2]"
                      >
                        <img src={asset(cat.image)} alt="" className="h-12 w-12 rounded-full object-cover" />
                        <span className="flex-1 font-display text-[1.18rem] leading-none text-forest-900">{cat.shortName}</span>
                        <ArrowRight className="h-3.5 w-3.5 text-muted transition-transform group-hover:translate-x-1" />
                      </Link>
                    ))}
                  </div>
                </>
              ) : results.length > 0 ? (
                <>
                  <div className="flex items-baseline justify-between">
                    <p className="eyebrow text-champagne-dark">Products</p>
                    <span className="text-[11px] text-muted">{results.length} {results.length === 1 ? 'match' : 'matches'}</span>
                  </div>
                  <ul className="mt-4 divide-y divide-line">
                    {results.map((p) => {
                      const range = productPriceRange(p);
                      return (
                        <li key={p.id}>
                          <Link to={`/product/${p.slug}`} onClick={() => setSearchOpen(false)} className="group flex items-center gap-4 py-3.5">
                            <div className="h-[76px] w-[64px] shrink-0 overflow-hidden bg-ivory-2">
                              <img src={asset(p.images[0].src)} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="font-display text-[1.25rem] leading-tight text-forest-900 transition-colors group-hover:text-forest-600">{p.name}</p>
                              <p className="mt-1 line-clamp-1 text-[12px] text-muted">{p.tagline}</p>
                              <p className="mt-1.5 text-[12px] font-bold text-ink">
                                {p.variants.length > 1 ? `From ${inr(range.min)}` : inr(range.min)}
                              </p>
                            </div>
                            <ArrowRight className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-1" />
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                  <button type="button" onClick={() => submit()} className="btn btn-outline btn-sm mt-5">
                    See all results for “{query.trim()}” <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </>
              ) : (
                <div className="py-8 text-center">
                  <p className="font-display text-[1.9rem] leading-tight text-forest-900">No pieces match “{query.trim()}”.</p>
                  <p className="mx-auto mt-2 max-w-sm text-[13px] leading-relaxed text-muted">
                    Try a cookware type like casserole or kadhai, or explore the full collection.
                  </p>
                  <div className="mt-5 flex flex-wrap justify-center gap-2">
                    {POPULAR.slice(0, 4).map((term) => (
                      <button key={term} type="button" className="chip" onClick={() => setQuery(term)}>
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
