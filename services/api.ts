import { Category, Product, ProductPrice } from '../types';

const API_BASE_URL = 'http://localhost:5274';

// Modificación: La función ahora maneja tanto URLs externas como nombres de archivos locales.
const getImageUrl = (imageName: string) => {
    if (!imageName) {
        // Devuelve una imagen genérica si no se especifica un nombre.
        return 'https://picsum.photos/seed/placeholder/500/500';
    }
    // Si el nombre de la imagen ya es una URL completa, la devuelve sin modificar.
    if (imageName.startsWith('http')) {
        return imageName;
    }
    // De lo contrario, construye la ruta a la carpeta local de imágenes, añadiendo la extensión .webp.
    return `./images/${imageName.replace(/^\//, '')}.webp`;
};

const mapApiProductPrice = (apiPrice: any, index: number): ProductPrice => ({
    size: apiPrice.descripcionPrecio || `Opción ${index + 1}`,
    price: apiPrice.precio,
});

const mapApiCategory = (apiCategory: any): Category => {
    if (!apiCategory) {
        return { slug: '', name: 'Sin categoría', description: '', image: '', icon: 'help' };
    }
    return {
        slug: apiCategory.slug,
        name: apiCategory.nombre,
        description: apiCategory.descripcion,
        image: getImageUrl(apiCategory.imagenUrl),
        icon: apiCategory.icono,
    };
};

const mapApiProductSummary = (apiProduct: any, categorySlug: string): Product => ({
    id: apiProduct.slug,
    name: apiProduct.nombre,
    description: '', // No disponible en la vista de lista
    image: getImageUrl(apiProduct.imagenUrl),
    category: categorySlug,
    prices: (apiProduct.productoPrecios || []).map(mapApiProductPrice),
    seasonal: categorySlug === 'temporada',
});

const mapApiProductDetail = (apiProduct: any): Product => ({
    id: apiProduct.slug,
    name: apiProduct.nombre,
    description: apiProduct.descripcion,
    image: getImageUrl(apiProduct.imagenUrl),
    category: apiProduct.categoria?.slug || '',
    prices: (apiProduct.productoPrecios || []).map(mapApiProductPrice),
    seasonal: apiProduct.esDeTemporada,
});

const apiFetch = async <T>(endpoint: string): Promise<T> => {
    const response = await fetch(`${API_BASE_URL}${endpoint}`);
    if (!response.ok) {
        throw new Error(`API call to ${endpoint} failed: ${response.statusText}`);
    }
    return response.json();
};

export const fetchCategories = async (): Promise<Category[]> => {
    const apiCategories = await apiFetch<any[]>('/api/Categorias');
    return apiCategories.filter(cat => cat.activo).map(mapApiCategory);
};

export const fetchSeasonalProducts = async (): Promise<Product[]> => {
    const apiProducts = await apiFetch<any[]>('/api/Catalogo/temporada');
    return apiProducts.map(p => mapApiProductSummary(p, 'temporada'));
};

export const fetchProductsByCategory = async (slug: string): Promise<Product[]> => {
    const apiProducts = await apiFetch<any[]>(`/api/Catalogo/categoria/${slug}`);
    return apiProducts.map(p => mapApiProductSummary(p, slug));
};

export const fetchProductBySlug = async (slug: string): Promise<{ product: Product; category: Category }> => {
    const apiProduct = await apiFetch<any>(`/api/Catalogo/producto/${slug}`);

    if (!apiProduct) {
        throw new Error(`Product data for slug '${slug}' is null or invalid.`);
    }

    const product = mapApiProductDetail(apiProduct);
    
    // Si la categoría es nula o inválida, mapApiCategory devolverá un objeto por defecto.
    const category = mapApiCategory(apiProduct.categoria);
    
    return { product, category };
};
