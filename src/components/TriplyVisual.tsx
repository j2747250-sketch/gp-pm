import { useEffect, useId, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type LayerKind = 'inner' | 'core' | 'outer';

const LAYER_META: Record<
  LayerKind,
  { num: string; title: string; role: string; desc: string; short: string }
> = {
  inner: {
    num: '01 — The cooking surface',
    title: '304 Stainless Steel',
    role: 'Inner layer',
    desc: 'The inner layer meets your ingredients. A food-grade 304 stainless steel surface, chosen for everyday cooking.',
    short: 'Meets your ingredients. Food-grade 304 stainless steel.',
  },
  core: {
    num: '02 — The heat conductor',
    title: 'Aluminium Core',
    role: 'Middle layer',
    desc: 'The full aluminium core spreads heat across the base and walls, helping food cook more evenly with fewer hotspots.',
    short: 'Spreads heat evenly across the base and walls.',
  },
  outer: {
    num: '03 — The induction-ready base',
    title: '430 Magnetic Steel',
    role: 'Outer layer',
    desc: 'The magnetic stainless steel exterior makes every Green Plum piece suitable for induction cooktops as well as gas.',
    short: 'Magnetic exterior for gas and induction cooking.',
  },
};

/* ─────────────────────────── Layer art ─────────────────────────── */

export function VesselLayer({ kind }: { kind: LayerKind }) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9]/g, '');
  const g = (name: string) => `${name}-${kind}-${uid}`;

  const stops: Record<LayerKind, string[]> = {
    outer: ['#4c5652', '#9ca4a1', '#eff1ef', '#939b98', '#f6f7f6', '#7a827f', '#c7cdca', '#525b57'],
    core: ['#858983', '#c6c5be', '#e8e6e0', '#a8a8a2', '#dcdad3', '#999b95', '#cfcdc6', '#797d78'],
    inner: ['#76868b', '#bcc9cd', '#ffffff', '#a6b5ba', '#f1f6f7', '#8a9ca2', '#d5e0e3', '#6b7c81'],
  };
  const s = stops[kind];
  const bodyId = g('body');
  const rimId = g('rim');
  const insideId = g('inside');
  const handleId = g('handle');
  const shadeId = g('shade');
  const grainId = g('grain');
  const outline = kind === 'inner' ? '#f3f8f9' : kind === 'core' ? '#d9d7d0' : '#e4e8e5';

  return (
    <svg viewBox="0 0 400 430" role="img" aria-label={`${LAYER_META[kind].title} vessel layer`}>
      <defs>
        <linearGradient id={bodyId} x1="0" y1="0" x2="1" y2="0">
          {s.map((c, i) => (
            <stop key={i} offset={`${(i / (s.length - 1)) * 100}%`} stopColor={c} />
          ))}
        </linearGradient>
        <linearGradient id={rimId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={s[0]} />
          <stop offset="22%" stopColor={s[2]} />
          <stop offset="48%" stopColor={s[3]} />
          <stop offset="72%" stopColor={s[4]} />
          <stop offset="100%" stopColor={s[1]} />
        </linearGradient>
        <linearGradient id={insideId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={kind === 'core' ? '#55534d' : '#25312f'} />
          <stop offset="55%" stopColor={kind === 'core' ? '#77756e' : '#43504f'} />
          <stop offset="100%" stopColor={kind === 'core' ? '#aaa79d' : '#7d8a8b'} />
        </linearGradient>
        <linearGradient id={handleId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={kind === 'core' ? '#d6d4cd' : '#f4f6f5'} />
          <stop offset="45%" stopColor={kind === 'core' ? '#96958e' : '#8f9895'} />
          <stop offset="100%" stopColor={kind === 'core' ? '#bcbab2' : '#e3e7e5'} />
        </linearGradient>
        <linearGradient id={shadeId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.16" />
          <stop offset="45%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.42" />
        </linearGradient>
        <pattern id={grainId} width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="0.65" fill="#ffffff" opacity="0.55" />
          <circle cx="5" cy="4.5" r="0.55" fill="#2e2e2b" opacity="0.4" />
        </pattern>
      </defs>

      {/* contact shadow */}
      <ellipse cx="200" cy="405" rx="146" ry="13" fill="#000000" opacity="0.22" />

      {/* loop handles */}
      <g fill="none" strokeLinecap="round">
        <path d="M78 156 C30 146 21 200 80 199" stroke={`url(#${handleId})`} strokeWidth="16" />
        <path d="M78 156 C30 146 21 200 80 199" stroke="#ffffff" strokeOpacity="0.36" strokeWidth="2.4" />
        <path d="M322 156 C370 146 379 200 320 199" stroke={`url(#${handleId})`} strokeWidth="16" />
        <path d="M322 156 C370 146 379 200 320 199" stroke="#ffffff" strokeOpacity="0.3" strokeWidth="2.4" />
        {/* rivets */}
        <circle cx="74" cy="170" r="4.2" fill="#dfe3e1" stroke="#68706d" strokeWidth="1.2" />
        <circle cx="326" cy="170" r="4.2" fill="#dfe3e1" stroke="#68706d" strokeWidth="1.2" />
      </g>

      {/* vessel body */}
      <path
        d="M58 118 C58 100 122 88 200 88 C278 88 342 100 342 118 L336 318 C334 358 276 386 200 386 C124 386 66 358 64 318 Z"
        fill={`url(#${bodyId})`}
        stroke={outline}
        strokeOpacity="0.32"
        strokeWidth="1"
      />
      {kind === 'core' ? (
        <path
          d="M58 118 C58 100 122 88 200 88 C278 88 342 100 342 118 L336 318 C334 358 276 386 200 386 C124 386 66 358 64 318 Z"
          fill={`url(#${grainId})`}
          opacity="0.55"
        />
      ) : null}

      {/* vertical reflections */}
      <path d="M94 150 C88 212 90 292 102 344" fill="none" stroke="#ffffff" strokeOpacity={kind === 'core' ? '0.25' : '0.38'} strokeWidth="7" strokeLinecap="round" />
      <path d="M108 160 C104 218 106 288 114 334" fill="none" stroke="#ffffff" strokeOpacity="0.22" strokeWidth="2" strokeLinecap="round" />
      <path d="M295 158 C298 220 296 292 286 338" fill="none" stroke="#ffffff" strokeOpacity="0.18" strokeWidth="4" strokeLinecap="round" />

      {/* body shading */}
      <path
        d="M58 118 C58 100 122 88 200 88 C278 88 342 100 342 118 L336 318 C334 358 276 386 200 386 C124 386 66 358 64 318 Z"
        fill={`url(#${shadeId})`}
      />
      <path d="M66 326 C82 360 134 382 200 382 C266 382 318 360 334 326" fill="none" stroke="#ffffff" strokeOpacity="0.2" strokeWidth="1.4" />

      {/* opening */}
      <ellipse cx="200" cy="118" rx="142" ry="31" fill={`url(#${insideId})`} stroke={`url(#${rimId})`} strokeWidth="5.5" />
      <path d="M88 122 C130 146 270 146 314 120" fill="none" stroke="#ffffff" strokeOpacity="0.26" strokeWidth="1.5" />
      <path d="M112 110 C152 99 246 99 286 110" fill="none" stroke="#ffffff" strokeOpacity="0.2" strokeWidth="1.2" />
      <ellipse cx="200" cy="116" rx="132" ry="25" fill="none" stroke="#000000" strokeOpacity="0.2" strokeWidth="1" />

      {/* stylised layer tag */}
      <g opacity="0.85">
        <circle cx="200" cy="252" r="23" fill="#0e2a21" fillOpacity="0.82" stroke="#d6b784" strokeOpacity="0.55" strokeWidth="1" />
        <text x="200" y="258" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="14" fontWeight="700" letterSpacing="1" fill="#f7f3ec">
          {kind === 'inner' ? '304' : kind === 'core' ? 'Al' : '430'}
        </text>
      </g>
    </svg>
  );
}

function LidArt() {
  return (
    <svg viewBox="0 0 400 170" aria-hidden="true">
      <defs>
        <linearGradient id="gp-lid-steel" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7b8480" />
          <stop offset="26%" stopColor="#f1f3f1" />
          <stop offset="52%" stopColor="#a5adaa" />
          <stop offset="78%" stopColor="#f6f7f6" />
          <stop offset="100%" stopColor="#6c7571" />
        </linearGradient>
        <radialGradient id="gp-lid-glass" cx="38%" cy="32%" r="80%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="40%" stopColor="#d6e4de" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#0e2a21" stopOpacity="0.4" />
        </radialGradient>
      </defs>
      {/* knob */}
      <rect x="191" y="26" width="18" height="32" rx="7" fill="url(#gp-lid-steel)" />
      <ellipse cx="200" cy="25" rx="30" ry="12" fill="url(#gp-lid-steel)" />
      <ellipse cx="200" cy="22" rx="23" ry="7" fill="#ffffff" fillOpacity="0.28" />
      {/* glass dome shadow */}
      <ellipse cx="200" cy="112" rx="142" ry="34" fill="#000000" opacity="0.25" />
      {/* glass */}
      <ellipse cx="200" cy="104" rx="144" ry="33" fill="url(#gp-lid-glass)" />
      <ellipse cx="200" cy="104" rx="144" ry="33" fill="none" stroke="url(#gp-lid-steel)" strokeWidth="8" />
      <ellipse cx="200" cy="104" rx="137" ry="28" fill="none" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="1.2" />
      {/* reflection */}
      <path d="M86 100 C120 82 168 78 206 80" fill="none" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="4" strokeLinecap="round" />
      <path d="M102 112 C124 104 142 101 160 101" fill="none" stroke="#ffffff" strokeOpacity="0.3" strokeWidth="2" strokeLinecap="round" />
      {/* steam hole */}
      <circle cx="252" cy="92" r="3.4" fill="#25312f" fillOpacity="0.6" />
    </svg>
  );
}

/* ─────────────────────────── Scroll-driven experience ─────────────────────────── */

export function TriplyExperience() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const outer = section.querySelector<HTMLElement>('.triply-vessel-wrap [data-layer="outer"]');
    const core = section.querySelector<HTMLElement>('.triply-vessel-wrap [data-layer="core"]');
    const inner = section.querySelector<HTMLElement>('.triply-vessel-wrap [data-layer="inner"]');
    const lid = section.querySelector<HTMLElement>('.triply-lid');
    const labels = gsap.utils.toArray<HTMLElement>('.triply-label', section);
    const rail = section.querySelector<HTMLElement>('.triply-rail-fill');
    if (!outer || !core || !inner || !lid || !rail) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduce) {
      gsap.set(outer, { y: 112, scale: 1 });
      gsap.set(core, { y: 0, scale: 1 });
      gsap.set(inner, { y: -116, scale: 1 });
      gsap.set(lid, { autoAlpha: 0 });
      gsap.set(labels, { autoAlpha: 1, y: 0 });
      gsap.set(rail, { scaleX: 1 });
      return;
    }

    const mm = gsap.matchMedia();
    mm.add('(max-width: 767px)', () => {
      const dist = 94;
      gsap.set(outer, { y: 0, scale: 1 });
      gsap.set(core, { y: 0, scale: 0.9 });
      gsap.set(inner, { y: 0, scale: 0.8 });
      gsap.set(lid, { autoAlpha: 1, y: 0, rotate: 0, scale: 1 });
      gsap.set(labels, { autoAlpha: 0, y: 12 });
      gsap.set(rail, { scaleX: 0 });

      const tl = gsap.timeline({
        defaults: { ease: 'power2.inOut' },
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=2000',
          scrub: 0.7,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
      tl.to(rail, { scaleX: 1, ease: 'none', duration: 4.2 }, 0)
        .to(lid, { autoAlpha: 0, y: -64, rotate: -7, scale: 0.94, duration: 0.5 }, 0.05)
        .to(outer, { y: dist, scale: 1, duration: 1.05 }, 0.3)
        .to(core, { scale: 1, duration: 1.05 }, 0.3)
        .to(inner, { y: -dist, scale: 1, duration: 1.05 }, 0.3)
        .to(labels, { autoAlpha: 1, y: 0, stagger: 0.16, duration: 0.5 }, 1.1)
        .to({}, { duration: 0.85 })
        .to(labels, { autoAlpha: 0, y: 8, stagger: 0.05, duration: 0.3 }, 2.65)
        .to(inner, { y: 0, scale: 0.8, duration: 1.05 }, 2.95)
        .to(core, { scale: 0.9, duration: 1.05 }, 2.95)
        .to(outer, { y: 0, scale: 1, duration: 1.05 }, 2.95)
        .to(lid, { autoAlpha: 1, y: 0, rotate: 0, scale: 1, duration: 0.5 }, 3.65);
      return () => tl.kill();
    });

    mm.add('(min-width: 768px)', () => {
      const dist = 124;
      gsap.set(outer, { y: 0, scale: 1 });
      gsap.set(core, { y: 0, scale: 0.9 });
      gsap.set(inner, { y: 0, scale: 0.8 });
      gsap.set(lid, { autoAlpha: 1, y: 0, rotate: 0, scale: 1 });
      gsap.set(labels, { autoAlpha: 0, y: 16 });
      gsap.set(rail, { scaleX: 0 });

      const tl = gsap.timeline({
        defaults: { ease: 'power2.inOut' },
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=3000',
          scrub: 0.8,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
      tl.to(rail, { scaleX: 1, ease: 'none', duration: 4.2 }, 0)
        .to(lid, { autoAlpha: 0, y: -82, rotate: -8, scale: 0.94, duration: 0.5 }, 0.05)
        .to(outer, { y: dist, scale: 1, duration: 1.05 }, 0.3)
        .to(core, { scale: 1, duration: 1.05 }, 0.3)
        .to(inner, { y: -dist, scale: 1, duration: 1.05 }, 0.3)
        .to(labels, { autoAlpha: 1, y: 0, stagger: 0.16, duration: 0.5 }, 1.1)
        .to({}, { duration: 0.9 })
        .to(labels, { autoAlpha: 0, y: 12, stagger: 0.05, duration: 0.3 }, 2.62)
        .to(inner, { y: 0, scale: 0.8, duration: 1.05 }, 2.95)
        .to(core, { scale: 0.9, duration: 1.05 }, 2.95)
        .to(outer, { y: 0, scale: 1, duration: 1.05 }, 2.95)
        .to(lid, { autoAlpha: 1, y: 0, rotate: 0, scale: 1, duration: 0.5 }, 3.65);
      return () => tl.kill();
    });

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 350);
    return () => {
      window.clearTimeout(refreshTimer);
      mm.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} id="triply" className="relative overflow-hidden bg-forest-950 text-ivory grain">
      <div className="triply-pin">
        {/* ambient light */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-40 top-0 h-[520px] w-[520px] rounded-full bg-forest-700/30 blur-[130px]" />
          <div className="absolute -right-32 bottom-0 h-[460px] w-[460px] rounded-full bg-champagne/10 blur-[130px]" />
        </div>

        <div className="container-x relative z-10 pt-20 text-center sm:pt-24 lg:pt-24">
          <span className="eyebrow no-rule justify-center text-champagne-light">Inside every Green Plum piece</span>
          <h2 className="display mx-auto mt-4 max-w-5xl text-[clamp(2rem,4.25vw,4.15rem)] leading-[0.98] text-ivory">
            Three layers. <span className="gold-gradient-text">One extraordinary</span> cooking experience.
          </h2>
        </div>

        <div className="triply-stage relative z-10">
          <div className="triply-canvas">
            <div className="triply-glow" aria-hidden="true" />
            <div className="triply-floor" aria-hidden="true" />

            {(Object.keys(LAYER_META) as LayerKind[]).map((kind) => {
              const meta = LAYER_META[kind];
              return (
                <div key={kind} className="triply-label" data-layer={kind}>
                  <div className="triply-label-num">{meta.num}</div>
                  <div className="triply-label-title">{meta.title}</div>
                  <div className="triply-label-role">{meta.role}</div>
                  <p className="triply-label-desc">{meta.desc}</p>
                  <p className="triply-label-desc-short">{meta.short}</p>
                  <span className="triply-rule" aria-hidden="true" />
                </div>
              );
            })}

            <div className="triply-vessel-wrap" aria-hidden="true">
              <div className="triply-layer" data-layer="outer">
                <VesselLayer kind="outer" />
              </div>
              <div className="triply-layer" data-layer="core">
                <VesselLayer kind="core" />
              </div>
              <div className="triply-layer" data-layer="inner">
                <VesselLayer kind="inner" />
              </div>
              <div className="triply-lid">
                <LidArt />
              </div>
            </div>
          </div>
        </div>

        <div className="container-x relative z-10 pb-5 sm:pb-7">
          <div className="mx-auto flex max-w-3xl items-center gap-4 text-[9px] font-bold uppercase tracking-[0.24em] text-ivory/45">
            <span className="shrink-0">Bonded</span>
            <div className="triply-rail flex-1">
              <span className="triply-rail-fill" />
            </div>
            <span className="shrink-0">Exploded</span>
          </div>
          <p className="mt-3 text-center text-[9.5px] uppercase tracking-[0.18em] text-ivory/35">
            Scroll to separate the layers · Scroll back to bond them
          </p>
        </div>
      </div>

      <div className="sr-only">
        <h3>How Triply construction works</h3>
        <ul>
          <li>Inner layer: 304 stainless steel cooking surface that meets your ingredients.</li>
          <li>Middle layer: aluminium core that spreads heat across the base and walls.</li>
          <li>Outer layer: 430 magnetic stainless steel exterior for induction and gas cooktops.</li>
        </ul>
      </div>
    </section>
  );
}

/* ─────────────────────────── Static explainer for product pages ─────────────────────────── */

export function TriplyLayerExplainer() {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {(Object.keys(LAYER_META) as LayerKind[]).map((kind, i) => {
        const meta = LAYER_META[kind];
        return (
          <div
            key={kind}
            className="group relative overflow-hidden rounded-[3px] border border-white/10 bg-white/[0.035] p-5 transition-colors duration-500 hover:bg-white/[0.06]"
          >
            <div className="flex items-start justify-between">
              <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-champagne">
                0{i + 1} · {meta.role}
              </span>
              <span className="font-display text-lg italic text-ivory/30">0{i + 1}</span>
            </div>
            <div className="mx-auto my-3 w-[120px] transition-transform duration-700 ease-[var(--ease-lux)] group-hover:-translate-y-1.5 sm:w-[136px]">
              <VesselLayer kind={kind} />
            </div>
            <h4 className="font-display text-[1.55rem] leading-none text-ivory">{meta.title}</h4>
            <p className="mt-2.5 text-[12px] leading-[1.7] text-ivory/55">{meta.desc}</p>
          </div>
        );
      })}
    </div>
  );
}
