/** Resolve a file inside /public against the Vite base path. */
export function asset(path: string): string {
  const clean = path.replace(/^\/+/, '');
  const base = import.meta.env.BASE_URL || '/';
  return `${base}${clean}`;
}

export const inr = (value: number): string =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);

export const inrPlain = (value: number): string =>
  new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(value);

export const slugify = (value: string): string =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

export const formatDate = (iso: string): string =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

export const formatDateTime = (iso: string): string =>
  new Date(iso).toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });

export const round2 = (value: number): number => Math.round(value * 100) / 100;

export function discountPercent(price: number, mrp: number): number {
  if (!mrp || mrp <= price) return 0;
  return Math.round(((mrp - price) / mrp) * 100);
}

export function productPriceRange(product: Product): { min: number; max: number; mrpMin: number; mrpMax: number } {
  const prices = product.variants.map((v) => v.price);
  const mrps = product.variants.map((v) => v.mrp);
  return {
    min: Math.min(...prices),
    max: Math.max(...prices),
    mrpMin: Math.min(...mrps),
    mrpMax: Math.max(...mrps),
  };
}

import type { Product } from '../types';
