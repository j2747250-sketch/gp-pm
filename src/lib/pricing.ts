import type { DiscountCode, TaxBreakup } from '../types';
import { round2 } from './asset';

export const GST_RATE = 0.18;

export function computeTotals(input: {
  subtotal: number;
  discount: number;
  shipping: number;
  codFee: number;
  customerState: string;
  sellerState: string;
}): { total: number; tax: TaxBreakup } {
  const merchandise = Math.max(0, input.subtotal - input.discount);
  const total = Math.max(0, merchandise + input.shipping + input.codFee);
  const taxableValue = round2(total / (1 + GST_RATE));
  const gst = round2(total - taxableValue);
  const intraState = input.customerState.trim().toLowerCase() === input.sellerState.trim().toLowerCase();
  const cgst = intraState ? round2(gst / 2) : 0;
  const sgst = intraState ? round2(gst - cgst) : 0;
  const igst = intraState ? 0 : gst;
  return { total: Math.round(total), tax: { taxableValue, gst, cgst, sgst, igst, intraState } };
}

export function evaluateDiscount(
  code: string,
  subtotal: number,
  codes: DiscountCode[],
): { valid: boolean; discount: number; message: string; coupon?: DiscountCode } {
  const normalized = code.trim().toUpperCase();
  if (!normalized) return { valid: false, discount: 0, message: 'Enter a discount code.' };
  const coupon = codes.find((c) => c.code.toUpperCase() === normalized);
  if (!coupon) return { valid: false, discount: 0, message: 'That code is not valid.' };
  if (!coupon.active) return { valid: false, discount: 0, message: 'That code is no longer active.' };
  if (subtotal < coupon.minOrder) {
    return {
      valid: false,
      discount: 0,
      message: `Add ${new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(coupon.minOrder - subtotal)} more to use this code.`,
    };
  }
  let discount = coupon.type === 'percent' ? (subtotal * coupon.value) / 100 : coupon.value;
  if (coupon.type === 'percent' && coupon.maxDiscount) {
    discount = Math.min(discount, coupon.maxDiscount);
  }
  discount = Math.min(Math.floor(discount), subtotal);
  return { valid: true, discount, message: `${coupon.code} applied. You save ${new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(discount)}.`, coupon };
}

/** Estimated delivery window and COD availability from the PIN code. Connect a courier API for live rates. */
export function checkServiceability(pin: string, codEnabled: boolean) {
  const clean = pin.trim();
  if (!/^[1-9][0-9]{5}$/.test(clean)) {
    return {
      serviceable: false,
      pin: clean,
      city: '',
      state: '',
      etaMin: 0,
      etaMax: 0,
      codAvailable: false,
      message: 'Enter a valid 6-digit Indian PIN code.',
    };
  }
  const zones: Record<string, { region: string; min: number; max: number }> = {
    '1': { region: 'North India', min: 3, max: 5 },
    '2': { region: 'Uttar Pradesh & Uttarakhand', min: 3, max: 6 },
    '3': { region: 'West India', min: 2, max: 4 },
    '4': { region: 'West & Central India', min: 2, max: 5 },
    '5': { region: 'South India', min: 3, max: 6 },
    '6': { region: 'South India', min: 4, max: 7 },
    '7': { region: 'East & North-East India', min: 4, max: 8 },
    '8': { region: 'East India', min: 3, max: 6 },
  };
  const zone = zones[clean[0]] ?? { region: 'India', min: 3, max: 7 };
  const remote = Number(clean.slice(-2)) > 85;
  const etaMin = remote ? zone.min + 2 : zone.min;
  const etaMax = remote ? zone.max + 2 : zone.max;
  return {
    serviceable: true,
    pin: clean,
    city: '',
    state: zone.region,
    etaMin,
    etaMax,
    codAvailable: codEnabled,
    message: `Estimated delivery in ${etaMin}–${etaMax} business days to PIN ${clean}. ${codEnabled ? 'Cash on Delivery is available.' : 'Prepaid orders only at this PIN.'}`,
  };
}

export const INDIAN_STATES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jammu and Kashmir',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Ladakh',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Puducherry',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Andaman and Nicobar Islands',
  'Chandigarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Lakshadweep',
];
