export interface Category {
  id: string;
  name: string;
  slug: string;
  image_url: string;
}

export interface ProductVariant {
  id: string;
  product_id: string;
  variant_type: 'size' | 'color';
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  overview: string;
  fabric: string;
  fit: string;
  care: string;
  sustainability: string;
  price: number;
  discount: number;
  images: string[];
  category_id: string;
  category?: Category;
  variants?: ProductVariant[];
  rating: number;
  review_count: number;
  stock: number;
  gender: string;
  is_featured: boolean;
  is_best_seller: boolean;
  is_new_arrival: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  review: string;
  rating: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}

export interface ProductFilter {
  categoryId?: string;
  gender?: string;
  minPrice?: number;
  maxPrice?: number;
  sizes?: string[];
  colors?: string[];
  inStock?: boolean;
  sortBy?: 'newest' | 'popular' | 'price-asc' | 'price-desc';
  search?: string;
}
