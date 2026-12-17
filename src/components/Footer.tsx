import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MessageCircle, ShieldCheck } from 'lucide-react';
import { useStore } from '../store/StoreContext';
import { Logo } from './ui';

const SHOP_LINKS = [
  { label: 'Shop All', to: '/shop' },
  { label: 'Casseroles & Biryani Pots', to: '/shop/casseroles-biryani-pots' },
  { label: 'Kadhai & Woks', to: '/shop/kadhais' },
  { label: 'Saucepans', to: '/shop/saucepans' },
  { label: 'Tope & Stockpots', to: '/shop/tope-stockpots' },
  { label: 'Cookware Sets', to: '/shop/cookware-sets' },
];

const COMPANY_LINKS = [
  { label: 'Our Story', to: '/our-story' },
  { label: 'Contact Us', to: '/contact' },
  { label: 'Track Your Order', to: '/track' },
  { label: 'Your Account', to: '/account' },
  { label: 'Wishlist', to: '/wishlist' },
];

const CARE_LINKS = [
  { label: 'Frequently Asked Questions', to: '/#faq' },
  { label: 'Shipping & Returns', to: '/#faq' },
  { label: 'Triply Technology', to: '/#triply' },
  { label: 'Care Guide', to: '/#faq' },
  { label: 'Store Admin (Preview)', to: '/admin' },
];

export function Footer() {
  const { settings } = useStore();
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-forest-950 text-ivory grain">
      <div className="pointer-events-none absolute -left-40 top-0 h-[420px] w-[420px] rounded-full bg-forest-700/25 blur-[130px]" />
      <div className="container-x relative pb-8 pt-16 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1.05fr] lg:gap-10">
          <div>
            <Logo light />
            <p className="mt-6 max-w-[330px] text-[13.5px] leading-[1.85] text-ivory/58">
              Premium Triply stainless steel cookware, thoughtfully made for the modern Indian kitchen. Three bonded
              layers, mirror-polished finishes and pieces designed to be used every day.
            </p>
            <div className="mt-7 space-y-2.5 text-[12.5px] text-ivory/65">
              <a href={`mailto:${settings.supportEmail}`} className="flex items-center gap-2.5 transition-colors hover:text-champagne-light">
                <Mail className="h-3.5 w-3.5 text-champagne" strokeWidth={1.6} /> {settings.supportEmail}
              </a>
              <a href={`https://wa.me/${settings.supportWhatsapp}`} target="_blank" rel="noreferrer" className="flex items-center gap-2.5 transition-colors hover:text-champagne-light">
                <MessageCircle className="h-3.5 w-3.5 text-champagne" strokeWidth={1.6} /> WhatsApp us
              </a>
              <p className="pl-6 text-[11.5px] text-ivory/40">{settings.supportHours}</p>
            </div>
          </div>

          <FooterColumn title="Shop" links={SHOP_LINKS} />
          <FooterColumn title="Company" links={COMPANY_LINKS} />
          <FooterColumn title="Help & Care" links={CARE_LINKS} />
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-white/10 pt-6 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-[11px] tracking-wide text-ivory/38">
            © {year} Green Plum. All rights reserved.{settings.sellerGstin ? ` GSTIN ${settings.sellerGstin}.` : ''}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 inline-flex items-center gap-1.5 text-[9.5px] font-bold uppercase tracking-[0.18em] text-ivory/45">
              <ShieldCheck className="h-3.5 w-3.5 text-champagne" strokeWidth={1.6} /> Secure payments
            </span>
            {['UPI', 'Visa', 'Mastercard', 'RuPay', 'Net Banking', 'COD'].map((method) => (
              <span key={method} className="rounded-[2px] border border-white/12 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.1em] text-ivory/60">
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="pointer-events-none relative select-none overflow-hidden">
        <p className="translate-y-[24%] whitespace-nowrap text-center font-display text-[clamp(4.5rem,16.2vw,15.5rem)] font-medium leading-none tracking-[0.08em] text-ivory/[0.045]">
          GREEN PLUM
        </p>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: { label: string; to: string }[] }) {
  return (
    <div>
      <h3 className="text-[10px] font-bold uppercase tracking-[0.24em] text-champagne-light">{title}</h3>
      <ul className="mt-5 space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              to={link.to}
              className="group inline-flex items-center gap-1 text-[12.5px] text-ivory/62 transition-colors duration-300 hover:text-ivory"
            >
              {link.label}
              <ArrowUpRight className="h-3 w-3 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-70" strokeWidth={1.6} />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
