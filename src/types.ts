export type CategoryId =
  | 'casseroles'
  | 'biryani-pots'
  | 'kadhais'
  | 'saucepans'
  | 'tope-stockpots'
  | 'cookware-sets';

export interface Category {
  id: CategoryId;
  slug: string;
  name: string;
  shortName: string;
  navName: string;
  eyebrow: string;
  description: string;
  longDescription: string;
  image: string;
  secondaryImage: string;
}

export interface ProductImage {
  src: string;
  alt: string;
  label: string;
}

export interface ProductVariant {
  id: string;
  label: string;
  capacity: string;
  price: number;
  mrp: number;
  stock: number;
  sku: string;
  dimensions: string;
  weight: string;
  pieces?: number;
}

export interface ProductFeature {
  title: string;
  text: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategoryId;
  tagline: string;
  description: string;
  story: string;
  images: ProductImage[];
  badge?: string;
  bestseller?: boolean;
  newArrival?: boolean;
  active: boolean;
  triply: boolean;
  lid: string;
  handles: string;
  included: string[];
  features: ProductFeature[];
  care: string[];
  variants: ProductVariant[];
  hsn: string;
  keywords: string[];
}

export interface CartLine {
  productId: string;
  variantId: string;
  qty: number;
}

export interface CartItemDetailed extends CartLine {
  product: Product;
  variant: ProductVariant;
  lineTotal: number;
  lineMrp: number;
}

export interface DiscountCode {
  code: string;
  type: 'percent' | 'flat';
  value: number;
  minOrder: number;
  maxDiscount?: number;
  active: boolean;
  description: string;
}

export interface SiteSettings {
  announcement: string;
  freeShippingThreshold: number;
  shippingFee: number;
  codFee: number;
  codEnabled: boolean;
  supportEmail: string;
  supportWhatsapp: string;
  supportHours: string;
  sellerState: string;
  sellerGstin: string;
  returnWindowDays: number;
}

export type PaymentMethod = 'upi' | 'card' | 'netbanking' | 'cod';
export type PaymentMode = 'razorpay' | 'cod' | 'demo';

export interface CustomerDetails {
  name: string;
  email: string;
  phone: string;
  address: string;
  landmark: string;
  city: string;
  state: string;
  pin: string;
  gstin?: string;
}

export interface OrderItem {
  productId: string;
  variantId: string;
  name: string;
  variantLabel: string;
  sku: string;
  hsn: string;
  image: string;
  price: number;
  qty: number;
}

export type OrderStatus = 'Processing' | 'Packed' | 'Shipped' | 'Delivered' | 'Cancelled';

export interface TaxBreakup {
  taxableValue: number;
  gst: number;
  cgst: number;
  sgst: number;
  igst: number;
  intraState: boolean;
}

export interface Order {
  id: string;
  createdAt: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  discountCode: string;
  shipping: number;
  codFee: number;
  total: number;
  tax: TaxBreakup;
  paymentMethod: PaymentMethod;
  paymentMode: PaymentMode;
  paymentId?: string;
  paymentStatus: 'Paid' | 'Pending' | 'Demo — no charge';
  status: OrderStatus;
  customer: CustomerDetails;
  notes?: string;
  userEmail?: string;
}

export interface Review {
  id: string;
  productId: string;
  name: string;
  email: string;
  rating: number;
  title: string;
  body: string;
  createdAt: string;
  verified: boolean;
  status: 'published';
}

export interface User {
  name: string;
  email: string;
  phone?: string;
  joinedAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  createdAt: string;
}

export interface ToastMessage {
  id: string;
  title: string;
  message?: string;
  image?: string;
}

export interface Serviceability {
  serviceable: boolean;
  pin: string;
  city: string;
  state: string;
  etaMin: number;
  etaMax: number;
  codAvailable: boolean;
  message: string;
}

export interface ReviewInput {
  productId: string;
  name: string;
  email: string;
  rating: number;
  title: string;
  body: string;
}
