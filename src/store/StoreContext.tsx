import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  DEFAULT_DISCOUNT_CODES,
  DEFAULT_SETTINGS,
  SEED_PRODUCTS,
} from '../data/catalog';
import type {
  CartItemDetailed,
  CartLine,
  ContactMessage,
  DiscountCode,
  Order,
  OrderStatus,
  Product,
  Review,
  ReviewInput,
  SiteSettings,
  ToastMessage,
  User,
} from '../types';

const STORAGE_KEY = 'green-plum-store-v1';

interface PersistedState {
  catalog: Product[];
  cart: CartLine[];
  wishlist: string[];
  orders: Order[];
  reviews: Review[];
  user: User | null;
  discountCodes: DiscountCode[];
  settings: SiteSettings;
  messages: ContactMessage[];
  subscribers: string[];
}

function freshState(): PersistedState {
  return {
    catalog: structuredClone(SEED_PRODUCTS),
    cart: [],
    wishlist: [],
    orders: [],
    reviews: [],
    user: null,
    discountCodes: structuredClone(DEFAULT_DISCOUNT_CODES),
    settings: { ...DEFAULT_SETTINGS },
    messages: [],
    subscribers: [],
  };
}

function loadState(): PersistedState {
  const fresh = freshState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fresh;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      ...fresh,
      ...parsed,
      catalog: (Array.isArray(parsed.catalog) && parsed.catalog.length ? parsed.catalog : fresh.catalog).map((p) => ({
        ...p,
        keywords:
          Array.isArray(p.keywords) && p.keywords.length
            ? p.keywords
            : [p.name, p.category, p.tagline, 'triply', 'stainless steel', 'cookware', 'induction', 'gas'].join(' ').toLowerCase().split(/\s+/),
      })),
      settings: { ...fresh.settings, ...(parsed.settings ?? {}) },
      discountCodes: Array.isArray(parsed.discountCodes) ? parsed.discountCodes : fresh.discountCodes,
      cart: Array.isArray(parsed.cart) ? parsed.cart : [],
      wishlist: Array.isArray(parsed.wishlist) ? parsed.wishlist : [],
      orders: Array.isArray(parsed.orders) ? parsed.orders : [],
      reviews: Array.isArray(parsed.reviews) ? parsed.reviews : [],
      messages: Array.isArray(parsed.messages) ? parsed.messages : [],
      subscribers: Array.isArray(parsed.subscribers) ? parsed.subscribers : [],
    };
  } catch {
    return fresh;
  }
}

function makeId(prefix: string): string {
  const random = Math.random().toString(36).slice(2, 7);
  return `${prefix}-${Date.now().toString(36)}${random}`;
}

function makeOrderId(): string {
  const d = new Date();
  const y = String(d.getFullYear()).slice(2);
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `GP-${y}${m}${day}-${rand}`;
}

interface StoreValue extends PersistedState {
  cartItems: CartItemDetailed[];
  cartCount: number;
  cartSubtotal: number;
  cartMrpTotal: number;
  quickViewProduct: Product | null;
  cartOpen: boolean;
  searchOpen: boolean;
  toasts: ToastMessage[];
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  openQuickView: (productId: string | null) => void;
  notify: (title: string, message?: string, image?: string) => void;
  dismissToast: (id: string) => void;
  getProduct: (id: string) => Product | undefined;
  addToCart: (productId: string, variantId?: string, qty?: number, silent?: boolean) => void;
  updateQty: (productId: string, variantId: string, qty: number) => void;
  removeFromCart: (productId: string, variantId: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  placeOrder: (order: Omit<Order, 'id' | 'createdAt'>) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  addReview: (input: ReviewInput) => Review;
  signIn: (name: string, email: string, phone?: string) => void;
  signOut: () => void;
  updateProduct: (product: Product) => void;
  updateSettings: (patch: Partial<SiteSettings>) => void;
  addDiscountCode: (code: DiscountCode) => boolean;
  updateDiscountCode: (code: string, patch: Partial<DiscountCode>) => void;
  removeDiscountCode: (code: string) => void;
  addMessage: (message: Omit<ContactMessage, 'id' | 'createdAt'>) => void;
  subscribe: (email: string) => boolean;
  resetData: () => void;
}

const StoreContext = createContext<StoreValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PersistedState>(() => loadState());
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [quickViewId, setQuickViewId] = useState<string | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* Storage can be unavailable in private mode. The app still works for the session. */
    }
  }, [state]);

  useEffect(
    () => () => {
      timers.current.forEach((t) => window.clearTimeout(t));
    },
    [],
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const notify = useCallback(
    (title: string, message?: string, image?: string) => {
      const id = makeId('toast');
      setToasts((prev) => [...prev.slice(-2), { id, title, message, image }]);
      const timer = window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4200);
      timers.current.push(timer);
    },
    [],
  );

  const getProduct = useCallback(
    (id: string) => state.catalog.find((p) => p.id === id),
    [state.catalog],
  );

  const cartItems = useMemo<CartItemDetailed[]>(() => {
    const items: CartItemDetailed[] = [];
    state.cart.forEach((line) => {
      const product = state.catalog.find((p) => p.id === line.productId);
      const variant = product?.variants.find((v) => v.id === line.variantId);
      if (!product || !variant) return;
      items.push({
        ...line,
        product,
        variant,
        lineTotal: variant.price * line.qty,
        lineMrp: variant.mrp * line.qty,
      });
    });
    return items;
  }, [state.cart, state.catalog]);

  const cartCount = useMemo(() => state.cart.reduce((sum, l) => sum + l.qty, 0), [state.cart]);
  const cartSubtotal = useMemo(() => cartItems.reduce((sum, i) => sum + i.lineTotal, 0), [cartItems]);
  const cartMrpTotal = useMemo(() => cartItems.reduce((sum, i) => sum + i.lineMrp, 0), [cartItems]);

  const addToCart = useCallback(
    (productId: string, variantId?: string, qty = 1, silent = false) => {
      const product = state.catalog.find((p) => p.id === productId);
      if (!product || !product.active) return;
      const variant = product.variants.find((v) => v.id === variantId) ?? product.variants[0];
      if (!variant) return;
      if (variant.stock <= 0) {
        notify('Currently unavailable', `${product.name} (${variant.label}) is out of stock.`);
        return;
      }
      const existing = state.cart.find((l) => l.productId === productId && l.variantId === variant.id);
      const nextQty = Math.min((existing?.qty ?? 0) + qty, variant.stock);
      setState((prev) => {
        const found = prev.cart.find((l) => l.productId === productId && l.variantId === variant.id);
        const cart = found
          ? prev.cart.map((l) => (l === found ? { ...l, qty: nextQty } : l))
          : [...prev.cart, { productId, variantId: variant.id, qty: nextQty }];
        return { ...prev, cart };
      });
      if (!silent) {
        notify('Added to your bag', `${product.name} · ${variant.label}`, product.images[0]?.src);
      }
    },
    [state.catalog, state.cart, notify],
  );

  const updateQty = useCallback((productId: string, variantId: string, qty: number) => {
    setState((prev) => {
      const product = prev.catalog.find((p) => p.id === productId);
      const variant = product?.variants.find((v) => v.id === variantId);
      const max = variant?.stock ?? 0;
      if (qty <= 0 || max <= 0) {
        return { ...prev, cart: prev.cart.filter((l) => !(l.productId === productId && l.variantId === variantId)) };
      }
      return {
        ...prev,
        cart: prev.cart.map((l) =>
          l.productId === productId && l.variantId === variantId ? { ...l, qty: Math.min(qty, max) } : l,
        ),
      };
    });
  }, []);

  const removeFromCart = useCallback((productId: string, variantId: string) => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart.filter((l) => !(l.productId === productId && l.variantId === variantId)),
    }));
  }, []);

  const clearCart = useCallback(() => setState((prev) => ({ ...prev, cart: [] })), []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      const exists = state.wishlist.includes(productId);
      setState((prev) => ({
        ...prev,
        wishlist: exists ? prev.wishlist.filter((id) => id !== productId) : [...prev.wishlist, productId],
      }));
      const p = state.catalog.find((item) => item.id === productId);
      if (exists) notify('Removed from wishlist', p?.name);
      else notify('Saved to wishlist', p?.name, p?.images[0]?.src);
    },
    [state.wishlist, state.catalog, notify],
  );

  const addReview = useCallback(
    (input: ReviewInput) => {
      const email = input.email.trim().toLowerCase();
      const verified = state.orders.some(
        (o) =>
          o.customer.email.trim().toLowerCase() === email &&
          o.status !== 'Cancelled' &&
          o.items.some((i) => i.productId === input.productId),
      );
      const review: Review = {
        id: makeId('rev'),
        productId: input.productId,
        name: input.name.trim(),
        email,
        rating: Math.max(1, Math.min(5, Math.round(input.rating))),
        title: input.title.trim(),
        body: input.body.trim(),
        createdAt: new Date().toISOString(),
        verified,
        status: 'published',
      };
      setState((prev) => ({ ...prev, reviews: [review, ...prev.reviews] }));
      return review;
    },
    [state.orders],
  );

  const signIn = useCallback((name: string, email: string, phone?: string) => {
    const user: User = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone?.trim() || undefined,
      joinedAt: new Date().toISOString(),
    };
    setState((prev) => ({ ...prev, user }));
  }, []);

  const signOut = useCallback(() => setState((prev) => ({ ...prev, user: null })), []);

  const placeOrder = useCallback((input: Omit<Order, 'id' | 'createdAt'>): Order => {
    let id = makeOrderId();
    while (state.orders.some((o) => o.id === id)) id = makeOrderId();
    const order: Order = { ...input, id, createdAt: new Date().toISOString() };
    setState((prev) => {
      const catalog = prev.catalog.map((p) => {
        const lines = order.items.filter((i) => i.productId === p.id);
        if (!lines.length) return p;
        return {
          ...p,
          variants: p.variants.map((variant) => {
            const sold = lines.filter((l) => l.variantId === variant.id).reduce((n, l) => n + l.qty, 0);
            return sold ? { ...variant, stock: Math.max(0, variant.stock - sold) } : variant;
          }),
        };
      });
      return {
        ...prev,
        catalog,
        cart: [],
        orders: [order, ...prev.orders],
      };
    });
    return order;
  }, [state.orders]);

  const updateOrderStatus = useCallback((orderId: string, status: OrderStatus) => {
    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((o) => (o.id === orderId ? { ...o, status } : o)),
    }));
  }, []);

  const updateProduct = useCallback((product: Product) => {
    setState((prev) => ({
      ...prev,
      catalog: prev.catalog.map((p) => (p.id === product.id ? product : p)),
    }));
  }, []);

  const updateSettings = useCallback((patch: Partial<SiteSettings>) => {
    setState((prev) => ({ ...prev, settings: { ...prev.settings, ...patch } }));
  }, []);

  const addDiscountCode = useCallback(
    (code: DiscountCode) => {
      const clean = code.code.trim().toUpperCase();
      if (!clean) return false;
      if (state.discountCodes.some((c) => c.code.toUpperCase() === clean)) return false;
      setState((prev) => ({ ...prev, discountCodes: [...prev.discountCodes, { ...code, code: clean }] }));
      return true;
    },
    [state.discountCodes],
  );

  const updateDiscountCode = useCallback((code: string, patch: Partial<DiscountCode>) => {
    setState((prev) => ({
      ...prev,
      discountCodes: prev.discountCodes.map((c) => (c.code === code ? { ...c, ...patch } : c)),
    }));
  }, []);

  const removeDiscountCode = useCallback((code: string) => {
    setState((prev) => ({ ...prev, discountCodes: prev.discountCodes.filter((c) => c.code !== code) }));
  }, []);

  const addMessage = useCallback((message: Omit<ContactMessage, 'id' | 'createdAt'>) => {
    setState((prev) => ({
      ...prev,
      messages: [{ ...message, id: makeId('msg'), createdAt: new Date().toISOString() }, ...prev.messages],
    }));
  }, []);

  const subscribe = useCallback((email: string) => {
    const clean = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) return false;
    setState((prev) => ({
      ...prev,
      subscribers: prev.subscribers.includes(clean) ? prev.subscribers : [...prev.subscribers, clean],
    }));
    return true;
  }, []);

  const resetData = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
    setState(freshState());
    setToasts([]);
  }, []);

  const quickViewProduct = useMemo(
    () => state.catalog.find((p) => p.id === quickViewId) ?? null,
    [quickViewId, state.catalog],
  );

  const value: StoreValue = {
    ...state,
    cartItems,
    cartCount,
    cartSubtotal,
    cartMrpTotal,
    quickViewProduct,
    cartOpen,
    searchOpen,
    toasts,
    setCartOpen,
    setSearchOpen,
    openQuickView: setQuickViewId,
    notify,
    dismissToast,
    getProduct,
    addToCart,
    updateQty,
    removeFromCart,
    clearCart,
    toggleWishlist,
    placeOrder,
    updateOrderStatus,
    addReview,
    signIn,
    signOut,
    updateProduct,
    updateSettings,
    addDiscountCode,
    updateDiscountCode,
    removeDiscountCode,
    addMessage,
    subscribe,
    resetData,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
