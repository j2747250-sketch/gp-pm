import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../store/StoreContext';
import { asset, inr } from '../lib/asset';
import { useScrollLock } from '../lib/scroll';
import { QtyStepper } from './ui';

export function CartDrawer() {
  const {
    cartOpen,
    setCartOpen,
    cartItems,
    cartCount,
    cartSubtotal,
    cartMrpTotal,
    updateQty,
    removeFromCart,
    settings,
  } = useStore();
  useScrollLock(cartOpen);

  useEffect(() => {
    if (!cartOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCartOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [cartOpen, setCartOpen]);

  const remaining = Math.max(0, settings.freeShippingThreshold - cartSubtotal);
  const progress = Math.min(100, (cartSubtotal / settings.freeShippingThreshold) * 100);
  const savings = Math.max(0, cartMrpTotal - cartSubtotal);
  const close = () => setCartOpen(false);

  return (
    <AnimatePresence>
      {cartOpen ? (
        <motion.div
          className="fixed inset-0 z-[105]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          role="dialog"
          aria-modal="true"
          aria-label="Shopping bag"
        >
          <button type="button" aria-label="Close bag" className="absolute inset-0 cursor-default bg-forest-950/60 backdrop-blur-[3px]" onClick={close} />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 top-0 flex h-full w-full max-w-[450px] flex-col bg-ivory shadow-[-30px_0_80px_-30px_rgba(0,0,0,0.45)]"
          >
            <div className="flex items-center justify-between border-b border-line px-6 py-5 sm:px-7">
              <div className="flex items-baseline gap-2.5">
                <h2 className="font-display text-[1.8rem] leading-none text-forest-900">Your Bag</h2>
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted">
                  {cartCount} {cartCount === 1 ? 'item' : 'items'}
                </span>
              </div>
              <button type="button" onClick={close} aria-label="Close bag" className="grid h-10 w-10 place-items-center rounded-full border border-line transition-colors hover:bg-sand/50">
                <X className="h-4 w-4" strokeWidth={1.6} />
              </button>
            </div>

            {cartItems.length > 0 ? (
              <>
                <div className="border-b border-line bg-[#fbf8f2] px-6 py-4 sm:px-7">
                  <p className="text-[11.5px] text-charcoal">
                    {remaining > 0 ? (
                      <>
                        You are <strong className="font-bold text-forest-800">{inr(remaining)}</strong> away from complimentary shipping.
                      </>
                    ) : (
                      <strong className="font-bold text-forest-800">Complimentary shipping unlocked.</strong>
                    )}
                  </p>
                  <div className="mt-2.5 h-[3px] overflow-hidden rounded-full bg-sand">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-champagne-dark to-champagne"
                      initial={false}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                </div>

                <div className="no-scrollbar flex-1 overflow-y-auto px-6 sm:px-7">
                  <ul className="divide-y divide-line">
                    {cartItems.map((item) => (
                      <motion.li
                        key={`${item.productId}-${item.variantId}`}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="flex gap-4 py-5"
                      >
                        <Link to={`/product/${item.product.slug}`} onClick={close} className="block h-[110px] w-[92px] shrink-0 overflow-hidden bg-ivory-2">
                          <img src={asset(item.product.images[0].src)} alt={item.product.name} className="h-full w-full object-cover" />
                        </Link>
                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <Link to={`/product/${item.product.slug}`} onClick={close} className="font-display text-[1.15rem] leading-[1.12] text-forest-900 transition-colors hover:text-forest-600">
                                {item.product.name}
                              </Link>
                              <p className="mt-1 text-[11px] text-muted">{item.variant.label}</p>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.productId, item.variantId)}
                              aria-label={`Remove ${item.product.name} from bag`}
                              className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-sand/60 hover:text-ink"
                            >
                              <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                            </button>
                          </div>
                          <div className="mt-auto flex items-end justify-between gap-3 pt-3">
                            <QtyStepper
                              small
                              value={item.qty}
                              max={item.variant.stock}
                              onChange={(next) => updateQty(item.productId, item.variantId, next)}
                            />
                            <div className="text-right">
                              <p className="text-[13.5px] font-bold text-ink">{inr(item.lineTotal)}</p>
                              {item.variant.mrp > item.variant.price ? (
                                <p className="text-[11px] text-muted line-through">{inr(item.lineMrp)}</p>
                              ) : null}
                            </div>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-line bg-[#fbf8f2] px-6 pb-6 pt-5 sm:px-7">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-charcoal">Subtotal</span>
                    <span className="text-[22px] font-bold tracking-tight text-ink">{inr(cartSubtotal)}</span>
                  </div>
                  {savings > 0 ? (
                    <p className="mt-1 text-[11.5px] text-forest-700">You save {inr(savings)} on this order.</p>
                  ) : null}
                  <p className="mt-1.5 text-[11.5px] leading-relaxed text-muted">
                    Taxes included. Shipping and discount codes are calculated at checkout.
                  </p>
                  <Link to="/checkout" onClick={close} className="btn btn-primary mt-5 w-full">
                    Proceed to checkout <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                  </Link>
                  <div className="mt-3 flex items-center justify-between text-[11px]">
                    <Link to="/cart" onClick={close} className="link-line font-semibold text-forest-800">
                      View full bag
                    </Link>
                    <button type="button" onClick={close} className="link-line text-muted">
                      Continue shopping
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <span className="grid h-20 w-20 place-items-center rounded-full border border-champagne/40 bg-[#fbf8f2] text-champagne-dark">
                  <ShoppingBag className="h-7 w-7" strokeWidth={1.2} />
                </span>
                <h3 className="mt-6 font-display text-[2rem] leading-none text-forest-900">Your bag is waiting.</h3>
                <p className="mt-3 max-w-[270px] text-[13px] leading-relaxed text-muted">
                  Start with a casserole, a kadhai or a set that covers the everyday.
                </p>
                <Link to="/shop" onClick={close} className="btn btn-primary mt-7">
                  Explore the collection <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                </Link>
              </div>
            )}
          </motion.aside>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
