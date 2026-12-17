import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Flame,
  Layers,
  Mail,
  MessageCircle,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
} from 'lucide-react';
import { CATEGORIES, FAQS } from '../data/catalog';
import { asset, inr } from '../lib/asset';
import { usePageMeta } from '../lib/seo';
import { useStore } from '../store/StoreContext';
import { Magnetic, Ornament, Reveal, SectionHeading, Stars } from '../components/ui';
import { ProductCard } from '../components/ProductCard';
import { TriplyExperience } from '../components/TriplyVisual';

export default function Home() {
  usePageMeta(
    'GREEN PLUM — Premium Triply Stainless Steel Cookware',
    'Discover Green Plum Triply stainless steel cookware — casseroles, biryani pots, kadhai, saucepans, tope, stockpots and cookware sets. Three layers. One extraordinary cooking experience.',
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Green Plum',
      description: 'Premium Triply stainless steel cookware for the modern Indian kitchen.',
      email: 'care@greenplum.in',
    },
  );

  return (
    <>
      <Hero />
      <Ticker />
      <CollectionsSection />
      <BestsellersSection />
      <WhySection />
      <TriplyExperience />
      <CraftSection />
      <LifestyleSection />
      <CategoryIndexSection />
      <ReviewsSection />
      <FaqSection />
      <BrandStorySection />
      <NewsletterSection />
    </>
  );
}

/* ───────────────────────────── Hero ───────────────────────────── */

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '13%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '24%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const lines = ['CRAFTED FOR', 'THE ART OF'];
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <section
      ref={ref}
      className="relative -mt-[70px] flex h-[100svh] min-h-[680px] items-center overflow-hidden bg-forest-950 text-ivory lg:-mt-[82px]"
      aria-label="Green Plum Triply stainless steel cookware"
    >
      <motion.div className="absolute inset-0" style={{ y: reduce ? 0 : bgY }}>
        <img
          src={asset('images/hero-casserole.webp')}
          alt="Mirror-polished Green Plum triply stainless steel casserole with a glass lid on a marble kitchen island"
          className="hero-zoom h-full w-full object-cover object-[70%_center] sm:object-[66%_center]"
          fetchPriority="high"
          decoding="async"
        />
      </motion.div>

      {/* cinematic grading */}
      <div className="absolute inset-0 bg-gradient-to-r from-forest-950 via-forest-950/72 to-forest-950/10 sm:via-forest-950/62" />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-transparent to-forest-950/65" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_48%,rgba(223,197,149,0.16),transparent_46%)]" />

      <motion.div
        className="container-x relative z-10 flex h-full flex-col justify-center pb-24 pt-32 lg:pb-28"
        style={{ y: reduce ? 0 : contentY, opacity: reduce ? 1 : contentOpacity }}
      >
        <div className="max-w-[860px]">
          <motion.span
            className="eyebrow text-champagne-light"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease }}
          >
            Triply stainless steel · For the modern Indian kitchen
          </motion.span>

          <h1 className="mt-6 font-display text-[clamp(3rem,7.15vw,7.15rem)] font-medium uppercase leading-[0.86] tracking-[-0.025em] text-ivory text-shadow-lux">
            {lines.map((line, i) => (
              <span key={line} className="-mb-[0.045em] block overflow-hidden pb-[0.045em]">
                <motion.span
                  className="block"
                  initial={reduce ? false : { y: '112%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 1.25, delay: 0.42 + i * 0.12, ease }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
            <span className="-mb-[0.045em] block overflow-hidden pb-[0.045em]">
              <motion.span
                className="gold-gradient-text block pr-3 font-light italic"
                initial={reduce ? false : { y: '112%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1.25, delay: 0.68, ease }}
              >
                COOKING.
              </motion.span>
            </span>
          </h1>

          <motion.p
            className="mt-8 max-w-[520px] text-[14px] leading-[1.85] text-ivory/72 sm:text-[15px]"
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.98, ease }}
          >
            Discover the perfect balance of craftsmanship, performance and timeless design with Green Plum Triply
            Stainless Steel Cookware.
          </motion.p>

          <motion.div
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.12, ease }}
          >
            <Magnetic to="/shop" className="btn-gold w-full sm:w-auto" wrapperClass="w-full sm:w-auto">
              Explore Collection
            </Magnetic>
            <Magnetic to="/#triply" className="btn-ghost w-full sm:w-auto" wrapperClass="w-full sm:w-auto">
              Discover our Craftsmanship
            </Magnetic>
          </motion.div>

          <motion.p
            className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-ivory/48"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 1.35 }}
          >
            <span>Gas + induction ready</span>
            <span className="hidden h-1 w-1 rounded-full bg-champagne/70 sm:block" />
            <span>Tempered glass lids</span>
            <span className="hidden h-1 w-1 rounded-full bg-champagne/70 sm:block" />
            <span>GST invoice included</span>
          </motion.p>
        </div>
      </motion.div>

      {/* Featured product plate */}
      <motion.div
        className="absolute bottom-[12%] right-[clamp(24px,4.6vw,72px)] z-10 hidden w-[334px] lg:block"
        initial={reduce ? false : { opacity: 0, y: 24, x: 10 }}
        animate={{ opacity: 1, y: 0, x: 0 }}
        transition={{ duration: 1.1, delay: 1.35, ease }}
      >
        <Link
          to="/product/triply-stainless-steel-casserole-with-glass-lid"
          className="group flex items-center gap-4 rounded-[3px] border border-white/15 bg-forest-950/45 p-3.5 pr-4 backdrop-blur-xl transition-colors duration-500 hover:border-champagne/45 hover:bg-forest-950/65"
        >
          <div className="h-[84px] w-[84px] shrink-0 overflow-hidden rounded-[2px] bg-ivory-2">
            <img src={asset('images/casserole.webp')} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
          </div>
          <div className="min-w-0 flex-1">
            <span className="text-[8.5px] font-bold uppercase tracking-[0.2em] text-champagne-light">The signature piece</span>
            <p className="mt-1.5 font-display text-[1.25rem] leading-[1.08] text-ivory">Triply Casserole with Glass Lid</p>
            <p className="mt-1.5 text-[11px] text-ivory/55">From {inr(2299)}</p>
          </div>
          <ArrowUpRight className="h-4 w-4 shrink-0 text-champagne-light transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.5} />
        </Link>
      </motion.div>

      {/* vertical side caption */}
      <div className="pointer-events-none absolute right-7 top-1/2 z-10 hidden -translate-y-1/2 xl:block">
        <span className="writing-vertical rotate-180 text-[8.5px] font-bold uppercase tracking-[0.35em] text-ivory/35">
          The Triply Collection · Vol. 01
        </span>
      </div>

      {/* scroll cue */}
      <motion.a
        href="#collections"
        aria-label="Scroll to the collections"
        className="absolute bottom-[7%] left-[clamp(20px,4.6vw,72px)] z-10 hidden items-center gap-3 text-[9px] font-bold uppercase tracking-[0.24em] text-ivory/55 transition-colors hover:text-champagne-light sm:flex lg:bottom-[9%]"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.6 }}
      >
        <span className="grid h-9 w-9 place-items-center rounded-full border border-ivory/25">
          <ArrowDown className="h-3.5 w-3.5 animate-bounce" strokeWidth={1.5} />
        </span>
        Scroll to discover
      </motion.a>

      {/* opening veil */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-30 bg-forest-950"
        initial={reduce ? false : { opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 1.35, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      />
    </section>
  );
}

/* ───────────────────────────── Ticker ───────────────────────────── */

function Ticker() {
  const items = [
    'Triply stainless steel construction',
    'Gas + induction compatible',
    'Mirror-polished finish',
    'Tempered glass lids',
    'Riveted steel handles',
    'GST invoice with every order',
  ];
  return (
    <div className="overflow-hidden border-y border-white/8 bg-forest-900 py-3.5 text-ivory/70">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
            {items.map((item) => (
              <span key={item} className="flex items-center">
                <span className="px-6 text-[9.5px] font-bold uppercase tracking-[0.24em] sm:px-9 sm:text-[10px]">{item}</span>
                <span className="h-1 w-1 rotate-45 bg-champagne/80" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ───────────────────────────── Collections ───────────────────────────── */

const COLLECTION_LAYOUT: { catIndex: number; className: string; height: string; wide?: boolean; position?: string }[] = [
  { catIndex: 0, className: 'lg:col-span-7', height: 'h-[330px] sm:h-[420px] lg:h-[488px]' },
  { catIndex: 1, className: 'lg:col-span-5', height: 'h-[330px] sm:h-[420px] lg:h-[488px]' },
  { catIndex: 2, className: 'lg:col-span-4', height: 'h-[340px] sm:h-[400px] lg:h-[430px]' },
  { catIndex: 3, className: 'lg:col-span-4', height: 'h-[340px] sm:h-[400px] lg:h-[430px]' },
  { catIndex: 4, className: 'lg:col-span-4', height: 'h-[340px] sm:h-[400px] lg:h-[430px]' },
  { catIndex: 5, className: 'lg:col-span-12', height: 'h-[300px] sm:h-[330px] lg:h-[340px]', wide: true, position: 'object-[68%_center]' },
];

function CollectionsSection() {
  return (
    <section id="collections" className="scroll-mt-24 bg-ivory py-20 lg:py-28">
      <div className="container-x">
        <SectionHeading
          align="split"
          eyebrow="The Collections"
          title={
            <>
              Find your <em className="font-light italic text-forest-600">everyday</em> essential.
            </>
          }
          copy="Six families of cookware, each shaped around a way of cooking. Every piece is built from the same three bonded layers, finished in mirror-polished stainless steel."
          action={
            <Magnetic to="/shop" className="btn-outline">
              Shop all cookware
            </Magnetic>
          }
        />

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">
          {COLLECTION_LAYOUT.map((item, i) => {
            const cat = CATEGORIES[item.catIndex];
            return (
              <Reveal
                key={cat.id}
                delay={(i % 3) * 0.07}
                className={`${item.className} ${item.catIndex === 5 ? 'sm:col-span-2' : ''}`}
              >
                <CollectionCard cat={cat} height={item.height} wide={item.wide} position={item.position} index={i + 1} />
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function CollectionCard({
  cat,
  height,
  wide = false,
  position = 'object-center',
  index,
}: {
  cat: (typeof CATEGORIES)[number];
  height: string;
  wide?: boolean;
  position?: string;
  index: number;
}) {
  const { catalog } = useStore();
  const count = catalog.filter((p) => p.active && p.category === cat.id).length;
  return (
    <Link
      to={`/shop/${cat.slug}`}
      className={`group relative block ${height} overflow-hidden rounded-[3px] bg-ivory-2`}
      aria-label={`Explore ${cat.name}`}
    >
      <img
        src={asset(cat.image)}
        alt={cat.name}
        loading="lazy"
        decoding="async"
        className={`absolute inset-0 h-full w-full object-cover ${position} transition-all duration-[1.3s] ease-[var(--ease-lux)] group-hover:scale-[1.055] group-hover:opacity-0`}
      />
      <img
        src={asset(cat.secondaryImage)}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full scale-[1.06] object-cover opacity-0 transition-all duration-[1.4s] ease-[var(--ease-lux)] group-hover:scale-100 group-hover:opacity-100"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-950/88 via-forest-950/22 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-forest-950/35 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />

      <div className="absolute inset-x-5 top-5 flex items-start justify-between sm:inset-x-6 sm:top-6">
        <span className="rounded-full border border-white/20 bg-forest-950/25 px-3 py-1.5 text-[8.5px] font-bold uppercase tracking-[0.18em] text-ivory/85 backdrop-blur-md">
          {String(index).padStart(2, '0')} · {count} {count === 1 ? 'piece' : 'pieces'}
        </span>
        <span className="grid h-10 w-10 translate-y-1 place-items-center rounded-full border border-white/25 bg-ivory/10 text-ivory opacity-0 backdrop-blur-md transition-all duration-500 ease-[var(--ease-lux)] group-hover:translate-y-0 group-hover:bg-ivory group-hover:text-forest-900 group-hover:opacity-100">
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
        </span>
      </div>

      <div className={`absolute inset-x-5 bottom-5 text-ivory sm:inset-x-6 sm:bottom-6 ${wide ? 'max-w-lg lg:inset-x-12 lg:bottom-9' : ''}`}>
        <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-champagne-light">{cat.eyebrow}</span>
        <h3 className={`mt-2 font-display leading-[0.98] ${wide ? 'text-[2.2rem] sm:text-[2.8rem]' : 'text-[2rem] sm:text-[2.3rem]'}`}>
          {cat.name}
        </h3>
        <p className={`mt-2.5 text-[12.5px] leading-relaxed text-ivory/68 ${wide ? 'max-w-md' : 'max-w-[330px]'}`}>{cat.description}</p>
        <span className="mt-4 inline-flex items-center gap-2 text-[9.5px] font-bold uppercase tracking-[0.2em] text-ivory">
          <span className="link-line pb-1">Explore collection</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1.5" strokeWidth={1.8} />
        </span>
      </div>
    </Link>
  );
}

/* ───────────────────────────── Bestsellers ───────────────────────────── */

function BestsellersSection() {
  const { catalog } = useStore();
  const picks = useMemo(() => {
    const active = catalog.filter((p) => p.active);
    const wanted = ['gp-casserole-classic', 'gp-kadhai-classic', 'gp-biryani-pot', 'gp-set-everyday'];
    const chosen = wanted.map((id) => active.find((p) => p.id === id)).filter((p): p is (typeof active)[number] => Boolean(p));
    const fill = active.filter((p) => !chosen.some((c) => c.id === p.id));
    return [...chosen, ...fill].slice(0, 4);
  }, [catalog]);

  return (
    <section className="bg-[#f1ece3] py-20 lg:py-28">
      <div className="container-x">
        <SectionHeading
          align="split"
          eyebrow="The Green Plum favourites"
          title={
            <>
              The pieces we <em className="font-light italic text-forest-600">reach for</em> first.
            </>
          }
          copy="A casserole that goes from stove to table, a kadhai that does the daily work, a biryani pot for the weekends and a set that covers it all."
          action={
            <Link to="/shop" className="link-line text-[10.5px] font-bold uppercase tracking-[0.18em] text-forest-800">
              View all cookware <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          }
        />
        <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-6">
          {picks.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.07}>
              <ProductCard product={p} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────────── Why Green Plum ───────────────────────────── */

function WhySection() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);

  const reasons = [
    {
      n: '01',
      icon: Flame,
      title: 'Even heat, every day',
      text: 'The aluminium core spreads heat across the base and walls, so sabzis, curries and rice cook more evenly with fewer hotspots.',
    },
    {
      n: '02',
      icon: Layers,
      title: 'Ready for gas and induction',
      text: 'A magnetic 430 stainless steel exterior makes every piece suitable for induction cooktops as well as gas.',
    },
    {
      n: '03',
      icon: Sparkles,
      title: 'A finish worth showing',
      text: 'Mirror-polished steel and clean lines mean the cookware looks as considered on the dining table as it does on the stove.',
    },
    {
      n: '04',
      icon: ShieldCheck,
      title: 'Built for the everyday',
      text: 'A durable stainless steel body, riveted handles and tempered glass lids — designed for the rhythm of daily Indian cooking.',
    },
  ];

  return (
    <section className="relative overflow-hidden bg-forest-900 py-20 text-ivory grain lg:py-28">
      <div className="pointer-events-none absolute -right-40 top-10 h-[520px] w-[520px] rounded-full bg-champagne/8 blur-[130px]" />
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <div ref={ref} className="relative h-[420px] overflow-hidden rounded-[3px] sm:h-[520px] lg:h-[640px]">
            <motion.img
              src={asset('images/craft-kitchen.webp')}
              alt="A Green Plum triply kadhai being polished on a walnut kitchen counter"
              loading="lazy"
              className="absolute inset-0 h-[112%] w-full object-cover"
              style={{ y: reduce ? 0 : imgY }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-950/70 via-transparent to-transparent" />
            <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 sm:inset-x-7 sm:bottom-7">
              <div>
                <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-champagne-light">Craft & detail</span>
                <p className="mt-1.5 font-display text-[1.7rem] leading-none text-ivory">Considered in every curve.</p>
              </div>
              <span className="hidden rounded-full border border-white/20 bg-forest-950/30 px-3 py-1.5 text-[8.5px] font-bold uppercase tracking-[0.18em] text-ivory/75 backdrop-blur sm:inline-flex">
                Triply · 304 / Al / 430
              </span>
            </div>
          </div>
        </Reveal>

        <div className="lg:col-span-7">
          <SectionHeading
            light
            eyebrow="Why Green Plum"
            title={
              <>
                Thoughtful by design. <em className="font-light italic text-champagne-light">Effortless</em> by nature.
              </>
            }
            copy="Great cookware should not ask for your attention. It should simply do its job — evenly, beautifully, day after day. That idea shapes every layer, edge and handle we make."
          />
          <div className="mt-10 border-t border-white/10">
            {reasons.map((reason, i) => {
              const Icon = reason.icon;
              return (
                <Reveal key={reason.n} delay={i * 0.06}>
                  <div className="group flex gap-5 border-b border-white/10 py-5 transition-[padding] duration-500 ease-[var(--ease-lux)] hover:pl-2 sm:gap-7 sm:py-6">
                    <span className="pt-1 font-display text-[1.1rem] italic text-champagne/70">{reason.n}</span>
                    <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/12 text-champagne-light transition-colors duration-500 group-hover:border-champagne/50 group-hover:bg-champagne/10">
                      <Icon className="h-[17px] w-[17px]" strokeWidth={1.4} />
                    </span>
                    <div>
                      <h3 className="font-display text-[1.55rem] leading-tight text-ivory">{reason.title}</h3>
                      <p className="mt-1.5 max-w-[540px] text-[12.5px] leading-[1.75] text-ivory/55">{reason.text}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
          <Reveal delay={0.1} className="mt-8">
            <Magnetic to="/#triply" className="btn-ghost">
              See how Triply works
            </Magnetic>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────────── Craftsmanship ───────────────────────────── */

function CraftSection() {
  const details = [
    { title: 'Precision-finished edges', text: 'Clean rims and a mirror-polished body give each piece a refined, contemporary silhouette.' },
    { title: 'Riveted steel handles', text: 'Loop handles are securely riveted to the body for a confident grip when lifting and serving.' },
    { title: 'Tempered glass lids', text: 'A brushed steel rim and round steel knob finish the lid; the clear glass lets you watch the simmer.' },
  ];
  return (
    <section id="craftsmanship" className="scroll-mt-24 overflow-hidden bg-ivory py-20 lg:py-28">
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <div className="relative pb-10 pr-0 sm:pb-14 sm:pr-14">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[3px] bg-ivory-2">
                <motion.img
                  src={asset('images/macro-detail.webp')}
                  alt="Macro detail of the mirror-polished triply steel rim and riveted loop handle"
                  loading="lazy"
                  className="h-full w-full object-cover"
                  initial={{ scale: 1.1 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: '-10%' }}
                  transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                />
                <div className="absolute left-5 top-5 rounded-full border border-white/25 bg-forest-950/35 px-3 py-1.5 text-[8.5px] font-bold uppercase tracking-[0.2em] text-ivory backdrop-blur-md">
                  The detail · 01
                </div>
              </div>
              <div className="absolute bottom-0 right-0 w-[46%] overflow-hidden rounded-[3px] border-[6px] border-ivory bg-ivory-2 shadow-[0_24px_60px_-24px_rgba(8,29,22,0.4)] sm:border-[10px]">
                <img src={asset('images/craft-kitchen.webp')} alt="Triply kadhai and casserole styled on a walnut counter" loading="lazy" className="aspect-square w-full object-cover" />
              </div>
              <div className="absolute bottom-4 left-6 hidden font-display text-[1.05rem] italic text-muted sm:block">
                Mirror-polished. Made to be used.
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Craft & Detail"
              title={
                <>
                  Beauty is in the details you can <em className="font-light italic text-forest-600">feel.</em>
                </>
              }
              copy="From the weight of a handle to the sheen of a rim, every detail is considered. Not decoration for its own sake — just thoughtful design that makes cooking feel a little more special."
            />
            <div className="mt-9 space-y-0 border-t border-line">
              {details.map((detail, i) => (
                <Reveal key={detail.title} delay={i * 0.06}>
                  <div className="flex gap-5 border-b border-line py-[18px]">
                    <span className="font-display text-[1.05rem] italic text-champagne-dark">0{i + 1}</span>
                    <div>
                      <h3 className="font-display text-[1.4rem] leading-tight text-forest-900">{detail.title}</h3>
                      <p className="mt-1 text-[12.5px] leading-[1.7] text-muted">{detail.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.1} className="mt-8">
              <Magnetic to="/our-story" className="btn-outline">
                Discover our story
              </Magnetic>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────────── Lifestyle ───────────────────────────── */

function LifestyleSection() {
  return (
    <section className="relative overflow-hidden bg-[#eae2d5] py-20 lg:py-28">
      <div className="container-x">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <Reveal>
              <span className="eyebrow text-champagne-dark">From the Green Plum kitchen</span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="display mt-5 text-[clamp(2.4rem,5vw,4.8rem)] text-forest-900">
                From a weeknight dal to a <em className="font-light italic text-forest-600">Sunday biryani.</em>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.14} className="max-w-sm">
            <p className="text-[14px] leading-[1.85] text-charcoal/70">
              The best cookware is the kind you forget about — until someone at the table asks how the food tastes so
              good. These are the meals our pieces were made for.
            </p>
            <Link to="/shop" className="link-line mt-5 text-[10.5px] font-bold uppercase tracking-[0.18em] text-forest-800">
              Shop the collection <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-12 lg:gap-5">
          <Reveal className="lg:col-span-7">
            <div className="group relative h-[360px] overflow-hidden rounded-[3px] bg-sand sm:h-[480px] lg:h-[620px]">
              <motion.img
                src={asset('images/feast-table.webp')}
                alt="A festive Indian table with biryani, paneer and kheer served in Green Plum triply cookware"
                loading="lazy"
                className="h-full w-full object-cover"
                initial={{ scale: 1.08 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: '-8%' }}
                transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/75 via-transparent to-transparent" />
              <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4 text-ivory sm:inset-x-9 sm:bottom-8">
                <div>
                  <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-champagne-light">01 — The Sunday feast</span>
                  <p className="mt-2 max-w-md font-display text-[1.7rem] leading-[1.05] sm:text-[2.2rem]">
                    Biryani, paneer, kheer. All from one happy kitchen.
                  </p>
                </div>
                <span className="hidden h-12 w-12 shrink-0 place-items-center rounded-full border border-white/30 bg-ivory/10 backdrop-blur sm:grid">
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                </span>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-4 lg:col-span-5 lg:gap-5">
            <Reveal delay={0.1}>
              <div className="group relative h-[360px] overflow-hidden rounded-[3px] bg-sand sm:h-[420px] lg:h-[430px]">
                <img
                  src={asset('images/kheer-lifestyle.webp')}
                  alt="Creamy kheer with saffron and pistachios served in a mirror-polished triply saucepan"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1.5s] ease-[var(--ease-lux)] group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/60 via-transparent to-transparent" />
                <div className="absolute inset-x-6 bottom-6 text-ivory">
                  <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-champagne-light">02 — Something sweet</span>
                  <p className="mt-1.5 font-display text-[1.7rem] leading-none">Slow-cooked kheer, finished with saffron.</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.18}>
              <Link
                to="/shop/saucepans"
                className="group flex items-center justify-between gap-4 rounded-[3px] border border-forest-900/15 bg-ivory/45 px-6 py-5 backdrop-blur-sm transition-colors duration-500 hover:bg-ivory"
              >
                <div>
                  <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-champagne-dark">Made for the moment</span>
                  <p className="mt-1 font-display text-[1.55rem] leading-none text-forest-900">Saucepans for slow simmers</p>
                </div>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-forest-900/20 text-forest-900 transition-all duration-500 group-hover:bg-forest-800 group-hover:text-ivory">
                  <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5" strokeWidth={1.6} />
                </span>
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────────── Category index ───────────────────────────── */

function CategoryIndexSection() {
  const { catalog } = useStore();
  return (
    <section className="bg-ivory py-20 lg:py-28">
      <div className="container-x">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Reveal>
              <span className="eyebrow text-champagne-dark">Shop by category</span>
            </Reveal>
            <Reveal delay={0.07}>
              <h2 className="display mt-5 text-[clamp(2.3rem,4.5vw,4.4rem)] text-forest-900">
                What are you <em className="font-light italic text-forest-600">cooking</em> today?
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.12}>
            <p className="max-w-xs text-[13px] leading-relaxed text-muted">
              Choose by the way you cook. Every range shares the same triply construction and mirror-polished finish.
            </p>
          </Reveal>
        </div>

        <div className="mt-11 border-t border-line">
          {CATEGORIES.map((cat, i) => {
            const count = catalog.filter((p) => p.active && p.category === cat.id).length;
            return (
              <Reveal key={cat.id} delay={i * 0.04} y={16}>
                <Link
                  to={`/shop/${cat.slug}`}
                  className="group relative flex items-center justify-between gap-5 border-b border-line py-5 transition-colors duration-500 sm:py-6 lg:pr-[190px]"
                >
                  <div className="flex min-w-0 items-baseline gap-4 sm:gap-7">
                    <span className="text-[9.5px] font-bold tracking-[0.18em] text-champagne-dark">0{i + 1}</span>
                    <div className="min-w-0">
                      <h3 className="font-display text-[clamp(1.7rem,3vw,2.7rem)] leading-[1.05] text-forest-900 transition-transform duration-500 ease-[var(--ease-lux)] group-hover:translate-x-1.5">
                        {cat.shortName}
                      </h3>
                      <p className="mt-1.5 hidden max-w-lg text-[12.5px] leading-relaxed text-muted md:block">{cat.description}</p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-4">
                    <span className="hidden text-[10px] font-semibold uppercase tracking-[0.16em] text-muted sm:inline">{count} {count === 1 ? 'piece' : 'pieces'}</span>
                    <span className="grid h-11 w-11 place-items-center rounded-full border border-forest-900/18 text-forest-900 transition-all duration-500 group-hover:border-forest-800 group-hover:bg-forest-800 group-hover:text-ivory">
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.6} />
                    </span>
                  </div>
                  <img
                    src={asset(cat.secondaryImage)}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="pointer-events-none absolute right-[76px] top-1/2 hidden h-[88px] w-[124px] -translate-y-1/2 rotate-2 scale-95 rounded-[2px] object-cover opacity-0 shadow-[0_16px_36px_-14px_rgba(8,29,22,0.45)] transition-all duration-500 ease-[var(--ease-lux)] group-hover:rotate-0 group-hover:scale-100 group-hover:opacity-100 lg:block"
                  />
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────────── Reviews ───────────────────────────── */

function ReviewsSection() {
  const { reviews, catalog } = useStore();
  const verified = reviews.filter((r) => r.verified && r.status === 'published');
  const shown = verified.slice(0, 3);
  const promises = [
    {
      icon: ShieldCheck,
      title: 'Verified buyers only',
      text: 'A review is marked verified when its email matches a Green Plum order for that piece.',
    },
    {
      icon: Star,
      title: 'No invented stars',
      text: 'No borrowed quotes, no purchased ratings and no made-up review counts. Ever.',
    },
    {
      icon: MessageCircle,
      title: 'Your words, unedited',
      text: 'We publish balanced feedback as written. First name and initial only; your email stays private.',
    },
  ];

  return (
    <section className="border-y border-line bg-[#f2ede4] py-20 lg:py-28">
      <div className="container-x">
        <SectionHeading
          align="center"
          eyebrow="Reviews & Community"
          title={
            <>
              Told by the people who <em className="font-light italic text-forest-600">cook with us.</em>
            </>
          }
          copy="We would rather show you nothing than show you something invented. Reviews appear here only after a verified purchase."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            {shown.length > 0 ? (
              <div className="h-full rounded-[3px] border border-line bg-ivory p-7 sm:p-9">
                <div className="flex items-center justify-between gap-4">
                  <span className="eyebrow no-rule text-champagne-dark">Verified reviews</span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">{verified.length} published</span>
                </div>
                <div className="mt-6 space-y-6">
                  {shown.map((r) => {
                    const product = catalog.find((p) => p.id === r.productId);
                    return (
                      <figure key={r.id} className="border-t border-line pt-5 first:border-0 first:pt-0">
                        <div className="flex flex-wrap items-center gap-3">
                          <Stars value={r.rating} />
                          <span className="rounded-full bg-forest-800/8 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-forest-700">Verified buyer</span>
                        </div>
                        <blockquote className="mt-3">
                          <p className="font-display text-[1.5rem] leading-tight text-forest-900">{r.title}</p>
                          <p className="mt-2 text-[13px] leading-[1.8] text-charcoal/75">{r.body}</p>
                        </blockquote>
                        <figcaption className="mt-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                          {r.name} {product ? `· ${product.name}` : ''}
                        </figcaption>
                      </figure>
                    );
                  })}
                </div>
                <p className="mt-7 text-[12px] text-muted">
                  Bought a Green Plum piece? Share your experience on its product page.
                </p>
              </div>
            ) : (
              <div className="relative flex h-full min-h-[360px] flex-col justify-between overflow-hidden rounded-[3px] bg-forest-900 p-7 text-ivory grain sm:p-10">
                <div className="pointer-events-none absolute -right-20 -top-20 h-[320px] w-[320px] rounded-full bg-champagne/12 blur-[90px]" />
                <div className="relative">
                  <span className="eyebrow no-rule text-champagne-light">The first word is yours</span>
                  <div className="mt-6 flex items-center gap-2" aria-hidden="true">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star key={n} className="h-7 w-7 text-champagne/50" strokeWidth={1.1} />
                    ))}
                  </div>
                  <h3 className="mt-5 max-w-xl font-display text-[clamp(2.1rem,3.6vw,3.2rem)] leading-[0.98] text-ivory">
                    No reviews yet. <em className="font-light italic text-champagne-light">Yours could be the first.</em>
                  </h3>
                  <p className="mt-5 max-w-lg text-[13.5px] leading-[1.85] text-ivory/60">
                    We are opening this space with real experiences only. Buy a piece, cook with it, and your review
                    will appear here — marked as a verified purchase.
                  </p>
                </div>
                <div className="relative mt-8 flex flex-wrap items-center gap-4">
                  <Magnetic to="/shop" className="btn-gold btn-sm">
                    Find your first piece
                  </Magnetic>
                  <Link to="/product/triply-stainless-steel-casserole-with-glass-lid" className="link-line text-[10px] font-bold uppercase tracking-[0.18em] text-ivory/75">
                    Write a review
                  </Link>
                </div>
              </div>
            )}
          </Reveal>

          <div className="grid gap-4 lg:col-span-5">
            {promises.map((p, i) => {
              const Icon = p.icon;
              return (
                <Reveal key={p.title} delay={0.08 + i * 0.06}>
                  <div className="flex h-full gap-5 rounded-[3px] border border-line bg-ivory/60 p-6">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-champagne/50 text-champagne-dark">
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.4} />
                    </span>
                    <div>
                      <h3 className="font-display text-[1.42rem] leading-none text-forest-900">{p.title}</h3>
                      <p className="mt-2 text-[12.5px] leading-[1.75] text-muted">{p.text}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────────── FAQ ───────────────────────────── */

function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);
  const { settings } = useStore();
  return (
    <section id="faq" className="scroll-mt-24 bg-ivory py-20 lg:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <Reveal>
            <span className="eyebrow text-champagne-dark">Good to know</span>
          </Reveal>
          <Reveal delay={0.07}>
            <h2 className="display mt-5 text-[clamp(2.4rem,4.5vw,4.3rem)] text-forest-900">
              Questions, <em className="font-light italic text-forest-600">answered.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.13}>
            <p className="mt-6 max-w-sm text-[14px] leading-[1.85] text-muted">
              Everything about Triply construction, care, delivery and invoices. Still unsure? We are a message away.
            </p>
          </Reveal>
          <Reveal delay={0.18} className="mt-7 flex flex-wrap gap-4">
            <a
              href={`https://wa.me/${settings.supportWhatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline btn-sm"
            >
              <MessageCircle className="h-3.5 w-3.5" /> WhatsApp support
            </a>
            <Link to="/contact" className="link-line self-center text-[10.5px] font-bold uppercase tracking-[0.18em] text-forest-800">
              Contact us
            </Link>
          </Reveal>
        </div>

        <div className="lg:col-span-8">
          <div className="border-t border-line">
            {FAQS.map((faq, i) => {
              const isOpen = open === i;
              return (
                <div key={faq.q} className="border-b border-line">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left sm:py-6"
                  >
                    <span className={`font-display text-[clamp(1.3rem,2vw,1.72rem)] leading-[1.15] transition-colors duration-300 ${isOpen ? 'text-forest-800' : 'text-forest-900'}`}>
                      {faq.q}
                    </span>
                    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-500 ${isOpen ? 'border-forest-800 bg-forest-800 text-ivory' : 'border-forest-900/20 text-forest-900'}`}>
                      {isOpen ? <Minus className="h-3.5 w-3.5" strokeWidth={1.7} /> : <Plus className="h-3.5 w-3.5" strokeWidth={1.7} />}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        id={`faq-panel-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pb-6 pr-10 text-[13.5px] leading-[1.85] text-charcoal/72">{faq.a}</p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────────── Brand story ───────────────────────────── */

function BrandStorySection() {
  return (
    <section className="bg-[#f2ede4]">
      <div className="grid lg:grid-cols-2">
        <Reveal className="relative min-h-[340px] overflow-hidden sm:min-h-[460px] lg:min-h-[680px]">
          <img
            src={asset('images/story-kitchen.webp')}
            alt="A serene modern Indian kitchen with forest green cabinetry and Green Plum cookware on a marble island"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-950/50 via-transparent to-transparent" />
          <span className="absolute bottom-6 left-6 rounded-full border border-white/25 bg-forest-950/30 px-3.5 py-2 text-[8.5px] font-bold uppercase tracking-[0.2em] text-ivory backdrop-blur-md sm:bottom-8 sm:left-8">
            The Green Plum kitchen
          </span>
        </Reveal>

        <div className="flex items-center px-5 py-16 sm:px-12 lg:px-16 lg:py-24 xl:px-24">
          <div className="max-w-xl">
            <Reveal>
              <span className="eyebrow text-champagne-dark">Our Story</span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="display mt-5 text-[clamp(2.3rem,4.4vw,4.35rem)] text-forest-900">
                More than cookware. <em className="font-light italic text-forest-600">A better way to cook.</em>
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <div className="prose-lux mt-7">
                <p>
                  Green Plum began with a simple belief: the tools of an Indian kitchen deserve the same design
                  consideration as the food that comes out of it. Not louder. Not busier. Just better — in the hand,
                  on the stove and on the table.
                </p>
                <p>
                  We focus on one thing and do it with care: Triply stainless steel cookware. Three bonded layers,
                  clean proportions and finishes that feel as good as they look. Pieces that make everyday cooking
                  feel a little more considered.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.2} className="mt-8">
              <div className="mb-7">
                <Ornament />
              </div>
              <Magnetic to="/our-story" className="btn-outline">
                Read our story
              </Magnetic>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────────── Newsletter ───────────────────────────── */

function NewsletterSection() {
  const { subscribe, notify } = useStore();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!subscribe(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setDone(true);
    notify('Welcome to the table', 'You are on the Green Plum list.');
    setEmail('');
  };

  return (
    <section className="relative overflow-hidden bg-forest-950 py-20 text-ivory grain lg:py-24">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-forest-700/30 blur-[130px]" />
      <div className="container-x relative">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="eyebrow no-rule justify-center text-champagne-light">
              <Mail className="h-3.5 w-3.5" strokeWidth={1.6} /> The Green Plum letter
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="display mt-5 text-[clamp(2.5rem,5vw,4.8rem)] text-ivory">
              Join the <em className="font-light italic text-champagne-light">Green Plum</em> table.
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mx-auto mt-5 max-w-lg text-[14px] leading-[1.85] text-ivory/58">
              Occasional notes on new pieces, seasonal recipes and care — sent with thought, never as noise.
            </p>
          </Reveal>

          <Reveal delay={0.2} className="mt-9">
            {done ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="mx-auto flex max-w-md flex-col items-center gap-3 rounded-[3px] border border-champagne/30 bg-white/[0.04] px-6 py-7"
              >
                <span className="grid h-11 w-11 place-items-center rounded-full bg-champagne text-forest-950">
                  <Check className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <p className="font-display text-[1.8rem] leading-none text-ivory">You are on the list.</p>
                <p className="text-[12.5px] text-ivory/55">Welcome to the table. Look out for our next letter.</p>
              </motion.div>
            ) : (
              <form onSubmit={submit} noValidate className="mx-auto max-w-xl">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    autoComplete="email"
                    aria-invalid={Boolean(error)}
                    className="h-[54px] flex-1 border-b border-ivory/25 bg-transparent px-1 text-[15px] text-ivory outline-none transition-colors placeholder:text-ivory/35 focus:border-champagne"
                  />
                  <button type="submit" className="btn btn-gold h-[54px] shrink-0">
                    Subscribe <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                  </button>
                </div>
                {error ? <p className="mt-3 text-left text-[12px] text-[#f0b6ad]">{error}</p> : null}
              </form>
            )}
            <p className="mt-4 text-[10.5px] leading-relaxed text-ivory/35">
              Occasional emails only. Unsubscribe at any time. We never sell your details.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
