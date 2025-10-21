import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { fetchProductsByCategory } from '../services/api';
import { Product } from '../types';
import ProductCard from './ProductCard'; 
import CategoryCard from './CategoryCard';
import Breadcrumbs from './Breadcrumbs';

const CategoryPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { categories, loading: loadingCategories } = useData();
  const [products, setProducts] = useState<Product[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(true);

  const category = categories.find(c => c.slug === slug);
  const otherCategories = categories.filter(c => c.slug !== slug);
  const isCustomCategory = slug === 'personalizados';

  useEffect(() => {
    if (slug) {
      const loadProducts = async () => {
        try {
          setLoadingProducts(true);
          const fetchedProducts = await fetchProductsByCategory(slug);
          setProducts(fetchedProducts);
        } catch (error) {
          console.error(`Failed to fetch products for category ${slug}`, error);
        } finally {
          setLoadingProducts(false);
        }
      };
      loadProducts();
    }
  }, [slug]);

  if (!category && !loadingCategories) {
    return (
      <div className="text-center py-10 animate-fadeIn">
        <h2 className="text-2xl font-bold">Categoría no encontrada</h2>
        <Link to="/" className="text-[var(--accent-color)] hover:underline mt-4 inline-block">
          Volver al inicio
        </Link>
      </div>
    );
  }

  const crumbs = [
    { label: 'Inicio', link: '/' },
    { label: category?.name || '...' }
  ];

  if (loadingCategories) {
    return (
        <div className="container mx-auto px-4 py-8 animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/3 mb-10"></div>
            <div className="h-64 bg-gray-200 rounded-2xl mb-8"></div>
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {Array.from({ length: 4 }).map((_, index) => (
                    <div key={index} className="w-full">
                        <div className="aspect-square w-full bg-gray-200 rounded-2xl"></div>
                        <div className="h-4 bg-gray-200 rounded mt-3 w-3/4"></div>
                        <div className="h-4 bg-gray-200 rounded mt-2 w-1/2"></div>
                    </div>
                ))}
            </div>
        </div>
    );
  }

  return (
    <div className="animate-fadeIn">
      <Breadcrumbs crumbs={crumbs} />
      {/* Hero Banner Section */}
      <section 
        className="relative h-64 bg-cover bg-center flex items-center justify-center text-center text-white" 
        style={{ backgroundImage: `url(${category.image})` }}
        data-aos="fade-in"
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 p-4">
          <h1 className="font-serif-display text-4xl md:text-5xl font-bold">{category.name}</h1>
          <p className="mt-2 text-lg max-w-2xl mx-auto">{category.description}</p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        {isCustomCategory && (
            <div className="mb-8 p-6 rounded-2xl bg-[var(--accent-color)]/20 text-center" data-aos="fade-up">
                <h3 className="font-serif-display text-2xl font-bold text-[var(--text-primary)]">¿Tienes una idea en mente?</h3>
                <p className="mt-2 text-[var(--text-secondary)] max-w-lg mx-auto">
                    Estos son algunos ejemplos de lo que podemos crear, pero el límite es tu imaginación. ¡Diseña tu propio pastel desde cero!
                </p>
                <Link to="/personalizar" className="mt-4 inline-flex items-center justify-center gap-2 rounded-full py-3 px-6 text-sm font-bold shadow-md transition-all duration-300 ease-in-out bg-[var(--secondary-color)] text-white hover:scale-105 active:scale-100">
                    <span className="material-symbols-outlined">edit_cake</span>
                    <span>Crear mi pastel personalizado</span>
                </Link>
            </div>
        )}

        {loadingProducts ? (
             <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 animate-pulse">
                {Array.from({ length: 4 }).map((_, index) => (
                    <div key={index} className="w-full">
                        <div className="aspect-square w-full bg-gray-200 rounded-2xl"></div>
                        <div className="h-4 bg-gray-200 rounded mt-3 w-3/4"></div>
                        <div className="h-4 bg-gray-200 rounded mt-2 w-1/2"></div>
                        <div className="h-10 bg-gray-200 rounded-full mt-3"></div>
                    </div>
                ))}
            </div>
        ) : products.length > 0 ? (
          <>
            {/* Product Count */}
            <div className="mb-6" data-aos="fade-up">
              <p className="text-sm text-[var(--text-secondary)]">
                {isCustomCategory ? 'Algunos de nuestros diseños para inspirarte:' : `Mostrando ${products.length} ${products.length === 1 ? 'producto' : 'productos'}.`}
              </p>
            </div>
            {/* Products Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {products.map((product, index) => (
                <div key={product.id} data-aos="fade-up" data-aos-delay={index * 50}>
                    <ProductCard product={product} />
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-10" data-aos="fade-up" data-aos-delay="100">
            <span className="material-symbols-outlined text-6xl text-[var(--text-secondary)] mb-4">cake</span>
            <h3 className="text-2xl font-bold text-[var(--text-primary)]">¡Próximamente más delicias!</h3>
            <p className="text-lg text-[var(--text-secondary)] mt-2 mb-8">Aún estamos horneando nuevas creaciones para esta categoría.</p>
            <div className="border-t pt-8">
                 <h4 className="text-xl font-bold text-[var(--text-primary)] mb-4">Mientras tanto, explora otras categorías:</h4>
                 <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                    {otherCategories.map((cat, index) => (
                        <div key={cat.slug} data-aos="fade-up" data-aos-delay={index * 100}>
                            <CategoryCard category={cat} />
                        </div>
                    ))}
                 </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryPage;
