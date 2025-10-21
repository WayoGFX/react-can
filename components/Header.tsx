import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useData } from '../context/DataContext';

const Header: React.FC = () => {
  const { toggleCart, cartCount, isCartAnimating } = useCart();
  const { categories } = useData();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const NavLinks: React.FC<{ onLinkClick?: () => void }> = ({ onLinkClick }) => (
    <>
      <NavLink onClick={onLinkClick} end className={({isActive}) => `hover:text-[var(--text-primary)] transition-colors ${isActive ? 'text-[var(--text-primary)] font-bold' : ''}`} to="/">Inicio</NavLink>
      {categories.map(category => {
          const path = `/category/${category.slug}`;
          return (
             <NavLink onClick={onLinkClick} key={category.slug} className={({isActive}) => `hover:text-[var(--text-primary)] transition-colors ${isActive ? 'text-[var(--text-primary)] font-bold' : ''}`} to={path}>{category.name}</NavLink>
          );
      })}
      <NavLink onClick={onLinkClick} className={({isActive}) => `hover:text-[var(--text-primary)] transition-colors ${isActive ? 'text-[var(--text-primary)] font-bold' : ''}`} to="/nosotros">Nosotros</NavLink>
      <NavLink onClick={onLinkClick} className={({isActive}) => `hover:text-[var(--text-primary)] transition-colors ${isActive ? 'text-[var(--text-primary)] font-bold' : ''}`} to="/contacto">Contacto</NavLink>
    </>
  );

  return (
    <>
      <header className={`sticky top-0 z-30 transition-all duration-300 ${isScrolled ? 'bg-[var(--primary-color)] shadow-md' : 'bg-[var(--primary-color)]'}`}>
        <div className="container mx-auto flex items-center p-4 justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsMenuOpen(true)} className="md:hidden text-[var(--text-primary)] transition-transform hover:scale-110 active:scale-95">
                <span className="material-symbols-outlined text-3xl">menu</span>
            </button>
            <h1 className="font-serif-display text-2xl md:text-3xl font-bold text-[var(--text-primary)]">
              <Link to="/">Canela</Link>
            </h1>
          </div>
          <nav className="hidden md:flex space-x-6 text-[var(--text-secondary)] items-center">
            <NavLinks />
          </nav>
          <button onClick={toggleCart} className="relative text-[var(--text-primary)] transition-transform hover:scale-110 active:scale-95">
            <span className={`material-symbols-outlined text-3xl ${isCartAnimating ? 'animate-jiggle' : ''}`}>shopping_cart</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--accent-color)] text-xs font-bold text-white ring-2 ring-[var(--primary-color)]">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </header>
      
      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-50 transition-opacity duration-300 ${isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsMenuOpen(false)}></div>
          <div className={`relative z-10 h-full w-64 bg-[var(--primary-color)] shadow-2xl transform transition-transform duration-300 ease-in-out ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
              <div className="flex items-center justify-between p-4 border-b border-gray-200">
                  <h2 className="font-serif-display text-xl font-bold">Menú</h2>
                  <button onClick={() => setIsMenuOpen(false)} className="p-2 rounded-full hover:bg-gray-100 transition-colors active:scale-95">
                      <span className="material-symbols-outlined">close</span>
                  </button>
              </div>
              <nav className="flex flex-col space-y-4 p-4 text-[var(--text-secondary)] text-lg">
                  <NavLinks onLinkClick={() => setIsMenuOpen(false)} />
              </nav>
          </div>
      </div>
    </>
  );
};

export default Header;
