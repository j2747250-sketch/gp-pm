import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowUpRight,
  Check,
  ExternalLink,
  Inbox,
  LayoutDashboard,
  Mail,
  Package,
  Pencil,
  Plus,
  RotateCcw,
  Save,
  Search,
  Settings,
  ShoppingCart,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import { DEFAULT_SETTINGS, CATEGORIES } from '../data/catalog';
import type { DiscountCode, OrderStatus, Product, ProductVariant, SiteSettings } from '../types';
import { asset, formatDate, formatDateTime, inr, productPriceRange } from '../lib/asset';
import { INDIAN_STATES } from '../lib/pricing';
import { paymentLabel } from '../lib/invoice';
import { usePageMeta } from '../lib/seo';
import { useStore } from '../store/StoreContext';
import { Logo, StockNote } from '../components/ui';

type AdminTab = 'overview' | 'products' | 'orders' | 'offers' | 'inbox' | 'settings';

const TABS: { id: AdminTab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'products', label: 'Products & stock', icon: Package },
  { id: 'orders', label: 'Orders', icon: ShoppingCart },
  { id: 'offers', label: 'Offers', icon: Tag },
  { id: 'inbox', label: 'Inbox', icon: Inbox },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const ORDER_STATUSES: OrderStatus[] = ['Processing', 'Packed', 'Shipped', 'Delivered', 'Cancelled'];

export default function AdminPage() {
  usePageMeta('Store Studio — GREEN PLUM', 'Preview admin dashboard for Green Plum. Changes are stored in this browser.');
  const store = useStore();
  const [tab, setTab] = useState<AdminTab>('overview');

  return (
    <div className="min-h-[100svh] bg-[#f2eee6] text-ink">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[252px] flex-col bg-forest-950 px-6 py-7 text-ivory lg:flex">
        <Logo light />
        <div className="mt-7 border-t border-white/10 pt-5">
          <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-champagne-light">Store studio</p>
          <p className="mt-1.5 text-[11.5px] leading-relaxed text-ivory/45">Preview admin · this browser</p>
        </div>
        <nav className="mt-8 flex-1 space-y-1" aria-label="Admin sections">
          {TABS.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                aria-current={tab === t.id ? 'page' : undefined}
                className={`flex w-full items-center gap-3 rounded-[3px] px-3.5 py-3 text-left text-[12.5px] font-semibold transition-colors ${
                  tab === t.id ? 'bg-ivory/10 text-ivory' : 'text-ivory/55 hover:bg-white/[0.04] hover:text-ivory'
                }`}
              >
                <Icon className="h-4 w-4" strokeWidth={1.5} />
                {t.label}
                {t.id === 'orders' && store.orders.length > 0 ? (
                  <span className="ml-auto rounded-full bg-champagne/20 px-2 py-0.5 text-[9px] font-bold text-champagne-light">{store.orders.length}</span>
                ) : null}
                {t.id === 'inbox' && store.messages.length > 0 ? (
                  <span className="ml-auto rounded-full bg-champagne/20 px-2 py-0.5 text-[9px] font-bold text-champagne-light">{store.messages.length}</span>
                ) : null}
              </button>
            );
          })}
        </nav>
        <div className="space-y-2 border-t border-white/10 pt-5 text-[11.5px]">
          <Link to="/" className="flex items-center gap-2 text-ivory/60 transition-colors hover:text-ivory">
            <ExternalLink className="h-3.5 w-3.5" /> View storefront
          </Link>
          <p className="text-[10px] leading-relaxed text-ivory/30">No login is attached to this preview. Do not use it for live customer data.</p>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="sticky top-0 z-40 border-b border-line bg-ivory/95 backdrop-blur-xl lg:hidden">
        <div className="flex items-center justify-between px-5 py-3.5">
          <Logo />
          <Link to="/" className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-forest-800">
            Storefront <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="no-scrollbar flex gap-1.5 overflow-x-auto px-5 pb-3">
          {TABS.map((t) => (
            <button key={t.id} type="button" onClick={() => setTab(t.id)} className="chip shrink-0 !min-h-[36px] !px-3.5 !text-[10px]" data-active={tab === t.id}>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <main className="px-5 py-8 sm:px-8 lg:ml-[252px] lg:px-10 lg:py-10 xl:px-14">
        <div className="mx-auto max-w-[1240px]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <span className="eyebrow text-champagne-dark">Store studio</span>
              <h1 className="mt-3 font-display text-[clamp(2.2rem,4vw,3.2rem)] leading-none text-forest-900">
                {TABS.find((t) => t.id === tab)?.label}
              </h1>
            </div>
            <div className="max-w-md rounded-[3px] border border-champagne/45 bg-[#fbf7ef] px-4 py-3 text-[11px] leading-relaxed text-charcoal/75">
              <strong className="font-bold text-forest-900">Local preview.</strong> Products, prices, stock, orders, offers and
              settings are saved in this browser. Connect a backend or commerce service before you take real orders.
            </div>
          </div>

          <div className="mt-9">
            {tab === 'overview' && <Overview onNavigate={setTab} />}
            {tab === 'products' && <ProductsPanel />}
            {tab === 'orders' && <OrdersPanel />}
            {tab === 'offers' && <OffersPanel />}
            {tab === 'inbox' && <InboxPanel />}
            {tab === 'settings' && <SettingsPanel />}
          </div>
        </div>
      </main>
    </div>
  );
}

/* ───────────────────────────── Overview ───────────────────────────── */

function Overview({ onNavigate }: { onNavigate: (tab: AdminTab) => void }) {
  const { catalog, orders, reviews, messages, subscribers } = useStore();
  const live = catalog.filter((p) => p.active);
  const stockUnits = live.reduce((sum, p) => sum + p.variants.reduce((n, v) => n + v.stock, 0), 0);
  const revenue = orders.filter((o) => o.status !== 'Cancelled').reduce((sum, o) => sum + o.total, 0);
  const lowStock = live.flatMap((p) => p.variants.filter((v) => v.stock <= 5).map((v) => ({ product: p, variant: v })));

  const stats = [
    { label: 'Live products', value: String(live.length), sub: `${catalog.length - live.length} hidden`, tab: 'products' as AdminTab },
    { label: 'Units in stock', value: String(stockUnits), sub: `${lowStock.length} low-stock ${lowStock.length === 1 ? 'size' : 'sizes'}`, tab: 'products' as AdminTab },
    { label: 'Orders', value: String(orders.length), sub: orders.length ? `${orders.filter((o) => o.status === 'Processing').length} processing` : 'No orders yet', tab: 'orders' as AdminTab },
    { label: 'Order value', value: inr(revenue), sub: 'Excludes cancelled', tab: 'orders' as AdminTab },
  ];

  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <button key={s.label} type="button" onClick={() => onNavigate(s.tab)} className="rounded-[3px] border border-line bg-[#fbf8f2] p-5 text-left transition-colors hover:border-forest-700/40">
            <span className="text-[9.5px] font-bold uppercase tracking-[0.18em] text-champagne-dark">{s.label}</span>
            <p className="mt-2.5 text-[26px] font-bold leading-none tracking-tight text-ink">{s.value}</p>
            <p className="mt-2 text-[11px] text-muted">{s.sub}</p>
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-[3px] border border-line bg-[#fbf8f2] p-6">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-[1.7rem] leading-none text-forest-900">Low stock</h2>
            <button type="button" onClick={() => onNavigate('products')} className="link-line text-[10px] font-bold uppercase tracking-[0.16em] text-forest-800">Manage stock</button>
          </div>
          {lowStock.length === 0 ? (
            <p className="mt-5 text-[12.5px] text-muted">Every size is comfortably in stock.</p>
          ) : (
            <ul className="mt-5 divide-y divide-line border-t border-line">
              {lowStock.slice(0, 6).map(({ product, variant }) => (
                <li key={`${product.id}-${variant.id}`} className="flex items-center gap-3 py-3">
                  <img src={asset(product.images[0].src)} alt="" className="h-11 w-10 rounded-[2px] object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-display text-[1.05rem] leading-tight text-forest-900">{product.name}</p>
                    <p className="text-[10.5px] text-muted">{variant.label} · {variant.sku}</p>
                  </div>
                  <span className={`text-[11px] font-bold ${variant.stock === 0 ? 'text-[#a33c33]' : 'text-[#a06a1f]'}`}>{variant.stock === 0 ? 'Out of stock' : `${variant.stock} left`}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-[3px] border border-line bg-[#fbf8f2] p-6">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-[1.7rem] leading-none text-forest-900">Recent orders</h2>
            <button type="button" onClick={() => onNavigate('orders')} className="link-line text-[10px] font-bold uppercase tracking-[0.16em] text-forest-800">All orders</button>
          </div>
          {orders.length === 0 ? (
            <div className="mt-5 rounded-[3px] border border-dashed border-sand-dark p-5 text-[12px] leading-relaxed text-muted">
              No orders yet. Place a test order from the storefront checkout and it will appear here, with stock reduced
              automatically.
              <div className="mt-4">
                <Link to="/shop" className="btn btn-outline btn-sm">Open storefront</Link>
              </div>
            </div>
          ) : (
            <ul className="mt-5 divide-y divide-line border-t border-line">
              {orders.slice(0, 5).map((o) => (
                <li key={o.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <Link to={`/order/${o.id}`} className="font-semibold text-forest-900 underline-offset-2 hover:underline">{o.id}</Link>
                    <p className="mt-0.5 truncate text-[10.5px] text-muted">{o.customer.name} · {formatDate(o.createdAt)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[12.5px] font-bold text-ink">{inr(o.total)}</p>
                    <p className="text-[10px] text-muted">{o.status}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-[3px] border border-line bg-[#fbf8f2] p-5">
          <span className="text-[9.5px] font-bold uppercase tracking-[0.18em] text-champagne-dark">Reviews</span>
          <p className="mt-2 text-[24px] font-bold leading-none text-ink">{reviews.length}</p>
          <p className="mt-1.5 text-[11px] text-muted">{reviews.filter((r) => r.verified).length} verified purchases</p>
        </div>
        <div className="rounded-[3px] border border-line bg-[#fbf8f2] p-5">
          <span className="text-[9.5px] font-bold uppercase tracking-[0.18em] text-champagne-dark">Contact messages</span>
          <p className="mt-2 text-[24px] font-bold leading-none text-ink">{messages.length}</p>
          <p className="mt-1.5 text-[11px] text-muted">Saved from the contact form</p>
        </div>
        <div className="rounded-[3px] border border-line bg-[#fbf8f2] p-5">
          <span className="text-[9.5px] font-bold uppercase tracking-[0.18em] text-champagne-dark">Newsletter</span>
          <p className="mt-2 text-[24px] font-bold leading-none text-ink">{subscribers.length}</p>
          <p className="mt-1.5 text-[11px] text-muted">Subscribers on this device</p>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────────── Products ───────────────────────────── */

function ProductsPanel() {
  const { catalog, updateProduct, notify } = useStore();
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState<Product | null>(null);
  const [error, setError] = useState('');

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return catalog.filter((p) => !q || [p.name, p.category, ...p.variants.map((v) => v.sku)].join(' ').toLowerCase().includes(q));
  }, [catalog, query]);

  const startEdit = (p: Product) => {
    setError('');
    setEditing(structuredClone(p));
  };

  const save = () => {
    if (!editing) return;
    setError('');
    if (editing.name.trim().length < 3) return setError('Product name is too short.');
    if (editing.variants.length === 0) return setError('At least one size is required.');
    for (const v of editing.variants) {
      if (!v.label.trim() || !v.sku.trim()) return setError('Every size needs a label and SKU.');
      if (v.price <= 0) return setError(`Price for ${v.label} must be greater than zero.`);
      if (v.mrp < v.price) return setError(`MRP for ${v.label} cannot be lower than the selling price.`);
      if (v.stock < 0 || !Number.isFinite(v.stock)) return setError(`Stock for ${v.label} must be zero or more.`);
    }
    updateProduct(editing);
    notify('Product saved', editing.name);
    setEditing(null);
  };

  const updateVariant = (id: string, patch: Partial<ProductVariant>) => {
    setEditing((p) => (p ? { ...p, variants: p.variants.map((v) => (v.id === id ? { ...v, ...patch } : v)) } : p));
  };

  if (editing) {
    return (
      <div>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button type="button" onClick={() => setEditing(null)} className="inline-flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.16em] text-forest-800">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to products
          </button>
          <div className="flex items-center gap-3">
            <Link to={`/product/${editing.slug}`} className="link-line text-[10.5px] font-bold uppercase tracking-[0.16em] text-forest-800">View on storefront</Link>
            <button type="button" onClick={save} className="btn btn-primary btn-sm"><Save className="h-3.5 w-3.5" /> Save changes</button>
          </div>
        </div>

        {error ? (
          <div className="mt-5 flex items-start gap-2 rounded-[3px] border border-[#e3b7b0] bg-[#fbefed] px-4 py-3 text-[12px] text-[#8c332b]" role="alert">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" /> {error}
          </div>
        ) : null}

        <div className="mt-7 grid gap-6 xl:grid-cols-12">
          <div className="space-y-6 xl:col-span-7">
            <section className="rounded-[3px] border border-line bg-[#fbf8f2] p-6">
              <h2 className="font-display text-[1.7rem] leading-none text-forest-900">Product details</h2>
              <div className="mt-5 space-y-4">
                <div>
                  <label htmlFor="ap-name" className="field-label">Name</label>
                  <input id="ap-name" className="field" value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="ap-badge" className="field-label">Badge</label>
                    <input id="ap-badge" className="field" value={editing.badge ?? ''} onChange={(e) => setEditing({ ...editing, badge: e.target.value || undefined })} placeholder="Bestseller, New, Set of 4…" />
                  </div>
                  <div>
                    <span className="field-label">Category</span>
                    <p className="flex h-[50px] items-center border border-line bg-[#f5f0e7] px-3.5 text-[13px] text-charcoal/75">
                      {CATEGORIES.find((c) => c.id === editing.category)?.shortName ?? editing.category}
                    </p>
                  </div>
                </div>
                <div>
                  <label htmlFor="ap-tagline" className="field-label">Tagline</label>
                  <input id="ap-tagline" className="field" value={editing.tagline} onChange={(e) => setEditing({ ...editing, tagline: e.target.value })} />
                </div>
                <div>
                  <label htmlFor="ap-desc" className="field-label">Short description</label>
                  <textarea id="ap-desc" rows={3} className="field" value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} />
                </div>
                <div>
                  <label htmlFor="ap-story" className="field-label">Story</label>
                  <textarea id="ap-story" rows={3} className="field" value={editing.story} onChange={(e) => setEditing({ ...editing, story: e.target.value })} />
                </div>
                <div className="flex flex-wrap gap-6 pt-1">
                  <label className="inline-flex cursor-pointer items-center gap-2 text-[12.5px] font-semibold text-charcoal">
                    <input type="checkbox" checked={editing.active} onChange={(e) => setEditing({ ...editing, active: e.target.checked })} className="h-4 w-4 accent-[#14352a]" />
                    Visible on storefront
                  </label>
                  <label className="inline-flex cursor-pointer items-center gap-2 text-[12.5px] font-semibold text-charcoal">
                    <input type="checkbox" checked={Boolean(editing.bestseller)} onChange={(e) => setEditing({ ...editing, bestseller: e.target.checked })} className="h-4 w-4 accent-[#14352a]" />
                    Bestseller pick
                  </label>
                </div>
              </div>
            </section>

            <section className="rounded-[3px] border border-line bg-[#fbf8f2] p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-[1.7rem] leading-none text-forest-900">Sizes, prices & stock</h2>
                  <p className="mt-2 text-[11.5px] leading-relaxed text-muted">Price and MRP are in rupees and include GST. Specs shown on the product page update from these values.</p>
                </div>
              </div>
              <div className="mt-5 space-y-4">
                {editing.variants.map((v, i) => (
                  <div key={v.id} className="rounded-[3px] border border-line bg-ivory p-4">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-champagne-dark">Size {String(i + 1).padStart(2, '0')}</p>
                      {editing.variants.length > 1 ? (
                        <button type="button" onClick={() => setEditing({ ...editing, variants: editing.variants.filter((x) => x.id !== v.id) })} className="text-[10.5px] font-semibold text-[#a33c33] underline-offset-2 hover:underline">Remove size</button>
                      ) : null}
                    </div>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                      <div>
                        <label className="field-label" htmlFor={`v-label-${v.id}`}>Size label</label>
                        <input id={`v-label-${v.id}`} className="field !h-[44px]" value={v.label} onChange={(e) => updateVariant(v.id, { label: e.target.value })} />
                      </div>
                      <div>
                        <label className="field-label" htmlFor={`v-cap-${v.id}`}>Capacity</label>
                        <input id={`v-cap-${v.id}`} className="field !h-[44px]" value={v.capacity} onChange={(e) => updateVariant(v.id, { capacity: e.target.value })} />
                      </div>
                      <div>
                        <label className="field-label" htmlFor={`v-price-${v.id}`}>Price (₹)</label>
                        <input id={`v-price-${v.id}`} type="number" min={0} className="field !h-[44px]" value={v.price} onChange={(e) => updateVariant(v.id, { price: Number(e.target.value) })} />
                      </div>
                      <div>
                        <label className="field-label" htmlFor={`v-mrp-${v.id}`}>MRP (₹)</label>
                        <input id={`v-mrp-${v.id}`} type="number" min={0} className="field !h-[44px]" value={v.mrp} onChange={(e) => updateVariant(v.id, { mrp: Number(e.target.value) })} />
                      </div>
                      <div>
                        <label className="field-label" htmlFor={`v-stock-${v.id}`}>Stock (units)</label>
                        <input id={`v-stock-${v.id}`} type="number" min={0} className="field !h-[44px]" value={v.stock} onChange={(e) => updateVariant(v.id, { stock: Math.max(0, Math.floor(Number(e.target.value))) })} />
                      </div>
                      <div>
                        <label className="field-label" htmlFor={`v-sku-${v.id}`}>SKU</label>
                        <input id={`v-sku-${v.id}`} className="field !h-[44px]" value={v.sku} onChange={(e) => updateVariant(v.id, { sku: e.target.value })} />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="field-label" htmlFor={`v-dim-${v.id}`}>Dimensions</label>
                        <input id={`v-dim-${v.id}`} className="field !h-[44px]" value={v.dimensions} onChange={(e) => updateVariant(v.id, { dimensions: e.target.value })} />
                      </div>
                      <div>
                        <label className="field-label" htmlFor={`v-wt-${v.id}`}>Weight</label>
                        <input id={`v-wt-${v.id}`} className="field !h-[44px]" value={v.weight} onChange={(e) => updateVariant(v.id, { weight: e.target.value })} />
                      </div>
                    </div>
                    <div className="mt-3">
                      <StockNote stock={v.stock} />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="space-y-6 xl:col-span-5">
            <section className="rounded-[3px] border border-line bg-[#fbf8f2] p-6">
              <h2 className="font-display text-[1.7rem] leading-none text-forest-900">Photography</h2>
              <p className="mt-2 text-[11.5px] leading-relaxed text-muted">
                Images are served from <code className="rounded bg-sand/60 px-1 py-0.5 text-[10.5px]">public/images</code>. Replace the file or edit its path. Use the real product photo before launch.
              </p>
              <div className="mt-5 space-y-4">
                {editing.images.map((image, i) => (
                  <div key={i} className="flex gap-3">
                    <img src={asset(image.src)} alt="" className="h-[78px] w-[64px] shrink-0 rounded-[2px] bg-ivory-2 object-cover" />
                    <div className="min-w-0 flex-1 space-y-2">
                      <div>
                        <label className="field-label" htmlFor={`ap-img-${i}`}>Image {i + 1} path</label>
                        <input id={`ap-img-${i}`} className="field !h-[40px] !text-[12px]" value={image.src} onChange={(e) => setEditing({ ...editing, images: editing.images.map((im, idx) => (idx === i ? { ...im, src: e.target.value } : im)) })} />
                      </div>
                      <div>
                        <label className="field-label" htmlFor={`ap-alt-${i}`}>Alt text</label>
                        <input id={`ap-alt-${i}`} className="field !h-[40px] !text-[12px]" value={image.alt} onChange={(e) => setEditing({ ...editing, images: editing.images.map((im, idx) => (idx === i ? { ...im, alt: e.target.value } : im)) })} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-[3px] border border-line bg-[#fbf8f2] p-6">
              <h2 className="font-display text-[1.7rem] leading-none text-forest-900">Handle & lid copy</h2>
              <div className="mt-5 space-y-4">
                <div>
                  <label htmlFor="ap-lid" className="field-label">Lid specification</label>
                  <textarea id="ap-lid" rows={2} className="field" value={editing.lid} onChange={(e) => setEditing({ ...editing, lid: e.target.value })} />
                </div>
                <div>
                  <label htmlFor="ap-handles" className="field-label">Handle specification</label>
                  <textarea id="ap-handles" rows={2} className="field" value={editing.handles} onChange={(e) => setEditing({ ...editing, handles: e.target.value })} />
                </div>
              </div>
              <div className="mt-5 rounded-[3px] bg-[#f1ece3] p-4 text-[11px] leading-relaxed text-muted">
                Keep specifications accurate to the actual SKU. Do not add performance or health claims that are not
                verified for the product.
              </div>
            </section>

            <div className="sticky bottom-4 flex gap-3">
              <button type="button" onClick={save} className="btn btn-primary flex-1"><Save className="h-4 w-4" /> Save changes</button>
              <button type="button" onClick={() => setEditing(null)} className="btn btn-outline">Cancel</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" strokeWidth={1.6} />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search name or SKU" aria-label="Search products" className="field !h-[44px] !pl-9" />
        </div>
        <p className="text-[11px] text-muted">{list.length} of {catalog.length} products</p>
      </div>

      <div className="mt-6 overflow-hidden rounded-[3px] border border-line bg-[#fbf8f2]">
        <div className="hidden grid-cols-[minmax(0,2.2fr)_1fr_1fr_0.7fr_0.8fr_auto] gap-4 border-b border-line px-5 py-3 text-[9.5px] font-bold uppercase tracking-[0.16em] text-champagne-dark lg:grid">
          <span>Product</span><span>Category</span><span>Price range</span><span>Stock</span><span>Status</span><span className="text-right">Edit</span>
        </div>
        <ul className="divide-y divide-line">
          {list.map((p) => {
            const range = productPriceRange(p);
            const units = p.variants.reduce((n, v) => n + v.stock, 0);
            return (
              <li key={p.id} className="grid gap-3 px-5 py-4 lg:grid-cols-[minmax(0,2.2fr)_1fr_1fr_0.7fr_0.8fr_auto] lg:items-center lg:gap-4">
                <div className="flex min-w-0 items-center gap-3.5">
                  <img src={asset(p.images[0].src)} alt="" className="h-[58px] w-[48px] shrink-0 rounded-[2px] bg-ivory-2 object-cover" />
                  <div className="min-w-0">
                    <p className="truncate font-display text-[1.15rem] leading-tight text-forest-900">{p.name}</p>
                    <p className="mt-0.5 text-[10.5px] text-muted">{p.badge ? `${p.badge} · ` : ''}{p.variants.length} {p.variants.length === 1 ? 'size' : 'sizes'}</p>
                  </div>
                </div>
                <span className="text-[11.5px] text-muted lg:text-charcoal/75">{CATEGORIES.find((c) => c.id === p.category)?.shortName}</span>
                <span className="text-[12px] font-semibold text-ink">
                  {p.variants.length > 1 ? `${inr(range.min)} – ${inr(range.max)}` : inr(range.min)}
                </span>
                <span className={`text-[12px] font-bold ${units === 0 ? 'text-[#a33c33]' : units <= 8 ? 'text-[#a06a1f]' : 'text-forest-700'}`}>{units} units</span>
                <span className={`inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] ${p.active ? 'bg-forest-800/8 text-forest-700' : 'bg-sand text-muted'}`}>
                  <span className={`h-1.5 w-1.5 rounded-full ${p.active ? 'bg-forest-600' : 'bg-muted/50'}`} /> {p.active ? 'Live' : 'Hidden'}
                </span>
                <button type="button" onClick={() => startEdit(p)} className="btn btn-outline btn-sm justify-self-start !min-h-[38px] lg:justify-self-end">
                  <Pencil className="h-3.5 w-3.5" /> Edit
                </button>
              </li>
            );
          })}
        </ul>
        {list.length === 0 ? <p className="px-5 py-10 text-center text-[12.5px] text-muted">No products match that search.</p> : null}
      </div>
    </div>
  );
}

/* ───────────────────────────── Orders ───────────────────────────── */

function OrdersPanel() {
  const { orders, updateOrderStatus, notify } = useStore();
  if (orders.length === 0) {
    return (
      <div className="rounded-[3px] border border-dashed border-sand-dark bg-[#fbf8f2] px-6 py-16 text-center">
        <ShoppingCart className="mx-auto h-8 w-8 text-champagne-dark" strokeWidth={1.2} />
        <h2 className="mt-4 font-display text-[2rem] leading-none text-forest-900">No orders yet</h2>
        <p className="mx-auto mt-3 max-w-md text-[12.5px] leading-relaxed text-muted">
          Place a test order from the storefront. It will show up here, stock will be reduced, and you can move it
          through packed, shipped and delivered so the tracking timeline updates.
        </p>
        <Link to="/shop" className="btn btn-primary btn-sm mt-6">Open storefront <ArrowUpRight className="h-3.5 w-3.5" /></Link>
      </div>
    );
  }
  return (
    <div className="space-y-4">
      {orders.map((o) => (
        <article key={o.id} className="rounded-[3px] border border-line bg-[#fbf8f2] p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <Link to={`/order/${o.id}`} className="font-display text-[1.5rem] leading-none text-forest-900 underline-offset-4 hover:underline">{o.id}</Link>
                <span className={`rounded-full px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] ${o.paymentStatus === 'Paid' ? 'bg-forest-800/8 text-forest-700' : 'bg-champagne/20 text-champagne-dark'}`}>{o.paymentStatus}</span>
              </div>
              <p className="mt-2 text-[11.5px] text-muted">{formatDateTime(o.createdAt)} · {paymentLabel(o.paymentMethod)} · {o.paymentMode === 'demo' ? 'Preview order' : o.paymentMode}</p>
            </div>
            <div className="text-right">
              <p className="text-[20px] font-bold tracking-tight text-ink">{inr(o.total)}</p>
              <p className="mt-0.5 text-[10.5px] text-muted">{o.items.reduce((n, i) => n + i.qty, 0)} items</p>
            </div>
          </div>
          <div className="mt-4 grid gap-4 border-t border-line pt-4 sm:grid-cols-[1fr_auto] sm:items-end">
            <div>
              <p className="text-[12px] font-bold text-forest-900">{o.customer.name}</p>
              <p className="mt-1 text-[11.5px] leading-relaxed text-muted">
                {o.customer.address}, {o.customer.city}, {o.customer.state} — {o.customer.pin}<br />
                {o.customer.phone} · {o.customer.email}
              </p>
              <ul className="mt-2 text-[11px] leading-relaxed text-charcoal/70">
                {o.items.map((it) => <li key={`${it.productId}-${it.variantId}`}>{it.qty} × {it.name} ({it.variantLabel})</li>)}
              </ul>
            </div>
            <div className="flex flex-wrap items-end gap-3">
              <div>
                <label htmlFor={`status-${o.id}`} className="field-label">Order status</label>
                <select
                  id={`status-${o.id}`}
                  value={o.status}
                  onChange={(e) => {
                    updateOrderStatus(o.id, e.target.value as OrderStatus);
                    notify('Order status updated', `${o.id} is now ${e.target.value}.`);
                  }}
                  className="field !h-[42px] !w-[160px] !text-[12px]"
                >
                  {ORDER_STATUSES.map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
              <Link to={`/order/${o.id}`} className="btn btn-outline btn-sm !min-h-[42px]">View order <ArrowUpRight className="h-3.5 w-3.5" /></Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

/* ───────────────────────────── Offers ───────────────────────────── */

const EMPTY_COUPON: DiscountCode = { code: '', type: 'percent', value: 10, minOrder: 2999, maxDiscount: 500, active: true, description: '' };

function OffersPanel() {
  const { discountCodes, addDiscountCode, updateDiscountCode, removeDiscountCode, notify } = useStore();
  const [draft, setDraft] = useState<DiscountCode>({ ...EMPTY_COUPON });
  const [error, setError] = useState('');

  const add = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const code = draft.code.trim().toUpperCase();
    if (!/^[A-Z0-9_-]{3,20}$/.test(code)) return setError('Use 3–20 letters, numbers, hyphens or underscores.');
    if (draft.value <= 0) return setError('Discount value must be greater than zero.');
    if (draft.type === 'percent' && draft.value > 90) return setError('Percentage discount cannot exceed 90%.');
    if (draft.type === 'flat' && draft.minOrder > 0 && draft.value >= draft.minOrder) return setError('Flat discount should be less than the minimum order value.');
    if (!draft.description.trim()) return setError('Add a short customer-facing description.');
    const ok = addDiscountCode({
      ...draft,
      code,
      minOrder: Math.max(0, draft.minOrder),
      maxDiscount: draft.type === 'percent' ? Math.max(0, draft.maxDiscount ?? 0) : undefined,
    });
    if (!ok) return setError('That code already exists.');
    notify('Discount code added', code);
    setDraft({ ...EMPTY_COUPON });
  };

  const patch = (code: string, p: Partial<DiscountCode>) => updateDiscountCode(code, p);

  return (
    <div className="grid gap-6 xl:grid-cols-12">
      <div className="space-y-4 xl:col-span-8">
        {discountCodes.map((c) => (
          <article key={c.code} className="rounded-[3px] border border-line bg-[#fbf8f2] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="rounded-[2px] border border-dashed border-champagne-dark/60 bg-ivory px-2.5 py-1 text-[11px] font-bold tracking-[0.1em] text-forest-900">{c.code}</span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={c.active}
                  onClick={() => patch(c.code, { active: !c.active })}
                  className={`relative h-6 w-11 rounded-full transition-colors ${c.active ? 'bg-forest-800' : 'bg-sand-dark'}`}
                  aria-label={`${c.active ? 'Deactivate' : 'Activate'} ${c.code}`}
                >
                  <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-ivory shadow-sm transition-transform ${c.active ? 'translate-x-[22px]' : 'translate-x-0.5'}`} />
                </button>
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">{c.active ? 'Active' : 'Paused'}</span>
              </div>
              <button type="button" onClick={() => { if (window.confirm(`Remove discount code ${c.code}?`)) { removeDiscountCode(c.code); notify('Discount code removed', c.code); } }} className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold text-[#a33c33] underline-offset-2 hover:underline">
                <Trash2 className="h-3.5 w-3.5" /> Remove
              </button>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="field-label" htmlFor={`off-type-${c.code}`}>Type</label>
                <select id={`off-type-${c.code}`} className="field !h-[42px] !text-[12px]" value={c.type} onChange={(e) => patch(c.code, { type: e.target.value as DiscountCode['type'] })}>
                  <option value="percent">Percent off</option>
                  <option value="flat">Flat rupees off</option>
                </select>
              </div>
              <div>
                <label className="field-label" htmlFor={`off-val-${c.code}`}>{c.type === 'percent' ? 'Percent (%)' : 'Amount (₹)'}</label>
                <input id={`off-val-${c.code}`} type="number" min={0} className="field !h-[42px] !text-[12px]" value={c.value} onChange={(e) => patch(c.code, { value: Math.max(0, Number(e.target.value)) })} />
              </div>
              <div>
                <label className="field-label" htmlFor={`off-min-${c.code}`}>Min order (₹)</label>
                <input id={`off-min-${c.code}`} type="number" min={0} className="field !h-[42px] !text-[12px]" value={c.minOrder} onChange={(e) => patch(c.code, { minOrder: Math.max(0, Number(e.target.value)) })} />
              </div>
              <div>
                <label className="field-label" htmlFor={`off-max-${c.code}`}>Max discount (₹)</label>
                <input id={`off-max-${c.code}`} type="number" min={0} disabled={c.type !== 'percent'} className="field !h-[42px] !text-[12px] disabled:opacity-50" value={c.maxDiscount ?? 0} onChange={(e) => patch(c.code, { maxDiscount: Math.max(0, Number(e.target.value)) })} />
              </div>
            </div>
            <div className="mt-3">
              <label className="field-label" htmlFor={`off-desc-${c.code}`}>Customer-facing description</label>
              <input id={`off-desc-${c.code}`} className="field !h-[42px] !text-[12px]" value={c.description} onChange={(e) => patch(c.code, { description: e.target.value })} />
            </div>
          </article>
        ))}
      </div>

      <div className="xl:col-span-4">
        <form onSubmit={add} noValidate className="rounded-[3px] border border-line bg-[#fbf8f2] p-6 xl:sticky xl:top-8">
          <span className="eyebrow no-rule text-champagne-dark">New offer</span>
          <h2 className="mt-3 font-display text-[1.8rem] leading-none text-forest-900">Add a discount code</h2>
          <div className="mt-5 space-y-3.5">
            <div>
              <label htmlFor="new-code" className="field-label">Code</label>
              <input id="new-code" className="field uppercase tracking-[0.08em]" value={draft.code} onChange={(e) => setDraft({ ...draft, code: e.target.value.toUpperCase() })} placeholder="e.g. PLUM15" maxLength={20} autoComplete="off" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="new-type" className="field-label">Type</label>
                <select id="new-type" className="field" value={draft.type} onChange={(e) => setDraft({ ...draft, type: e.target.value as DiscountCode['type'] })}>
                  <option value="percent">Percent off</option>
                  <option value="flat">Flat rupees off</option>
                </select>
              </div>
              <div>
                <label htmlFor="new-value" className="field-label">{draft.type === 'percent' ? 'Percent (%)' : 'Amount (₹)'}</label>
                <input id="new-value" type="number" min={0} className="field" value={draft.value} onChange={(e) => setDraft({ ...draft, value: Math.max(0, Number(e.target.value)) })} />
              </div>
              <div>
                <label htmlFor="new-min" className="field-label">Min order (₹)</label>
                <input id="new-min" type="number" min={0} className="field" value={draft.minOrder} onChange={(e) => setDraft({ ...draft, minOrder: Math.max(0, Number(e.target.value)) })} />
              </div>
              <div>
                <label htmlFor="new-max" className="field-label">Max discount (₹)</label>
                <input id="new-max" type="number" min={0} disabled={draft.type !== 'percent'} className="field disabled:opacity-50" value={draft.maxDiscount ?? 0} onChange={(e) => setDraft({ ...draft, maxDiscount: Math.max(0, Number(e.target.value)) })} />
              </div>
            </div>
            <div>
              <label htmlFor="new-desc" className="field-label">Description</label>
              <input id="new-desc" className="field" value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })} placeholder="15% off orders above ₹3,999" />
            </div>
            {error ? <p className="field-error" role="alert">{error}</p> : null}
            <button type="submit" className="btn btn-primary w-full"><Plus className="h-4 w-4" /> Add discount code</button>
          </div>
          <p className="mt-4 text-[11px] leading-relaxed text-muted">
            Only publish honest offers. The customer sees the exact discount at checkout before paying.
          </p>
        </form>
      </div>
    </div>
  );
}

/* ───────────────────────────── Inbox ───────────────────────────── */

function InboxPanel() {
  const { messages, subscribers } = useStore();
  return (
    <div className="grid gap-6 xl:grid-cols-12">
      <div className="xl:col-span-8">
        <h2 className="font-display text-[1.7rem] leading-none text-forest-900">Contact messages</h2>
        {messages.length === 0 ? (
          <div className="mt-4 rounded-[3px] border border-dashed border-sand-dark bg-[#fbf8f2] p-8 text-center text-[12.5px] leading-relaxed text-muted">
            No messages yet. Notes sent from the contact page are saved here in the preview.
          </div>
        ) : (
          <div className="mt-4 space-y-4">
            {messages.map((m) => (
              <article key={m.id} className="rounded-[3px] border border-line bg-[#fbf8f2] p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-display text-[1.35rem] leading-none text-forest-900">{m.subject}</p>
                    <p className="mt-2 text-[11.5px] text-muted">{m.name} · {m.email}{m.phone ? ` · ${m.phone}` : ''}</p>
                  </div>
                  <span className="text-[10.5px] text-muted">{formatDateTime(m.createdAt)}</span>
                </div>
                <p className="mt-4 whitespace-pre-wrap border-t border-line pt-4 text-[12.5px] leading-[1.8] text-charcoal/80">{m.message}</p>
                <a href={`mailto:${m.email}?subject=${encodeURIComponent(`Re: ${m.subject}`)}`} className="btn btn-outline btn-sm mt-4"><Mail className="h-3.5 w-3.5" /> Reply by email</a>
              </article>
            ))}
          </div>
        )}
      </div>
      <div className="xl:col-span-4">
        <div className="rounded-[3px] border border-line bg-[#fbf8f2] p-6">
          <h2 className="font-display text-[1.7rem] leading-none text-forest-900">Newsletter list</h2>
          <p className="mt-2 text-[11.5px] leading-relaxed text-muted">{subscribers.length} {subscribers.length === 1 ? 'subscriber' : 'subscribers'} on this device.</p>
          {subscribers.length === 0 ? (
            <p className="mt-4 text-[12px] text-muted">No subscribers yet.</p>
          ) : (
            <ul className="mt-4 divide-y divide-line border-t border-line">
              {subscribers.map((email) => <li key={email} className="break-all py-2.5 text-[12px] text-charcoal/80">{email}</li>)}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────────── Settings ───────────────────────────── */

function SettingsPanel() {
  const { settings, updateSettings, notify, resetData } = useStore();
  const [draft, setDraft] = useState<SiteSettings>({ ...settings });
  const [saved, setSaved] = useState(false);

  const set = <K extends keyof SiteSettings>(key: K, value: SiteSettings[K]) => {
    setDraft((d) => ({ ...d, [key]: value }));
    setSaved(false);
  };

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      ...draft,
      freeShippingThreshold: Math.max(0, draft.freeShippingThreshold),
      shippingFee: Math.max(0, draft.shippingFee),
      codFee: Math.max(0, draft.codFee),
      returnWindowDays: Math.max(0, draft.returnWindowDays),
      sellerGstin: draft.sellerGstin.trim().toUpperCase(),
      supportWhatsapp: draft.supportWhatsapp.replace(/\D/g, ''),
    });
    setSaved(true);
    notify('Store settings saved', 'Your changes are live in this browser.');
  };

  const num = (v: string) => Math.max(0, Number(v) || 0);

  return (
    <form onSubmit={save} className="space-y-6">
      <section className="rounded-[3px] border border-line bg-[#fbf8f2] p-6">
        <span className="eyebrow no-rule text-champagne-dark">Storefront</span>
        <h2 className="mt-3 font-display text-[1.8rem] leading-none text-forest-900">Announcement & shipping</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="st-announce" className="field-label">Announcement bar text</label>
            <input id="st-announce" className="field" value={draft.announcement} onChange={(e) => set('announcement', e.target.value)} />
          </div>
          <div>
            <label htmlFor="st-threshold" className="field-label">Free shipping above (₹)</label>
            <input id="st-threshold" type="number" min={0} className="field" value={draft.freeShippingThreshold} onChange={(e) => set('freeShippingThreshold', num(e.target.value))} />
          </div>
          <div>
            <label htmlFor="st-ship" className="field-label">Standard shipping fee (₹)</label>
            <input id="st-ship" type="number" min={0} className="field" value={draft.shippingFee} onChange={(e) => set('shippingFee', num(e.target.value))} />
          </div>
          <div>
            <label htmlFor="st-cod" className="field-label">COD handling fee (₹)</label>
            <input id="st-cod" type="number" min={0} className="field" value={draft.codFee} onChange={(e) => set('codFee', num(e.target.value))} />
          </div>
          <div>
            <label htmlFor="st-returns" className="field-label">Return window (days)</label>
            <input id="st-returns" type="number" min={0} className="field" value={draft.returnWindowDays} onChange={(e) => set('returnWindowDays', num(e.target.value))} />
          </div>
          <label className="flex items-center gap-3 rounded-[3px] border border-line bg-ivory px-4 py-3 text-[12.5px] font-semibold text-charcoal sm:col-span-2">
            <input type="checkbox" checked={draft.codEnabled} onChange={(e) => set('codEnabled', e.target.checked)} className="h-4 w-4 accent-[#14352a]" />
            Enable Cash on Delivery at checkout
            <span className="ml-auto text-[11px] font-normal text-muted">Shown only when enabled and serviceable</span>
          </label>
        </div>
      </section>

      <section className="rounded-[3px] border border-line bg-[#fbf8f2] p-6">
        <span className="eyebrow no-rule text-champagne-dark">Customer care</span>
        <h2 className="mt-3 font-display text-[1.8rem] leading-none text-forest-900">Support & invoicing</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="st-email" className="field-label">Support email</label>
            <input id="st-email" type="email" className="field" value={draft.supportEmail} onChange={(e) => set('supportEmail', e.target.value)} />
          </div>
          <div>
            <label htmlFor="st-wa" className="field-label">WhatsApp number (country code + number)</label>
            <input id="st-wa" className="field" inputMode="numeric" value={draft.supportWhatsapp} onChange={(e) => set('supportWhatsapp', e.target.value)} placeholder="919876543210" />
            <p className="mt-1.5 text-[10.5px] text-muted">Replace the sample number with your real business WhatsApp number.</p>
          </div>
          <div>
            <label htmlFor="st-hours" className="field-label">Support hours</label>
            <input id="st-hours" className="field" value={draft.supportHours} onChange={(e) => set('supportHours', e.target.value)} />
          </div>
          <div>
            <label htmlFor="st-state" className="field-label">Seller state (for CGST / SGST vs IGST)</label>
            <select id="st-state" className="field" value={draft.sellerState} onChange={(e) => set('sellerState', e.target.value)}>
              {INDIAN_STATES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="st-gstin" className="field-label">Seller GSTIN <span className="font-normal normal-case tracking-normal text-muted">(optional, printed on invoices)</span></label>
            <input id="st-gstin" className="field uppercase" maxLength={15} value={draft.sellerGstin} onChange={(e) => set('sellerGstin', e.target.value.toUpperCase())} placeholder="Add your registered GSTIN" />
          </div>
        </div>
      </section>

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className="btn btn-primary"><Save className="h-4 w-4" /> Save settings</button>
        {saved ? <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-forest-700"><Check className="h-4 w-4" strokeWidth={2} /> Saved</span> : null}
      </div>

      <section className="rounded-[3px] border border-[#e3b7b0]/70 bg-[#fbefed]/50 p-6">
        <span className="eyebrow no-rule text-[#a33c33]">Danger zone</span>
        <h2 className="mt-3 font-display text-[1.7rem] leading-none text-[#7a2c25]">Reset preview data</h2>
        <p className="mt-2 max-w-2xl text-[12px] leading-relaxed text-charcoal/70">
          This clears your local preview: products reset to the starting catalogue, and all orders, reviews, offers,
          wishlist, account, messages and settings saved in this browser are erased. Your source files are not touched.
        </p>
        <button
          type="button"
          onClick={() => {
            if (window.confirm('Reset all preview data in this browser? Orders, reviews, accounts and changes will be erased.')) {
              resetData();
              setDraft({ ...DEFAULT_SETTINGS });
              setSaved(false);
              notify('Preview data reset', 'The catalogue is back to its starting state.');
            }
          }}
          className="btn btn-sm mt-4 border border-[#a33c33]/40 text-[#8c332b] hover:bg-[#a33c33] hover:text-ivory"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset preview data
        </button>
      </section>
    </form>
  );
}
