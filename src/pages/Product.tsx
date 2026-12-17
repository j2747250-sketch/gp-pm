import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Heart,
  MapPin,
  PackageCheck,
  ReceiptText,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
  X,
  ZoomIn,
} from 'lucide-react';
import type { CategoryId, Product, ReviewInput } from '../types';
import { asset, discountPercent, formatDate, inr, productPriceRange } from '../lib/asset';
import { checkServiceability } from '../lib/pricing';
import { usePageMeta } from '../lib/seo';
import { useScrollLock, smoothScrollTo } from '../lib/scroll';
import { useStore } from '../store/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { QtyStepper, Reveal, SectionHeading, StarInput, Stars, StockNote } from '../components/ui';
import { TriplyLayerExplainer } from '../components/TriplyVisual';

const BUNDLE_MAP: Record<CategoryId, string[]> = {
  casseroles: ['gp-kadhai-classic', 'gp-saucepan'],
  'biryani-pots': ['gp-kadhai-classic', 'gp-casserole-classic'],
  kadhais: ['gp-casserole-classic', 'gp-saucepan'],
  saucepans: ['gp-casserole-classic', 'gp-tadka-kadhai'],
  'tope-stockpots': ['gp-kadhai-classic', 'gp-casserole-classic'],
  'cookware-sets': ['gp-kadhai-classic', 'gp-tope'],
};

const CATEGORY_LABELS: Record<CategoryId, string> = {
  casseroles: 'Casseroles',
  'biryani-pots': 'Biryani Pots',
  kadhais: 'Kadhai & Woks',
  saucepans: 'Saucepans',
  'tope-stockpots': 'Tope & Stockpots',
  'cookware-sets': 'Cookware Sets',
};

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const { catalog } = useStore();
  const product = catalog.find((p) => p.slug === slug && p.active);

  if (!product) {
    return (
      <section className="bg-ivory py-28 text-center">
        <div className="container-x">
          <span className="eyebrow no-rule justify-center text-champagne-dark">Product not found</span>
          <h1 className="display mx-auto mt-5 max-w-2xl text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest-900">
            This piece isn’t on the shelf right now.
          </h1>
          <p className="mx-auto mt-5 max-w-md text-[14px] leading-relaxed text-muted">
            It may have been renamed or moved. Explore the full collection to find what you need.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/shop" className="btn btn-primary">
              Shop all cookware <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link to="/" className="btn btn-outline">
              Back to home
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return <ProductDetail key={product.id} product={product} />;
}

function ProductDetail({ product }: { product: Product }) {
  const {
    catalog,
    reviews,
    addReview,
    addToCart,
    wishlist,
    toggleWishlist,
    discountCodes,
    settings,
    user,
    orders,
    notify,
  } = useStore();
  const navigate = useNavigate();
  const bundleRef = useRef<HTMLDivElement>(null);

  const initialVariant = product.variants.find((v) => v.stock > 0) ?? product.variants[0];
  const [variantId, setVariantId] = useState(initialVariant.id);
  const [qty, setQty] = useState(1);
  const [imageIndex, setImageIndex] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const [pin, setPin] = useState('');
  const [pinResult, setPinResult] = useState<ReturnType<typeof checkServiceability> | null>(null);
  const [bundleIds, setBundleIds] = useState<string[]>([]);
  const [reviewForm, setReviewForm] = useState<Omit<ReviewInput, 'productId'>>({
    name: user?.name ?? '',
    email: user?.email ?? '',
    rating: 5,
    title: '',
    body: '',
  });
  const [reviewError, setReviewError] = useState('');
  const [reviewDone, setReviewDone] = useState(false);

  useScrollLock(lightbox);

  const variant = product.variants.find((v) => v.id === variantId) ?? product.variants[0];
  const range = productPriceRange(product);
  const totalStock = product.variants.reduce((sum, v) => sum + v.stock, 0);
  const off = discountPercent(variant.price, variant.mrp);
  const wished = wishlist.includes(product.id);
  const currentImage = product.images[imageIndex] ?? product.images[0];

  const productReviews = useMemo(
    () => reviews.filter((r) => r.productId === product.id && r.status === 'published'),
    [reviews, product.id],
  );
  const avgRating = productReviews.length
    ? productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length
    : 0;

  const complements = useMemo(() => {
    const ids = BUNDLE_MAP[product.category];
    return ids
      .map((id) => catalog.find((p) => p.id === id && p.active && p.id !== product.id))
      .filter((p): p is Product => Boolean(p));
  }, [catalog, product.category, product.id]);

  const related = useMemo(() => {
    const active = catalog.filter((p) => p.active && p.id !== product.id);
    const same = active.filter((p) => p.category === product.category);
    const best = active.filter((p) => p.bestseller && p.category !== product.category);
    return [...same, ...best].slice(0, 4);
  }, [catalog, product.id, product.category]);

  const activeOffers = discountCodes.filter((c) => c.active).slice(0, 3);

  useEffect(() => {
    setVariantId(initialVariant.id);
    setQty(1);
    setImageIndex(0);
    setLightbox(false);
    setPin('');
    setPinResult(null);
    setReviewDone(false);
    setReviewError('');
    // Only reset when the product changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product.id]);

  useEffect(() => {
    setBundleIds(complements.filter((p) => p.variants.some((v) => v.stock > 0)).map((p) => p.id));
  }, [complements]);

  useEffect(() => {
    setQty((q) => Math.max(1, Math.min(q, Math.max(1, variant.stock))));
  }, [variant.id, variant.stock]);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(false);
      if (e.key === 'ArrowRight') setImageIndex((i) => (i + 1) % product.images.length);
      if (e.key === 'ArrowLeft') setImageIndex((i) => (i - 1 + product.images.length) % product.images.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox, product.images.length]);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    sku: variant.sku,
    brand: { '@type': 'Brand', name: 'Green Plum' },
    category: CATEGORY_LABELS[product.category],
    material: 'Triply stainless steel (304 inner, aluminium core, 430 magnetic outer)',
    image: [asset(product.images[0].src)],
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'INR',
      lowPrice: range.min,
      highPrice: range.max,
      offerCount: product.variants.length,
      availability: totalStock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
    },
    ...(productReviews.length > 0
      ? {
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: Number(avgRating.toFixed(1)),
            reviewCount: productReviews.length,
          },
        }
      : {}),
  };

  usePageMeta(
    `${product.name} — GREEN PLUM`,
    `${product.tagline} ${product.description}`.slice(0, 158),
    jsonLd,
  );

  const specRows: [string, string][] = [
    ['Material composition', 'Triply — 304 stainless steel inner · aluminium core · 430 magnetic stainless steel outer'],
    ['Construction', 'Three-layer bonded construction'],
    ['Finish', 'Mirror-polished stainless steel'],
    ['Capacity', variant.capacity],
    ['Dimensions', variant.dimensions],
    ['Weight', variant.weight],
    ['Cooktop compatibility', 'Gas and induction'],
    ['Lid', product.lid],
    ['Handles', product.handles],
    ['SKU', variant.sku],
    ['HSN code', product.hsn],
  ];

  // Frequently bought together
  const bundleEntries = [
    { product, variant, selected: true, locked: true },
    ...complements.map((p) => {
      const v = p.variants.find((x) => x.stock > 0) ?? p.variants[0];
      return { product: p, variant: v, selected: bundleIds.includes(p.id) && v.stock > 0, locked: false };
    }),
  ];
  const selectedBundle = bundleEntries.filter((e) => e.selected && e.variant.stock > 0);
  const bundleTotal = selectedBundle.reduce((sum, e) => sum + e.variant.price, 0);
  const bundleMrp = selectedBundle.reduce((sum, e) => sum + e.variant.mrp, 0);

  const addCurrentToBag = () => addToCart(product.id, variant.id, qty);
  const buyNow = () => {
    addToCart(product.id, variant.id, qty, true);
    navigate('/checkout');
  };
  const addBundle = () => {
    selectedBundle.forEach((entry) => addToCart(entry.product.id, entry.variant.id, 1, true));
    notify('Bundle added to your bag', `${selectedBundle.length} pieces · ${inr(bundleTotal)}`, product.images[0].src);
  };

  const submitPin = (e: React.FormEvent) => {
    e.preventDefault();
    setPinResult(checkServiceability(pin, settings.codEnabled));
  };

  const submitReview = (e: React.FormEvent) => {
    e.preventDefault();
    setReviewError('');
    const name = reviewForm.name.trim();
    const email = reviewForm.email.trim();
    const title = reviewForm.title.trim();
    const body = reviewForm.body.trim();
    if (name.length < 2) return setReviewError('Please add your name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setReviewError('Please add a valid email address.');
    if (!title) return setReviewError('Please add a short review title.');
    if (body.length < 15) return setReviewError('Please share at least a sentence or two about your experience.');
    const saved = addReview({ productId: product.id, name, email, rating: reviewForm.rating, title, body });
    setReviewDone(true);
    setReviewForm({ name, email, rating: 5, title: '', body: '' });
    notify(
      saved.verified ? 'Verified review published' : 'Review published',
      saved.verified ? 'Thank you for sharing your experience.' : 'It will show as a standard review until an order matches this email.',
    );
  };

  const scrollToReviews = () => {
    smoothScrollTo('#reviews');
  };

  return (
    <>
      <div className="bg-ivory pb-24 lg:pb-0">
        <div className="container-x pt-7 sm:pt-9">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-muted">
            <Link to="/" className="transition-colors hover:text-forest-800">Home</Link>
            <span className="text-sand-dark">/</span>
            <Link to="/shop" className="transition-colors hover:text-forest-800">Shop</Link>
            <span className="text-sand-dark">/</span>
            <Link to={`/shop/${product.category}`} className="transition-colors hover:text-forest-800">{CATEGORY_LABELS[product.category]}</Link>
            <span className="text-sand-dark">/</span>
            <span className="text-forest-800">{product.variants.length > 1 ? product.name : product.badge ?? 'Piece'}</span>
          </nav>

          <div className="mt-7 grid gap-9 lg:grid-cols-12 lg:gap-12 xl:gap-16">
            {/* ───────── Gallery ───────── */}
            <div className="lg:col-span-7">
              <div className="grid gap-3 sm:grid-cols-[76px_1fr] lg:grid-cols-[86px_1fr] lg:gap-4">
                <div className="no-scrollbar order-2 flex gap-2.5 overflow-x-auto sm:order-1 sm:flex-col">
                  {product.images.map((image, i) => (
                    <button
                      key={`${image.src}-${i}`}
                      type="button"
                      onClick={() => setImageIndex(i)}
                      aria-label={`View image ${i + 1}: ${image.label}`}
                      aria-pressed={i === imageIndex}
                      className={`relative aspect-square w-[64px] shrink-0 overflow-hidden rounded-[2px] border-2 bg-ivory-2 transition-all duration-300 sm:w-full ${
                        i === imageIndex ? 'border-forest-800' : 'border-transparent opacity-65 hover:opacity-100'
                      }`}
                    >
                      <img src={asset(image.src)} alt="" className="h-full w-full object-cover" loading="lazy" />
                    </button>
                  ))}
                </div>

                <div className="relative order-1 sm:order-2">
                  <div className="group relative aspect-[4/5] overflow-hidden rounded-[3px] bg-ivory-2 sm:aspect-[5/5.4] lg:aspect-[5/5.7]">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={`${currentImage.src}-${imageIndex}`}
                        src={asset(currentImage.src)}
                        alt={currentImage.alt}
                        onClick={() => setLightbox(true)}
                        initial={{ opacity: 0, scale: 1.035 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.985 }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-0 h-full w-full cursor-zoom-in object-cover"
                        fetchPriority={imageIndex === 0 ? 'high' : 'auto'}
                      />
                    </AnimatePresence>
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-950/20 via-transparent to-transparent" />

                    <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                      {product.badge ? (
                        <span className="rounded-full bg-ivory/95 px-3.5 py-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-forest-900 shadow-sm backdrop-blur">
                          {product.badge}
                        </span>
                      ) : null}
                      <span className="rounded-full border border-white/30 bg-forest-950/30 px-3.5 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-ivory backdrop-blur">
                        Triply stainless steel
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleWishlist(product.id)}
                      aria-label={wished ? 'Remove from wishlist' : 'Save to wishlist'}
                      aria-pressed={wished}
                      className={`absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full border backdrop-blur-md transition-all duration-300 ${
                        wished ? 'border-champagne bg-ivory text-forest-900' : 'border-white/40 bg-ivory/85 text-forest-900 hover:bg-ivory'
                      }`}
                    >
                      <Heart className="h-4 w-4" strokeWidth={1.6} fill={wished ? 'currentColor' : 'none'} />
                    </button>

                    <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                      <span className="rounded-full border border-white/25 bg-forest-950/35 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-ivory/90 backdrop-blur-md">
                        {currentImage.label}
                      </span>
                      <button
                        type="button"
                        onClick={() => setLightbox(true)}
                        aria-label="Open full-screen image"
                        className="pointer-events-auto grid h-10 w-10 place-items-center rounded-full border border-white/30 bg-forest-950/35 text-ivory backdrop-blur-md transition-colors hover:bg-forest-950/65"
                      >
                        <ZoomIn className="h-4 w-4" strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>
                  <p className="mt-3 text-center text-[10px] uppercase tracking-[0.16em] text-muted/70 sm:text-left">
                    {String(imageIndex + 1).padStart(2, '0')} / {String(product.images.length).padStart(2, '0')} · Select a thumbnail or open full screen
                  </p>
                </div>
              </div>
            </div>

            {/* ───────── Info ───────── */}
            <div className="lg:col-span-5">
              <Link to={`/shop/${product.category}`} className="eyebrow text-champagne-dark">
                {CATEGORY_LABELS[product.category]}
              </Link>
              <h1 className="mt-4 font-display text-[clamp(2.45rem,4.4vw,4rem)] font-medium leading-[0.94] tracking-[-0.02em] text-forest-900">
                {product.name}
              </h1>
              <p className="mt-4 max-w-lg text-[14px] leading-[1.8] text-muted">{product.tagline}</p>

              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
                {productReviews.length > 0 ? (
                  <button type="button" onClick={scrollToReviews} className="inline-flex items-center gap-2">
                    <Stars value={avgRating} size={14} />
                    <span className="text-[12px] font-semibold text-charcoal">{avgRating.toFixed(1)}</span>
                    <span className="text-[12px] text-muted underline-offset-4 hover:underline">({productReviews.length} {productReviews.length === 1 ? 'review' : 'reviews'})</span>
                  </button>
                ) : (
                  <button type="button" onClick={scrollToReviews} className="inline-flex items-center gap-2 text-[12px] text-muted underline-offset-4 hover:text-forest-800 hover:underline">
                    <Star className="h-3.5 w-3.5 text-champagne-dark" strokeWidth={1.5} />
                    No reviews yet · Be the first to review
                  </button>
                )}
                <span className="hidden h-3 w-px bg-line sm:block" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-forest-700">Gas + induction ready</span>
              </div>

              <div className="mt-7 flex flex-wrap items-end gap-x-3.5 gap-y-2 border-t border-line pt-7">
                <span className="text-[30px] font-bold leading-none tracking-tight text-ink">{inr(variant.price)}</span>
                {variant.mrp > variant.price ? (
                  <>
                    <span className="pb-0.5 text-[15px] text-muted line-through">{inr(variant.mrp)}</span>
                    <span className="mb-0.5 rounded-full bg-forest-800/8 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-forest-700">
                      Save {off}%
                    </span>
                  </>
                ) : null}
              </div>
              <p className="mt-2 text-[11.5px] text-muted">Inclusive of all taxes · {variant.capacity}</p>

              {/* Variants */}
              <div className="mt-7">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <span className="field-label !mb-0">Choose size</span>
                  <span className="text-[11.5px] text-muted">{variant.dimensions}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setVariantId(v.id)}
                      aria-pressed={v.id === variant.id}
                      disabled={v.stock <= 0}
                      data-active={v.id === variant.id}
                      className="chip !min-h-[44px] !px-4 disabled:line-through disabled:opacity-40"
                      title={v.stock <= 0 ? 'Out of stock' : `${v.capacity} · ${inr(v.price)}`}
                    >
                      {v.label}
                      {v.id === variant.id ? <Check className="h-3 w-3" strokeWidth={2} /> : null}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                <StockNote stock={variant.stock} />
                <span className="text-[10px] uppercase tracking-[0.14em] text-muted/80">SKU {variant.sku}</span>
              </div>

              {/* Add to cart */}
              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <QtyStepper value={qty} onChange={setQty} max={Math.max(1, variant.stock)} />
                <button
                  type="button"
                  onClick={addCurrentToBag}
                  disabled={variant.stock <= 0}
                  className="btn btn-primary h-[50px] min-h-[50px] flex-1 !px-5"
                >
                  <ShoppingBag className="h-4 w-4" strokeWidth={1.6} />
                  {variant.stock > 0 ? 'Add to bag' : 'Sold out'}
                </button>
              </div>
              <button
                type="button"
                onClick={buyNow}
                disabled={variant.stock <= 0}
                className="btn btn-outline mt-2.5 w-full"
              >
                Buy it now <ArrowRight className="h-3.5 w-3.5" />
              </button>

              {/* Offers */}
              {activeOffers.length > 0 || settings.freeShippingThreshold > 0 ? (
                <div className="mt-6 rounded-[3px] border border-champagne/40 bg-[#fbf7ef] p-4 sm:p-5">
                  <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-champagne-dark">
                    <Sparkles className="h-3.5 w-3.5" strokeWidth={1.6} /> Offers for you
                  </div>
                  <ul className="mt-3 space-y-2">
                    {activeOffers.map((code) => (
                      <li key={code.code} className="flex items-start gap-2.5 text-[12px] leading-relaxed text-charcoal/80">
                        <span className="mt-px shrink-0 rounded-[2px] border border-dashed border-champagne-dark/60 bg-ivory px-2 py-0.5 text-[10px] font-bold tracking-[0.08em] text-forest-900">
                          {code.code}
                        </span>
                        <span>{code.description}</span>
                      </li>
                    ))}
                    <li className="flex items-start gap-2.5 text-[12px] leading-relaxed text-charcoal/80">
                      <Truck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-champagne-dark" strokeWidth={1.6} />
                      <span>Complimentary shipping on orders above {inr(settings.freeShippingThreshold)}.</span>
                    </li>
                  </ul>
                </div>
              ) : null}

              {/* PIN checker */}
              <div className="mt-6 border-t border-line pt-6">
                <span className="field-label">Check delivery</span>
                <form onSubmit={submitPin} className="flex gap-2.5" noValidate>
                  <div className="relative flex-1">
                    <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" strokeWidth={1.5} />
                    <input
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      value={pin}
                      onChange={(e) => {
                        setPin(e.target.value.replace(/\D/g, '').slice(0, 6));
                        setPinResult(null);
                      }}
                      placeholder="Enter 6-digit PIN code"
                      aria-label="Delivery PIN code"
                      className="field !pl-10"
                    />
                  </div>
                  <button type="submit" className="btn btn-outline btn-sm h-[50px] min-h-[50px] !px-5">
                    Check
                  </button>
                </form>
                <AnimatePresence mode="wait">
                  {pinResult ? (
                    <motion.div
                      key={`${pinResult.pin}-${pinResult.serviceable}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className={`mt-3 flex items-start gap-2.5 rounded-[3px] px-3.5 py-3 text-[12px] leading-relaxed ${
                        pinResult.serviceable ? 'bg-forest-800/6 text-forest-800' : 'bg-[#f7e9e7] text-[#8c332b]'
                      }`}
                    >
                      {pinResult.serviceable ? <Truck className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.6} /> : <X className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.6} />}
                      <span>{pinResult.message}</span>
                    </motion.div>
                  ) : (
                    <p className="mt-2.5 text-[11.5px] leading-relaxed text-muted">
                      Enter your PIN code for an estimated delivery window. Estimate only; the exact date is confirmed when your order ships.
                    </p>
                  )}
                </AnimatePresence>
              </div>

              {/* Trust row */}
              <div className="mt-6 grid grid-cols-3 gap-2 border-t border-line pt-5">
                {[
                  { icon: Truck, top: 'Fast dispatch', sub: 'Usually in 1–2 days' },
                  { icon: RotateCcw, top: `${settings.returnWindowDays}-day returns`, sub: 'Unused, original pack' },
                  { icon: ReceiptText, top: 'GST invoice', sub: 'Download from order' },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.top} className="flex flex-col items-start gap-1.5">
                      <Icon className="h-[18px] w-[18px] text-champagne-dark" strokeWidth={1.4} />
                      <p className="text-[11px] font-bold leading-tight text-charcoal">{item.top}</p>
                      <p className="text-[10px] leading-snug text-muted">{item.sub}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* ───────── Description, features & care ───────── */}
        <section className="mt-16 border-t border-line bg-[#f7f3ec] py-14 sm:mt-20 lg:py-20">
          <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <Reveal>
                <span className="eyebrow text-champagne-dark">The piece</span>
                <h2 className="display mt-4 text-[clamp(2.2rem,4vw,3.8rem)] text-forest-900">
                  Made for the way you <em className="font-light italic text-forest-600">actually cook.</em>
                </h2>
              </Reveal>
              <Reveal delay={0.08}>
                <div className="prose-lux mt-6 max-w-2xl">
                  <p>{product.description}</p>
                  <p>{product.story}</p>
                </div>
              </Reveal>
              <div className="mt-9 grid gap-x-8 gap-y-6 sm:grid-cols-2">
                {product.features.slice(0, 6).map((f, i) => (
                  <Reveal key={f.title} delay={i * 0.05}>
                    <div className="border-t border-line pt-4">
                      <span className="font-display text-[1rem] italic text-champagne-dark">0{i + 1}</span>
                      <h3 className="mt-1.5 font-display text-[1.36rem] leading-tight text-forest-900">{f.title}</h3>
                      <p className="mt-1.5 text-[12.5px] leading-[1.7] text-muted">{f.text}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <Reveal>
                <div className="rounded-[3px] border border-line bg-ivory p-6 sm:p-8">
                  <span className="eyebrow text-champagne-dark">Specifications</span>
                  <h3 className="mt-3 font-display text-[2rem] leading-none text-forest-900">{variant.label}</h3>
                  <p className="mt-2 text-[11.5px] text-muted">Details shown for the selected size. SKU {variant.sku}.</p>
                  <dl className="mt-6 divide-y divide-line border-t border-line text-[12.5px]">
                    {specRows.map(([label, value]) => (
                      <div key={label} className="grid grid-cols-[124px_1fr] gap-3 py-3 sm:grid-cols-[150px_1fr]">
                        <dt className="font-semibold text-charcoal/70">{label}</dt>
                        <dd className="text-charcoal">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Reveal>

              <Reveal delay={0.08} className="mt-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="rounded-[3px] border border-line bg-ivory p-6">
                    <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-champagne-dark">
                      <PackageCheck className="h-3.5 w-3.5" strokeWidth={1.6} /> In the box
                    </div>
                    <ul className="mt-4 space-y-2.5 text-[12.5px] leading-relaxed text-charcoal/80">
                      {product.included.map((item) => (
                        <li key={item} className="flex gap-2">
                          <Check className="mt-1 h-3 w-3 shrink-0 text-forest-600" strokeWidth={2} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-[3px] border border-line bg-ivory p-6">
                    <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-champagne-dark">
                      <ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.6} /> Care & use
                    </div>
                    <ul className="mt-4 space-y-2.5 text-[12.5px] leading-relaxed text-charcoal/80">
                      {product.care.map((item) => (
                        <li key={item} className="flex gap-2">
                          <Check className="mt-1 h-3 w-3 shrink-0 text-forest-600" strokeWidth={2} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.1} className="mt-5">
                <div className="rounded-[3px] bg-[#f1ece3] p-6 text-[12.5px] leading-[1.8] text-charcoal/75">
                  <p className="font-semibold text-forest-900">Shipping & returns</p>
                  <p className="mt-2">
                    Orders are usually dispatched within 1–2 business days. If your piece arrives damaged or is not as
                    described, contact us within 48 hours with photos. Unused items in original packaging can be
                    returned within {settings.returnWindowDays} days of delivery.
                  </p>
                  <Link to="/#faq" className="link-line mt-3 text-[10.5px] font-bold uppercase tracking-[0.16em] text-forest-800">
                    Read full policy
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ───────── Triply explainer ───────── */}
        <section className="relative overflow-hidden bg-forest-900 py-16 text-ivory grain lg:py-20">
          <div className="pointer-events-none absolute -right-32 top-0 h-[420px] w-[420px] rounded-full bg-champagne/10 blur-[120px]" />
          <div className="container-x relative">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <Reveal>
                  <span className="eyebrow text-champagne-light">Inside this piece</span>
                </Reveal>
                <Reveal delay={0.07}>
                  <h2 className="display mt-4 text-[clamp(2.1rem,4.2vw,3.9rem)] text-ivory">
                    Three layers. <em className="font-light italic text-champagne-light">One extraordinary</em> cooking experience.
                  </h2>
                </Reveal>
              </div>
              <Reveal delay={0.12}>
                <div className="flex flex-wrap gap-4">
                  <Link to="/#triply" className="btn btn-ghost btn-sm">
                    See the interactive story
                  </Link>
                </div>
              </Reveal>
            </div>
            <div className="mt-9">
              <TriplyLayerExplainer />
            </div>
            <p className="mt-6 max-w-2xl text-[11.5px] leading-relaxed text-ivory/40">
              Layer purposes: the 304 stainless steel inner surface meets your food; the aluminium core spreads heat
              across the base and walls; the 430 magnetic stainless steel exterior is what makes induction cooking
              possible.
            </p>
          </div>
        </section>

        {/* ───────── Frequently bought together ───────── */}
        {complements.length > 0 ? (
          <section className="border-b border-line bg-[#f1ece3] py-14 lg:py-16" ref={bundleRef}>
            <div className="container-x">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <span className="eyebrow text-champagne-dark">Better together</span>
                  <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-none text-forest-900">
                    Frequently bought together
                  </h2>
                </div>
                <p className="max-w-sm text-[12.5px] leading-relaxed text-muted">
                  Pair this piece with two kitchen essentials. Tick or untick any item to build your own set.
                </p>
              </div>

              <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_290px] lg:items-center">
                <div className="flex flex-col gap-3 md:flex-row md:items-center">
                  {bundleEntries.map((entry, i) => {
                    const soldOut = entry.variant.stock <= 0;
                    const selected = entry.selected && !soldOut;
                    return (
                      <div key={entry.product.id} className="flex flex-1 items-center gap-3">
                        {i > 0 ? <span className="hidden shrink-0 font-display text-[1.8rem] font-light text-champagne-dark md:block">+</span> : null}
                        <div className={`flex min-w-0 flex-1 items-center gap-3.5 rounded-[3px] border bg-ivory p-3 transition-colors ${selected ? 'border-forest-800/35' : 'border-line'}`}>
                          <button
                            type="button"
                            role="checkbox"
                            aria-checked={selected}
                            aria-label={`${selected ? 'Remove' : 'Add'} ${entry.product.name} ${selected ? 'from' : 'to'} bundle`}
                            disabled={entry.locked || soldOut}
                            onClick={() =>
                              setBundleIds((prev) =>
                                prev.includes(entry.product.id) ? prev.filter((id) => id !== entry.product.id) : [...prev, entry.product.id],
                              )
                            }
                            className={`grid h-5 w-5 shrink-0 place-items-center rounded-[2px] border transition-colors ${
                              selected ? 'border-forest-800 bg-forest-800 text-ivory' : 'border-sand-dark bg-ivory'
                            } ${entry.locked ? 'opacity-60' : ''}`}
                          >
                            {selected ? <Check className="h-3 w-3" strokeWidth={2.4} /> : null}
                          </button>
                          <Link to={`/product/${entry.product.slug}`} className="h-[64px] w-[56px] shrink-0 overflow-hidden bg-ivory-2">
                            <img src={asset(entry.product.images[0].src)} alt="" className="h-full w-full object-cover" loading="lazy" />
                          </Link>
                          <div className="min-w-0 flex-1">
                            <p className="line-clamp-2 font-display text-[1.02rem] leading-[1.12] text-forest-900">{entry.product.name}</p>
                            <p className="mt-1 text-[10.5px] text-muted">
                              {entry.locked ? `${variant.label} · This piece` : soldOut ? 'Out of stock' : entry.variant.label}
                            </p>
                            <p className="mt-1 text-[12px] font-bold text-ink">{inr(entry.variant.price)}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="rounded-[3px] border border-line bg-ivory p-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-charcoal">Bundle total</span>
                    <span className="text-[22px] font-bold tracking-tight text-ink">{inr(bundleTotal)}</span>
                  </div>
                  {bundleMrp > bundleTotal ? (
                    <p className="mt-1 text-[11.5px] text-forest-700">
                      You save {inr(bundleMrp - bundleTotal)} ({selectedBundle.length} {selectedBundle.length === 1 ? 'piece' : 'pieces'})
                    </p>
                  ) : (
                    <p className="mt-1 text-[11.5px] text-muted">{selectedBundle.length} {selectedBundle.length === 1 ? 'piece' : 'pieces'} selected</p>
                  )}
                  <button type="button" onClick={addBundle} disabled={selectedBundle.length === 0} className="btn btn-primary mt-4 w-full">
                    <ShoppingBag className="h-4 w-4" strokeWidth={1.6} /> Add bundle to bag
                  </button>
                  <p className="mt-2.5 text-[10.5px] leading-relaxed text-muted">Current piece is added in {variant.label}.</p>
                </div>
              </div>
            </div>
          </section>
        ) : null}

        {/* ───────── Reviews ───────── */}
        <section id="reviews" className="scroll-mt-24 bg-ivory py-16 lg:py-20">
          <div className="container-x">
            <SectionHeading
              eyebrow="Reviews"
              title={
                <>
                  Real pieces. <em className="font-light italic text-forest-600">Real reviews.</em>
                </>
              }
              copy="Reviews are welcome from everyone and marked as verified when the reviewer’s email matches an order for this piece."
            />

            <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-7">
                {productReviews.length > 0 ? (
                  <>
                    <div className="flex flex-wrap items-center gap-5 rounded-[3px] border border-line bg-[#fbf8f2] p-6">
                      <div className="text-center">
                        <p className="font-display text-[3.2rem] leading-none text-forest-900">{avgRating.toFixed(1)}</p>
                        <Stars value={avgRating} size={15} className="mt-2" />
                        <p className="mt-1.5 text-[11px] text-muted">{productReviews.length} {productReviews.length === 1 ? 'review' : 'reviews'}</p>
                      </div>
                      <div className="h-16 w-px bg-line max-sm:hidden" />
                      <p className="min-w-[200px] flex-1 text-[12.5px] leading-relaxed text-muted">
                        {productReviews.filter((r) => r.verified).length} verified {productReviews.filter((r) => r.verified).length === 1 ? 'purchase' : 'purchases'} · Published as written.
                      </p>
                    </div>
                    <div className="mt-7 divide-y divide-line border-t border-line">
                      {productReviews.map((r) => (
                        <article key={r.id} className="py-6">
                          <div className="flex flex-wrap items-center gap-3">
                            <Stars value={r.rating} size={14} />
                            {r.verified ? (
                              <span className="inline-flex items-center gap-1 rounded-full bg-forest-800/8 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-forest-700">
                                <ShieldCheck className="h-3 w-3" strokeWidth={1.8} /> Verified buyer
                              </span>
                            ) : (
                              <span className="rounded-full bg-sand/70 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-muted">Review</span>
                            )}
                            <span className="ml-auto text-[11px] text-muted">{formatDate(r.createdAt)}</span>
                          </div>
                          <h3 className="mt-3 font-display text-[1.5rem] leading-tight text-forest-900">{r.title}</h3>
                          <p className="mt-2 max-w-2xl text-[13px] leading-[1.85] text-charcoal/78">{r.body}</p>
                          <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">{r.name}</p>
                        </article>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="rounded-[3px] border border-dashed border-sand-dark bg-[#fbf8f2] px-6 py-10 text-center sm:px-10">
                    <span className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-champagne/50 text-champagne-dark">
                      <Star className="h-5 w-5" strokeWidth={1.3} />
                    </span>
                    <h3 className="mt-4 font-display text-[1.9rem] leading-none text-forest-900">No reviews for this piece yet.</h3>
                    <p className="mx-auto mt-3 max-w-md text-[13px] leading-relaxed text-muted">
                      If you have cooked with it, share your experience using the form. Honest feedback helps the next
                      home cook choose well.
                    </p>
                  </div>
                )}
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-[3px] border border-line bg-[#fbf8f2] p-6 sm:p-8">
                  <span className="eyebrow no-rule text-champagne-dark">Write a review</span>
                  <h3 className="mt-3 font-display text-[2rem] leading-none text-forest-900">Cooked with it? Tell us.</h3>

                  {reviewDone ? (
                    <div className="mt-6 rounded-[3px] border border-forest-700/20 bg-forest-800/6 p-5">
                      <span className="grid h-10 w-10 place-items-center rounded-full bg-forest-800 text-ivory">
                        <Check className="h-4 w-4" strokeWidth={2} />
                      </span>
                      <p className="mt-3 font-display text-[1.5rem] leading-tight text-forest-900">Thank you for sharing.</p>
                      <p className="mt-1.5 text-[12.5px] leading-relaxed text-charcoal/75">
                        Your review is now published above. You can write another one anytime.
                      </p>
                      <button type="button" onClick={() => setReviewDone(false)} className="link-line mt-4 text-[10.5px] font-bold uppercase tracking-[0.16em] text-forest-800">
                        Write another review
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={submitReview} className="mt-6 space-y-5" noValidate>
                      <div>
                        <span className="field-label">Your rating</span>
                        <StarInput value={reviewForm.rating} onChange={(rating) => setReviewForm((f) => ({ ...f, rating }))} />
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="review-name" className="field-label">Name</label>
                          <input id="review-name" className="field" value={reviewForm.name} onChange={(e) => setReviewForm((f) => ({ ...f, name: e.target.value }))} placeholder="Your name" autoComplete="name" />
                        </div>
                        <div>
                          <label htmlFor="review-email" className="field-label">Email</label>
                          <input id="review-email" type="email" className="field" value={reviewForm.email} onChange={(e) => setReviewForm((f) => ({ ...f, email: e.target.value }))} placeholder="you@email.com" autoComplete="email" />
                        </div>
                      </div>
                      <p className="-mt-2 text-[10.5px] leading-relaxed text-muted">Your email is never published. It is used only to verify your purchase.</p>
                      <div>
                        <label htmlFor="review-title" className="field-label">Review title</label>
                        <input id="review-title" className="field" value={reviewForm.title} onChange={(e) => setReviewForm((f) => ({ ...f, title: e.target.value }))} placeholder="Sum it up in a line" />
                      </div>
                      <div>
                        <label htmlFor="review-body" className="field-label">Your review</label>
                        <textarea id="review-body" rows={4} className="field" value={reviewForm.body} onChange={(e) => setReviewForm((f) => ({ ...f, body: e.target.value }))} placeholder="How does it cook? How does it feel in hand?" />
                      </div>
                      {reviewError ? <p className="field-error" role="alert">{reviewError}</p> : null}
                      <button type="submit" className="btn btn-primary w-full">
                        Publish review
                      </button>
                      {user && orders.some((o) => o.customer.email.toLowerCase() === user.email.toLowerCase() && o.items.some((i) => i.productId === product.id)) ? (
                        <p className="text-center text-[11px] text-forest-700">We found an order for this piece on your account. Your review will be marked verified.</p>
                      ) : null}
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ───────── Related ───────── */}
        {related.length > 0 ? (
          <section className="border-t border-line bg-[#f1ece3] py-14 lg:py-20">
            <div className="container-x">
              <SectionHeading
                align="split"
                eyebrow="You may also like"
                title={
                  <>
                    Complete the <em className="font-light italic text-forest-600">kitchen.</em>
                  </>
                }
                action={
                  <Link to="/shop" className="link-line text-[10.5px] font-bold uppercase tracking-[0.18em] text-forest-800">
                    View all cookware <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                }
              />
              <div className="mt-9 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
                {related.map((p, i) => (
                  <Reveal key={p.id} delay={i * 0.06}>
                    <ProductCard product={p} index={i} />
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        ) : null}
      </div>

      {/* Mobile sticky add to cart */}
      <div className="fixed inset-x-0 bottom-0 z-[60] border-t border-line bg-ivory/95 px-4 py-3 shadow-[0_-14px_40px_-24px_rgba(8,29,22,0.4)] backdrop-blur-xl lg:hidden">
        <div className="mx-auto flex max-w-xl items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate font-display text-[1.08rem] leading-tight text-forest-900">{product.name}</p>
            <p className="mt-0.5 text-[11px] text-muted">
              <span className="font-bold text-ink">{inr(variant.price)}</span> · {variant.label}
            </p>
          </div>
          <button
            type="button"
            onClick={addCurrentToBag}
            disabled={variant.stock <= 0}
            className="btn btn-primary btn-sm !min-h-[46px] shrink-0 !px-5"
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={1.6} />
            {variant.stock > 0 ? 'Add to bag' : 'Sold out'}
          </button>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox ? (
          <motion.div
            className="fixed inset-0 z-[125] flex flex-col bg-forest-950/96 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${product.name} image viewer`}
          >
            <div className="flex items-center justify-between px-5 py-4 text-ivory sm:px-8">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-champagne-light">
                {product.name} · {currentImage.label}
              </span>
              <button type="button" onClick={() => setLightbox(false)} aria-label="Close image viewer" className="grid h-11 w-11 place-items-center rounded-full border border-white/20 transition-colors hover:bg-white/10">
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>
            <div className="relative flex flex-1 items-center justify-center px-4 pb-6 sm:px-16">
              <button
                type="button"
                onClick={() => setImageIndex((i) => (i - 1 + product.images.length) % product.images.length)}
                aria-label="Previous image"
                className="absolute left-3 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-forest-950/50 text-ivory transition-colors hover:bg-white/15 sm:left-7"
              >
                <ArrowLeft className="h-5 w-5" strokeWidth={1.5} />
              </button>
              <motion.img
                key={currentImage.src}
                src={asset(currentImage.src)}
                alt={currentImage.alt}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="max-h-full max-w-full rounded-[2px] object-contain"
              />
              <button
                type="button"
                onClick={() => setImageIndex((i) => (i + 1) % product.images.length)}
                aria-label="Next image"
                className="absolute right-3 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-forest-950/50 text-ivory transition-colors hover:bg-white/15 sm:right-7"
              >
                <ArrowRight className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>
            <div className="flex justify-center gap-2.5 pb-6">
              {product.images.map((image, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setImageIndex(i)}
                  aria-label={`Show image ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${i === imageIndex ? 'w-8 bg-champagne' : 'w-3 bg-white/25 hover:bg-white/50'}`}
                />
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
