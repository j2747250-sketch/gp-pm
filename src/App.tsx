import { lazy, Suspense, type ReactNode } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { LoaderCircle } from 'lucide-react';
import { StoreProvider } from './store/StoreContext';
import { Layout } from './components/Layout';
import Home from './pages/Home';
import NotFoundPage from './pages/NotFound';

// Route-level code splitting keeps the first load light on mobile.
const Shop = lazy(() => import('./pages/Shop'));
const ProductPage = lazy(() => import('./pages/Product'));
const CartPage = lazy(() => import('./pages/Cart'));
const Checkout = lazy(() => import('./pages/Checkout'));
const OrderPage = lazy(() => import('./pages/Order').then((m) => ({ default: m.OrderPage })));
const TrackPage = lazy(() => import('./pages/Order').then((m) => ({ default: m.TrackPage })));
const WishlistPage = lazy(() => import('./pages/Wishlist'));
const AccountPage = lazy(() => import('./pages/Account'));
const StoryPage = lazy(() => import('./pages/Story'));
const ContactPage = lazy(() => import('./pages/Contact'));
const AdminPage = lazy(() => import('./pages/Admin'));

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

function PageFade({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function RouteLoader() {
  return (
    <div className="flex min-h-[52svh] items-center justify-center" role="status" aria-label="Loading page">
      <LoaderCircle className="h-6 w-6 animate-spin text-champagne-dark" strokeWidth={1.4} />
    </div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  if (isAdmin) {
    return (
      <Suspense fallback={<RouteLoader />}>
        <Routes>
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/admin/*" element={<AdminPage />} />
        </Routes>
      </Suspense>
    );
  }

  const page = (element: ReactNode) => <PageFade>{element}</PageFade>;

  return (
    <Layout>
      <Suspense fallback={<RouteLoader />}>
        <AnimatePresence mode="wait" initial={false}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={page(<Home />)} />
            <Route path="/shop" element={page(<Shop />)} />
            <Route path="/shop/:category" element={page(<Shop />)} />
            <Route path="/product/:slug" element={page(<ProductPage />)} />
            <Route path="/cart" element={page(<CartPage />)} />
            <Route path="/checkout" element={page(<Checkout />)} />
            <Route path="/order/:id" element={page(<OrderPage />)} />
            <Route path="/track" element={page(<TrackPage />)} />
            <Route path="/wishlist" element={page(<WishlistPage />)} />
            <Route path="/account" element={page(<AccountPage />)} />
            <Route path="/our-story" element={page(<StoryPage />)} />
            <Route path="/contact" element={page(<ContactPage />)} />
            <Route path="*" element={page(<NotFoundPage />)} />
          </Routes>
        </AnimatePresence>
      </Suspense>
    </Layout>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter basename={BASE}>
        <AnimatedRoutes />
      </BrowserRouter>
    </StoreProvider>
  );
}
