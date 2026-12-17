import { useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CircleDollarSign,
  Copy,
  Download,
  MapPin,
  MessageCircle,
  Package,
  PackageCheck,
  ReceiptText,
  Search,
  Truck,
  XCircle,
} from 'lucide-react';
import type { Order, OrderStatus } from '../types';
import { asset, formatDate, formatDateTime, inr } from '../lib/asset';
import { checkServiceability } from '../lib/pricing';
import { downloadInvoice, paymentLabel } from '../lib/invoice';
import { usePageMeta } from '../lib/seo';
import { useStore } from '../store/StoreContext';
import { PageHero } from '../components/Layout';
import { Magnetic, Reveal } from '../components/ui';

const TIMELINE: { key: OrderStatus; title: string; text: string; icon: typeof Package }[] = [
  { key: 'Processing', title: 'Order confirmed', text: 'We have received your order and are preparing it for dispatch.', icon: ReceiptText },
  { key: 'Packed', title: 'Packed with care', text: 'Your pieces are inspected, wrapped and packed for the journey.', icon: Package },
  { key: 'Shipped', title: 'On the way', text: 'Your parcel has left our studio and is with the delivery partner.', icon: Truck },
  { key: 'Delivered', title: 'Delivered', text: 'Your Green Plum pieces have arrived. Happy cooking.', icon: PackageCheck },
];

/* ───────────────────────────── Order confirmation / detail ───────────────────────────── */

export function OrderPage() {
  usePageMeta('Your Order — GREEN PLUM', 'View your Green Plum order, download your GST invoice and follow its progress.');
  const { id } = useParams<{ id: string }>();
  const { orders, settings, notify } = useStore();
  const order = orders.find((o) => o.id.toUpperCase() === (id ?? '').toUpperCase());
  const [copied, setCopied] = useState(false);

  if (!order) {
    return (
      <section className="bg-ivory py-24 text-center sm:py-32">
        <div className="container-x">
          <span className="eyebrow no-rule justify-center text-champagne-dark">Order lookup</span>
          <h1 className="display mx-auto mt-5 max-w-2xl text-[clamp(2.4rem,5vw,4.3rem)] text-forest-900">
            We can’t find that order on this device.
          </h1>
          <p className="mx-auto mt-4 max-w-md text-[14px] leading-relaxed text-muted">
            Order history is stored in this browser for the preview. Check the order ID from your confirmation, or
            place a new order to see it here.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/track" className="btn btn-primary">Track an order</Link>
            <Link to="/shop" className="btn btn-outline">Shop all cookware</Link>
          </div>
        </div>
      </section>
    );
  }

  return <OrderView order={order} notify={notify} copied={copied} setCopied={setCopied} />;
}

function OrderView({
  order,
  notify,
  copied,
  setCopied,
}: {
  order: Order;
  notify: (title: string, message?: string, image?: string) => void;
  copied: boolean;
  setCopied: (v: boolean) => void;
}) {
  const { settings } = useStore();
  const eta = checkServiceability(order.customer.pin, settings.codEnabled);
  const cancelled = order.status === 'Cancelled';
  const currentIndex = TIMELINE.findIndex((t) => t.key === order.status);
  const firstName = order.customer.name.split(' ')[0] || 'there';
  const isDemo = order.paymentMode === 'demo';

  const copyId = async () => {
    try {
      await navigator.clipboard.writeText(order.id);
      setCopied(true);
      notify('Order ID copied', order.id);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      notify('Order ID', order.id);
    }
  };

  const waText = encodeURIComponent(`Hello Green Plum, I need help with my order ${order.id}.`);

  return (
    <div className="bg-ivory pb-20">
      {/* Confirmation banner */}
      <section className="relative overflow-hidden border-b border-line bg-[#f2ede4] pb-12 pt-12 sm:pt-14">
        <div className="pointer-events-none absolute -right-24 -top-24 h-[400px] w-[400px] rounded-full bg-champagne/12 blur-[100px]" />
        <div className="container-x relative">
          <Link to="/account" className="inline-flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.16em] text-muted transition-colors hover:text-forest-800">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to account
          </Link>
          <div className="mt-7 flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <motion.span
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className={`grid h-12 w-12 place-items-center rounded-full ${isDemo ? 'bg-champagne text-forest-950' : 'bg-forest-800 text-ivory'}`}
              >
                <Check className="h-5 w-5" strokeWidth={2} />
              </motion.span>
              <span className="eyebrow mt-5 text-champagne-dark">{isDemo ? 'Preview order recorded' : 'Order confirmed'}</span>
              <h1 className="display mt-4 text-[clamp(2.5rem,5.2vw,4.6rem)] text-forest-900">
                Thank you, <em className="font-light italic text-forest-600">{firstName}.</em>
              </h1>
              <p className="mt-4 max-w-xl text-[14px] leading-[1.85] text-charcoal/75">
                {isDemo
                  ? 'This is a preview order. No payment was collected and no shipment will be created. Connect payments and fulfilment before you go live.'
                  : order.paymentStatus === 'Paid'
                    ? 'Your payment was received and your order is confirmed. We will let you know as soon as it is packed and on its way.'
                    : 'Your order is confirmed. Please keep the exact amount ready for the delivery partner.'}
              </p>
            </div>
            <div className="rounded-[3px] border border-line bg-ivory/80 p-5 backdrop-blur">
              <p className="text-[9.5px] font-bold uppercase tracking-[0.2em] text-champagne-dark">Order number</p>
              <div className="mt-2 flex items-center gap-3">
                <span className="font-display text-[1.7rem] leading-none text-forest-900">{order.id}</span>
                <button type="button" onClick={copyId} aria-label="Copy order number" className="grid h-8 w-8 place-items-center rounded-full border border-line text-muted transition-colors hover:text-forest-800">
                  {copied ? <Check className="h-3.5 w-3.5" strokeWidth={2} /> : <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />}
                </button>
              </div>
              <p className="mt-2 text-[11px] text-muted">{formatDateTime(order.createdAt)}</p>
            </div>
          </div>
        </div>
      </section>

      <div className="container-x mt-10 grid gap-8 lg:grid-cols-12">
        <div className="space-y-7 lg:col-span-8">
          {/* Tracking */}
          <Reveal>
            <section className="rounded-[3px] border border-line bg-[#fbf8f2] p-6 sm:p-8">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="eyebrow text-champagne-dark">Order tracking</span>
                  <h2 className="mt-3 font-display text-[2rem] leading-none text-forest-900">
                    {cancelled ? 'This order was cancelled.' : TIMELINE[Math.max(0, currentIndex)]?.title}
                  </h2>
                </div>
                <span className={`rounded-full px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] ${cancelled ? 'bg-[#f7e9e7] text-[#8c332b]' : order.status === 'Delivered' ? 'bg-forest-800/8 text-forest-700' : 'bg-champagne/20 text-champagne-dark'}`}>
                  {order.status}
                </span>
              </div>

              {cancelled ? (
                <div className="mt-6 flex items-start gap-3 rounded-[3px] bg-[#fbefed] p-4 text-[12.5px] leading-relaxed text-[#8c332b]">
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.6} />
                  This order has been cancelled. If you were charged, a refund will be processed to the original payment method. Contact us on WhatsApp for help.
                </div>
              ) : (
                <>
                  <ol className="mt-8 grid gap-0 sm:grid-cols-4 sm:gap-3">
                    {TIMELINE.map((step, i) => {
                      const Icon = step.icon;
                      const done = i <= currentIndex;
                      const current = i === currentIndex;
                      return (
                        <li key={step.key} className="relative flex gap-4 pb-7 last:pb-0 sm:flex-col sm:gap-3 sm:pb-0">
                          {i < TIMELINE.length - 1 ? (
                            <span className={`absolute left-[19px] top-10 h-[calc(100%-40px)] w-px sm:left-[calc(50%+22px)] sm:top-[19px] sm:h-px sm:w-[calc(100%-44px)] ${i < currentIndex ? 'bg-forest-700' : 'bg-sand-dark'}`} />
                          ) : null}
                          <span className={`relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-colors ${done ? 'border-forest-800 bg-forest-800 text-ivory' : 'border-sand-dark bg-ivory text-muted'} ${current ? 'ring-4 ring-champagne/25' : ''}`}>
                            <Icon className="h-4 w-4" strokeWidth={1.6} />
                          </span>
                          <div>
                            <p className={`text-[11px] font-bold uppercase tracking-[0.12em] ${done ? 'text-forest-800' : 'text-muted'}`}>{step.title}</p>
                            <p className="mt-1.5 text-[11.5px] leading-relaxed text-muted">{step.text}</p>
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                  <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-5 text-[12px] text-charcoal/75">
                    <span className="flex items-center gap-2">
                      <Truck className="h-4 w-4 text-champagne-dark" strokeWidth={1.5} />
                      {eta.etaMin}–{eta.etaMax} business days to PIN {order.customer.pin} (estimate)
                    </span>
                    <Link to={`/track?id=${order.id}`} className="link-line text-[10.5px] font-bold uppercase tracking-[0.16em] text-forest-800">
                      Track by order ID
                    </Link>
                  </div>
                  <p className="mt-3 text-[11px] leading-relaxed text-muted/80">
                    Status updates are saved with your order. In this preview, the store admin can move an order through packed, shipped and delivered.
                  </p>
                </>
              )}
            </section>
          </Reveal>

          {/* Items */}
          <Reveal delay={0.05}>
            <section className="rounded-[3px] border border-line bg-[#fbf8f2] p-6 sm:p-8">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="font-display text-[2rem] leading-none text-forest-900">Items in this order</h2>
                <span className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-muted">{order.items.reduce((n, i) => n + i.qty, 0)} pieces</span>
              </div>
              <ul className="mt-6 divide-y divide-line border-t border-line">
                {order.items.map((item) => (
                  <li key={`${item.productId}-${item.variantId}`} className="flex items-center gap-4 py-4">
                    <Link to={`/product/${item.productId}`} className="h-[76px] w-[64px] shrink-0 overflow-hidden rounded-[2px] bg-ivory-2">
                      <img src={asset(item.image)} alt={item.name} className="h-full w-full object-cover" />
                    </Link>
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-[1.2rem] leading-tight text-forest-900">{item.name}</p>
                      <p className="mt-1 text-[11.5px] text-muted">{item.variantLabel} · Qty {item.qty} · SKU {item.sku}</p>
                    </div>
                    <p className="shrink-0 text-[13px] font-bold text-ink">{inr(item.price * item.qty)}</p>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>

          {/* Address + payment */}
          <Reveal delay={0.08}>
            <div className="grid gap-5 sm:grid-cols-2">
              <section className="rounded-[3px] border border-line bg-[#fbf8f2] p-6">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-champagne-dark">
                  <MapPin className="h-3.5 w-3.5" strokeWidth={1.6} /> Shipping address
                </div>
                <p className="mt-4 text-[13.5px] font-bold text-forest-900">{order.customer.name}</p>
                <p className="mt-1.5 text-[12.5px] leading-[1.8] text-charcoal/75">
                  {order.customer.address}
                  {order.customer.landmark ? `, ${order.customer.landmark}` : ''}
                  <br />
                  {order.customer.city}, {order.customer.state} — {order.customer.pin}
                  <br />
                  {order.customer.phone} · {order.customer.email}
                  {order.customer.gstin ? (
                    <>
                      <br />
                      GSTIN: {order.customer.gstin}
                    </>
                  ) : null}
                </p>
                {order.notes ? <p className="mt-3 rounded-[2px] bg-sand/45 p-3 text-[11.5px] leading-relaxed text-charcoal/75">Note: {order.notes}</p> : null}
              </section>
              <section className="rounded-[3px] border border-line bg-[#fbf8f2] p-6">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-champagne-dark">
                  <CircleDollarSign className="h-3.5 w-3.5" strokeWidth={1.6} /> Payment
                </div>
                <dl className="mt-4 space-y-2.5 text-[12.5px]">
                  <div className="flex justify-between gap-3"><dt className="text-muted">Method</dt><dd className="font-semibold text-charcoal">{paymentLabel(order.paymentMethod)}</dd></div>
                  <div className="flex justify-between gap-3"><dt className="text-muted">Status</dt><dd className={`font-semibold ${order.paymentStatus === 'Paid' ? 'text-forest-700' : 'text-champagne-dark'}`}>{order.paymentStatus}</dd></div>
                  {order.paymentId ? <div className="flex justify-between gap-3"><dt className="text-muted">Reference</dt><dd className="max-w-[170px] break-all text-right font-mono text-[10.5px] text-charcoal">{order.paymentId}</dd></div> : null}
                  <div className="flex justify-between gap-3"><dt className="text-muted">Amount</dt><dd className="font-bold text-ink">{inr(order.total)}</dd></div>
                </dl>
                <p className="mt-4 border-t border-line pt-3 text-[11px] leading-relaxed text-muted">
                  {order.paymentMode === 'demo'
                    ? 'Preview mode: no money was charged.'
                    : order.paymentMode === 'razorpay'
                      ? 'Processed by Razorpay. Keep your payment reference for any queries.'
                      : 'Pay the delivery partner in cash. The COD handling fee is included in the total.'}
                </p>
              </section>
            </div>
          </Reveal>
        </div>

        {/* Summary sidebar */}
        <aside className="lg:col-span-4">
          <div className="sticky top-6 space-y-5">
            <Reveal>
              <section className="rounded-[3px] border border-line bg-forest-900 p-6 text-ivory grain sm:p-7">
                <h2 className="font-display text-[2rem] leading-none">Order summary</h2>
                <dl className="relative mt-6 space-y-2.5 border-t border-white/10 pt-5 text-[12.5px]">
                  <div className="flex justify-between gap-3"><dt className="text-ivory/60">Merchandise</dt><dd className="font-semibold">{inr(order.subtotal)}</dd></div>
                  {order.discount > 0 ? <div className="flex justify-between gap-3 text-champagne-light"><dt>Discount {order.discountCode ? `(${order.discountCode})` : ''}</dt><dd className="font-semibold">− {inr(order.discount)}</dd></div> : null}
                  <div className="flex justify-between gap-3"><dt className="text-ivory/60">Shipping</dt><dd className="font-semibold">{order.shipping === 0 ? 'Complimentary' : inr(order.shipping)}</dd></div>
                  {order.codFee > 0 ? <div className="flex justify-between gap-3"><dt className="text-ivory/60">COD handling fee</dt><dd className="font-semibold">{inr(order.codFee)}</dd></div> : null}
                </dl>
                <div className="relative mt-4 flex items-baseline justify-between gap-4 border-t border-white/15 pt-4">
                  <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-ivory/70">Order total</span>
                  <span className="text-[27px] font-bold tracking-tight text-champagne-light">{inr(order.total)}</span>
                </div>
                <dl className="relative mt-4 space-y-1.5 border-t border-white/10 pt-4 text-[11px] text-ivory/50">
                  <div className="flex justify-between gap-3"><dt>Taxable value</dt><dd>{inr(Math.round(order.tax.taxableValue))}</dd></div>
                  {order.tax.intraState ? (
                    <>
                      <div className="flex justify-between gap-3"><dt>CGST (9%)</dt><dd>{inr(Math.round(order.tax.cgst))}</dd></div>
                      <div className="flex justify-between gap-3"><dt>SGST (9%)</dt><dd>{inr(Math.round(order.tax.sgst))}</dd></div>
                    </>
                  ) : (
                    <div className="flex justify-between gap-3"><dt>IGST (18%)</dt><dd>{inr(Math.round(order.tax.igst))}</dd></div>
                  )}
                  <div className="flex justify-between gap-3 pt-1 text-ivory/70"><dt>Total GST included</dt><dd>{inr(Math.round(order.tax.gst))}</dd></div>
                </dl>
              </section>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="space-y-2.5">
                <button type="button" onClick={() => downloadInvoice(order, settings)} className="btn btn-primary w-full">
                  <Download className="h-4 w-4" strokeWidth={1.6} /> Download GST invoice
                </button>
                <a href={`https://wa.me/${settings.supportWhatsapp}?text=${waText}`} target="_blank" rel="noreferrer" className="btn btn-outline w-full">
                  <MessageCircle className="h-4 w-4" strokeWidth={1.6} /> Need help? WhatsApp us
                </a>
                <Link to="/shop" className="btn w-full text-forest-800 hover:bg-sand/50">
                  Continue shopping <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="px-2 text-center text-[11px] leading-relaxed text-muted">
                Invoice file opens in your browser and can be printed or saved as a PDF. Prices include GST.
              </p>
            </Reveal>
          </div>
        </aside>
      </div>
    </div>
  );
}

/* ───────────────────────────── Track order ───────────────────────────── */

export function TrackPage() {
  usePageMeta('Track Your Order — GREEN PLUM', 'Enter your Green Plum order ID to see its current status and delivery estimate.');
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { orders } = useStore();
  const initial = params.get('id') ?? '';
  const [value, setValue] = useState(initial);
  const [error, setError] = useState('');

  const latest = orders[0];

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = value.trim().toUpperCase();
    if (!clean) {
      setError('Enter your order ID. It looks like GP-261217-4821.');
      return;
    }
    setError('');
    navigate(`/order/${encodeURIComponent(clean)}`);
  };

  return (
    <>
      <PageHero
        eyebrow="Order tracking"
        title="Where is my order?"
        copy="Enter the order number from your confirmation email or order page. In this preview, order history is saved in the browser where the order was placed."
        crumb={[{ label: 'Track Order' }]}
      />
      <section className="bg-ivory py-14 lg:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <form onSubmit={submit} noValidate className="rounded-[3px] border border-line bg-[#fbf8f2] p-6 sm:p-8">
              <label htmlFor="track-id" className="field-label">Order ID</label>
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" strokeWidth={1.5} />
                  <input
                    id="track-id"
                    value={value}
                    onChange={(e) => { setValue(e.target.value.toUpperCase()); setError(''); }}
                    placeholder="GP-261217-4821"
                    className="field !pl-10 uppercase tracking-[0.06em]"
                    aria-invalid={Boolean(error)}
                    autoComplete="off"
                  />
                </div>
                <button type="submit" className="btn btn-primary h-[50px] min-h-[50px] sm:w-auto">
                  Track order <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
              {error ? <p className="field-error">{error}</p> : null}
              {latest ? (
                <p className="mt-4 text-[12px] text-muted">
                  Most recent order on this device:{' '}
                  <Link to={`/order/${latest.id}`} className="font-bold text-forest-800 underline underline-offset-2">{latest.id}</Link>{' '}
                  ({latest.status})
                </p>
              ) : (
                <p className="mt-4 text-[12px] leading-relaxed text-muted">
                  No orders on this device yet. After checkout, your order page becomes your tracking page.
                </p>
              )}
            </form>

            <div className="mt-6 rounded-[3px] border border-line bg-[#fbf8f2] p-6 sm:p-8">
              <span className="eyebrow no-rule text-champagne-dark">How tracking works</span>
              <ol className="mt-5 space-y-5">
                {TIMELINE.map((step, i) => {
                  const Icon = step.icon;
                  return (
                    <li key={step.key} className="flex gap-4">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line text-forest-800"><Icon className="h-4 w-4" strokeWidth={1.5} /></span>
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-forest-800">Step 0{i + 1} · {step.title}</p>
                        <p className="mt-1 text-[12px] leading-relaxed text-muted">{step.text}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>

          <div className="lg:col-span-6">
            <Reveal>
              <div className="relative h-[330px] overflow-hidden rounded-[3px] bg-forest-900 sm:h-[430px]">
                <img src={asset('images/feast-table.webp')} alt="A festive Indian meal served in Green Plum triply cookware" className="h-full w-full object-cover" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/10 to-transparent" />
                <div className="absolute inset-x-6 bottom-6 text-ivory sm:inset-x-8 sm:bottom-8">
                  <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-champagne-light">Packed with care</span>
                  <p className="mt-2 font-display text-[2rem] leading-[1.02] sm:text-[2.5rem]">From our studio to your kitchen.</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.08} className="mt-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-[3px] border border-line p-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-champagne-dark">Dispatch</p>
                  <p className="mt-2 font-display text-[1.35rem] leading-tight text-forest-900">Usually within 1–2 business days</p>
                  <p className="mt-2 text-[12px] leading-relaxed text-muted">You will receive an update as soon as your parcel leaves the studio.</p>
                </div>
                <div className="rounded-[3px] border border-line p-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-champagne-dark">Delivery</p>
                  <p className="mt-2 font-display text-[1.35rem] leading-tight text-forest-900">3–8 business days, by PIN code</p>
                  <p className="mt-2 text-[12px] leading-relaxed text-muted">Remote PIN codes can take a little longer. Estimates are shown at checkout.</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

export { Magnetic };
