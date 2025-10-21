export type CategorySlug = string;

export interface ProductPrice {
  size: string;
  price: number;
  description?: string;
}

export interface Product {
  id: string; // Corresponds to the API's 'slug'
  name: string;
  description: string;
  image: string;
  category: CategorySlug;
  prices: ProductPrice[];
  featured?: boolean;
  seasonal?: boolean;
}

export interface Category {
    slug: CategorySlug;
    name: string;
    description: string;
    image: string;
    icon: string;
}

export interface CartItem {
  id: string; // combination of product.id and price.size
  name: string;
  image: string;
  quantity: number;
  selectedPrice: ProductPrice;
}

export interface CustomCakeOption {
    id: string;
    name: string;
    image: string;
}

export interface CustomCakeSection {
    // Fix: Added 'shape' and 'syrup' to the id property to allow for more custom cake section types as defined in `constants.ts`.
    id: 'size' | 'flavor' | 'filling' | 'frosting' | 'decoration' | 'shape' | 'syrup';
    name: string;
    options: CustomCakeOption[];
}

export type CustomCakeSelection = {
    [key: string]: string | null;
};

export interface Testimonial {
    quote: string;
    author: string;
    rating: number;
}
