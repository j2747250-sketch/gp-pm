import { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, PackageSearch, Search, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES, getCategory } from '../data/catalog';
import type { CategoryId, Product } from '../types';
import { asset, inr, productPriceRange } from '../lib/asset';
import { usePageMeta } from '../lib/seo';
import { useStore } from '../store/StoreContext';
import { PageHero } from '../components/Layout';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/ui';

type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'name';

const SORT_LABELS: Record<SortKey, string> = {
  featured: 'Curated order',
  'price-asc': 'Price: low to high',
  'price-desc': 'Price: high to low',
  name: 'Name: A to Z',
};

function totalStock(p: Product): number {
  return p.variants.reduce((sum, v) => sum + v.stock, 0);
}

export default function Shop() {
  const { category: categoryParam } = useParams<{ category?: string }>();
  const { catalog } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const scope = getCategory(categoryParam);
  const invalidCategory = Boolean(categoryParam) && !scope;

  const [family, setFamily] = useState<CategoryId | 'all'>('all');
  const [sort, setSort] = useState<SortKey>('featured');
  const [search, setSearch] = useState(searchParams.get('q') ?? '');
  const [inStockOnly, setInStockOnly] = useState(false);
  const priceCeiling = useMemo(() => {
    const max = Math.max(...catalog.map((p) => productPriceRange(p).max), 5000);
    return Math.ceil(max / 1000) * 1000;
  }, [catalog]);
  const [maxPrice, setMaxPrice] = useState(priceCeiling);
  const [mobileFilters, setMobileFilters] = useState(false);

  useEffect(() => {
    setFamily('all');
    setMobileFilters(false);
  }, [categoryParam]);

  useEffect(() => {
    setMaxPrice(priceCeiling);
  }, [priceCeiling]);

  // Keep the field in sync when the URL query changes (e.g. from the search overlay).
  const qParam = searchParams.get('q') ?? '';
  useEffect(() => {
    setSearch(qParam);
  }, [qParam]);

  const updateSearch = (value: string) => {
    setSearch(value);
    const next = new URLSearchParams(searchParams);
    if (value.trim()) next.set('q', value);
    else next.delete('q');
    setSearchParams(next, { replace: true });
  };

  const title = invalidCategory ? 'Collection not found' : scope ? scope.name : 'The Collection';
  const eyebrow = invalidCategory ? 'Shop' : scope ? scope.eyebrow : 'Shop all cookware';
  usePageMeta(
    `${title} — GREEN PLUM`,
    scope?.description ?? 'Explore the full Green Plum collection of premium Triply stainless steel cookware — casseroles, biryani pots, kadhai, saucepans, tope, stockpots and cookware sets.',
  );

  const activeProducts = useMemo(() => catalog.filter((p) => p.active), [catalog]);

  const filtered = useMemo(() => {
    let list = activeProducts;
    if (invalidCategory) return [];
    if (scope) list = list.filter((p) => scope.members.includes(p.category));
    if (family !== 'all') list = list.filter((p) => p.category === family);
    const q = search.trim().toLowerCase();
    if (q) {
      const tokens = q.split(/\s+/);
      list = list.filter((p) => {
        const hay = [p.name, p.category, p.tagline, p.description, ...(p.keywords ?? [])].join(' ').toLowerCase();
        return tokens.every((t) => hay.includes(t));
      });
    }
    list = list.filter((p) => productPriceRange(p).min <= maxPrice);
    if (inStockOnly) list = list.filter((p) => totalStock(p) > 0);

    const sorted = [...list];
    switch (sort) {
      case 'price-asc':
        sorted.sort((a, b) => productPriceRange(a).min - productPriceRange(b).min);
        break;
      case 'price-desc':
        sorted.sort((a, b) => productPriceRange(b).min - productPriceRange(a).min);
        break;
      case 'name':
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        sorted.sort((a, b) => {
          const score = (p: Product) => (p.bestseller ? 2 : 0) + (p.badge === 'New' ? 1 : 0);
          return score(b) - score(a);
        });
    }
    return sorted;
  }, [activeProducts, invalidCategory, scope, family, search, maxPrice, inStockOnly, sort]);

  const activeFilterCount =
    (family !== 'all' ? 1 : 0) + (search.trim() ? 1 : 0) + (inStockOnly ? 1 : 0) + (maxPrice < priceCeiling ? 1 : 0);

  const clearAll = () => {
    setFamily('all');
    setInStockOnly(false);
    setMaxPrice(priceCeiling);
    setSort('featured');
    setSearch('');
    const next = new URLSearchParams(searchParams);
    next.delete('q');
    setSearchParams(next, { replace: true });
  };

  const familyOptions: { id: CategoryId | 'all'; label: string }[] = [
    { id: 'all', label: 'All pieces' },
    ...CATEGORIES.map((c) => ({ id: c.id as CategoryId | 'all', label: c.shortName })),
  ];

  const filterPanel = (
    <div className="space-y-8">
      {scope && scope.members.length > 1 ? (
        <FilterBlock title="Range">
          <div className="flex flex-col gap-2.5">
            {familyOptions
              .filter((o) => o.id === 'all' || scope.members.includes(o.id as CategoryId))
              .map((o) => (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => setFamily(o.id)}
                  className={`flex items-center justify-between text-left text-[13px] transition-colors ${
                    family === o.id ? 'font-bold text-forest-800' : 'text-charcoal/75 hover:text-forest-800'
                  }`}
                >
                  {o.label}
                  <span className={`h-1.5 w-1.5 rounded-full ${family === o.id ? 'bg-champagne-dark' : 'bg-transparent'}`} />
                </button>
              ))}
          </div>
        </FilterBlock>
      ) : null}

      <FilterBlock title="Price">
        <input
          type="range"
          min={1000}
          max={priceCeiling}
          step={500}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          aria-label="Maximum price"
          className="w-full accent-[#14352a]"
        />
        <div className="mt-2 flex items-center justify-between text-[11px] text-muted">
          <span>{inr(1000)}</span>
          <span className="font-bold text-forest-800">Up to {inr(maxPrice)}</span>
        </div>
      </FilterBlock>

      <FilterBlock title="Availability">
        <button
          type="button"
          role="switch"
          aria-checked={inStockOnly}
          onClick={() => setInStockOnly((v) => !v)}
          className="flex w-full items-center justify-between gap-4 text-left text-[13px] text-charcoal/80"
        >
          In stock only
          <span className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-300 ${inStockOnly ? 'bg-forest-800' : 'bg-sand-dark'}`}>
            <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-ivory shadow-sm transition-transform duration-300 ${inStockOnly ? 'translate-x-[22px]' : 'translate-x-0.5'}`} />
          </span>
        </button>
      </FilterBlock>

      <div className="rounded-[3px] border border-line bg-[#fbf8f2] p-5">
        <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-champagne-dark">The Green Plum promise</span>
        <p className="mt-2.5 font-display text-[1.35rem] leading-[1.12] text-forest-900">Three layers. Built for every day.</p>
        <p className="mt-2 text-[12px] leading-[1.7] text-muted">
          Triply stainless steel construction, ready for gas and induction. GST invoice with every order.
        </p>
      </div>
    </div>
  );

  return (
    <>
      <PageHero
        eyebrow={eyebrow}
        title={invalidCategory ? 'This collection has moved.' : scope ? scope.name : title}
        copy={invalidCategory ? 'The collection you are looking for is not here. Browse the full range instead.' : scope ? scope.longDescription : 'Casseroles, biryani pots, kadhai, saucepans, tope, stockpots and sets. Every piece built from three bonded layers of stainless steel and aluminium, finished by hand-checked quality.'}
        crumb={[{ label: 'Shop', to: '/shop' }, ...(scope ? [{ label: scope.name }] : [])]}
      >
        {/* Category navigation */}
        <div className="no-scrollbar mt-10 flex gap-2 overflow-x-auto pb-1">
          <Link to="/shop" className="chip shrink-0" data-active={!categoryParam}>
            All cookware
          </Link>
          {CATEGORIES.map((cat) => (
            <Link key={cat.id} to={`/shop/${cat.slug}`} className="chip shrink-0" data-active={categoryParam === cat.slug}>
              {cat.shortName}
            </Link>
          ))}
        </div>
      </PageHero>

      {invalidCategory ? (
        <section className="bg-ivory py-24 text-center">
          <div className="container-x">
            <PackageSearch className="mx-auto h-10 w-10 text-champagne-dark" strokeWidth={1.2} />
            <h2 className="mt-5 font-display text-[2.2rem] text-forest-900">Let’s find you the right piece.</h2>
            <p className="mx-auto mt-3 max-w-md text-[13.5px] leading-relaxed text-muted">
              Explore all six families of Green Plum Triply cookware.
            </p>
            <Link to="/shop" className="btn btn-primary mt-7">
              Shop all cookware <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>
      ) : (
        <section className="bg-ivory py-12 lg:py-16">
          <div className="container-x">
            {/* Toolbar */}
            <div className="flex flex-col gap-4 border-b border-line pb-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-center gap-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-charcoal" aria-live="polite">
                  {filtered.length} {filtered.length === 1 ? 'piece' : 'pieces'}
                </p>
                {activeFilterCount > 0 ? (
                  <button type="button" onClick={clearAll} className="inline-flex items-center gap-1 text-[11px] font-semibold text-champagne-dark underline-offset-4 hover:underline">
                    Clear filters ({activeFilterCount})
                  </button>
                ) : null}
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-4 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" strokeWidth={1.6} />
                  <input
                    type="search"
                    value={search}
                    onChange={(e) => updateSearch(e.target.value)}
                    placeholder="Search this collection"
                    aria-label="Search this collection"
                    className="h-11 w-full rounded-full border border-line bg-[#fbf8f2] pl-10 pr-4 text-[12.5px] outline-none transition-colors placeholder:text-muted/70 focus:border-forest-700 sm:w-[230px]"
                  />
                </div>

                <div className="relative">
                  <label htmlFor="sort" className="sr-only">
                    Sort products
                  </label>
                  <select
                    id="sort"
                    value={sort}
                    onChange={(e) => setSort(e.target.value as SortKey)}
                    className="h-11 w-full appearance-none rounded-full border border-line bg-[#fbf8f2] pl-5 pr-10 text-[11px] font-bold uppercase tracking-[0.1em] text-charcoal outline-none transition-colors focus:border-forest-700 sm:w-[210px]"
                  >
                    {(Object.keys(SORT_LABELS) as SortKey[]).map((key) => (
                      <option key={key} value={key}>
                        {SORT_LABELS[key]}
                      </option>
                    ))}
                  </select>
                  <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted">▾</span>
                </div>

                <button
                  type="button"
                  onClick={() => setMobileFilters((v) => !v)}
                  aria-expanded={mobileFilters}
                  className="chip h-11 lg:hidden"
                  data-active={mobileFilters || activeFilterCount > 0}
                >
                  {mobileFilters ? <X className="h-3.5 w-3.5" /> : <SlidersHorizontal className="h-3.5 w-3.5" />}
                  Filters {activeFilterCount > 0 ? `(${activeFilterCount})` : ''}
                </button>
              </div>
            </div>

            <AnimatePresence initial={false}>
              {mobileFilters ? (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden lg:hidden"
                >
                  <div className="border-b border-line py-7">{filterPanel}</div>
                </motion.div>
              ) : null}
            </AnimatePresence>

            <div className="mt-9 flex gap-10 xl:gap-12">
              <aside className="hidden w-[224px] shrink-0 lg:block" aria-label="Product filters">
                <div className="sticky top-[104px]">{filterPanel}</div>
              </aside>

              <div className="min-w-0 flex-1">
                {filtered.length > 0 ? (
                  <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12 xl:grid-cols-3">
                    {filtered.map((p, i) => (
                      <Reveal key={p.id} delay={Math.min(i, 5) * 0.04} y={22}>
                        <ProductCard product={p} index={i} />
                      </Reveal>
                    ))}
                  </div>
                ) : (
                  <div className="flex min-h-[420px] flex-col items-center justify-center rounded-[3px] border border-dashed border-sand-dark bg-[#fbf8f2] px-6 text-center">
                    <PackageSearch className="h-9 w-9 text-champagne-dark" strokeWidth={1.2} />
                    <h2 className="mt-4 font-display text-[2.2rem] leading-none text-forest-900">Nothing matches just yet.</h2>
                    <p className="mt-3 max-w-sm text-[13px] leading-relaxed text-muted">
                      Try widening the price range, turning off the stock filter, or clearing your search.
                    </p>
                    <button type="button" onClick={clearAll} className="btn btn-outline btn-sm mt-6">
                      Reset all filters <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Category strip footer */}
      {!invalidCategory && (
        <section className="border-t border-line bg-[#f1ece3] py-14">
          <div className="container-x">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="eyebrow text-champagne-dark">Keep exploring</span>
                <h2 className="mt-4 font-display text-[2.1rem] leading-none text-forest-900">Other collections</h2>
              </div>
              <Link to="/shop" className="link-line text-[10.5px] font-bold uppercase tracking-[0.18em] text-forest-800">
                View all cookware <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {CATEGORIES.filter((c) => c.id !== categoryParam).slice(0, 3).map((cat) => (
                <Link key={cat.id} to={`/shop/${cat.slug}`} className="group relative flex h-[150px] items-end overflow-hidden rounded-[3px] bg-forest-900 p-5">
                  <img src={asset(cat.secondaryImage)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-55 transition-all duration-[1.1s] ease-[var(--ease-lux)] group-hover:scale-105 group-hover:opacity-70" />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 to-transparent" />
                  <div className="relative flex w-full items-end justify-between gap-3">
                    <span className="font-display text-[1.55rem] leading-none text-ivory">{cat.shortName}</span>
                    <ArrowUpRight className="h-4 w-4 text-champagne-light transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

function FilterBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-3.5 text-[10px] font-bold uppercase tracking-[0.2em] text-champagne-dark">{title}</h3>
      {children}
    </div>
  );
}
