import type { PaymentMethod } from '../types';

interface RazorpayResponse {
  razorpay_payment_id: string;
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  prefill: { name: string; email: string; contact: string };
  theme: { color: string };
  method?: string;
  handler: (response: RazorpayResponse) => void;
  modal: { ondismiss: () => void };
}

interface RazorpayConstructor {
  new (options: RazorpayOptions): { open: () => void };
}

declare global {
  interface Window {
    Razorpay?: RazorpayConstructor;
  }
}

export const RAZORPAY_KEY = (import.meta.env.VITE_RAZORPAY_KEY_ID as string | undefined)?.trim() ?? '';
export const PAYMENTS_LIVE = RAZORPAY_KEY.length > 0;

function loadRazorpay(): Promise<boolean> {
  return new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const existing = document.querySelector<HTMLScriptElement>('script[data-razorpay]');
    if (existing) {
      existing.addEventListener('load', () => resolve(Boolean(window.Razorpay)));
      existing.addEventListener('error', () => resolve(false));
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.dataset.razorpay = 'true';
    script.onload = () => resolve(Boolean(window.Razorpay));
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export interface PaymentResult {
  ok: boolean;
  paymentMode: 'razorpay' | 'demo';
  paymentId?: string;
  reason?: string;
}

/**
 * Opens Razorpay when VITE_RAZORPAY_KEY_ID is configured.
 * Without a key, checkout runs in demo mode and charges nothing.
 * NOTE: For production, create the order and verify the payment signature on a server.
 */
export async function collectPayment(input: {
  amount: number;
  method: PaymentMethod;
  name: string;
  email: string;
  phone: string;
  description: string;
}): Promise<PaymentResult> {
  if (!PAYMENTS_LIVE) {
    await new Promise((r) => window.setTimeout(r, 900));
    return {
      ok: true,
      paymentMode: 'demo',
      paymentId: `DEMO-${Date.now().toString(36).toUpperCase()}`,
    };
  }
  const loaded = await loadRazorpay();
  if (!loaded || !window.Razorpay) {
    return { ok: false, paymentMode: 'razorpay', reason: 'Could not load the payment window. Check your connection and try again.' };
  }
  return new Promise((resolve) => {
    const rzp = new window.Razorpay!({
      key: RAZORPAY_KEY,
      amount: Math.round(input.amount * 100),
      currency: 'INR',
      name: 'GREEN PLUM',
      description: input.description,
      prefill: { name: input.name, email: input.email, contact: input.phone },
      theme: { color: '#14352A' },
      ...(input.method !== 'cod' ? { method: input.method } : {}),
      handler: (response) =>
        resolve({ ok: true, paymentMode: 'razorpay', paymentId: response.razorpay_payment_id }),
      modal: {
        ondismiss: () =>
          resolve({ ok: false, paymentMode: 'razorpay', reason: 'Payment window closed. Your bag is saved — you can try again.' }),
      },
    });
    rzp.open();
  });
}
