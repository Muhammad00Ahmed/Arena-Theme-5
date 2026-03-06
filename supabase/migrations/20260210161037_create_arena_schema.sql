/*
  # ARENA Fashion Ecommerce Schema

  1. New Tables
    - `categories`
      - `id` (uuid, primary key)
      - `name` (text) - category display name
      - `slug` (text, unique) - URL-friendly identifier
      - `image_url` (text) - category cover image
      - `created_at` (timestamptz)
    - `products`
      - `id` (uuid, primary key)
      - `name` (text) - product display name
      - `description` (text) - full description
      - `overview` (text) - short overview
      - `fabric` (text) - fabric & material info
      - `fit` (text) - fit & sizing info
      - `care` (text) - care instructions
      - `sustainability` (text) - sustainability notes
      - `price` (numeric) - base price
      - `discount` (numeric) - discount percentage
      - `images` (text[]) - array of image URLs
      - `category_id` (uuid, FK) - linked category
      - `rating` (numeric) - average rating
      - `review_count` (integer) - number of reviews
      - `stock` (integer) - available stock
      - `gender` (text) - target gender
      - `is_featured` (boolean) - featured flag
      - `is_best_seller` (boolean) - best seller flag
      - `is_new_arrival` (boolean) - new arrival flag
      - `created_at` (timestamptz)
    - `product_variants`
      - `id` (uuid, primary key)
      - `product_id` (uuid, FK) - linked product
      - `variant_type` (text) - size or color
      - `label` (text) - display label
      - `value` (text) - actual value
    - `testimonials`
      - `id` (uuid, primary key)
      - `name` (text) - customer name
      - `review` (text) - review text
      - `rating` (integer) - star rating
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Add read-only policies for anonymous/authenticated users (public storefront)
*/

CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  image_url text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view categories"
  ON categories FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL DEFAULT '',
  overview text DEFAULT '',
  fabric text DEFAULT '',
  fit text DEFAULT '',
  care text DEFAULT '',
  sustainability text DEFAULT '',
  price numeric NOT NULL DEFAULT 0,
  discount numeric DEFAULT 0,
  images text[] DEFAULT '{}',
  category_id uuid REFERENCES categories(id),
  rating numeric DEFAULT 0,
  review_count integer DEFAULT 0,
  stock integer DEFAULT 0,
  gender text DEFAULT 'unisex',
  is_featured boolean DEFAULT false,
  is_best_seller boolean DEFAULT false,
  is_new_arrival boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view products"
  ON products FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE TABLE IF NOT EXISTS product_variants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid REFERENCES products(id) ON DELETE CASCADE,
  variant_type text NOT NULL DEFAULT '',
  label text NOT NULL DEFAULT '',
  value text NOT NULL DEFAULT ''
);

ALTER TABLE product_variants ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view product variants"
  ON product_variants FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  review text NOT NULL,
  rating integer NOT NULL DEFAULT 5,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view testimonials"
  ON testimonials FOR SELECT
  TO anon, authenticated
  USING (true);
