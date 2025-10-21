import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Product as ProductType } from '../types';
import { useCart } from '../context/CartContext';

const ProductCard: React.FC<{ product: ProductType }> = ({ product }) => {
    const { addToCart } = useCart();
    const navigate = useNavigate();
    
    const firstPrice = product.prices?.[0];
    const hasOptions = product.prices.length > 1;

    const handleActionClick = (e: React.MouseEvent) => {
        e.preventDefault();
        if (hasOptions || product.category === 'personalizados') {
            navigate(`/product/${product.id}`);
        } else if (firstPrice) {
            addToCart(product, firstPrice, 1);
        }
        // Si no hay `firstPrice`, el botón estará deshabilitado o redirigirá, así que no se necesita un `else`.
    };
    
    const isCustomCake = product.category === 'personalizados';
    // Si no hay precio y no es personalizable, el botón debería llevar a detalles.
    const noPriceAndNotCustom = !firstPrice && !isCustomCake;
    const buttonText = isCustomCake ? 'Ver Detalles' : (hasOptions || noPriceAndNotCustom ? 'Ver Opciones' : 'Añadir');
    const buttonIcon = isCustomCake || noPriceAndNotCustom ? 'palette' : (hasOptions ? 'arrow_forward' : 'add_shopping_cart');

    return (
        <div className="flex flex-col group h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-xl rounded-2xl bg-[var(--card-bg)]">
            <Link to={`/product/${product.id}`} className="block">
                <div className="relative overflow-hidden rounded-2xl shadow-lg">
                    <img src={product.image} alt={product.name} loading="lazy" className="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-110"/>
                </div>
            </Link>
            <div className="flex-grow flex flex-col p-3">
                <div className="flex-grow">
                  <h3 className="font-bold text-md mt-1">{product.name}</h3>
                  <p className="text-sm text-[var(--secondary-color)] font-bold min-h-[20px]">
                    {isCustomCake 
                        ? 'Personalizable' 
                        : firstPrice 
                            ? `${firstPrice.price.toFixed(2)}${hasOptions ? ' (desde)' : ''}`
                            : 'No disponible'
                    }
                  </p>
                </div>
                <button 
                    onClick={handleActionClick} 
                    className="mt-3 w-full flex items-center justify-center gap-2 rounded-full py-2 px-3 text-sm font-bold shadow-md transition-all duration-300 ease-in-out border-2 border-[var(--secondary-color)] text-[var(--secondary-color)] hover:bg-[var(--secondary-color)] hover:text-white active:scale-95"
                >
                    <span className="material-symbols-outlined text-lg">
                        {buttonIcon}
                    </span>
                    <span>{buttonText}</span>
                </button>
            </div>
        </div>
    );
};

export default ProductCard;