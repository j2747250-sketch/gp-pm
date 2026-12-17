import { useEffect, useId } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;
const lockIds = new Set<string>();
let tickerFn: ((time: number) => void) | null = null;

export function initSmoothScroll(): () => void {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) {
    return () => undefined;
  }
  lenis = new Lenis({
    duration: 1.05,
    smoothWheel: true,
    wheelMultiplier: 0.95,
    touchMultiplier: 1.4,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  });
  lenis.on('scroll', ScrollTrigger.update);
  tickerFn = (time: number) => {
    lenis?.raf(time * 1000);
  };
  gsap.ticker.add(tickerFn);
  gsap.ticker.lagSmoothing(0);
  return () => {
    if (tickerFn) gsap.ticker.remove(tickerFn);
    lenis?.destroy();
    lenis = null;
    tickerFn = null;
  };
}

export function scrollToTop(immediate = true): void {
  if (lenis) lenis.scrollTo(0, { immediate });
  else window.scrollTo({ top: 0, behavior: immediate ? 'auto' : 'smooth' });
}

export function smoothScrollTo(selector: string): void {
  const el = document.querySelector(selector);
  if (!el) return;
  if (lenis) lenis.scrollTo(el as HTMLElement, { offset: -72, duration: 1.4 });
  else el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function applyLock(): void {
  const locked = lockIds.size > 0;
  if (locked) {
    lenis?.stop();
    document.documentElement.style.overflow = 'hidden';
  } else {
    lenis?.start();
    document.documentElement.style.overflow = '';
  }
}

/** Lock page scroll while a drawer, menu or modal is open. Reference-counted. */
export function useScrollLock(active: boolean): void {
  const id = useId();
  useEffect(() => {
    if (!active) return;
    lockIds.add(id);
    applyLock();
    return () => {
      lockIds.delete(id);
      applyLock();
    };
  }, [active, id]);
}
