import { useEffect, useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import ProductCard from '../components/product/ProductCard';
import { ProductCardSkeleton } from '../components/ui/SkeletonLoader';
import { fetchProducts, fetchCategories } from '../lib/api';
import type { Product, Category, ProductFilter } from '../types';

const sortOptions = [
  { label: 'Newest', value: 'newest' },
  { label: 'Popular', value: 'popular' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
];

const sizeOptions = ['XS', 'S', 'M', 'L', 'XL'];

const colorOptions = [
  { label: 'Black', value: '#1a1a1a' },
  { label: 'White', value: '#faf8f5' },
  { label: 'Charcoal', value: '#3d3d3d' },
  { label: 'Camel', value: '#c4a77d' },
  { label: 'Sand', value: '#d2c6a5' },
  { label: 'Navy', value: '#2c3e50' },
];

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  const genderParam = searchParams.get('gender') ?? 'all';
  const categoryParam = searchParams.get('category') ?? '';
  const sortParam = (searchParams.get('sort') ?? 'newest') as ProductFilter['sortBy'];

  const [selectedGender, setSelectedGender] = useState(genderParam);
  const [selectedCategory, setSelectedCategory] = useState(categoryParam);
  const [selectedSort, setSelectedSort] = useState(sortParam);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);
  const [inStockOnly, setInStockOnly] = useState(false);

  useEffect(() => {
    setSelectedGender(genderParam);
    setSelectedCategory(categoryParam);
  }, [genderParam, categoryParam]);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const cat = categories.find(c => c.slug === selectedCategory);
        const [prods, cats] = await Promise.all([
          fetchProducts({
            gender: selectedGender,
            categoryId: cat?.id,
            sortBy: selectedSort,
            minPrice: priceRange[0],
            maxPrice: priceRange[1],
            inStock: inStockOnly,
          }),
          categories.length === 0 ? fetchCategories() : Promise.resolve(categories),
        ]);
        setProducts(prods);
        if (categories.length === 0) setCategories(cats);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [selectedGender, selectedCategory, selectedSort, priceRange, inStockOnly]);

  const filteredProducts = useMemo(() => {
    let filtered = products;
    if (selectedSizes.length > 0) {
      filtered = filtered.filter(p =>
        p.variants?.some(
          v => v.variant_type === 'size' && selectedSizes.includes(v.label)
        )
      );
    }
    if (selectedColors.length > 0) {
      filtered = filtered.filter(p =>
        p.variants?.some(
          v => v.variant_type === 'color' && selectedColors.includes(v.value)
        )
      );
    }
    return filtered;
  }, [products, selectedSizes, selectedColors]);

  const toggleSize = (size: string) => {
    setSelectedSizes(prev =>
      prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
    );
  };

  const toggleColor = (color: string) => {
    setSelectedColors(prev =>
      prev.includes(color) ? prev.filter(c => c !== color) : [...prev, color]
    );
  };

  const activeFiltersCount =
    selectedSizes.length + selectedColors.length + (inStockOnly ? 1 : 0) + (selectedCategory ? 1 : 0);

  const clearFilters = () => {
    setSelectedSizes([]);
    setSelectedColors([]);
    setInStockOnly(false);
    setSelectedCategory('');
    setPriceRange([0, 500]);
    setSearchParams({});
  };

  const pageTitle = selectedCategory
    ? categories.find(c => c.slug === selectedCategory)?.name ?? 'Shop'
    : selectedGender === 'women'
    ? 'Women'
    : selectedGender === 'men'
    ? 'Men'
    : 'All Collections';

  return (
    <div className="pt-20 lg:pt-24">
      <div className="arena-container">
        <div className="py-8 sm:py-12 border-b border-arena-cream">
          <h1 className="arena-heading text-display-sm sm:text-display-md">{pageTitle}</h1>
          <p className="mt-2 text-body-md text-arena-stone">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'piece' : 'pieces'}
          </p>
        </div>

        <div className="flex items-center justify-between py-5 border-b border-arena-cream">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 text-body-sm font-medium hover:text-arena-charcoal transition-colors"
          >
            <SlidersHorizontal size={16} />
            Filters
            {activeFiltersCount > 0 && (
              <span className="w-5 h-5 bg-arena-dark text-arena-white text-[10px] rounded-full flex items-center justify-center">
                {activeFiltersCount}
              </span>
            )}
          </button>

          <div className="relative">
            <select
              value={selectedSort}
              onChange={e => setSelectedSort(e.target.value as ProductFilter['sortBy'])}
              className="appearance-none bg-transparent text-body-sm font-medium pr-6 cursor-pointer focus:outline-none"
            >
              {sortOptions.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
            <ChevronDown size={14} className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        <div className="flex gap-8 mt-6">
          <aside className={`${showFilters ? 'block' : 'hidden'} lg:block w-full lg:w-56 flex-shrink-0 space-y-8 pb-8`}>
            <div>
              <h4 className="arena-label mb-4">Category</h4>
              <div className="space-y-2">
                <button
                  onClick={() => { setSelectedCategory(''); setSearchParams(prev => { prev.delete('category'); return prev; }); }}
                  className={`block text-body-sm transition-colors ${!selectedCategory ? 'text-arena-dark font-medium' : 'text-arena-stone hover:text-arena-dark'}`}
                >
                  All
                </button>
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => { setSelectedCategory(cat.slug); setSearchParams(prev => { prev.set('category', cat.slug); return prev; }); }}
                    className={`block text-body-sm transition-colors ${selectedCategory === cat.slug ? 'text-arena-dark font-medium' : 'text-arena-stone hover:text-arena-dark'}`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="arena-label mb-4">Gender</h4>
              <div className="flex flex-wrap gap-2">
                {['all', 'women', 'men'].map(g => (
                  <button
                    key={g}
                    onClick={() => {
                      setSelectedGender(g);
                      if (g !== 'all') setSearchParams(prev => { prev.set('gender', g); return prev; });
                      else setSearchParams(prev => { prev.delete('gender'); return prev; });
                    }}
                    className={`px-4 py-2 text-body-sm border transition-all ${
                      selectedGender === g
                        ? 'border-arena-dark bg-arena-dark text-arena-white'
                        : 'border-arena-beige text-arena-stone hover:border-arena-dark'
                    }`}
                  >
                    {g.charAt(0).toUpperCase() + g.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="arena-label mb-4">Size</h4>
              <div className="flex flex-wrap gap-2">
                {sizeOptions.map(size => (
                  <button
                    key={size}
                    onClick={() => toggleSize(size)}
                    className={`w-10 h-10 text-body-sm border transition-all ${
                      selectedSizes.includes(size)
                        ? 'border-arena-dark bg-arena-dark text-arena-white'
                        : 'border-arena-beige text-arena-stone hover:border-arena-dark'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="arena-label mb-4">Color</h4>
              <div className="flex flex-wrap gap-3">
                {colorOptions.map(color => (
                  <button
                    key={color.value}
                    onClick={() => toggleColor(color.value)}
                    title={color.label}
                    className={`w-8 h-8 rounded-full border-2 transition-all ${
                      selectedColors.includes(color.value)
                        ? 'border-arena-dark scale-110'
                        : 'border-transparent hover:border-arena-stone'
                    }`}
                  >
                    <span
                      className="block w-full h-full rounded-full"
                      style={{ backgroundColor: color.value }}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="arena-label mb-4">Price Range</h4>
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min={0}
                  max={500}
                  step={10}
                  value={priceRange[1]}
                  onChange={e => setPriceRange([priceRange[0], Number(e.target.value)])}
                  className="w-full accent-arena-dark"
                />
              </div>
              <p className="text-body-sm text-arena-stone mt-2">Up to ${priceRange[1]}</p>
            </div>

            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={e => setInStockOnly(e.target.checked)}
                className="w-4 h-4 accent-arena-dark"
              />
              <span className="text-body-sm text-arena-charcoal">In Stock Only</span>
            </label>

            {activeFiltersCount > 0 && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-2 text-body-sm text-arena-stone hover:text-arena-dark transition-colors"
              >
                <X size={14} />
                Clear All Filters
              </button>
            )}
          </aside>

          <div className="flex-1">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 pb-16">
              {loading
                ? Array.from({ length: 6 }).map((_, i) => <ProductCardSkeleton key={i} />)
                : filteredProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))}
            </div>

            {!loading && filteredProducts.length === 0 && (
              <div className="text-center py-20">
                <p className="text-body-lg text-arena-stone">No pieces match your current filters.</p>
                <button
                  onClick={clearFilters}
                  className="mt-4 text-body-sm font-medium underline underline-offset-4 hover:text-arena-dark transition-colors"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
