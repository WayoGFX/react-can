import React from 'react';
import { WHATSAPP_NUMBER, BUSINESS_NAME } from '../constants';
import Breadcrumbs from './Breadcrumbs';

const ContactPage: React.FC = () => {

    const generateWhatsAppMessage = () => {
        const message = `¡Hola ${BUSINESS_NAME}! Me gustaría cotizar un pedido especial para un evento.`;
        const encodedMessage = encodeURIComponent(message);
        window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, '_blank');
    };

    const crumbs = [
        { label: 'Inicio', link: '/' },
        { label: 'Contacto' }
    ];

    return (
        <div className="animate-fadeIn bg-white/50">
            <div className="container mx-auto px-4 py-6 md:py-12">
                <Breadcrumbs crumbs={crumbs} />
                <div className="text-center max-w-3xl mx-auto" data-aos="fade-up">
                    <h2 className="font-serif-display text-4xl md:text-5xl font-bold">Endulza tu día, estamos aquí para ti</h2>
                    <p className="mt-4 text-lg text-[var(--text-secondary)]">Si tienes alguna pregunta, deseas hacer un pedido especial o simplemente quieres saludarnos, no dudes en contactarnos. ¡Nos encanta saber de nuestros clientes!</p>
                </div>

                <div className="mt-12 grid grid-cols-1 md:grid-cols-5 gap-10 md:gap-16">
                    {/* Columna de Información */}
                    <div className="md:col-span-2 space-y-8" data-aos="fade-right">
                        <div>
                            <h3 className="font-serif-display text-2xl font-bold mb-4">Visítanos</h3>
                            <div className="aspect-video w-full rounded-2xl overflow-hidden shadow-lg border-4 border-white">
                                <iframe 
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3762.593339943482!2d-99.1686338855955!3d19.43260774542155!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1f8d39f7a55c5%3A0x8a7a9a8a7a9a8a7a!2sEl%20%C3%81ngel%20de%20la%20Independencia!5e0!3m2!1ses-419!2smx!4v1628797919871!5m2!1ses-419!2smx" 
                                    width="100%" 
                                    height="100%" 
                                    style={{ border: 0 }} 
                                    allowFullScreen={false}
                                    loading="lazy"
                                    title="Ubicación de Pastelería Canela"
                                ></iframe>
                            </div>
                            <div className="mt-4 space-y-3 text-[var(--text-secondary)]">
                                <div className="flex items-start gap-3">
                                    <span className="material-symbols-outlined text-[var(--secondary-color)] mt-1">location_on</span>
                                    <p>Av. Siempreviva 742, Springfield</p>
                                </div>
                                 <div className="flex items-start gap-3">
                                    <span className="material-symbols-outlined text-[var(--secondary-color)] mt-1">phone</span>
                                    <a href="tel:+521234567890" className="hover:text-[var(--text-primary)] transition-colors">(123) 456-7890</a>
                                </div>
                                <div className="flex items-start gap-3">
                                    <span className="material-symbols-outlined text-[var(--secondary-color)] mt-1">mail</span>
                                    <a href="mailto:hola@canela.com" className="hover:text-[var(--text-primary)] transition-colors">hola@canela.com</a>
                                </div>
                            </div>
                        </div>
                         <div>
                            <h3 className="font-serif-display text-2xl font-bold mb-4">Horarios de Atención</h3>
                             <ul className="space-y-2 text-[var(--text-secondary)]">
                                <li className="flex justify-between"><span>Lunes a Sábado:</span> <span className="font-medium text-[var(--text-primary)]">9am - 8pm</span></li>
                                <li className="flex justify-between"><span>Domingo:</span> <span className="font-medium text-[var(--text-primary)]">Cerrado</span></li>
                            </ul>
                        </div>
                        <div>
                             <h3 className="font-serif-display text-2xl font-bold mb-4">Síguenos</h3>
                             <div className="flex gap-5">
                                <a href="#" aria-label="Instagram" className="text-[var(--secondary-color)] hover:text-[var(--text-primary)] transition-colors">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                                </a>
                                <a href="#" aria-label="Facebook" className="text-[var(--secondary-color)] hover:text-[var(--text-primary)] transition-colors">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Columna de Pedidos Especiales */}
                    <div className="md:col-span-3" data-aos="fade-left">
                        <div className="bg-white p-8 rounded-2xl shadow-lg h-full flex flex-col">
                            <h3 className="font-serif-display text-3xl font-bold mb-4">Pedidos Especiales y Eventos</h3>
                            
                            <div className="aspect-video w-full rounded-2xl overflow-hidden shadow-lg mb-6">
                                <img src="https://picsum.photos/seed/eventcake/800/600" alt="Pastel para eventos especiales" className="w-full h-full object-cover" loading="lazy" />
                            </div>
                            
                            <div className="space-y-4 text-[var(--text-secondary)] flex-grow">
                                <p>
                                    ¿Planeando una boda, cumpleaños, o cualquier celebración? En Canela, nos especializamos en crear el postre perfecto que hará de tu evento un momento inolvidable.
                                </p>
                                <p>
                                    Contáctanos para platicar sobre tu idea. Nos encantará asesorarte y diseñar contigo un pastel o una mesa de postres que sorprenda a todos tus invitados.
                                </p>
                            </div>
                            
                            <button onClick={generateWhatsAppMessage} className="mt-6 bg-[#25D366] text-white flex w-full items-center justify-center gap-2 rounded-full py-3 px-5 text-base font-bold shadow-lg transition-transform hover:scale-105 active:scale-100">
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 2.001c-5.503 0-9.972 4.47-9.972 9.971 0 1.761.46 3.486 1.34 4.978l-1.39 5.093 5.215-1.373c1.472.82 3.12 1.258 4.807 1.258h.001c5.502 0 9.971-4.47 9.971-9.971s-4.469-9.97-9.971-9.97zm0 17.94c-1.574 0-3.11-.472-4.43-1.365l-.316-.187-3.268.861.87-3.197-.206-.328c-.985-1.564-1.503-3.411-1.503-5.328 0-4.596 3.737-8.332 8.332-8.332 4.594 0 8.33 3.736 8.33 8.332s-3.736 8.332-8.33 8.332zm3.32-5.463c-.183-.3-.642-.48-1.353-.807-.71-.326-4.2-2.053-4.858-2.288-.658-.234-1.135-.125-1.135.597 0 .346.402.597.55.777.149.179.317.402.485.617.168.215.337.234.622.062.285-.172.932-.341 1.777-1.09.845-.75 1.408-1.51 1.576-1.761.168-.25.168-.465.077-.617-.091-.151-.234-.366-.485-.617s-.418-.47-.622-.705c-.204-.234-.234-.191-.403-.465s-.34-.597-.465-.847c-.125-.25-.25-.213-.34-.213h-.452c-.172 0-.465.062-.71.303-.246.242-.932.912-.932 2.228 0 1.316.95 2.57 1.08 2.75.129.179 1.8 2.768 4.31 3.841 2.512 1.072 2.512.715 2.797.668.285-.047.933-.38 1.062-.75.129-.37.129-.687.091-.75s-.148-.094-.337-.187z"/></svg>
                                <span>Cotizar por WhatsApp</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;