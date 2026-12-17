import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Layers, Leaf, Sparkles } from 'lucide-react';
import { asset } from '../lib/asset';
import { usePageMeta } from '../lib/seo';
import { Magnetic, Ornament, Reveal, SectionHeading } from '../components/ui';
import { TriplyLayerExplainer } from '../components/TriplyVisual';

const PILLARS = [
  {
    n: '01',
    icon: Layers,
    title: 'Material, with purpose',
    text: 'We work in Triply stainless steel: a 304 cooking surface, an aluminium core and a 430 magnetic exterior. Three layers, each with a clear job to do.',
  },
  {
    n: '02',
    icon: Sparkles,
    title: 'Design, without noise',
    text: 'Clean curves, mirror-polished steel and balanced handles. No unnecessary lines or features — just a form that feels right in the hand and looks right on the table.',
  },
  {
    n: '03',
    icon: Heart,
    title: 'Made for the everyday',
    text: 'The best cookware is the one you use without thinking. Our pieces are made for daily dal, Sunday biryani and everything in between.',
  },
];

const BELIEFS = [
  { title: 'Say what it is made of', text: 'Every layer is named plainly: 304 stainless steel inside, aluminium in the core, 430 magnetic stainless steel outside.' },
  { title: 'Beauty lives in utility', text: 'A mirror finish is not decoration. It is part of what makes a piece feel considered each time you lift it.' },
  { title: 'Respect the everyday cook', text: 'Design should make daily cooking calmer, not more complicated. Every detail has to earn its place.' },
  { title: 'Earn the counter space', text: 'Cookware takes up room in a home. It should be worth the space — useful, durable and a pleasure to look at.' },
];

export default function StoryPage() {
  usePageMeta(
    'Our Story — GREEN PLUM',
    'Green Plum is a modern Indian cookware brand built around one idea: more than cookware, a better way to cook. Discover our philosophy, materials and craft.',
  );

  return (
    <div className="bg-ivory">
      {/* Editorial hero */}
      <section className="relative -mt-[70px] flex h-[86svh] min-h-[560px] items-end overflow-hidden bg-forest-950 text-ivory lg:-mt-[82px]">
        <img
          src={asset('images/story-kitchen.webp')}
          alt="A calm modern Indian kitchen with forest green cabinetry and Green Plum cookware on a marble island"
          className="absolute inset-0 h-full w-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/55 to-forest-950/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-950/75 via-transparent to-transparent" />
        <div className="container-x relative z-10 pb-14 pt-36 sm:pb-20 lg:pb-24">
          <span className="eyebrow text-champagne-light">Our Story</span>
          <h1 className="mt-5 max-w-5xl font-display text-[clamp(2.7rem,6.6vw,6.6rem)] font-medium uppercase leading-[0.9] tracking-[-0.02em] text-ivory text-shadow-lux">
            More than cookware.
            <br />
            <span className="gold-gradient-text font-light italic">A better way to cook.</span>
          </h1>
          <p className="mt-7 max-w-lg text-[14px] leading-[1.85] text-ivory/68">
            Green Plum is a modern Indian cookware brand built around a simple idea: the tools of our kitchens deserve
            as much thought as the meals we make in them.
          </p>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-20 lg:py-28">
        <div className="container-x">
          <div className="mx-auto max-w-4xl text-center">
            <Reveal>
              <Ornament />
            </Reveal>
            <Reveal delay={0.06}>
              <span className="eyebrow no-rule mt-6 justify-center text-champagne-dark">The Green Plum idea</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="display mt-5 text-[clamp(2.2rem,4.4vw,4.2rem)] text-forest-900">
                Cookware should feel as considered as the food you make in it.
              </h2>
            </Reveal>
          </div>

          <div className="mx-auto mt-12 grid max-w-5xl gap-8 md:grid-cols-2 md:gap-14">
            <Reveal>
              <div className="prose-lux">
                <p>
                  Most cookware is sold on volume, discount stickers or a long list of claims. We wanted to build
                  something quieter and more lasting: a focused range of Triply stainless steel vessels that look
                  beautiful, cook evenly and feel good every day.
                </p>
                <p>
                  So we began with the material. Three layers — stainless steel, aluminium and magnetic stainless
                  steel — bonded into one. A construction that does real work in the kitchen, without asking for
                  attention.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="prose-lux">
                <p>
                  Then we shaped the collection around the way India actually cooks: a casserole for the daily dal, a
                  kadhai for the sabzi, a biryani pot for the weekend, a saucepan for the kheer. Familiar forms, refined
                  proportions, a mirror-polished finish that moves easily from stove to table.
                </p>
                <p>
                  We do not claim to have invented anything. We simply pay attention — to the material, the details and
                  the people who cook every day. That, to us, is the Green Plum way.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Collage strip */}
      <section className="bg-[#f1ece3] py-14 lg:py-20">
        <div className="container-x grid gap-4 sm:grid-cols-12">
          <Reveal className="sm:col-span-5">
            <div className="relative h-[300px] overflow-hidden rounded-[3px] sm:h-[430px] lg:h-[500px]">
              <img src={asset('images/casserole-lifestyle.webp')} alt="Saffron biryani served in a Green Plum triply casserole" loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.4s] ease-[var(--ease-lux)] hover:scale-[1.03]" />
            </div>
          </Reveal>
          <Reveal delay={0.08} className="sm:col-span-7">
            <div className="flex h-full flex-col justify-between gap-6 rounded-[3px] bg-forest-900 p-7 text-ivory grain sm:p-10 lg:p-12">
              <div className="relative">
                <span className="eyebrow text-champagne-light">What we believe</span>
                <blockquote className="mt-5 max-w-2xl font-display text-[clamp(2rem,3.6vw,3.4rem)] leading-[1.02] text-ivory">
                  “Good design should not shout. It should simply make the everyday feel a little more{' '}
                  <em className="font-light italic text-champagne-light">considered.</em>”
                </blockquote>
              </div>
              <div className="relative grid gap-x-8 gap-y-5 border-t border-white/10 pt-7 sm:grid-cols-2">
                {BELIEFS.map((b, i) => (
                  <div key={b.title}>
                    <span className="font-display text-[1rem] italic text-champagne/70">0{i + 1}</span>
                    <h3 className="mt-1 font-display text-[1.35rem] leading-tight text-ivory">{b.title}</h3>
                    <p className="mt-1.5 text-[12px] leading-[1.7] text-ivory/55">{b.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Pillars */}
      <section className="py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading
            align="split"
            eyebrow="Our philosophy"
            title={
              <>
                Three ideas that shape <em className="font-light italic text-forest-600">every piece.</em>
              </>
            }
            copy="From the first layer to the final polish, these are the principles we return to."
          />
          <div className="mt-12 grid gap-8 md:grid-cols-3 md:gap-6 lg:gap-10">
            {PILLARS.map((p, i) => {
              const Icon = p.icon;
              return (
                <Reveal key={p.n} delay={i * 0.08}>
                  <article className="flex h-full flex-col border-t border-forest-900/20 pt-6">
                    <div className="flex items-center justify-between">
                      <span className="grid h-12 w-12 place-items-center rounded-full border border-champagne/50 text-champagne-dark">
                        <Icon className="h-5 w-5" strokeWidth={1.3} />
                      </span>
                      <span className="font-display text-[1.15rem] italic text-champagne-dark">{p.n}</span>
                    </div>
                    <h3 className="mt-7 font-display text-[2rem] leading-[1.04] text-forest-900">{p.title}</h3>
                    <p className="mt-3.5 text-[13.5px] leading-[1.85] text-muted">{p.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Materials */}
      <section className="relative overflow-hidden bg-forest-950 py-16 text-ivory grain lg:py-24">
        <div className="pointer-events-none absolute -left-32 top-10 h-[420px] w-[420px] rounded-full bg-forest-700/30 blur-[120px]" />
        <div className="container-x relative">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
            <Reveal className="lg:col-span-5">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[3px] bg-forest-900">
                <img src={asset('images/macro-detail.webp')} alt="Macro view of the mirror-polished steel rim and riveted handle of Green Plum cookware" loading="lazy" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/55 via-transparent to-transparent" />
                <span className="absolute bottom-5 left-5 rounded-full border border-white/25 bg-forest-950/35 px-3.5 py-2 text-[8.5px] font-bold uppercase tracking-[0.2em] text-ivory backdrop-blur">
                  Mirror-polished steel · Riveted handle
                </span>
              </div>
            </Reveal>
            <div className="lg:col-span-7">
              <SectionHeading
                light
                eyebrow="The material"
                title={
                  <>
                    One material. <em className="font-light italic text-champagne-light">Three layers.</em> Nothing extra.
                  </>
                }
                copy="We focus on Triply stainless steel because it lets us make cookware that is even-heating, induction-ready and beautiful — without coatings or complications. Each layer does one job, and does it well."
              />
              <div className="mt-9">
                <TriplyLayerExplainer />
              </div>
              <div className="mt-8">
                <Magnetic to="/#triply" className="btn-ghost btn-sm">
                  Explore the interactive Triply story
                </Magnetic>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="relative overflow-hidden py-20 lg:py-28">
        <div className="container-x">
          <div className="relative overflow-hidden rounded-[3px] bg-[#f1ece3]">
            <div className="grid lg:grid-cols-2">
              <div className="relative min-h-[280px] lg:min-h-[460px]">
                <img src={asset('images/craft-kitchen.webp')} alt="Green Plum triply kadhai polished on a walnut kitchen counter" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
              </div>
              <div className="flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-14 lg:py-16">
                <Reveal>
                  <span className="eyebrow text-champagne-dark">Come cook with us</span>
                  <h2 className="display mt-5 text-[clamp(2.2rem,4vw,3.7rem)] text-forest-900">
                    The table is <em className="font-light italic text-forest-600">set.</em>
                  </h2>
                  <p className="mt-5 max-w-md text-[14px] leading-[1.85] text-muted">
                    Find the piece your kitchen has been missing. Every order comes with a GST invoice and our care
                    guidance for years of everyday cooking.
                  </p>
                </Reveal>
                <Reveal delay={0.1} className="mt-8 flex flex-wrap gap-3">
                  <Magnetic to="/shop" className="btn-primary">
                    Explore the collection
                  </Magnetic>
                  <Link to="/contact" className="btn btn-outline">
                    Talk to us <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </Reveal>
                <div className="mt-8 flex items-center gap-2 text-[10.5px] uppercase tracking-[0.16em] text-muted">
                  <Leaf className="h-3.5 w-3.5 text-champagne-dark" strokeWidth={1.5} /> Thoughtful cookware for the everyday Indian kitchen
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
