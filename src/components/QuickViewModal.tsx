import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Heart, X } from 'lucide-react';
import { useStore } from '../store/StoreContext';
import { asset, discountPercent, inr, productPriceRange } from '../lib/asset';
import { useScrollLock } from '../lib/scroll';
import { QtyStepper, StockNote } from './ui';

export function QuickViewModal() {
  const { quickViewProduct: product, openQuickView, addToCart, wishlist, toggleWishlist } = useStore();
  const open = Boolean(product);
  useScrollLock(open);

  const [variantId, setVariantId] = useState<string>('');
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (!product) return;
    const preferred = product.variants.find((v) => v.stock > 0) ?? product.variants[0];
    setVariantId(preferred?.id ?? '');
    setQty(1);
  }, [product]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') openQuickView(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, openQuickView]);

  const variant = product?.variants.find((v) => v.id === variantId) ?? product?.variants[0];
  const range = product ? productPriceRange(product) : null;
  const wished = product ? wishlist.includes(product.id) : false;

  return (
    <AnimatePresence>
      {product && variant && range ? (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          role="dialog"
          aria-modal="true"
          aria-label={`Quick view — ${product.name}`}
        >
          <button
            type="button"
            aria-label="Close quick view"
            className="absolute inset-0 cursor-default bg-forest-950/65 backdrop-blur-[3px]"
            onClick={() => openQuickView(null)}
          />
          <motion.div
            initial={{ y: 40, opacity: 0, scale: 0.985 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 24, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[92svh] w-full max-w-[1020px] overflow-y-auto rounded-t-[22px] bg-ivory shadow-[0_40px_100px_-20px_rgba(0,0,0,0.55)] sm:rounded-[4px]"
          >
            <button
              type="button"
              onClick={() => openQuickView(null)}
              aria-label="Close quick view"
              className="absolute right-3 top-3 z-20 grid h-10 w-10 place-items-center rounded-full bg-ivory/90 text-forest-900 backdrop-blur transition-colors hover:bg-ivory"
            >
              <X className="h-4 w-4" strokeWidth={1.6} />
            </button>
            <div className="grid md:grid-cols-[1.02fr_1fr]">
              <div className="relative aspect-[4/3] overflow-hidden bg-ivory-2 md:aspect-auto md:min-h-[520px]">
                <img src={asset(product.images[0].src)} alt={product.images[0].alt} className="absolute inset-0 h-full w-full object-cover" />
                {product.badge ? (
                  <span className="absolute left-4 top-4 rounded-full bg-ivory/95 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-forest-900">
                    {product.badge}
                  </span>
                ) : null}
              </div>

              <div className="flex flex-col p-6 sm:p-9">
                <span className="eyebrow text-champagne-dark">{product.category.replace(/-/g, ' ')}</span>
                <h2 className="mt-4 font-display text-[clamp(1.9rem,3vw,2.6rem)] leading-[1.02] text-forest-900">{product.name}</h2>
                <p className="mt-3 text-[13.5px] leading-relaxed text-muted">{product.tagline}</p>

                <div className="mt-5 flex flex-wrap items-baseline gap-3">
                  <span className="text-[24px] font-bold tracking-tight text-ink">{inr(variant.price)}</span>
                  {variant.mrp > variant.price ? (
                    <>
                      <span className="text-[14px] text-muted line-through">{inr(variant.mrp)}</span>
                      <span className="rounded-full bg-forest-800/8 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-forest-700">
                        {discountPercent(variant.price, variant.mrp)}% off
                      </span>
                    </>
                  ) : null}
                </div>
                <p className="mt-1 text-[11px] text-muted">Inclusive of all taxes · {variant.capacity}</p>

                <div className="mt-6">
                  <div className="mb-2.5 flex items-center justify-between">
                    <span className="field-label !mb-0">Choose size</span>
                    <span className="text-[11px] text-muted">{variant.dimensions}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {product.variants.map((v) => (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setVariantId(v.id)}
                        disabled={v.stock <= 0}
                        data-active={v.id === variant.id}
                        className="chip !min-h-[38px] !px-3.5 disabled:line-through disabled:opacity-40"
                      >
                        {v.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-5">
                  <StockNote stock={variant.stock} />
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <QtyStepper value={qty} onChange={setQty} max={Math.max(1, variant.stock)} />
                  <button
                    type="button"
                    disabled={variant.stock <= 0}
                    onClick={() => {
                      addToCart(product.id, variant.id, qty);
                      openQuickView(null);
                    }}
                    className="btn btn-primary h-[50px] min-h-[50px] flex-1 !px-6 disabled:opacity-40"
                  >
                    {variant.stock > 0 ? 'Add to bag' : 'Sold out'}
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    aria-label={wished ? 'Remove from wishlist' : 'Save to wishlist'}
                    aria-pressed={wished}
                    className="grid h-[50px] w-[50px] shrink-0 place-items-center rounded-full border border-line transition-colors hover:border-forest-700"
                  >
                    <Heart className="h-4 w-4" strokeWidth={1.6} fill={wished ? 'currentColor' : 'none'} />
                  </button>
                </div>

                <Link
                  to={`/product/${product.slug}`}
                  onClick={() => openQuickView(null)}
                  className="link-line mt-7 self-start text-[11px] font-bold uppercase tracking-[0.18em] text-forest-800"
                >
                  View full details
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                </Link>

                <ul className="mt-7 grid gap-2 border-t border-line pt-5 text-[11.5px] text-muted sm:grid-cols-2">
                  <li>Triply stainless steel construction</li>
                  <li>Gas + induction compatible</li>
                  <li>Tempered glass lid</li>
                  <li>GST invoice included</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
