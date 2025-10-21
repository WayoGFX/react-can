import React, { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { TESTIMONIALS } from '../constants';
import { Testimonial, Product } from '../types';
import { useData } from '../context/DataContext';
import { fetchSeasonalProducts } from '../services/api';
import ProductCard from './ProductCard';
import CategoryCard from './CategoryCard';

const TestimonialCard: React.FC<{ testimonial: Testimonial }> = ({ testimonial }) => {
    const renderStars = () => {
        const stars = [];
        for (let i = 0; i < 5; i++) {
            stars.push(
                <span key={i} className={`material-symbols-outlined text-lg ${i < testimonial.rating ? 'text-yellow-400' : 'text-gray-300'}`}>
                    star
                </span>
            );
        }
        return stars;
    };

    return (
        <div className="bg-[var(--card-bg)] p-6 rounded-2xl shadow-lg flex flex-col h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div className="flex mb-3">{renderStars()}</div>
            <p className="text-[var(--text-secondary)] italic mb-4 flex-grow">"{testimonial.quote}"</p>
            <p className="font-bold text-right text-[var(--text-primary)]">— {testimonial.author}</p>
        </div>
    );
};


const HomePage: React.FC = () => {
  const [seasonalProducts, setSeasonalProducts] = useState<Product[]>([]);
  const [loadingSeasonal, setLoadingSeasonal] = useState(true);
  const { categories, loading: loadingCategories } = useData();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoadingSeasonal(true);
        const products = await fetchSeasonalProducts();
        setSeasonalProducts(products);
      } catch (error) {
        console.error("Failed to fetch seasonal products", error);
      } finally {
        setLoadingSeasonal(false);
      }
    };
    loadData();
  }, []);

  const checkArrows = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setShowLeftArrow(scrollLeft > 5);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 5);
    }
  };

  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (scrollContainer) {
      checkArrows();
      scrollContainer.addEventListener('scroll', checkArrows, { passive: true });
      window.addEventListener('resize', checkArrows);
      
      const timeoutId = setTimeout(checkArrows, 100);

      return () => {
        scrollContainer.removeEventListener('scroll', checkArrows);
        window.removeEventListener('resize', checkArrows);
        clearTimeout(timeoutId);
      };
    }
  }, [seasonalProducts, loadingSeasonal]);

  const handleScroll = (direction: 'left' | 'right') => {
    const container = scrollContainerRef.current;
    if (container) {
      const scrollAmount = container.clientWidth * 0.8;
      const newScrollPosition = direction === 'left'
        ? container.scrollLeft - scrollAmount
        : container.scrollLeft + scrollAmount;

      container.scrollTo({
        left: newScrollPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="animate-fadeIn">
      {/* Hero Section */}
      <section 
        className="relative h-[60vh] md:h-[calc(100vh-80px)] bg-cover bg-center flex items-center" 
        style={{ backgroundImage: 'url(https://picsum.photos/seed/hero-background/1920/1080)' }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative container mx-auto px-4 text-center text-white" data-aos="fade-up">
          <h1 className="font-serif-display text-5xl md:text-7xl font-bold">Arte en cada bocado</h1>
          <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto">Hecho a mano, con amor y los mejores ingredientes. Descubre el sabor de la verdadera pastelería artesanal.</p>
          <a href="#seasonal-products" className="mt-8 inline-block bg-white text-[var(--text-primary)] font-bold py-3 px-8 rounded-lg text-sm transition-transform hover:scale-105 active:scale-100 shadow-md">
            Ver nuestras creaciones
          </a>
        </div>
      </section>

      {/* Seasonal Products Section */}
      <section id="seasonal-products" className="py-12 md:py-16 overflow-hidden">
        <div className="container mx-auto px-4">
            <h2 className="font-serif-display text-3xl font-bold pb-4" data-aos="fade-right">Productos de temporada</h2>
            <div className="relative group" data-aos="fade-left">
                <div ref={scrollContainerRef} className="flex overflow-x-auto gap-4 md:gap-6 pt-6 pb-6 scrollbar-hide -mx-4 px-4 min-h-[380px]">
                  {loadingSeasonal ? (
                    Array.from({ length: 4 }).map((_, index) => (
                      <div key={index} className="w-64 md:w-72 shrink-0 animate-pulse">
                        <div className="aspect-square w-full bg-gray-200 rounded-2xl"></div>
                        <div className="h-4 bg-gray-200 rounded mt-3 w-3/4"></div>
                        <div className="h-4 bg-gray-200 rounded mt-2 w-1/2"></div>
                        <div className="h-10 bg-gray-200 rounded-full mt-3"></div>
                      </div>
                    ))
                  ) : seasonalProducts.length > 0 ? (
                    seasonalProducts.map(product => (
                      <div key={product.id} className="w-64 md:w-72 shrink-0">
                          <ProductCard product={product} />
                      </div>
                    ))
                  ) : (
                    <p className="text-[var(--text-secondary)]">No hay productos de temporada disponibles en este momento.</p>
                  )}
                </div>
                <button
                    onClick={() => handleScroll('left')}
                    aria-label="Desplazar a la izquierda"
                    className={`absolute top-1/2 -translate-y-1/2 -left-2 z-10 h-10 w-10 rounded-full bg-white/80 backdrop-blur-sm shadow-md items-center justify-center text-[var(--text-primary)] transition-all duration-300 hover:scale-110 active:scale-95 hidden md:flex ${showLeftArrow ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                >
                    <span className="material-symbols-outlined">chevron_left</span>
                </button>
                <button
                    onClick={() => handleScroll('right')}
                    aria-label="Desplazar a la derecha"
                    className={`absolute top-1/2 -translate-y-1/2 -right-2 z-10 h-10 w-10 rounded-full bg-white/80 backdrop-blur-sm shadow-md items-center justify-center text-[var(--text-primary)] transition-all duration-300 hover:scale-110 active:scale-95 hidden md:flex ${showRightArrow ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                >
                    <span className="material-symbols-outlined">chevron_right</span>
                </button>
            </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categories" className="container mx-auto px-4 py-6 md:py-8 bg-white/50 rounded-2xl my-8">
        <h2 className="font-serif-display text-3xl font-bold pb-4" data-aos="fade-right">Categorías</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {loadingCategories ? (
            Array.from({ length: 3 }).map((_, index) => (
              <div key={index} data-aos="fade-up" data-aos-delay={index * 100} className="w-full h-44 bg-gray-200 rounded-2xl animate-pulse"></div>
            ))
          ) : (
            categories.map((category, index) => (
              <div key={category.slug} data-aos="fade-up" data-aos-delay={index * 100}>
                  <CategoryCard category={category} />
              </div>
            ))
          )}
        </div>
      </section>
      
      {/* About Us Section */}
      <section id="nosotros" className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid md:grid-cols-2 gap-8 items-center">
            <div data-aos="fade-right">
                <h2 className="font-serif-display text-3xl font-bold mb-4">Nuestra Historia</h2>
                <p className="text-[var(--text-secondary)] mb-4">
                    En Canela, cada receta cuenta una historia de tradición y amor por la repostería. Nacimos de un sueño familiar: compartir la alegría a través de postres que evocan calidez y hogar. Utilizamos solo los ingredientes más frescos y de la más alta calidad para crear sabores que perduran en la memoria.
                </p>
                <Link to="/nosotros" className="mt-6 inline-block text-[var(--secondary-color)] font-bold transition-transform hover:scale-105 active:scale-100">
                    Conoce más sobre nosotros →
                </Link>
            </div>
            <div data-aos="fade-left" className="h-64 md:h-80 rounded-2xl overflow-hidden shadow-lg">
                <img src="https://picsum.photos/seed/bakery/600/400" alt="Interior de la pastelería Canela" loading="lazy" className="w-full h-full object-cover"/>
            </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-12 md:py-16 bg-[var(--accent-color)]/20">
        <div className="container mx-auto px-4">
            <h2 className="font-serif-display text-3xl font-bold pb-4 text-center" data-aos="fade-up">Lo que dicen nuestros clientes</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
                {TESTIMONIALS.map((testimonial, index) => (
                    <div key={index} data-aos="fade-up" data-aos-delay={index * 100}>
                        <TestimonialCard testimonial={testimonial} />
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="container mx-auto px-4 py-12 md:py-16" data-aos="zoom-in-up">
        <div className="p-8 rounded-2xl bg-[var(--secondary-color)] text-[var(--primary-color)] text-center shadow-lg">
          <h3 className="font-serif-display text-2xl font-bold">¿Listo para endulzar tu día?</h3>
          <p className="mt-2 text-sm text-[var(--primary-color)]/90 max-w-md mx-auto">Contáctanos para realizar tu pedido o visítanos. Estaremos encantados de atenderte y ayudarte a elegir el postre perfecto.</p>
           <Link to="/contacto" className="mt-6 inline-block bg-[var(--primary-color)] text-[var(--secondary-color)] font-bold py-3 px-6 rounded-lg text-sm transition-transform hover:scale-105 active:scale-100 shadow-md">
                Ir a Contacto
            </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;