import React from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../context/DataContext';

const Footer: React.FC = () => {
  const { categories } = useData();
  return (
    <footer className="bg-[var(--secondary-color)] text-[var(--primary-color)]">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          
          {/* Columna 1: Marca y Redes Sociales */}
          <div>
            <h3 className="font-serif-display text-3xl font-bold">Canela</h3>
            <p className="mt-2 text-sm text-[var(--primary-color)]/80">Dulces momentos, un bocado a la vez.</p>
            <div className="flex justify-center md:justify-start gap-5 mt-6">
              <a href="#" aria-label="Instagram" className="text-[var(--primary-color)]/80 hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="#" aria-label="Facebook" className="text-[var(--primary-color)]/80 hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
            </div>
          </div>

          {/* Columna 2: Navegación */}
          <div>
            <h4 className="font-bold tracking-wider uppercase text-[var(--primary-color)]/90">Navegación</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link to="/" className="text-[var(--primary-color)]/80 hover:text-white transition-colors">Inicio</Link></li>
              {categories.map(cat => {
                const path = `/category/${cat.slug}`;
                return (
                  <li key={cat.slug}><Link to={path} className="text-[var(--primary-color)]/80 hover:text-white transition-colors">{cat.name}</Link></li>
                )
              })}
              <li><Link to="/nosotros" className="text-[var(--primary-color)]/80 hover:text-white transition-colors">Nosotros</Link></li>
              <li><Link to="/contacto" className="text-[var(--primary-color)]/80 hover:text-white transition-colors">Contacto</Link></li>
            </ul>
          </div>

          {/* Columna 3: Contacto y Horarios */}
          <div>
            <h4 className="font-bold tracking-wider uppercase text-[var(--primary-color)]/90">Contacto</h4>
            <div className="mt-4 space-y-2 text-sm text-[var(--primary-color)]/80">
              <p>Av. Siempreviva 742, Springfield</p>
              <p>
                <a href="tel:+521234567890" className="hover:text-white transition-colors">(123) 456-7890</a>
              </p>
              <p className="pt-2 font-medium">Lunes a Sábado: 9am - 8pm</p>
            </div>
          </div>

        </div>

        <div className="mt-12 border-t border-[var(--primary-color)]/20 pt-6 text-center">
          <p className="text-xs text-[var(--primary-color)]/60">© 2024 Canela. Todos los derechos reservados.</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
