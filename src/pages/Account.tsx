import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, LogOut, Package, Star, UserRound } from 'lucide-react';
import { formatDate, inr } from '../lib/asset';
import { usePageMeta } from '../lib/seo';
import { useStore } from '../store/StoreContext';
import { PageHero } from '../components/Layout';
import { Reveal } from '../components/ui';

export default function AccountPage() {
  usePageMeta('Your Account — GREEN PLUM', 'Sign in to view your Green Plum orders, wishlist and reviews. Preview accounts are stored in this browser.');
  const { user, orders, wishlist, reviews, signIn, signOut, notify } = useStore();
  const [form, setForm] = useState({ name: '', email: '', phone: '' });
  const [error, setError] = useState('');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (form.name.trim().length < 2) return setError('Please enter your name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) return setError('Please enter a valid email address.');
    signIn(form.name, form.email, form.phone);
    notify('Signed in', `Welcome, ${form.name.trim().split(' ')[0]}.`);
  };

  if (!user) {
    return (
      <>
        <PageHero
          eyebrow="Your account"
          title="Sign in to Green Plum"
          copy="View your orders, download invoices and keep track of your wishlist. This preview keeps your account on this device only."
          crumb={[{ label: 'Account' }]}
        />
        <section className="bg-ivory py-14 lg:py-20">
          <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <form onSubmit={submit} noValidate className="rounded-[3px] border border-line bg-[#fbf8f2] p-6 sm:p-8">
                <span className="eyebrow no-rule text-champagne-dark">Sign in or create an account</span>
                <h2 className="mt-3 font-display text-[2.2rem] leading-none text-forest-900">Welcome to the table.</h2>
                <p className="mt-3 text-[12.5px] leading-relaxed text-muted">
                  Enter your details to continue. No password is needed for this preview. Accounts and orders are saved
                  in this browser.
                </p>
                <div className="mt-6 space-y-4">
                  <div>
                    <label htmlFor="acc-name" className="field-label">Full name</label>
                    <input id="acc-name" className="field" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} autoComplete="name" placeholder="Your name" />
                  </div>
                  <div>
                    <label htmlFor="acc-email" className="field-label">Email address</label>
                    <input id="acc-email" type="email" className="field" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} autoComplete="email" placeholder="you@email.com" />
                  </div>
                  <div>
                    <label htmlFor="acc-phone" className="field-label">Mobile number <span className="font-normal normal-case tracking-normal text-muted">(optional)</span></label>
                    <input id="acc-phone" type="tel" className="field" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} autoComplete="tel" placeholder="10-digit mobile number" />
                  </div>
                  {error ? <p className="field-error" role="alert">{error}</p> : null}
                  <button type="submit" className="btn btn-primary w-full">
                    Continue <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
                <p className="mt-4 text-center text-[10.5px] leading-relaxed text-muted">
                  By continuing you agree to our delivery and returns policy. We never sell your details.
                </p>
              </form>
            </Reveal>

            <div className="space-y-4 lg:col-span-6">
              {[
                { icon: Package, title: 'Orders in one place', text: 'See every order, its status and a GST invoice you can download and print.' },
                { icon: Heart, title: 'Your wishlist, saved', text: 'Keep a shortlist of pieces you love and move them to your bag when ready.' },
                { icon: Star, title: 'Reviews that count', text: 'Reviews written with your order email are marked as verified purchases.' },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.title} delay={i * 0.07}>
                    <div className="flex gap-5 rounded-[3px] border border-line bg-[#fbf8f2] p-6">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-champagne/50 text-champagne-dark">
                        <Icon className="h-[18px] w-[18px]" strokeWidth={1.4} />
                      </span>
                      <div>
                        <h3 className="font-display text-[1.5rem] leading-none text-forest-900">{item.title}</h3>
                        <p className="mt-2 text-[12.5px] leading-[1.75] text-muted">{item.text}</p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      </>
    );
  }

  const initials = user.name.split(' ').map((n) => n[0]).slice(0, 2).join('').toUpperCase();
  const userOrders = orders.filter((o) => o.customer.email.toLowerCase() === user.email.toLowerCase());
  const userReviews = reviews.filter((r) => r.email.toLowerCase() === user.email.toLowerCase());

  return (
    <>
      <PageHero
        eyebrow="Your account"
        title={
          <>
            Welcome back, <em className="font-light italic text-forest-600">{user.name.split(' ')[0]}.</em>
          </>
        }
        copy="Your orders, invoices and saved pieces — all in one calm place."
        crumb={[{ label: 'Account' }]}
      />

      <section className="bg-ivory py-12 lg:py-16">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-12">
            <aside className="lg:col-span-4">
              <div className="rounded-[3px] border border-line bg-[#fbf8f2] p-6 sm:p-7">
                <div className="flex items-center gap-4">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-forest-800 font-display text-[1.4rem] text-ivory">{initials || <UserRound className="h-5 w-5" />}</span>
                  <div className="min-w-0">
                    <p className="font-display text-[1.55rem] leading-none text-forest-900">{user.name}</p>
                    <p className="mt-1.5 truncate text-[12px] text-muted">{user.email}</p>
                  </div>
                </div>
                <dl className="mt-6 space-y-2.5 border-t border-line pt-5 text-[12px]">
                  {user.phone ? <div className="flex justify-between gap-3"><dt className="text-muted">Mobile</dt><dd className="font-semibold text-charcoal">{user.phone}</dd></div> : null}
                  <div className="flex justify-between gap-3"><dt className="text-muted">Member since</dt><dd className="font-semibold text-charcoal">{formatDate(user.joinedAt)}</dd></div>
                  <div className="flex justify-between gap-3"><dt className="text-muted">Account mode</dt><dd className="font-semibold text-champagne-dark">Preview · this browser</dd></div>
                </dl>
                <div className="mt-6 grid grid-cols-3 gap-2 border-t border-line pt-5 text-center">
                  <Link to="/account" className="rounded-[2px] bg-forest-800/6 px-2 py-3">
                    <span className="block font-display text-[1.7rem] leading-none text-forest-900">{userOrders.length}</span>
                    <span className="mt-1 block text-[9px] font-bold uppercase tracking-[0.14em] text-muted">Orders</span>
                  </Link>
                  <Link to="/wishlist" className="rounded-[2px] bg-forest-800/6 px-2 py-3">
                    <span className="block font-display text-[1.7rem] leading-none text-forest-900">{wishlist.length}</span>
                    <span className="mt-1 block text-[9px] font-bold uppercase tracking-[0.14em] text-muted">Saved</span>
                  </Link>
                  <div className="rounded-[2px] bg-forest-800/6 px-2 py-3">
                    <span className="block font-display text-[1.7rem] leading-none text-forest-900">{userReviews.length}</span>
                    <span className="mt-1 block text-[9px] font-bold uppercase tracking-[0.14em] text-muted">{userReviews.length === 1 ? 'Review' : 'Reviews'}</span>
                  </div>
                </div>
                <button type="button" onClick={() => { signOut(); notify('Signed out', 'See you again soon.'); }} className="btn btn-outline btn-sm mt-6 w-full">
                  <LogOut className="h-3.5 w-3.5" strokeWidth={1.6} /> Sign out
                </button>
              </div>
            </aside>

            <div className="lg:col-span-8">
              <div className="flex flex-col gap-3 border-b border-line pb-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <span className="eyebrow text-champagne-dark">Order history</span>
                  <h2 className="mt-3 font-display text-[2.2rem] leading-none text-forest-900">Your orders</h2>
                </div>
                <Link to="/track" className="link-line text-[10.5px] font-bold uppercase tracking-[0.16em] text-forest-800">
                  Track an order <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              {userOrders.length === 0 ? (
                <div className="mt-8 rounded-[3px] border border-dashed border-sand-dark bg-[#fbf8f2] px-6 py-14 text-center">
                  <span className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-champagne/50 text-champagne-dark">
                    <Package className="h-5 w-5" strokeWidth={1.3} />
                  </span>
                  <h3 className="mt-4 font-display text-[2rem] leading-none text-forest-900">No orders yet.</h3>
                  <p className="mx-auto mt-3 max-w-sm text-[13px] leading-relaxed text-muted">
                    When you place an order with this email, it will appear here with its status and GST invoice.
                  </p>
                  <Link to="/shop" className="btn btn-primary btn-sm mt-6">
                    Explore the collection <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ) : (
                <ul className="mt-7 space-y-4">
                  {userOrders.map((order) => (
                    <li key={order.id}>
                      <Link to={`/order/${order.id}`} className="group block rounded-[3px] border border-line bg-[#fbf8f2] p-5 transition-colors hover:border-forest-700/40 sm:p-6">
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div>
                            <p className="text-[9.5px] font-bold uppercase tracking-[0.18em] text-champagne-dark">Order {order.id}</p>
                            <p className="mt-1.5 font-display text-[1.55rem] leading-none text-forest-900">
                              {order.items.length === 1 ? order.items[0].name : `${order.items.length} pieces`}
                            </p>
                            <p className="mt-2 text-[11.5px] text-muted">Placed {formatDate(order.createdAt)} · {order.items.reduce((n, i) => n + i.qty, 0)} items</p>
                          </div>
                          <div className="text-right">
                            <p className="text-[18px] font-bold tracking-tight text-ink">{inr(order.total)}</p>
                            <span className={`mt-2 inline-block rounded-full px-3 py-1 text-[9px] font-bold uppercase tracking-[0.14em] ${
                              order.status === 'Cancelled' ? 'bg-[#f7e9e7] text-[#8c332b]' : order.status === 'Delivered' ? 'bg-forest-800/8 text-forest-700' : 'bg-champagne/20 text-champagne-dark'
                            }`}>
                              {order.status}
                            </span>
                          </div>
                        </div>
                        <div className="mt-4 flex items-center justify-between border-t border-line pt-4 text-[10.5px] font-bold uppercase tracking-[0.16em] text-forest-800">
                          <span>View order & invoice</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1" />
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
