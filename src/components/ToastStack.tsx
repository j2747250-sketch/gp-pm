import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useStore } from '../store/StoreContext';
import { asset } from '../lib/asset';

export function ToastStack() {
  const { toasts, dismissToast } = useStore();
  return (
    <div className="pointer-events-none fixed inset-x-4 bottom-24 z-[130] flex flex-col items-end gap-2.5 sm:inset-x-auto sm:bottom-7 sm:right-7 sm:w-[360px]">
      <AnimatePresence initial={false}>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            layout
            initial={{ opacity: 0, y: 22, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: 24, scale: 0.97 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto flex w-full items-center gap-3.5 rounded-[3px] border border-white/10 bg-forest-900/97 p-3.5 pr-3 text-ivory shadow-[0_24px_60px_-18px_rgba(4,16,12,0.65)] backdrop-blur-md"
            role="status"
          >
            {toast.image ? (
              <img src={asset(toast.image)} alt="" className="h-12 w-12 shrink-0 rounded-[2px] object-cover" />
            ) : (
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-champagne/40 font-display text-lg text-champagne">GP</span>
            )}
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-champagne-light">{toast.title}</p>
              {toast.message ? <p className="mt-0.5 truncate text-[12.5px] text-ivory/80">{toast.message}</p> : null}
            </div>
            <button
              type="button"
              aria-label="Dismiss notification"
              onClick={() => dismissToast(toast.id)}
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-ivory/60 transition-colors hover:bg-white/10 hover:text-ivory"
            >
              <X className="h-3.5 w-3.5" strokeWidth={1.6} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
