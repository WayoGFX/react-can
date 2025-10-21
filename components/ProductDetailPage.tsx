import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { WHATSAPP_NUMBER, BUSINESS_NAME } from '../constants';
import { useCart } from '../context/CartContext';
import { Product, ProductPrice, Category } from '../types';
import { fetchProductBySlug, fetchProductsByCategory } from '../services/api';
import Breadcrumbs from './Breadcrumbs';

const ProductDetailPage: React.FC = () => {
  const { id: slug } = useParams<{ id: string }>();
  const { addToCart } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [category, setCategory] = useState<Category | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPrice, setSelectedPrice] = useState<ProductPrice | undefined>(undefined);
  const [quantity, setQuantity] = useState(1);
  const [isZooming, setIsZooming] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (slug) {
      const loadData = async () => {
        try {
          setLoading(true);
          setRelatedProducts([]); // Reset related products on new load
          const { product: fetchedProduct, category: fetchedCategory } = await fetchProductBySlug(slug);
          setProduct(fetchedProduct);
          setCategory(fetchedCategory);
          setSelectedPrice(fetchedProduct.prices?.[0]);

          if (fetchedCategory && fetchedCategory.slug) {
            const fetchedRelated = await fetchProductsByCategory(fetchedCategory.slug);
            setRelatedProducts(fetchedRelated.filter(p => p.id !== slug).slice(0, 4));
          }

        } catch (error) {
          console.error(`Failed to fetch product ${slug}`, error);
          setProduct(null);
        } finally {
          setLoading(false);
        }
      };
      loadData();
    }
  }, [slug]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.pageX - left) / width) * 100;
    const y = ((e.pageY - top) / height) * 100;
    setMousePosition({ x, y });
  };

  if (loading) {
    return (
      <div className="container mx-auto pt-6 animate-pulse">
        <div className="h-6 bg-gray-200 rounded w-1/4 mb-6 ml-4"></div>
        <div className="sm:grid sm:grid-cols-2 sm:gap-10 sm:py-6 sm:max-w-5xl sm:mx-auto sm:items-center">
            <div className="aspect-square w-full bg-gray-200 sm:rounded-3xl"></div>
            <div className="space-y-6 p-4 sm:p-0">
                <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                <div className="h-12 bg-gray-200 rounded w-3/4"></div>
                <div className="space-y-2">
                    <div className="h-4 bg-gray-200 rounded"></div>
                    <div className="h-4 bg-gray-200 rounded"></div>
                </div>
                <div className="h-16 bg-gray-200 rounded-xl w-full"></div>
                <div className="h-14 bg-gray-200 rounded-full w-full"></div>
            </div>
        </div>
      </div>
    );
  }

  if (!product || !category) {
    return <div className="text-center py-10 animate-fadeIn">
        <h2 className="text-2xl font-bold">Producto no encontrado</h2>
        <Link to="/" className="text-[var(--accent-color)] hover:underline mt-4 inline-block">Volver al inicio</Link>
    </div>;
  }
  
  const crumbs = [
    { label: 'Inicio', link: '/' },
    ...(category.slug ? [{ label: category.name, link: `/category/${category.slug}` }] : []),
    { label: product.name }
  ];

  const isCustomCake = product.category === 'personalizados';
  const hasPrices = product.prices && product.prices.length > 0;

  const handleAddToCart = () => {
    if (isCustomCake || !selectedPrice) return;
    addToCart(product, selectedPrice, quantity);
  };
  
  const generateWhatsAppMessage = (messageTemplate: string) => {
    const encodedMessage = encodeURIComponent(messageTemplate);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, '_blank');
  };

  return (
    <div className="container mx-auto pt-6 animate-fadeIn" data-aos="fade-in">
        <Breadcrumbs crumbs={crumbs} />
        <div className="sm:grid sm:grid-cols-2 sm:gap-10 sm:py-6 sm:max-w-5xl sm:mx-auto sm:items-center">
            <div className="relative sm:col-span-1 flex items-center justify-center">
                <div 
                  className="aspect-square w-full sm:rounded-3xl sm:overflow-hidden sm:shadow-2xl cursor-zoom-in"
                  onMouseMove={handleMouseMove}
                  onMouseEnter={() => setIsZooming(true)}
                  onMouseLeave={() => setIsZooming(false)}
                >
                    <img 
                      alt={product.name} 
                      className="size-full object-cover transition-transform duration-200 ease-out" 
                      src={product.image} 
                      loading="lazy" 
                      style={{
                          transform: isZooming ? 'scale(1.75)' : 'scale(1)',
                          transformOrigin: `${mousePosition.x}% ${mousePosition.y}%`
                      }}
                    />
                </div>
            </div>
            <div className="space-y-6 p-4 sm:p-0">
                <div>
                    {category.slug ? (
                         <Link to={`/category/${product.category}`} className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] capitalize hover:underline">{category.name}</Link>
                    ) : (
                         <span className="text-sm text-[var(--text-secondary)] capitalize">{category.name || 'Sin categoría'}</span>
                    )}
                    <h1 className="text-4xl sm:text-5xl font-bold tracking-tight font-serif-display">{product.name}</h1>
                    <p className="mt-4 text-base sm:text-lg text-[var(--text-secondary)]">{product.description}</p>
                </div>
                
                {hasPrices && !isCustomCake && (
                    <>
                        {product.prices.length > 1 && (
                             <div>
                                <h3 className="text-xl font-bold leading-6">Tamaño</h3>
                                <fieldset className="mt-2">
                                    <legend className="sr-only">Elegir tamaño</legend>
                                    <div className="flex flex-wrap gap-3">
                                        {product.prices.map(priceOption => (
                                            <label key={priceOption.size} className={`relative flex cursor-pointer items-center justify-center rounded-xl border-2 p-3 text-center font-medium transition-all duration-200 focus:outline-none active:scale-95 ${selectedPrice?.size === priceOption.size ? 'border-[var(--secondary-color)] bg-[var(--secondary-color)]/10' : 'border-gray-200 hover:border-gray-300'}`}>
                                                <input
                                                    type="radio"
                                                    name="size-choice"
                                                    value={priceOption.size}
                                                    checked={selectedPrice?.size === priceOption.size}
                                                    onChange={() => setSelectedPrice(priceOption)}
                                                    className="sr-only"
                                                    aria-describedby={`${priceOption.size}-description`}
                                                />
                                                <div className="flex flex-col">
                                                    <span className="text-md font-semibold">{priceOption.size}</span>
                                                    {priceOption.description && (
                                                        <span id={`${priceOption.size}-description`} className="mt-1 block text-xs text-[var(--text-secondary)]">({priceOption.description})</span>
                                                    )}
                                                </div>
                                            </label>
                                        ))}
                                    </div>
                                </fieldset>
                            </div>
                        )}
                        <div className="flex items-center justify-between">
                            <p className="text-3xl font-bold text-[var(--secondary-color)]">${selectedPrice?.price.toFixed(2)}</p>
                            <div className="flex items-center gap-2 rounded-full p-1 bg-gray-100">
                                <button onClick={() => setQuantity(q => Math.max(1, q-1))} aria-label="Reducir cantidad" className="flex items-center justify-center h-8 w-8 rounded-full bg-white text-[var(--text-primary)] shadow-sm transition-all duration-200 hover:bg-gray-200 active:scale-90 text-xl font-bold">-</button>
                                <span className="font-bold text-lg w-8 text-center">{quantity}</span>
                                <button onClick={() => setQuantity(q => q+1)} aria-label="Aumentar cantidad" className="flex items-center justify-center h-8 w-8 rounded-full bg-white text-[var(--text-primary)] shadow-sm transition-all duration-200 hover:bg-gray-200 active:scale-90 text-xl font-bold">+</button>
                            </div>
                        </div>
                    </>
                )}
                
                <div className="mt-6">
                  {isCustomCake ? (
                     <div className='space-y-3'>
                        <p className="text-center text-sm text-[var(--text-secondary)]">Este es un pastel de ejemplo. Puedes cotizar uno similar o crear el tuyo desde cero.</p>
                        <button onClick={() => generateWhatsAppMessage(`¡Hola ${BUSINESS_NAME}! Me gustaría cotizar un pastel como el de "${product.name}".\n\n¡Quedo a la espera de más información, muchas gracias!`)} className="bg-[#25D366] text-white flex w-full items-center justify-center gap-2 rounded-full py-4 px-5 text-base font-bold shadow-lg transition-transform hover:scale-[1.02] active:scale-100">
                            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 2.001c-5.503 0-9.972 4.47-9.972 9.971 0 1.761.46 3.486 1.34 4.978l-1.39 5.093 5.215-1.373c1.472.82 3.12 1.258 4.807 1.258h.001c5.502 0 9.971-4.47 9.971-9.971s-4.469-9.97-9.971-9.97zm0 17.94c-1.574 0-3.11-.472-4.43-1.365l-.316-.187-3.268.861.87-3.197-.206-.328c-.985-1.564-1.503-3.411-1.503-5.328 0-4.596 3.737-8.332 8.332-8.332 4.594 0 8.33 3.736 8.33 8.332s-3.736 8.332-8.33 8.332zm3.32-5.463c-.183-.3-.642-.48-1.353-.807-.71-.326-4.2-2.053-4.858-2.288-.658-.234-1.135-.125-1.135.597 0 .346.402.597.55.777.149.179.317.402.485.617.168.215.337.234.622.062.285-.172.932-.341 1.777-1.09.845-.75 1.408-1.51 1.576-1.761.168-.25.168-.465.077-.617-.091-.151-.234-.366-.485-.617s-.418-.47-.622-.705c-.204-.234-.234-.191-.403-.465s-.34-.597-.465-.847c-.125-.25-.25-.213-.34-.213h-.452c-.172 0-.465.062-.71.303-.246.242-.932.912-.932 2.228 0 1.316.95 2.57 1.08 2.75.129.179 1.8 2.768 4.31 3.841 2.512 1.072 2.512.715 2.797.668.285-.047.933-.38 1.062-.75.129-.37.129-.687.091-.75s-.148-.094-.337-.187z"/></svg>
                            <span>Cotizar este diseño</span>
                        </button>
                         <Link to="/personalizar" className="border-2 border-[var(--secondary-color)] text-[var(--secondary-color)] flex w-full items-center justify-center gap-2 rounded-full py-4 px-5 text-base font-bold shadow-lg transition-transform hover:scale-[1.02] active:scale-100">
                            <span className="material-symbols-outlined">edit_cake</span>
                            <span>Crear mi propio pastel</span>
                        </Link>
                     </div>
                  ) : hasPrices ? (
                    <button onClick={handleAddToCart} className="bg-[var(--secondary-color)] text-white flex w-full items-center justify-center gap-2 rounded-full py-4 px-5 text-base font-bold shadow-lg transition-transform hover:scale-[1.02] active:scale-100">
                        <span className="material-symbols-outlined">add_shopping_cart</span>
                        <span>Añadir al carrito</span>
                    </button>
                  ) : (
                    <div className="text-center p-4 rounded-xl bg-gray-100 border border-gray-200 space-y-3">
                         <p className="font-semibold text-md text-[var(--text-primary)]">Producto para cotización</p>
                         <p className="text-sm text-[var(--text-secondary)]">Este producto no está disponible para compra directa. Contáctanos para más información.</p>
                         <button onClick={() => generateWhatsAppMessage(`¡Hola ${BUSINESS_NAME}! Quisiera más información sobre el producto "${product.name}".`)} className="bg-[#25D366] text-white flex w-full items-center justify-center gap-2 rounded-full py-3 px-4 text-sm font-bold shadow-lg transition-transform hover:scale-[1.02] active:scale-100">
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 2.001c-5.503 0-9.972 4.47-9.972 9.971 0 1.761.46 3.486 1.34 4.978l-1.39 5.093 5.215-1.373c1.472.82 3.12 1.258 4.807 1.258h.001c5.502 0 9.971-4.47 9.971-9.971s-4.469-9.97-9.971-9.97zm0 17.94c-1.574 0-3.11-.472-4.43-1.365l-.316-.187-3.268.861.87-3.197-.206-.328c-.985-1.564-1.503-3.411-1.503-5.328 0-4.596 3.737-8.332 8.332-8.332 4.594 0 8.33 3.736 8.33 8.332s-3.736 8.332-8.33 8.332zm3.32-5.463c-.183-.3-.642-.48-1.353-.807-.71-.326-4.2-2.053-4.858-2.288-.658-.234-1.135-.125-1.135.597 0 .346.402.597.55.777.149.179.317.402.485.617.168.215.337.234.622.062.285-.172.932-.341 1.777-1.09.845-.75 1.408-1.51 1.576-1.761.168-.25.168-.465.077-.617-.091-.151-.234-.366-.485-.617s-.418-.47-.622-.705c-.204-.234-.234-.191-.403-.465s-.34-.597-.465-.847c-.125-.25-.25-.213-.34-.213h-.452c-.172 0-.465.062-.71.303-.246.242-.932.912-.932 2.228 0 1.316.95 2.57 1.08 2.75.129.179 1.8 2.768 4.31 3.841 2.512 1.072 2.512.715 2.797.668.285-.047.933-.38 1.062-.75.129-.37.129-.687.091-.75s-.148-.094-.337-.187z"/></svg>
                            <span>Consultar</span>
                         </button>
                    </div>
                  )}
                </div>
            </div>
        </div>
        
        {relatedProducts.length > 0 && (
            <section className="px-4 py-8 mt-8 border-t border-gray-200">
                <h2 className="text-3xl font-bold text-center mb-6 font-serif-display" data-aos="fade-up">También te podría gustar</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {relatedProducts.map((related, index) => (
                        <Link to={`/product/${related.id}`} key={related.id} className="group transition-all duration-300 hover:-translate-y-1" data-aos="fade-up" data-aos-delay={index * 100}>
                             <div className="w-full aspect-square rounded-2xl bg-cover bg-center shadow-md overflow-hidden transition-shadow duration-300 group-hover:shadow-xl">
                                <img src={related.image} alt={related.name} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                             </div>
                             <h3 className="font-bold mt-2">{related.name}</h3>
                             <p className="text-sm font-bold text-[var(--secondary-color)]">
                                {related.category === 'personalizados' 
                                    ? 'Personalizable' 
                                    : (related.prices?.[0] 
                                        ? `$${related.prices[0].price.toFixed(2)}${related.prices.length > 1 ? ' (desde)' : ''}`
                                        : 'Consultar precio')
                                }
                            </p>
                        </Link>
                    ))}
                </div>
            </section>
        )}
    </div>
  );
};

export default ProductDetailPage;