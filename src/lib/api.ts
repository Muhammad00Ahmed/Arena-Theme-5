import { supabase } from './supabase';
import type { Product, Category, Testimonial, ProductFilter } from '../types';

export async function fetchCategories(): Promise<Category[]> {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('name');

  if (error) throw error;
  return data ?? [];
}

export async function fetchProducts(filter?: ProductFilter): Promise<Product[]> {
  let query = supabase
    .from('products')
    .select('*, category:categories(*), variants:product_variants(*)');

  if (filter?.categoryId) {
    query = query.eq('category_id', filter.categoryId);
  }
  if (filter?.gender && filter.gender !== 'all') {
    query = query.or(`gender.eq.${filter.gender},gender.eq.unisex`);
  }
  if (filter?.minPrice !== undefined) {
    query = query.gte('price', filter.minPrice);
  }
  if (filter?.maxPrice !== undefined) {
    query = query.lte('price', filter.maxPrice);
  }
  if (filter?.inStock) {
    query = query.gt('stock', 0);
  }

  switch (filter?.sortBy) {
    case 'newest':
      query = query.order('created_at', { ascending: false });
      break;
    case 'popular':
      query = query.order('rating', { ascending: false });
      break;
    case 'price-asc':
      query = query.order('price', { ascending: true });
      break;
    case 'price-desc':
      query = query.order('price', { ascending: false });
      break;
    default:
      query = query.order('created_at', { ascending: false });
  }

  const { data, error } = await query;

  if (error) throw error;
  return data ?? [];
}

export async function fetchProduct(id: string): Promise<Product | null> {
  const { data, error } = await supabase
    .from('products')
    .select('*, category:categories(*), variants:product_variants(*)')
    .eq('id', id)
    .maybeSingle();

  if (error) throw error;
  return data;
}

export async function fetchFeaturedProducts(): Promise<Product[]> {
  const { data, error } = await supabase
    .from('products')
    .select('*, category:categories(*), variants:product_variants(*)')
    .eq('is_featured', true)
    .order('created_at', { ascending: false })
    .limit(6);

  if (error) throw error;
  return data ?? [];
}

export async function fetchBestSellers(): Promise<Product[]> {
  const { data, error } = await supabase
    .from('products')
    .select('*, category:categories(*), variants:product_variants(*)')
    .eq('is_best_seller', true)
    .order('rating', { ascending: false })
    .limit(8);

  if (error) throw error;
  return data ?? [];
}

export async function fetchNewArrivals(): Promise<Product[]> {
  const { data, error } = await supabase
    .from('products')
    .select('*, category:categories(*), variants:product_variants(*)')
    .eq('is_new_arrival', true)
    .order('created_at', { ascending: false })
    .limit(8);

  if (error) throw error;
  return data ?? [];
}

export async function fetchTestimonials(): Promise<Testimonial[]> {
  const { data, error } = await supabase
    .from('testimonials')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data ?? [];
}

export async function fetchRelatedProducts(
  categoryId: string,
  excludeId: string
): Promise<Product[]> {
  const { data, error } = await supabase
    .from('products')
    .select('*, category:categories(*), variants:product_variants(*)')
    .eq('category_id', categoryId)
    .neq('id', excludeId)
    .limit(4);

  if (error) throw error;
  return data ?? [];
}
