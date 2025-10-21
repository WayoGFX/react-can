import { Category, Product, CustomCakeSection } from './types';

export const WHATSAPP_NUMBER = "5211234567890"; // Reemplazar con el número real
export const BUSINESS_NAME = "Canela";

export const TESTIMONIALS = [
  {
    quote: "¡El pastel de chocolate es una obra de arte! Nunca he probado algo tan delicioso y perfectamente equilibrado. Se ha convertido en mi favorito.",
    author: "Ana López",
    rating: 5,
  },
  {
    quote: "La atención es maravillosa y los postres son de otro nivel. El cheesecake de fresa es cremoso y fresco. ¡Totalmente recomendado!",
    author: "Carlos Mendoza",
    rating: 5,
  },
  {
    quote: "Cada pan dulce es un viaje a la infancia. Las conchas son increíblemente suaves y esponjosas. Un lugar con auténtico sabor a hogar.",
    author: "Sofía Ramírez",
    rating: 5,
  },
];

// NOTE: These images are placeholders. For the layering effect to work,
// these should be replaced with transparent PNG files.
export const CUSTOM_CAKE_OPTIONS: CustomCakeSection[] = [
  {
    id: 'size',
    name: 'Tamaño (porciones)',
    options: [
      { id: 'small', name: '10-15', image: 'https://picsum.photos/seed/size-s/500/500?grayscale' },
      { id: 'medium', name: '20-25', image: 'https://picsum.photos/seed/size-m/500/500?grayscale' },
      { id: 'large', name: '30-40', image: 'https://picsum.photos/seed/size-l/500/500?grayscale' },
    ],
  },
  {
    id: 'shape',
    name: 'Forma del Pastel',
    options: [
      { id: 'round', name: 'Redondo', image: 'https://picsum.photos/seed/shape-round/500/500' },
      { id: 'square', name: 'Cuadrado', image: 'https://picsum.photos/seed/shape-square/500/500' },
      { id: 'rectangle', name: 'Rectangular', image: 'https://picsum.photos/seed/shape-rect/500/500' },
    ],
  },
  {
    id: 'flavor',
    name: 'Sabor del Pan',
    options: [
      { id: 'vanilla', name: 'Vainilla', image: 'https://picsum.photos/seed/flavor-vanilla/500/500' },
      { id: 'chocolate', name: 'Chocolate', image: 'https://picsum.photos/seed/flavor-choco/500/500' },
      { id: 'strawberry', name: 'Fresa', image: 'https://picsum.photos/seed/flavor-strawberry/500/500' },
       { id: 'redvelvet', name: 'Red Velvet', image: 'https://picsum.photos/seed/flavor-redvelvet/500/500' },
    ],
  },
  {
    id: 'syrup',
    name: 'Remojo (Tres Leches)',
    options: [
       { id: 'no-syrup', name: 'Sin Remojo', image: 'https://picsum.photos/seed/no-syrup/500/500' },
       { id: 'traditional', name: 'Tradicional', image: 'https://picsum.photos/seed/syrup-trad/500/500' },
       { id: 'rompope', name: 'Rompope', image: 'https://picsum.photos/seed/syrup-rompope/500/500' },
       { id: 'coffee', name: 'Café', image: 'https://picsum.photos/seed/syrup-coffee/500/500' },
    ]
  },
  {
    id: 'filling',
    name: 'Relleno',
    options: [
      { id: 'dulce-de-leche', name: 'Dulce de Leche', image: 'https://picsum.photos/seed/filling-ddl/500/500' },
      { id: 'strawberry-jam', name: 'Mermelada de Fresa', image: 'https://picsum.photos/seed/filling-strawberry/500/500' },
      { id: 'chocolate-ganache', name: 'Ganache de Chocolate', image: 'https://picsum.photos/seed/filling-ganache/500/500' },
      { id: 'cream-cheese', name: 'Betún de Queso Crema', image: 'https://picsum.photos/seed/filling-creamcheese/500/500' },
    ],
  },
  {
    id: 'frosting',
    name: 'Cobertura',
    options: [
      { id: 'buttercream', name: 'Buttercream', image: 'https://picsum.photos/seed/frosting-buttercream/500/500' },
      { id: 'meringue', name: 'Merengue Italiano', image: 'https://picsum.photos/seed/frosting-meringue/500/500' },
      { id: 'fondant', name: 'Fondant', image: 'https://picsum.photos/seed/frosting-fondant/500/500' },
      { id: 'whipped-cream', name: 'Crema Batida', image: 'https://picsum.photos/seed/frosting-whipped/500/500' },
    ],
  },
];
