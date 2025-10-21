import React, { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { CartProvider, useCart } from './context/CartContext';
import { DataProvider } from './context/DataContext';

import Header from './components/Header';
import Footer from './components/Footer';
import Cart from './components/Cart';
import HomePage from './components/HomePage';
import CategoryPage from './components/CategoryPage';
import ProductDetailPage from './components/ProductDetailPage';
import CustomCakePage from './components/CustomCakePage';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';

// Inform TypeScript that AOS is a global variable
declare const AOS: {
  init: (options?: any) => void;
  refresh: () => void;
};


const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const Notification: React.FC = () => {
    const { notificationMessage } = useCart();
    return (
        <div className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ease-[cubic-bezier(0.18,0.89,0.32,1.28)] ${notificationMessage ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-4 scale-90 pointer-events-none'}`}>
            <div className="flex items-center gap-3 rounded-full bg-[var(--text-primary)] px-5 py-3 text-white shadow-lg">
                <span className="material-symbols-outlined">check_circle</span>
                <p className="font-medium text-sm">{notificationMessage}</p>
            </div>
        </div>
    );
};


const App: React.FC = () => {
  useEffect(() => {
    AOS.init({
        duration: 600,
        once: true,
        easing: 'ease-in-out',
        delay: 50,
    });
  }, []);

  return (
    <CartProvider>
      <DataProvider>
        <HashRouter>
          <ScrollToTop />
          <div className="relative flex min-h-screen w-full flex-col justify-between overflow-x-hidden">
            <Header />
            <main className="flex-grow relative isolate">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/nosotros" element={<AboutPage />} />
                <Route path="/contacto" element={<ContactPage />} />
                <Route path="/category/:slug" element={<CategoryPage />} />
                <Route path="/product/:id" element={<ProductDetailPage />} />
                <Route path="/personalizar" element={<CustomCakePage />} />
              </Routes>
            </main>
            <Footer />
            <Cart />
            <Notification />
          </div>
        </HashRouter>
      </DataProvider>
    </CartProvider>
  );
};

export default App;