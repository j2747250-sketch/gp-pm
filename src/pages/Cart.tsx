import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, ShieldCheck, ShoppingBag, Tag, Trash2, Truck, X } from 'lucide-react';
import { asset, inr } from '../lib/asset';
import { evaluateDiscount } from '../lib/pricing';
import { usePageMeta } from '../lib/seo';
import { useStore } from '../store/StoreContext';
import { PageHero } from '../components/Layout';
import { Magnetic, QtyStepper } from '../components/ui';

export default function CartPage() {
  usePageMeta('Your Bag — GREEN PLUM', 'Review the pieces in your Green Plum bag before checkout.');
  const {
    cartItems,
    cartCount,
    cartSubtotal,
    cartMrpTotal,
    updateQty,
    removeFromCart,
    discountCodes,
    settings,
  } = useStore();
  const [code, setCode] = useState('');
  const [applied, setApplied] = useState<{ code: string; discount: number } | null>(null);
  const [codeMessage, setCodeMessage] = useState<{ ok: boolean; text: string } | null>(null);

  const savings = Math.max(0, cartMrpTotal - cartSubtotal);
  const discount = applied?.discount ?? 0;
  const shipping = cartSubtotal - discount >= settings.freeShippingThreshold ? 0 : settings.shippingFee;
  const estimatedTotal = Math.max(0, cartSubtotal - discount) + shipping;

  const applyCode = (e: React.FormEvent) => {
    e.preventDefault();
    const result = evaluateDiscount(code, cartSubtotal, discountCodes);
    if (result.valid) {
      setApplied({ code: result.coupon!.code, discount: result.discount });
      setCodeMessage({ ok: true, text: result.message });
      setCode('');
    } else {
      setApplied(null);
      setCodeMessage({ ok: false, text: result.message });
    }
  };

  return (
    <>
      <PageHero
        eyebrow="Your selection"
        title="Your Bag"
        copy="A considered kitchen starts with a few good pieces. Review your bag, check your savings and continue to a secure checkout."
        crumb={[{ label: 'Your Bag' }]}
      />

      {cartItems.length === 0 ? (
        <section className="bg-ivory py-20 lg:py-28">
          <div className="container-x">
            <div className="mx-auto flex max-w-xl flex-col items-center text-center">
              <span className="grid h-20 w-20 place-items-center rounded-full border border-champagne/50 bg-[#fbf8f2] text-champagne-dark">
                <ShoppingBag className="h-7 w-7" strokeWidth={1.2} />
              </span>
              <h2 className="mt-6 font-display text-[2.5rem] leading-none text-forest-900">Your bag is waiting.</h2>
              <p className="mt-4 max-w-md text-[14px] leading-[1.85] text-muted">
                Start with a casserole, a kadhai or a set that covers the everyday. Every piece is made from the same
                triply stainless steel, with a mirror-polished finish.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Magnetic to="/shop" className="btn-primary">
                  Explore the collection
                </Magnetic>
                <Magnetic to="/shop/cookware-sets" className="btn-outline">
                  Shop cookware sets
                </Magnetic>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="bg-ivory py-12 lg:py-16">
          <div className="container-x">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-8">
                <div className="flex items-baseline justify-between border-b border-line pb-4">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-charcoal">
                    {cartCount} {cartCount === 1 ? 'item' : 'items'} in your bag
                  </p>
                  <Link to="/shop" className="link-line text-[10.5px] font-bold uppercase tracking-[0.16em] text-forest-800">
                    Continue shopping
                  </Link>
                </div>

                <ul className="divide-y divide-line">
                  {cartItems.map((item) => (
                    <li key={`${item.productId}-${item.variantId}`} className="flex flex-col gap-5 py-6 sm:flex-row">
                      <Link to={`/product/${item.product.slug}`} className="relative block h-[190px] w-full shrink-0 overflow-hidden rounded-[3px] bg-ivory-2 sm:h-[170px] sm:w-[150px]">
                        <img src={asset(item.product.images[0].src)} alt={item.product.name} className="h-full w-full object-cover" />
                      </Link>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-champagne-dark">
                              {item.product.category.replace(/-/g, ' ')}
                            </span>
                            <h2 className="mt-1.5 font-display text-[1.65rem] leading-[1.05] text-forest-900">
                              <Link to={`/product/${item.product.slug}`} className="transition-colors hover:text-forest-600">
                                {item.product.name}
                              </Link>
                            </h2>
                            <p className="mt-1.5 text-[12px] text-muted">
                              {item.variant.label} · SKU {item.variant.sku}
                            </p>
                            <p className="mt-2 hidden max-w-md text-[12px] leading-relaxed text-muted/85 sm:block">{item.product.tagline}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.productId, item.variantId)}
                            aria-label={`Remove ${item.product.name} from bag`}
                            className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-sand/60 hover:text-ink"
                          >
                            <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                          </button>
                        </div>

                        <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-4">
                          <div>
                            <QtyStepper
                              value={item.qty}
                              max={item.variant.stock}
                              onChange={(next) => updateQty(item.productId, item.variantId, next)}
                            />
                            {item.variant.stock <= 5 ? (
                              <p className="mt-2 text-[10.5px] font-semibold text-[#a06a1f]">
                                Only {item.variant.stock} available — quantity will adjust to stock.
                              </p>
                            ) : null}
                          </div>
                          <div className="text-right">
                            <p className="text-[18px] font-bold tracking-tight text-ink">{inr(item.lineTotal)}</p>
                            {item.lineMrp > item.lineTotal ? (
                              <p className="mt-0.5 text-[11.5px] text-muted">
                                <span className="line-through">{inr(item.lineMrp)}</span>{' '}
                                <span className="font-semibold text-forest-700">Save {inr(item.lineMrp - item.lineTotal)}</span>
                              </p>
                            ) : null}
                            <p className="mt-0.5 text-[10.5px] text-muted">{inr(item.variant.price)} each · incl. taxes</p>
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex items-start gap-3 rounded-[3px] border border-line bg-[#fbf8f2] p-5 text-[12px] leading-relaxed text-charcoal/75">
                  <ShieldCheck className="mt-0.5 h-[18px] w-[18px] shrink-0 text-champagne-dark" strokeWidth={1.5} />
                  <p>
                    <strong className="font-semibold text-forest-900">Secure checkout.</strong> UPI, cards and net banking
                    are processed by Razorpay when enabled. Cash on Delivery is available where enabled for your PIN
                    code. Every order includes a GST invoice.
                  </p>
                </div>
              </div>

              {/* Summary */}
              <aside className="lg:col-span-4">
                <div className="sticky top-[104px] rounded-[3px] border border-line bg-[#fbf8f2] p-6 sm:p-7">
                  <h2 className="font-display text-[2rem] leading-none text-forest-900">Order summary</h2>

                  <form onSubmit={applyCode} className="mt-6" noValidate>
                    <label htmlFor="cart-coupon" className="field-label">Discount code</label>
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Tag className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" strokeWidth={1.5} />
                        <input
                          id="cart-coupon"
                          value={code}
                          onChange={(e) => setCode(e.target.value.toUpperCase())}
                          placeholder="Enter code"
                          className="field !h-[46px] !pl-9 uppercase tracking-[0.08em]"
                          autoComplete="off"
                        />
                      </div>
                      <button type="submit" className="btn btn-outline btn-sm !h-[46px] !min-h-[46px] !px-5">Apply</button>
                    </div>
                    {codeMessage ? (
                      <p className={`mt-2.5 flex items-start gap-1.5 text-[11.5px] leading-relaxed ${codeMessage.ok ? 'text-forest-700' : 'text-[#a33c33]'}`}>
                        {codeMessage.ok ? <Check className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={2} /> : <X className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={2} />}
                        {codeMessage.text}
                      </p>
                    ) : (
                      <p className="mt-2.5 text-[11px] leading-relaxed text-muted">
                        Try <button type="button" className="font-bold text-forest-800 underline underline-offset-2" onClick={() => setCode('GREEN10')}>GREEN10</button> on orders above {inr(2999)}.
                      </p>
                    )}
                  </form>

                  <dl className="mt-6 space-y-3 border-t border-line pt-5 text-[13px]">
                    <div className="flex justify-between gap-4">
                      <dt className="text-charcoal/75">Merchandise</dt>
                      <dd className="font-semibold text-ink">{inr(cartSubtotal)}</dd>
                    </div>
                    {savings > 0 ? (
                      <div className="flex justify-between gap-4 text-forest-700">
                        <dt>Size savings</dt>
                        <dd className="font-semibold">− {inr(savings)}</dd>
                      </div>
                    ) : null}
                    {applied ? (
                      <div className="flex justify-between gap-4 text-forest-700">
                        <dt className="flex items-center gap-2">
                          Discount ({applied.code})
                          <button type="button" onClick={() => { setApplied(null); setCodeMessage(null); }} aria-label="Remove discount" className="text-muted hover:text-ink">
                            <X className="h-3 w-3" />
                          </button>
                        </dt>
                        <dd className="font-semibold">− {inr(applied.discount)}</dd>
                      </div>
                    ) : null}
                    <div className="flex justify-between gap-4">
                      <dt className="text-charcoal/75">Estimated shipping</dt>
                      <dd className={`font-semibold ${shipping === 0 ? 'text-forest-700' : 'text-ink'}`}>{shipping === 0 ? 'Complimentary' : inr(shipping)}</dd>
                    </div>
                  </dl>

                  <div className="mt-5 flex items-baseline justify-between gap-4 border-t border-line pt-5">
                    <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-charcoal">Estimated total</span>
                    <span className="text-[26px] font-bold tracking-tight text-ink">{inr(estimatedTotal)}</span>
                  </div>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-muted">
                    Inclusive of GST. Enter your discount code at checkout to apply it to the order total.
                  </p>

                  <Link to="/checkout" className="btn btn-primary mt-5 w-full">
                    Proceed to checkout <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                  </Link>

                  <div className="mt-5 space-y-2 border-t border-line pt-4 text-[11.5px] text-muted">
                    <p className="flex items-center gap-2"><Truck className="h-3.5 w-3.5 text-champagne-dark" strokeWidth={1.5} /> Free shipping over {inr(settings.freeShippingThreshold)}</p>
                    <p className="flex items-center gap-2"><ShieldCheck className="h-3.5 w-3.5 text-champagne-dark" strokeWidth={1.5} /> {settings.returnWindowDays}-day returns on unused pieces</p>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
