import React from 'react';
import { useCart } from '../context/CartContext';
import { BUSINESS_NAME, WHATSAPP_NUMBER } from '../constants';

const Cart: React.FC = () => {
    const { isCartOpen, toggleCart, cartItems, updateQuantity, totalPrice, removeFromCart, clearCart } = useCart();

    const generateWhatsAppMessage = () => {
        let message = `¡Hola ${BUSINESS_NAME}! Me gustaría hacer un pedido:\n\n`;
        cartItems.forEach(item => {
            message += `- ${item.quantity} x ${item.name} (${item.selectedPrice.size})\n`;
        });
        message += `\n*Total: $${totalPrice.toFixed(2)}*\n\n¡Muchas gracias!`;

        const encodedMessage = encodeURIComponent(message);
        window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, '_blank');
    };

    return (
        <>
            <div className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 ${isCartOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={toggleCart}></div>
            <div className={`fixed top-0 right-0 z-50 h-full w-full max-w-md bg-[var(--primary-color)] shadow-2xl transform transition-transform duration-300 ease-in-out ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <div className="flex flex-col h-full">
                    <header className="flex items-center justify-between p-4 border-b border-gray-200 shrink-0">
                        <div className="flex items-baseline gap-3">
                            <h3 className="font-serif-display text-2xl font-bold">Tu Carrito</h3>
                            {cartItems.length > 0 && (
                                <button onClick={clearCart} className="text-sm font-medium text-[var(--text-secondary)] hover:text-red-500 hover:underline transition-colors">
                                    Vaciar
                                </button>
                            )}
                        </div>
                        <button onClick={toggleCart} className="p-2 rounded-full hover:bg-gray-100 transition-colors">
                            <span className="material-symbols-outlined">close</span>
                        </button>
                    </header>
                    <div className="flex-grow p-4 overflow-y-auto">
                        {cartItems.length === 0 ? (
                            <div className="flex flex-col items-center justify-center h-full text-center text-[var(--text-secondary)]">
                                <span className="material-symbols-outlined text-6xl mb-4">shopping_cart_off</span>
                                <p className="font-bold">Tu carrito está vacío</p>
                                <p className="text-sm">Añade algunos productos para empezar.</p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {cartItems.map(item => (
                                    <div key={item.id} className="flex items-center gap-4">
                                        <div className="w-20 h-20 rounded-xl bg-cover bg-center shrink-0" style={{ backgroundImage: `url('${item.image}')` }}></div>
                                        <div className="flex-grow">
                                            <p className="font-bold">{item.name}</p>
                                            <p className="text-sm text-[var(--text-secondary)]">{item.selectedPrice.size}</p>
                                            <p className="font-bold text-[var(--secondary-color)] mt-1">${(item.selectedPrice.price * item.quantity).toFixed(2)}</p>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="flex items-center justify-center h-7 w-7 rounded-full bg-gray-200 text-[var(--text-primary)] transition-colors hover:bg-gray-300">-</button>
                                            <span className="font-bold text-md w-6 text-center">{item.quantity}</span>
                                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="flex items-center justify-center h-7 w-7 rounded-full bg-gray-200 text-[var(--text-primary)] transition-colors hover:bg-gray-300">+</button>
                                        </div>
                                        <button onClick={() => removeFromCart(item.id)} aria-label={`Eliminar ${item.name}`} className="p-2 text-[var(--text-secondary)] hover:text-red-500 rounded-full transition-colors">
                                            <span className="material-symbols-outlined">delete</span>
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                    {cartItems.length > 0 && (
                        <footer className="p-4 border-t border-gray-200 bg-[var(--primary-color)] shrink-0">
                             <p className="text-xs text-center text-[var(--text-secondary)] mb-4">
                                Nota: El precio de envío puede variar dependiendo de tu ubicación.
                             </p>
                             <div className="flex justify-between items-center mb-4">
                                <span className="text-lg font-bold">Total</span>
                                <span className="text-xl font-bold text-[var(--secondary-color)]">${totalPrice.toFixed(2)}</span>
                            </div>
                            <button onClick={generateWhatsAppMessage} className="bg-[#25D366] text-white flex w-full items-center justify-center gap-2 rounded-full py-3 px-5 text-base font-bold shadow-lg transition-transform hover:scale-105 active:scale-100">
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 2.001c-5.503 0-9.972 4.47-9.972 9.971 0 1.761.46 3.486 1.34 4.978l-1.39 5.093 5.215-1.373c1.472.82 3.12 1.258 4.807 1.258h.001c5.502 0 9.971-4.47 9.971-9.971s-4.469-9.97-9.971-9.97zm0 17.94c-1.574 0-3.11-.472-4.43-1.365l-.316-.187-3.268.861.87-3.197-.206-.328c-.985-1.564-1.503-3.411-1.503-5.328 0-4.596 3.737-8.332 8.332-8.332 4.594 0 8.33 3.736 8.33 8.332s-3.736 8.332-8.33 8.332zm3.32-5.463c-.183-.3-.642-.48-1.353-.807-.71-.326-4.2-2.053-4.858-2.288-.658-.234-1.135-.125-1.135.597 0 .346.402.597.55.777.149.179.317.402.485.617.168.215.337.234.622.062.285-.172.932-.341 1.777-1.09.845-.75 1.408-1.51 1.576-1.761.168-.25.168-.465.077-.617-.091-.151-.234-.366-.485-.617s-.418-.47-.622-.705c-.204-.234-.234-.191-.403-.465s-.34-.597-.465-.847c-.125-.25-.25-.213-.34-.213h-.452c-.172 0-.465.062-.71.303-.246.242-.932.912-.932 2.228 0 1.316.95 2.57 1.08 2.75.129.179 1.8 2.768 4.31 3.841 2.512 1.072 2.512.715 2.797.668.285-.047.933-.38 1.062-.75.129-.37.129-.687.091-.75s-.148-.094-.337-.187z"/></svg>
                                <span>Finalizar por WhatsApp</span>
                            </button>
                        </footer>
                    )}
                </div>
            </div>
        </>
    );
};

export default Cart;