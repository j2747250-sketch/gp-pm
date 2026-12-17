import { Link } from 'react-router-dom';
import { ArrowRight, Heart, ShoppingBag } from 'lucide-react';
import { usePageMeta } from '../lib/seo';
import { useStore } from '../store/StoreContext';
import { PageHero } from '../components/Layout';
import { ProductCard } from '../components/ProductCard';
import { Magnetic, Reveal } from '../components/ui';

export default function WishlistPage() {
  usePageMeta('Wishlist — GREEN PLUM', 'Save Green Plum pieces you love and come back to them when you are ready.');
  const { wishlist, catalog, addToCart, notify } = useStore();
  const items = wishlist
    .map((id) => catalog.find((p) => p.id === id && p.active))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const addAll = () => {
    let added = 0;
    items.forEach((p) => {
      const v = p.variants.find((x) => x.stock > 0);
      if (v) {
        addToCart(p.id, v.id, 1, true);
        added += 1;
      }
    });
    notify('Wishlist added to bag', `${added} ${added === 1 ? 'piece' : 'pieces'} moved to your bag`);
  };

  return (
    <>
      <PageHero
        eyebrow="Saved for later"
        title="Your Wishlist"
        copy="The pieces you keep coming back to. Save them here, then add them to your bag when the time is right."
        crumb={[{ label: 'Wishlist' }]}
      />

      {items.length === 0 ? (
        <section className="bg-ivory py-20 lg:py-28">
          <div className="container-x">
            <div className="mx-auto flex max-w-xl flex-col items-center text-center">
              <span className="grid h-20 w-20 place-items-center rounded-full border border-champagne/50 bg-[#fbf8f2] text-champagne-dark">
                <Heart className="h-7 w-7" strokeWidth={1.2} />
              </span>
              <h2 className="mt-6 font-display text-[2.5rem] leading-none text-forest-900">Nothing saved yet.</h2>
              <p className="mt-4 max-w-md text-[14px] leading-[1.85] text-muted">
                Tap the heart on any piece to keep it here. Your wishlist stays on this device, so it will be waiting
                when you return.
              </p>
              <Magnetic to="/shop" className="btn-primary mt-8">
                Explore the collection
              </Magnetic>
            </div>
          </div>
        </section>
      ) : (
        <section className="bg-ivory py-12 lg:py-16">
          <div className="container-x">
            <div className="flex flex-col gap-4 border-b border-line pb-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-charcoal">
                {items.length} saved {items.length === 1 ? 'piece' : 'pieces'}
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <button type="button" onClick={addAll} className="btn btn-primary btn-sm">
                  <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.6} /> Add all to bag
                </button>
                <Link to="/shop" className="link-line text-[10.5px] font-bold uppercase tracking-[0.16em] text-forest-800">
                  Continue shopping <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
              {items.map((p, i) => (
                <Reveal key={p.id} delay={i * 0.05}>
                  <ProductCard product={p} index={i} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
