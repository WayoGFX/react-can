import React from 'react';
import { Link } from 'react-router-dom';
import Breadcrumbs from './Breadcrumbs';

const AboutPage: React.FC = () => {
    const crumbs = [
        { label: 'Inicio', link: '/' },
        { label: 'Nosotros' }
    ];

    return (
        <div className="animate-fadeIn bg-white/50">
            <div className="container mx-auto px-4 py-6 md:py-12 relative">
                <Breadcrumbs crumbs={crumbs} />
                <div className="space-y-16 pt-8">
                    <div className="text-center max-w-3xl mx-auto" data-aos="fade-up">
                        <h2 className="font-serif-display text-4xl md:text-5xl font-bold">Conoce el Corazón de Canela</h2>
                        <p className="mt-4 text-lg text-[var(--text-secondary)]">Más que una pastelería, somos una familia apasionada por crear momentos dulces e inolvidables. Descubre nuestra historia y los valores que horneamos en cada creación.</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
                        <div className="relative">
                            <div data-aos="fade-right">
                                <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl transition-transform duration-300 hover:scale-105">
                                    <img src="https://picsum.photos/seed/founder/600/800" alt="Fundadora de la pastelería Canela" loading="lazy" className="w-full h-full object-cover"/>
                                </div>
                            </div>
                        </div>
                        <div>
                            <div data-aos="fade-left">
                                <h3 className="font-serif-display text-3xl font-bold mb-4">Desde nuestra cocina a tu corazón</h3>
                                <div className="space-y-4 text-[var(--text-secondary)] text-justify">
                                    <p>
                                        "Canela nació de un sueño y las recetas de mi abuela. Cada postre que creamos es un tributo a la tradición familiar, horneado con la misma paciencia y amor que ella me enseñó. Nuestro secreto no está solo en los ingredientes de la más alta calidad, sino en la alegría de compartir algo hecho a mano, pensado para endulzar tu día y celebrar tus momentos más especiales."
                                    </p>
                                    <p>
                                        "Nuestra misión es ser parte de tus celebraciones y convertir días ordinarios en recuerdos dulces. Creemos que un buen postre tiene el poder de unir personas, crear sonrisas y confortar el alma. Por eso ponemos el corazón en cada detalle, desde la mezcla hasta la decoración final."
                                    </p>
                                </div>
                                <p className="font-serif-display text-lg text-right text-[var(--accent-color)] italic mt-4">
                                    - Elena V.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div>
                        <h3 className="font-serif-display text-3xl font-bold mb-8 text-center" data-aos="fade-up">Nuestros Pilares</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                            <div>
                                <div className="bg-white p-6 rounded-2xl shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl h-full" data-aos="fade-up" data-aos-delay="100">
                                    <div className="flex items-center justify-center h-16 w-16 bg-[var(--accent-color)]/20 text-[var(--secondary-color)] rounded-full mx-auto mb-4">
                                        <span className="material-symbols-outlined text-4xl">workspace_premium</span>
                                    </div>
                                    <h4 className="font-bold text-xl mb-2">Calidad Suprema</h4>
                                    <p className="text-[var(--text-secondary)] text-sm">Seleccionamos solo los mejores ingredientes, frescos y de origen local siempre que es posible, para garantizar un sabor inigualable.</p>
                                </div>
                            </div>
                            <div>
                                <div className="bg-white p-6 rounded-2xl shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl h-full" data-aos="fade-up" data-aos-delay="200">
                                    <div className="flex items-center justify-center h-16 w-16 bg-[var(--accent-color)]/20 text-[var(--secondary-color)] rounded-full mx-auto mb-4">
                                        <span className="material-symbols-outlined text-4xl">auto_stories</span>
                                    </div>
                                    <h4 className="font-bold text-xl mb-2">Tradición Artesanal</h4>
                                    <p className="text-[var(--text-secondary)] text-sm">Honramos las recetas que han pasado de generación en generación, aplicando técnicas artesanales que resaltan el sabor auténtico.</p>
                                </div>
                            </div>
                            <div>
                                <div className="bg-white p-6 rounded-2xl shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl h-full" data-aos="fade-up" data-aos-delay="300">
                                    <div className="flex items-center justify-center h-16 w-16 bg-[var(--accent-color)]/20 text-[var(--secondary-color)] rounded-full mx-auto mb-4">
                                        <span className="material-symbols-outlined text-4xl">favorite</span>
                                    </div>
                                    <h4 className="font-bold text-xl mb-2">Pasión en Cada Detalle</h4>
                                    <p className="text-[var(--text-secondary)] text-sm">Cada pastel, galleta y postre es una obra de arte creada con dedicación, amor y una pizca de magia para tu disfrute.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div>
                        <h3 className="font-serif-display text-3xl font-bold mb-8 text-center" data-aos="fade-up">Un Vistazo a Nuestro Taller</h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div>
                                <div className="group aspect-square overflow-hidden rounded-2xl shadow-lg" data-aos="zoom-in-up" data-aos-delay="100">
                                    <img src="https://picsum.photos/seed/baking-process/500/500" alt="Manos amasando" loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"/>
                                </div>
                            </div>
                             <div>
                                <div className="group aspect-square overflow-hidden rounded-2xl shadow-lg" data-aos="zoom-in-up" data-aos-delay="200">
                                    <img src="https://picsum.photos/seed/flour-hands/500/500" alt="Ingredientes frescos" loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"/>
                                </div>
                            </div>
                             <div>
                                <div className="group aspect-square overflow-hidden rounded-2xl shadow-lg" data-aos="zoom-in-up" data-aos-delay="300">
                                    <img src="https://picsum.photos/seed/cake-decoration/500/500" alt="Decorando un pastel" loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"/>
                                </div>
                            </div>
                           <div>
                                <div className="group aspect-square overflow-hidden rounded-2xl shadow-lg" data-aos="zoom-in-up" data-aos-delay="400">
                                    <img src="https://picsum.photos/seed/fresh-ingredients/500/500" alt="Pastel terminado" loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"/>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="mt-16 md:mt-20 text-center" data-aos="fade-up">
                        <h3 className="font-serif-display text-3xl font-bold">¿Inspirado por nuestra pasión?</h3>
                        <p className="mt-3 text-lg text-[var(--text-secondary)] max-w-xl mx-auto">
                            Ahora que conoces nuestra historia, te invitamos a explorar las delicias que creamos con tanto amor y dedicación.
                        </p>
                        <Link 
                            to="/" 
                            className="mt-6 inline-block bg-[var(--secondary-color)] text-white font-bold py-3 px-8 rounded-lg text-sm transition-transform hover:scale-105 active:scale-100 shadow-md"
                        >
                            Ver Nuestros Productos
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutPage;