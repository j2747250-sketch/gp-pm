import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Banknote,
  Check,
  CreditCard,
  Landmark,
  LoaderCircle,
  Lock,
  ShieldCheck,
  Smartphone,
  Tag,
  X,
} from 'lucide-react';
import type { CustomerDetails, Order, PaymentMethod } from '../types';
import { asset, inr } from '../lib/asset';
import { usePageMeta } from '../lib/seo';
import { computeTotals, evaluateDiscount, INDIAN_STATES, checkServiceability } from '../lib/pricing';
import { collectPayment, PAYMENTS_LIVE } from '../lib/payments';
import { useStore } from '../store/StoreContext';

const PAYMENT_OPTIONS: { id: PaymentMethod; label: string; sub: string; icon: typeof Smartphone }[] = [
  { id: 'upi', label: 'UPI', sub: 'Google Pay, PhonePe, Paytm and more', icon: Smartphone },
  { id: 'card', label: 'Credit / Debit Card', sub: 'Visa, Mastercard, RuPay, Amex', icon: CreditCard },
  { id: 'netbanking', label: 'Net Banking', sub: 'All major Indian banks', icon: Landmark },
  { id: 'cod', label: 'Cash on Delivery', sub: 'Pay in cash when your order arrives', icon: Banknote },
];

const EMPTY_FORM: CustomerDetails = {
  name: '',
  email: '',
  phone: '',
  address: '',
  landmark: '',
  city: '',
  state: 'Maharashtra',
  pin: '',
  gstin: '',
};

export default function Checkout() {
  usePageMeta('Secure Checkout — GREEN PLUM', 'Complete your Green Plum order with UPI, card, net banking or Cash on Delivery.');
  const navigate = useNavigate();
  const {
    cartItems,
    cartSubtotal,
    cartCount,
    discountCodes,
    settings,
    user,
    placeOrder,
    notify,
    signIn,
    addToCart,
  } = useStore();

  const [form, setForm] = useState<CustomerDetails>(() => ({
    ...EMPTY_FORM,
    name: user?.name ?? '',
    email: user?.email ?? '',
    phone: user?.phone ?? '',
  }));
  const [errors, setErrors] = useState<Partial<Record<keyof CustomerDetails, string>>>({});
  const [method, setMethod] = useState<PaymentMethod>('upi');
  const [couponInput, setCouponInput] = useState('');
  const [appliedCode, setAppliedCode] = useState('');
  const [couponMessage, setCouponMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [notes, setNotes] = useState('');
  const [processing, setProcessing] = useState(false);
  const [paymentError, setPaymentError] = useState('');
  const [createAccount, setCreateAccount] = useState(true);

  const effectiveMethod: PaymentMethod = method === 'cod' && !settings.codEnabled ? 'upi' : method;
  const applied = useMemo(() => {
    if (!appliedCode) return null;
    const result = evaluateDiscount(appliedCode, cartSubtotal, discountCodes);
    return result.valid ? result : null;
  }, [appliedCode, cartSubtotal, discountCodes]);

  const discount = applied?.discount ?? 0;
  const merchandise = Math.max(0, cartSubtotal - discount);
  const shipping = merchandise >= settings.freeShippingThreshold ? 0 : settings.shippingFee;
  const codFee = effectiveMethod === 'cod' ? settings.codFee : 0;
  const totals = useMemo(
    () =>
      computeTotals({
        subtotal: cartSubtotal,
        discount,
        shipping,
        codFee,
        customerState: form.state,
        sellerState: settings.sellerState,
      }),
    [cartSubtotal, discount, shipping, codFee, form.state, settings.sellerState],
  );

  const pinCheck = useMemo(() => (form.pin.length === 6 ? checkServiceability(form.pin, settings.codEnabled) : null), [form.pin, settings.codEnabled]);

  useEffect(() => {
    if (user) {
      setForm((f) => ({
        ...f,
        name: f.name || user.name,
        email: f.email || user.email,
        phone: f.phone || user.phone || '',
      }));
    }
  }, [user]);

  useEffect(() => {
    if (!settings.codEnabled && method === 'cod') setMethod('upi');
  }, [settings.codEnabled, method]);

  const update = (key: keyof CustomerDetails, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
    setPaymentError('');
  };

  const applyCoupon = () => {
    const result = evaluateDiscount(couponInput, cartSubtotal, discountCodes);
    if (result.valid) {
      setAppliedCode(result.coupon!.code);
      setCouponMessage({ ok: true, text: result.message });
      setCouponInput('');
    } else {
      setAppliedCode('');
      setCouponMessage({ ok: false, text: result.message });
    }
  };

  const validate = (): boolean => {
    const next: Partial<Record<keyof CustomerDetails, string>> = {};
    if (form.name.trim().length < 2) next.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Enter a valid email address.';
    const phoneDigits = form.phone.replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '');
    if (!/^[6-9]\d{9}$/.test(phoneDigits)) next.phone = 'Enter a valid 10-digit Indian mobile number.';
    if (form.address.trim().length < 8) next.address = 'Please enter your street address.';
    if (form.city.trim().length < 2) next.city = 'Please enter your city.';
    if (!form.state) next.state = 'Please select your state.';
    if (!pinCheck?.serviceable) next.pin = 'Enter a valid 6-digit Indian PIN code.';
    if (form.gstin && !/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][0-9A-Z]Z[0-9A-Z]$/i.test(form.gstin.trim())) next.gstin = 'Enter a valid 15-character GSTIN or leave blank.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  if (cartItems.length === 0) {
    return (
      <div className="container-x py-20 text-center sm:py-28">
        <span className="eyebrow no-rule justify-center text-champagne-dark">Checkout</span>
        <h1 className="display mx-auto mt-5 max-w-2xl text-[clamp(2.5rem,5vw,4.4rem)] text-forest-900">Your bag is empty.</h1>
        <p className="mx-auto mt-4 max-w-md text-[14px] leading-relaxed text-muted">
          Add a piece or two and we will save your place here.
        </p>
        <Link to="/shop" className="btn btn-primary mt-8">
          Explore the collection
        </Link>
      </div>
    );
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPaymentError('');
    if (!validate()) {
      const firstError = document.querySelector<HTMLElement>('[aria-invalid="true"]');
      firstError?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      firstError?.focus({ preventScroll: true });
      return;
    }
    setProcessing(true);

    let paymentMode: Order['paymentMode'] = 'cod';
    let paymentId: string | undefined;
    let paymentStatus: Order['paymentStatus'] = 'Pending';

    if (effectiveMethod !== 'cod') {
      const result = await collectPayment({
        amount: totals.total,
        method: effectiveMethod,
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        description: `${cartCount} ${cartCount === 1 ? 'piece' : 'pieces'} · Green Plum order`,
      });
      if (!result.ok) {
        setProcessing(false);
        setPaymentError(result.reason ?? 'Payment could not be completed. Please try again.');
        return;
      }
      paymentMode = result.paymentMode;
      paymentId = result.paymentId;
      paymentStatus = result.paymentMode === 'demo' ? 'Demo — no charge' : 'Paid';
    }

    const orderItems: Order['items'] = cartItems.map((item) => ({
      productId: item.productId,
      variantId: item.variantId,
      name: item.product.name,
      variantLabel: item.variant.label,
      sku: item.variant.sku,
      hsn: item.product.hsn,
      image: item.product.images[0].src,
      price: item.variant.price,
      qty: item.qty,
    }));

    const payload: Omit<Order, 'id' | 'createdAt'> = {
      items: orderItems,
      subtotal: cartSubtotal,
      discount,
      discountCode: applied?.coupon?.code ?? '',
      shipping,
      codFee,
      total: totals.total,
      tax: totals.tax,
      paymentMethod: effectiveMethod,
      paymentMode,
      paymentId,
      paymentStatus,
      status: 'Processing',
      customer: {
        ...form,
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        phone: form.phone.trim(),
        address: form.address.trim(),
        landmark: form.landmark.trim(),
        city: form.city.trim(),
        gstin: form.gstin?.trim().toUpperCase() || undefined,
      },
      notes: notes.trim() || undefined,
      userEmail: form.email.trim().toLowerCase(),
    };

    if (createAccount) signIn(form.name.trim(), form.email.trim(), form.phone.trim());
    const order = placeOrder(payload);
    notify('Order confirmed', `${order.id} · ${inr(order.total)}`, orderItems[0]?.image);
    setProcessing(false);
    navigate(`/order/${order.id}`, { replace: true });
  };

  const payLabel =
    effectiveMethod === 'cod'
      ? PAYMENTS_LIVE
        ? 'Place COD order'
        : 'Place COD order (preview)'
      : PAYMENTS_LIVE
        ? `Pay ${inr(totals.total)} securely`
        : 'Place order (preview mode)';

  return (
    <div className="bg-ivory">
      <div className="container-x py-8 sm:py-10">
        <Link to="/cart" className="inline-flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.16em] text-muted transition-colors hover:text-forest-800">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to bag
        </Link>
        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="eyebrow text-champagne-dark">Almost there</span>
            <h1 className="display mt-4 text-[clamp(2.6rem,5vw,4.4rem)] text-forest-900">Checkout</h1>
          </div>
          <p className="max-w-sm text-[12.5px] leading-relaxed text-muted">
            {PAYMENTS_LIVE
              ? 'Payments are processed by Razorpay. Card and UPI details are entered on their secure window, never on this site.'
              : 'This storefront is in preview mode. You can test the full checkout flow, but no payment will be collected and no order will be shipped.'}
          </p>
        </div>

        <form onSubmit={submit} noValidate className="mt-9 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-9 lg:col-span-7">
            {/* Contact */}
            <section>
              <SectionStep n="01" title="Contact details" sub="For order updates and your GST invoice." />
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="co-name" className="field-label">Full name</label>
                  <input id="co-name" className="field" value={form.name} onChange={(e) => update('name', e.target.value)} autoComplete="name" aria-invalid={Boolean(errors.name)} />
                  {errors.name ? <p className="field-error">{errors.name}</p> : null}
                </div>
                <div>
                  <label htmlFor="co-phone" className="field-label">Mobile number</label>
                  <input id="co-phone" type="tel" inputMode="tel" className="field" value={form.phone} onChange={(e) => update('phone', e.target.value)} placeholder="10-digit mobile number" autoComplete="tel" aria-invalid={Boolean(errors.phone)} />
                  {errors.phone ? <p className="field-error">{errors.phone}</p> : null}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="co-email" className="field-label">Email address</label>
                  <input id="co-email" type="email" className="field" value={form.email} onChange={(e) => update('email', e.target.value)} autoComplete="email" aria-invalid={Boolean(errors.email)} />
                  {errors.email ? <p className="field-error">{errors.email}</p> : null}
                </div>
              </div>
            </section>

            {/* Shipping */}
            <section>
              <SectionStep n="02" title="Shipping address" sub="We deliver across India. Delivery estimates are shown for your PIN code." />
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="co-address" className="field-label">Street address</label>
                  <input id="co-address" className="field" value={form.address} onChange={(e) => update('address', e.target.value)} placeholder="House / flat, building, street" autoComplete="address-line1" aria-invalid={Boolean(errors.address)} />
                  {errors.address ? <p className="field-error">{errors.address}</p> : null}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="co-landmark" className="field-label">Landmark <span className="font-normal normal-case tracking-normal text-muted">(optional)</span></label>
                  <input id="co-landmark" className="field" value={form.landmark} onChange={(e) => update('landmark', e.target.value)} placeholder="Near…" autoComplete="address-line2" />
                </div>
                <div>
                  <label htmlFor="co-city" className="field-label">City</label>
                  <input id="co-city" className="field" value={form.city} onChange={(e) => update('city', e.target.value)} autoComplete="address-level2" aria-invalid={Boolean(errors.city)} />
                  {errors.city ? <p className="field-error">{errors.city}</p> : null}
                </div>
                <div>
                  <label htmlFor="co-state" className="field-label">State / UT</label>
                  <select id="co-state" className="field" value={form.state} onChange={(e) => update('state', e.target.value)} autoComplete="address-level1">
                    {INDIAN_STATES.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="co-pin" className="field-label">PIN code</label>
                  <input id="co-pin" className="field" inputMode="numeric" maxLength={6} value={form.pin} onChange={(e) => update('pin', e.target.value.replace(/\D/g, '').slice(0, 6))} autoComplete="postal-code" aria-invalid={Boolean(errors.pin)} />
                  {errors.pin ? <p className="field-error">{errors.pin}</p> : pinCheck?.serviceable ? (
                    <p className="mt-1.5 text-[11.5px] text-forest-700">{pinCheck.message}</p>
                  ) : null}
                </div>
                <div>
                  <label htmlFor="co-gstin" className="field-label">GSTIN <span className="font-normal normal-case tracking-normal text-muted">(optional, for business invoices)</span></label>
                  <input id="co-gstin" className="field uppercase" maxLength={15} value={form.gstin} onChange={(e) => update('gstin', e.target.value.toUpperCase())} aria-invalid={Boolean(errors.gstin)} />
                  {errors.gstin ? <p className="field-error">{errors.gstin}</p> : null}
                </div>
              </div>
            </section>

            {/* Delivery */}
            <section>
              <SectionStep n="03" title="Delivery method" sub="Dispatch usually happens within 1–2 business days." />
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-[3px] border-2 border-forest-800 bg-[#fbf8f2] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[12.5px] font-bold text-forest-900">Standard delivery</span>
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-forest-800 text-ivory"><Check className="h-3 w-3" strokeWidth={2.4} /></span>
                  </div>
                  <p className="mt-1.5 text-[11.5px] leading-relaxed text-muted">3–6 business days after dispatch, depending on your PIN code.</p>
                  <p className="mt-2.5 text-[12px] font-bold text-forest-800">{shipping === 0 ? 'Complimentary' : inr(shipping)}</p>
                </div>
                <div className="rounded-[3px] border border-dashed border-sand-dark bg-transparent p-4 opacity-70">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[12.5px] font-bold text-charcoal">Express delivery</span>
                    <span className="rounded-full border border-sand-dark px-2 py-0.5 text-[8.5px] font-bold uppercase tracking-[0.14em] text-muted">Coming soon</span>
                  </div>
                  <p className="mt-1.5 text-[11.5px] leading-relaxed text-muted">Priority dispatch for select PIN codes. Not available to choose yet.</p>
                  <p className="mt-2.5 text-[12px] font-bold text-muted">—</p>
                </div>
              </div>
            </section>

            {/* Payment */}
            <section>
              <SectionStep n="04" title="Payment" sub={PAYMENTS_LIVE ? 'Choose how you would like to pay. UPI, cards and net banking open on Razorpay.' : 'Preview mode — no money is collected. Choose any method to test the flow.'} />
              <div className="mt-5 grid gap-2.5">
                {PAYMENT_OPTIONS.map((option) => {
                  const Icon = option.icon;
                  const disabled = option.id === 'cod' && !settings.codEnabled;
                  const active = effectiveMethod === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      disabled={disabled}
                      onClick={() => setMethod(option.id)}
                      aria-pressed={active}
                      className={`flex items-center gap-4 rounded-[3px] border p-4 text-left transition-all duration-300 ${
                        active ? 'border-forest-800 bg-[#fbf8f2] shadow-[0_10px_30px_-24px_rgba(8,29,22,0.6)]' : 'border-line bg-transparent hover:border-forest-800/40'
                      } ${disabled ? 'cursor-not-allowed opacity-40' : ''}`}
                    >
                      <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${active ? 'bg-forest-800 text-ivory' : 'bg-sand/60 text-forest-800'}`}>
                        <Icon className="h-[18px] w-[18px]" strokeWidth={1.5} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[13px] font-bold text-forest-900">{option.label}</span>
                        <span className="mt-0.5 block text-[11.5px] text-muted">
                          {disabled ? 'Not available for this store right now.' : option.sub}
                          {option.id === 'cod' && !disabled && settings.codFee > 0 ? ` · ${inr(settings.codFee)} handling fee` : ''}
                        </span>
                      </span>
                      <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border ${active ? 'border-forest-800 bg-forest-800 text-ivory' : 'border-sand-dark'}`}>
                        {active ? <Check className="h-3 w-3" strokeWidth={2.4} /> : null}
                      </span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence>
                {paymentError ? (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    role="alert"
                    className="mt-4 flex items-start gap-2 rounded-[3px] border border-[#e3b7b0] bg-[#fbefed] px-4 py-3 text-[12px] text-[#8c332b]"
                  >
                    <X className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={2} /> {paymentError}
                  </motion.p>
                ) : null}
              </AnimatePresence>

              {!PAYMENTS_LIVE ? (
                <div className="mt-4 rounded-[3px] border border-champagne/45 bg-[#fbf7ef] p-4 text-[11.5px] leading-[1.75] text-charcoal/75">
                  <strong className="font-bold text-forest-900">Preview checkout.</strong> A Razorpay Key ID is not configured,
                  so non-COD orders are recorded as demo payments. To accept live payments, set <code className="rounded bg-sand/60 px-1 py-0.5 text-[10.5px]">VITE_RAZORPAY_KEY_ID</code>{' '}
                  and verify payments on a server before fulfilment. See the README for details.
                </div>
              ) : null}

              <div className="mt-4">
                <label htmlFor="co-notes" className="field-label">Order notes <span className="font-normal normal-case tracking-normal text-muted">(optional)</span></label>
                <textarea id="co-notes" rows={2} className="field" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Delivery instructions or a gift message" />
              </div>
            </section>
          </div>

          {/* Summary */}
          <aside className="lg:col-span-5">
            <div className="sticky top-6 rounded-[3px] border border-line bg-[#fbf8f2] p-6 sm:p-7">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="font-display text-[1.9rem] leading-none text-forest-900">Your order</h2>
                <span className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-muted">{cartCount} {cartCount === 1 ? 'item' : 'items'}</span>
              </div>

              <ul className="mt-6 max-h-[290px] space-y-4 overflow-y-auto pr-1">
                {cartItems.map((item) => (
                  <li key={`${item.productId}-${item.variantId}`} className="flex gap-3.5">
                    <div className="relative h-[74px] w-[62px] shrink-0 overflow-hidden rounded-[2px] bg-ivory-2">
                      <img src={asset(item.product.images[0].src)} alt="" className="h-full w-full object-cover" />
                      <span className="absolute right-1 top-1 grid h-5 min-w-5 place-items-center rounded-full bg-forest-800 px-1 text-[9px] font-bold text-ivory">{item.qty}</span>
                    </div>
                    <div className="flex min-w-0 flex-1 items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-display text-[1.08rem] leading-[1.15] text-forest-900">{item.product.name}</p>
                        <p className="mt-1 text-[11px] text-muted">{item.variant.label}</p>
                        <button
                          type="button"
                          onClick={() => addToCart(item.productId, item.variantId, 1, true)}
                          className="mt-1.5 hidden text-[10.5px] text-muted underline-offset-2 hover:underline"
                        >
                          + Add one more
                        </button>
                      </div>
                      <p className="shrink-0 text-[12.5px] font-bold text-ink">{inr(item.lineTotal)}</p>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Coupon */}
              <div className="mt-6 border-t border-line pt-5">
                <label htmlFor="co-coupon" className="field-label">Discount code</label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" strokeWidth={1.5} />
                    <input
                      id="co-coupon"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                      placeholder="Enter code"
                      className="field !h-[44px] !pl-9 uppercase tracking-[0.08em]"
                      autoComplete="off"
                    />
                  </div>
                  <button type="button" onClick={applyCoupon} className="btn btn-outline btn-sm !h-[44px] !min-h-[44px] !px-4">Apply</button>
                </div>
                {couponMessage ? (
                  <p className={`mt-2 flex items-start gap-1.5 text-[11.5px] leading-relaxed ${couponMessage.ok ? 'text-forest-700' : 'text-[#a33c33]'}`}>
                    {couponMessage.ok ? <Check className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={2} /> : <X className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={2} />}
                    {couponMessage.text}
                  </p>
                ) : null}
                {applied ? (
                  <button type="button" onClick={() => { setAppliedCode(''); setCouponMessage(null); }} className="mt-1.5 text-[10.5px] text-muted underline underline-offset-2">
                    Remove {applied.coupon?.code}
                  </button>
                ) : null}
              </div>

              <dl className="mt-5 space-y-2.5 border-t border-line pt-5 text-[12.5px]">
                <div className="flex justify-between gap-4"><dt className="text-charcoal/75">Merchandise</dt><dd className="font-semibold text-ink">{inr(cartSubtotal)}</dd></div>
                {discount > 0 ? (
                  <div className="flex justify-between gap-4 text-forest-700"><dt>Discount {applied?.coupon?.code ? `(${applied.coupon.code})` : ''}</dt><dd className="font-semibold">− {inr(discount)}</dd></div>
                ) : null}
                <div className="flex justify-between gap-4"><dt className="text-charcoal/75">Shipping</dt><dd className={`font-semibold ${shipping === 0 ? 'text-forest-700' : 'text-ink'}`}>{shipping === 0 ? 'Complimentary' : inr(shipping)}</dd></div>
                {codFee > 0 ? <div className="flex justify-between gap-4"><dt className="text-charcoal/75">COD handling fee</dt><dd className="font-semibold text-ink">{inr(codFee)}</dd></div> : null}
              </dl>

              <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-line pt-4">
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-charcoal">Total</span>
                <span className="text-[28px] font-bold tracking-tight text-ink">{inr(totals.total)}</span>
              </div>
              <p className="mt-1.5 text-[11px] text-muted">
                Inclusive of GST · {totals.tax.intraState ? `CGST ${inr(Math.round(totals.tax.cgst))} + SGST ${inr(Math.round(totals.tax.sgst))}` : `IGST ${inr(Math.round(totals.tax.igst))}`}
              </p>

              <button type="submit" disabled={processing} className="btn btn-primary mt-5 w-full">
                {processing ? (
                  <>
                    <LoaderCircle className="h-4 w-4 animate-spin" strokeWidth={1.8} /> Processing…
                  </>
                ) : (
                  <>
                    <Lock className="h-3.5 w-3.5" strokeWidth={1.8} /> {payLabel}
                  </>
                )}
              </button>

              <label className="mt-4 flex cursor-pointer items-start gap-2.5 text-[11.5px] leading-relaxed text-charcoal/75">
                <input type="checkbox" checked={createAccount} onChange={(e) => setCreateAccount(e.target.checked)} className="mt-0.5 h-4 w-4 accent-[#14352a]" />
                <span>Create a preview account with this email so I can see this order in <Link to="/account" className="underline underline-offset-2">My Account</Link>.</span>
              </label>

              <div className="mt-5 flex items-center justify-center gap-2 border-t border-line pt-4 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                <ShieldCheck className="h-3.5 w-3.5 text-champagne-dark" strokeWidth={1.6} />
                Secure checkout · GST invoice included
              </div>
            </div>
          </aside>
        </form>
      </div>
    </div>
  );
}

function SectionStep({ n, title, sub }: { n: string; title: string; sub: string }) {
  return (
    <div className="flex items-start gap-4 border-b border-line pb-4">
      <span className="mt-0.5 font-display text-[1.1rem] italic text-champagne-dark">{n}</span>
      <div>
        <h2 className="font-display text-[1.85rem] leading-none text-forest-900">{title}</h2>
        <p className="mt-1.5 text-[12px] leading-relaxed text-muted">{sub}</p>
      </div>
    </div>
  );
}
