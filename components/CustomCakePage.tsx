import React, { useState, useMemo } from 'react';
import { CUSTOM_CAKE_OPTIONS, WHATSAPP_NUMBER, BUSINESS_NAME } from '../constants';
import { CustomCakeSelection } from '../types';
import Breadcrumbs from './Breadcrumbs';

const CustomCakePage: React.FC = () => {
    // Initialize selections with the first option of each category
    const initialSelections = useMemo(() => {
        return CUSTOM_CAKE_OPTIONS.reduce((acc, section) => {
            acc[section.id] = section.options[0]?.id || null;
            return acc;
        }, {} as CustomCakeSelection);
    }, []);

    const [selections, setSelections] = useState<CustomCakeSelection>(initialSelections);

    const handleSelect = (sectionId: string, optionId: string) => {
        setSelections(prev => ({
            ...prev,
            [sectionId]: optionId,
        }));
    };

    const generateWhatsAppMessage = () => {
        let message = `¡Hola ${BUSINESS_NAME}! Me gustaría cotizar un pastel personalizado con las siguientes características:\n\n`;
        
        CUSTOM_CAKE_OPTIONS.forEach(section => {
            const selectedOptionId = selections[section.id];
            const selectedOption = section.options.find(opt => opt.id === selectedOptionId);
            if (selectedOption) {
                message += `*${section.name}:* ${selectedOption.name}\n`;
            }
        });

        message += `\n¡Quedo a la espera de la cotización, muchas gracias!`;

        const encodedMessage = encodeURIComponent(message);
        window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, '_blank');
    };

    const crumbs = [
      { label: 'Inicio', link: '/' },
      { label: 'Crea tu Pastel Personalizado' }
    ];

    return (
        <div className="container mx-auto px-4 py-6 relative animate-fadeIn" data-aos="fade-in">
             <Breadcrumbs crumbs={crumbs} />
            <div className="mb-6 lg:mb-10 text-center pt-8">
                <h2 className="font-serif-display text-4xl font-bold text-[var(--text-primary)] mb-2">Crea tu Pastel Personalizado</h2>
                <p className="text-[var(--text-secondary)] max-w-2xl mx-auto">Elige cada detalle para diseñar el pastel de tus sueños. ¡Nosotros lo hacemos realidad!</p>
            </div>

            <div className="flex flex-col md:flex-row md:items-start gap-8 lg:gap-12">
                {/* Options */}
                <div className="order-2 md:order-1 w-full md:w-3/5 space-y-8">
                    {CUSTOM_CAKE_OPTIONS.map((section, index) => (
                        <div key={section.id} data-aos="fade-right" data-aos-delay={index * 100}>
                            <h3 className="text-xl font-bold font-serif-display border-b-2 border-[var(--accent-color)] pb-2 mb-4">{index + 1}. {section.name}</h3>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                {section.options.map(option => (
                                    <button 
                                        key={option.id}
                                        onClick={() => handleSelect(section.id, option.id)}
                                        className={`p-3 text-center rounded-xl border-2 transition-all duration-200 active:scale-95 ${selections[section.id] === option.id ? 'border-[var(--secondary-color)] bg-[var(--secondary-color)]/10 shadow-md' : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'}`}
                                    >
                                        <p className="font-semibold text-sm">{option.name}</p>
                                    </button>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Visualizer and Summary */}
                <div className="order-1 md:order-2 w-full md:w-2/5 md:sticky md:top-24 h-fit z-10 mb-8 md:mb-0">
                     <div className="relative aspect-square w-full rounded-2xl bg-gray-100 overflow-hidden shadow-lg border-4 border-white">
                        <div className="absolute inset-0 flex items-center justify-center">
                            <p className="text-center text-xs text-gray-400 p-4">Las imágenes son representativas para mostrar la funcionalidad de capas.</p>
                        </div>
                         {CUSTOM_CAKE_OPTIONS.map((section, index) => {
                            const selectedOptionId = selections[section.id];
                            const selectedOption = section.options.find(opt => opt.id === selectedOptionId);
                            if (selectedOption && section.id !== 'size') { // Don't render size image
                                return <img key={section.id} src={selectedOption.image} alt={selectedOption.name} className="absolute inset-0 w-full h-full object-contain transition-opacity duration-300" style={{ zIndex: index }} />;
                            }
                            return null;
                         })}
                     </div>
                     <div className="mt-6 p-4 rounded-2xl bg-white shadow-lg border border-gray-100">
                         <h3 className="font-bold text-lg font-serif-display mb-3">Tu Selección:</h3>
                         <ul className="space-y-1 text-sm text-[var(--text-secondary)]">
                            {CUSTOM_CAKE_OPTIONS.map(section => {
                                const selectedOption = section.options.find(opt => opt.id === selections[section.id]);
                                return (
                                    <li key={section.id} className="flex justify-between">
                                        <span className="font-medium text-[var(--text-primary)]">{section.name}:</span>
                                        <span>{selectedOption?.name || 'No seleccionado'}</span>
                                    </li>
                                );
                            })}
                         </ul>
                         <div className="mt-4 text-xs text-[var(--text-secondary)] space-y-2 bg-gray-50 p-3 rounded-lg">
                             <p><span className="font-bold">Nota 1:</span> Si tienes una imagen de referencia, puedes adjuntarla al enviar tu pedido por WhatsApp.</p>
                             <p><span className="font-bold">Nota 2:</span> Los precios pueden variar dependiendo de la complejidad y disponibilidad de ingredientes.</p>
                         </div>
                         <button onClick={generateWhatsAppMessage} className="mt-4 bg-[#25D366] text-white flex w-full items-center justify-center gap-2 rounded-full py-3 px-5 text-base font-bold shadow-lg transition-transform hover:scale-105 active:scale-100">
                            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 2.001c-5.503 0-9.972 4.47-9.972 9.971 0 1.761.46 3.486 1.34 4.978l-1.39 5.093 5.215-1.373c1.472.82 3.12 1.258 4.807 1.258h.001c5.502 0 9.971-4.47 9.971-9.971s-4.469-9.97-9.971-9.97zm0 17.94c-1.574 0-3.11-.472-4.43-1.365l-.316-.187-3.268.861.87-3.197-.206-.328c-.985-1.564-1.503-3.411-1.503-5.328 0-4.596 3.737-8.332 8.332-8.332 4.594 0 8.33 3.736 8.33 8.332s-3.736 8.332-8.33 8.332zm3.32-5.463c-.183-.3-.642-.48-1.353-.807-.71-.326-4.2-2.053-4.858-2.288-.658-.234-1.135-.125-1.135.597 0 .346.402.597.55.777.149.179.317.402.485.617.168.215.337.234.622.062.285-.172.932-.341 1.777-1.09.845-.75 1.408-1.51 1.576-1.761.168-.25.168-.465.077-.617-.091-.151-.234-.366-.485-.617s-.418-.47-.622-.705c-.204-.234-.234-.191-.403-.465s-.34-.597-.465-.847c-.125-.25-.25-.213-.34-.213h-.452c-.172 0-.465.062-.71.303-.246.242-.932.912-.932 2.228 0 1.316.95 2.57 1.08 2.75.129.179 1.8 2.768 4.31 3.841 2.512 1.072 2.512.715 2.797.668.285-.047.933-.38 1.062-.75.129-.37.129-.687.091-.75s-.148-.094-.337-.187z"/></svg>
                            <span>Cotizar por WhatsApp</span>
                        </button>
                     </div>
                </div>
            </div>
        </div>
    );
};

export default CustomCakePage;