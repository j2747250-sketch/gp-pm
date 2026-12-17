import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { usePageMeta } from '../lib/seo';
import { Magnetic } from '../components/ui';

export default function NotFoundPage() {
  usePageMeta('Page Not Found — GREEN PLUM', 'The page you are looking for could not be found.');
  return (
    <section className="relative flex min-h-[78svh] items-center overflow-hidden bg-forest-950 py-24 text-ivory grain">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[620px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-forest-700/30 blur-[130px]" />
      <div className="container-x relative text-center">
        <span className="eyebrow no-rule justify-center text-champagne-light">
          <Compass className="h-3.5 w-3.5" strokeWidth={1.6} /> 404 · Off the recipe
        </span>
        <h1 className="display mx-auto mt-6 max-w-4xl text-[clamp(3rem,8vw,7.5rem)] text-ivory">
          This page has <em className="font-light italic text-champagne-light">left the kitchen.</em>
        </h1>
        <p className="mx-auto mt-6 max-w-md text-[14px] leading-[1.85] text-ivory/60">
          The link may be old, or the page may have moved. Let’s take you back to something beautiful.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Magnetic to="/" className="btn-gold">
            Back to home
          </Magnetic>
          <Magnetic to="/shop" className="btn-ghost">
            Explore the collection
          </Magnetic>
        </div>
        <Link to="/contact" className="link-line mt-8 inline-flex text-[10.5px] font-bold uppercase tracking-[0.18em] text-ivory/55">
          <ArrowLeft className="h-3.5 w-3.5" /> Report a broken link
        </Link>
      </div>
    </section>
  );
}
