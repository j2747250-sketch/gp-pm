import { Link } from 'react-router-dom';
import { Eye, Heart, Plus } from 'lucide-react';
import type { Product } from '../types';
import { asset, discountPercent, inr, productPriceRange } from '../lib/asset';
import { useStore } from '../store/StoreContext';

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { addToCart, wishlist, toggleWishlist, openQuickView } = useStore();
  const range = productPriceRange(product);
  const firstInStock = product.variants.find((v) => v.stock > 0) ?? product.variants[0];
  const totalStock = product.variants.reduce((sum, v) => sum + v.stock, 0);
  const wished = wishlist.includes(product.id);
  const off = discountPercent(range.min, range.mrpMin);
  const primary = product.images[0];
  const secondary = product.images[1] ?? primary;

  return (
    <article className="group relative flex flex-col" data-index={index}>
      <div className="product-card-media relative aspect-[4/5] overflow-hidden bg-ivory-2">
        <Link
          to={`/product/${product.slug}`}
          className="absolute inset-0 z-0 block"
          aria-label={`View ${product.name}`}
          tabIndex={-1}
        >
          <img
            src={asset(primary.src)}
            alt={primary.alt}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.1s] ease-[var(--ease-lux)] group-hover:scale-[1.045]"
          />
          {secondary.src !== primary.src ? (
            <img
              src={asset(secondary.src)}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full scale-[1.06] object-cover opacity-0 transition-all duration-[1.1s] ease-[var(--ease-lux)] group-hover:scale-100 group-hover:opacity-100"
            />
          ) : null}
          <div className="absolute inset-0 bg-gradient-to-t from-forest-950/35 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
        </Link>

        {product.badge ? (
          <span className="pointer-events-none absolute left-3 top-3 z-10 inline-flex items-center rounded-full bg-ivory/95 px-3 py-1.5 text-[9px] font-bold uppercase leading-none tracking-[0.18em] text-forest-900 shadow-[0_4px_16px_rgba(8,29,22,0.08)] backdrop-blur sm:left-4 sm:top-4">
            {product.badge}
          </span>
        ) : null}

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={wished ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={wished}
          className={`absolute right-3 top-3 z-20 grid h-9 w-9 place-items-center rounded-full border backdrop-blur-md transition-all duration-300 sm:right-4 sm:top-4 ${
            wished
              ? 'border-champagne bg-ivory text-forest-900'
              : 'border-white/40 bg-ivory/80 text-forest-900 hover:border-ivory hover:bg-ivory'
          }`}
        >
          <Heart className="h-[15px] w-[15px]" strokeWidth={1.6} fill={wished ? 'currentColor' : 'none'} />
        </button>

        <div className="absolute inset-x-3 bottom-3 z-20 flex items-center justify-between gap-2 sm:inset-x-4 sm:bottom-4">
          <button
            type="button"
            onClick={() => openQuickView(product.id)}
            className="inline-flex h-10 translate-y-0 items-center gap-2 rounded-full border border-white/40 bg-ivory/90 px-4 text-[10px] font-bold uppercase tracking-[0.16em] text-forest-900 opacity-100 shadow-[0_8px_24px_rgba(8,29,22,0.16)] backdrop-blur-md transition-all duration-500 ease-[var(--ease-lux)] hover:bg-ivory md:translate-y-3 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:focus-visible:translate-y-0 md:focus-visible:opacity-100"
          >
            <Eye className="h-3.5 w-3.5" strokeWidth={1.6} />
            Quick view
          </button>
          <button
            type="button"
            onClick={() => addToCart(product.id, firstInStock?.id, 1)}
            disabled={totalStock <= 0}
            aria-label={`Add ${product.name} to bag`}
            className="grid h-10 w-10 translate-y-0 place-items-center rounded-full bg-forest-800 text-ivory shadow-[0_8px_24px_rgba(8,29,22,0.28)] transition-all duration-500 ease-[var(--ease-lux)] hover:bg-forest-950 disabled:opacity-40 md:translate-y-3 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:focus-visible:translate-y-0 md:focus-visible:opacity-100"
          >
            <Plus className="h-4 w-4" strokeWidth={1.7} />
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col pt-4 sm:pt-5">
        <div className="flex items-center justify-between gap-2 text-[9.5px] font-bold uppercase tracking-[0.2em] text-champagne-dark">
          <span>{product.category === 'cookware-sets' ? 'Cookware Set' : product.category.replace(/-/g, ' ')}</span>
          {off > 0 ? <span className="text-forest-600">{off}% off</span> : null}
        </div>
        <h3 className="mt-2 font-display text-[1.42rem] font-medium leading-[1.12] text-forest-900">
          <Link to={`/product/${product.slug}`} className="transition-colors hover:text-forest-600">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1.5 line-clamp-1 text-[12.5px] leading-relaxed text-muted">{product.tagline}</p>
        <div className="mt-3.5 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <span className="font-sans text-[15px] font-bold tracking-tight text-ink">
            {product.variants.length > 1 ? `From ${inr(range.min)}` : inr(range.min)}
          </span>
          <span className="text-[12px] text-muted/80 line-through">{inr(range.mrpMin)}</span>
          {product.variants.length > 1 ? (
            <span className="ml-auto text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
              {product.variants.length} sizes
            </span>
          ) : null}
        </div>
      </div>
    </article>
  );
}
