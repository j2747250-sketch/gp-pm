import { useRef, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { ArrowUpRight, Minus, Plus, Star } from 'lucide-react';

/* ───────────────────────────── Logo ───────────────────────────── */

export function Logo({ light = false, className = '' }: { light?: boolean; className?: string }) {
  return (
    <Link
      to="/"
      aria-label="Green Plum — home"
      className={`group inline-flex items-center gap-2.5 no-tap ${className}`}
    >
      <svg viewBox="0 0 64 64" aria-hidden="true" className="h-8 w-8 shrink-0 transition-transform duration-700 ease-[var(--ease-lux)] group-hover:rotate-[-6deg] sm:h-9 sm:w-9">
        <rect width="64" height="64" rx="15" fill={light ? '#F7F3EC' : '#14352A'} />
        <path d="M31 25c1.5-8.5 8-13.5 16-13-1 8.5-6.5 14-16 13Z" fill={light ? '#14352A' : '#F7F3EC'} />
        <path d="M32 25c-2-5-6-8-11-9 .8 5.5 4.6 9.4 11 9Z" fill="#C9A66B" />
        <circle cx="28" cy="38" r="12.5" fill="#C9A66B" />
        <path d="M28 25.5c2.4 4.2 2.4 8 0 12.5-2.4-4.5-2.4-8.3 0-12.5Z" fill="#14352A" opacity=".55" />
        <path d="M22 40c2.8 2 8 2 11.5-.4" fill="none" stroke="#F7F3EC" strokeWidth="1.6" strokeLinecap="round" opacity=".8" />
      </svg>
      <span className="flex flex-col whitespace-nowrap">
        <span
          className={`font-display text-[16.5px] font-semibold leading-none tracking-[0.12em] min-[380px]:text-[18px] sm:text-[23px] sm:tracking-[0.17em] ${
            light ? 'text-ivory' : 'text-forest-900'
          }`}
        >
          GREEN PLUM
        </span>
        <span
          className={`mt-1.5 text-[6px] font-bold uppercase leading-none tracking-[0.24em] sm:text-[7px] sm:tracking-[0.34em] ${
            light ? 'text-ivory/60' : 'text-forest-800/60'
          }`}
        >
          Triply Stainless Steel
        </span>
      </span>
    </Link>
  );
}

/* ───────────────────────────── Magnetic button ───────────────────────────── */

interface MagneticProps {
  children: ReactNode;
  className?: string;
  wrapperClass?: string;
  to?: string;
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  ariaLabel?: string;
  strength?: number;
}

export function Magnetic({
  children,
  className = '',
  wrapperClass = '',
  to,
  href,
  onClick,
  type = 'button',
  disabled,
  ariaLabel,
  strength = 0.2,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 240, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 240, damping: 18, mass: 0.4 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(Math.max(-10, Math.min(10, dx * strength)));
    y.set(Math.max(-8, Math.min(8, dy * strength)));
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const content = (
    <span className="pointer-events-none inline-flex items-center justify-center gap-2.5">
      {children}
      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 ease-[var(--ease-lux)] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" strokeWidth={1.8} />
    </span>
  );

  const inner = to ? (
    <Link to={to} className={`btn group/btn ${className}`} aria-label={ariaLabel} onClick={onClick}>
      {content}
    </Link>
  ) : href ? (
    <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className={`btn group/btn ${className}`} aria-label={ariaLabel}>
      {content}
    </a>
  ) : (
    <button type={type} disabled={disabled} onClick={onClick} className={`btn group/btn ${className}`} aria-label={ariaLabel}>
      {content}
    </button>
  );

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ x: sx, y: sy }}
      className={`inline-flex ${wrapperClass}`}
    >
      {inner}
    </motion.div>
  );
}

/* ───────────────────────────── Reveal ───────────────────────────── */

export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 26,
  once = true,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-7% 0px -7% 0px' }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ───────────────────────────── Section heading ───────────────────────────── */

export function SectionHeading({
  eyebrow,
  title,
  copy,
  align = 'left',
  light = false,
  action,
  className = '',
  titleClass = '',
}: {
  eyebrow: string;
  title: ReactNode;
  copy?: ReactNode;
  align?: 'left' | 'center' | 'split';
  light?: boolean;
  action?: ReactNode;
  className?: string;
  titleClass?: string;
}) {
  const isCenter = align === 'center';
  const isSplit = align === 'split';
  return (
    <div
      className={`flex flex-col gap-7 ${
        isSplit ? 'lg:flex-row lg:items-end lg:justify-between' : ''
      } ${className}`}
    >
      <div className={`${isCenter ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}`}>
        <Reveal>
          <span className={`eyebrow ${isCenter ? 'no-rule' : ''} ${light ? 'text-champagne-light' : 'text-champagne-dark'}`}>
            {eyebrow}
          </span>
        </Reveal>
        <Reveal delay={0.08}>
          <h2
            className={`display mt-5 text-[clamp(2.35rem,4.9vw,4.7rem)] ${
              light ? 'text-ivory' : 'text-forest-900'
            } ${titleClass}`}
          >
            {title}
          </h2>
        </Reveal>
        {copy ? (
          <Reveal delay={0.16}>
            <div
              className={`mt-6 max-w-xl text-[14.5px] leading-[1.8] ${
                isCenter ? 'mx-auto' : ''
              } ${light ? 'text-ivory/65' : 'text-muted'}`}
            >
              {copy}
            </div>
          </Reveal>
        ) : null}
      </div>
      {action ? (
        <Reveal delay={0.2} className={isCenter ? 'flex justify-center' : 'shrink-0'}>
          {action}
        </Reveal>
      ) : null}
    </div>
  );
}

/* ───────────────────────────── Stars ───────────────────────────── */

export function Stars({ value, size = 13, className = '' }: { value: number; size?: number; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-0.5 ${className}`} aria-label={`${value.toFixed(1)} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          width={size}
          height={size}
          strokeWidth={1.4}
          className={i <= Math.round(value) ? 'text-champagne-dark' : 'text-sand-dark'}
          fill={i <= Math.round(value) ? 'currentColor' : 'none'}
          aria-hidden="true"
        />
      ))}
    </span>
  );
}

export function StarInput({ value, onChange }: { value: number; onChange: (value: number) => void }) {
  return (
    <div className="flex items-center gap-1.5" role="radiogroup" aria-label="Your rating">
      {[1, 2, 3, 4, 5].map((i) => (
        <button
          key={i}
          type="button"
          role="radio"
          aria-checked={value === i}
          aria-label={`${i} star${i > 1 ? 's' : ''}`}
          onClick={() => onChange(i)}
          className="rounded-full p-1 transition-transform hover:scale-110"
        >
          <Star
            width={24}
            height={24}
            strokeWidth={1.3}
            className={i <= value ? 'text-champagne-dark' : 'text-sand-dark'}
            fill={i <= value ? 'currentColor' : 'none'}
          />
        </button>
      ))}
    </div>
  );
}

/* ───────────────────────────── Qty stepper ───────────────────────────── */

export function QtyStepper({
  value,
  onChange,
  max = 99,
  min = 1,
  small = false,
}: {
  value: number;
  onChange: (next: number) => void;
  max?: number;
  min?: number;
  small?: boolean;
}) {
  return (
    <div
      className={`inline-flex items-center rounded-full border border-line bg-[#fdfbf7] ${
        small ? 'h-9' : 'h-[50px]'
      }`}
    >
      <button
        type="button"
        aria-label="Decrease quantity"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        className={`grid place-items-center rounded-full transition-colors hover:bg-sand/60 disabled:opacity-30 ${
          small ? 'h-8 w-8' : 'h-[48px] w-[44px]'
        }`}
      >
        <Minus className="h-3.5 w-3.5" strokeWidth={1.8} />
      </button>
      <span className={`min-w-7 text-center font-sans font-bold tabular-nums ${small ? 'text-xs' : 'text-sm'}`} aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        className={`grid place-items-center rounded-full transition-colors hover:bg-sand/60 disabled:opacity-30 ${
          small ? 'h-8 w-8' : 'h-[48px] w-[44px]'
        }`}
      >
        <Plus className="h-3.5 w-3.5" strokeWidth={1.8} />
      </button>
    </div>
  );
}

/* ───────────────────────────── Small helpers ───────────────────────────── */

export function Ornament({ light = false, className = '' }: { light?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`} aria-hidden="true">
      <span className={`h-px w-8 ${light ? 'bg-champagne/60' : 'bg-champagne-dark/50'}`} />
      <span className={`h-1.5 w-1.5 rotate-45 ${light ? 'bg-champagne' : 'bg-champagne-dark'}`} />
      <span className={`h-px w-8 ${light ? 'bg-champagne/60' : 'bg-champagne-dark/50'}`} />
    </span>
  );
}

export function StockNote({ stock }: { stock: number }) {
  if (stock <= 0) return <span className="text-[12px] font-semibold text-[#a33c33]">Out of stock</span>;
  if (stock <= 5) return <span className="text-[12px] font-semibold text-[#a06a1f]">Only {stock} left in stock</span>;
  return (
    <span className="inline-flex items-center gap-2 text-[12px] font-semibold text-forest-700">
      <span className="h-1.5 w-1.5 rounded-full bg-forest-600" />
      In stock · ready to dispatch
    </span>
  );
}
