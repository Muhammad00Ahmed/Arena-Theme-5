import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Truck, Leaf, Scissors, Shield, ChevronLeft, ChevronRight } from 'lucide-react';
import CTAButton from '../components/ui/CTAButton';
import ProductCard from '../components/product/ProductCard';
import RatingStars from '../components/ui/RatingStars';
import { ProductCardSkeleton, TestimonialSkeleton } from '../components/ui/SkeletonLoader';
import { useInView } from '../hooks/useInView';
import { fetchCategories, fetchBestSellers, fetchNewArrivals, fetchTestimonials } from '../lib/api';
import type { Product, Category, Testimonial } from '../types';

export default function HomePage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [bestSellers, setBestSellers] = useState<Product[]>([]);
  const [newArrivals, setNewArrivals] = useState<Product[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [cats, sellers, arrivals, reviews] = await Promise.all([
          fetchCategories(),
          fetchBestSellers(),
          fetchNewArrivals(),
          fetchTestimonials(),
        ]);
        setCategories(cats);
        setBestSellers(sellers);
        setNewArrivals(arrivals);
        setTestimonials(reviews);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <div>
      <HeroSection />
      <CollectionsSection categories={categories} loading={loading} />
      <NewArrivalsSection products={newArrivals} loading={loading} />
      <BestSellersSection products={bestSellers} loading={loading} />
      <ValuesSection />
      <TestimonialsSection testimonials={testimonials} loading={loading} />
      <EditorialBanner />
    </div>
  );
}

function HeroSection() {
  const { ref, isInView } = useInView();

  return (
    <section ref={ref} className="relative h-screen min-h-[600px] max-h-[900px] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt="Editorial fashion"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-arena-dark/70 via-arena-dark/40 to-transparent" />
      </div>

      <div className="relative arena-container">
        <div className={`max-w-2xl transition-all duration-1000 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="arena-label text-arena-cream/70 mb-4">SS26 Collection</p>
          <h1 className="font-display text-display-md sm:text-display-lg text-arena-white font-medium leading-tight">
            Designed for<br />Modern Living.
          </h1>
          <p className="mt-6 text-body-lg text-arena-cream/80 max-w-md leading-relaxed">
            Timeless fashion crafted with intention. Premium fabrics meet modern silhouettes for everyday elegance.
          </p>
          <div className="flex flex-wrap gap-4 mt-10">
            <CTAButton to="/shop?gender=women" size="lg" variant="primary" className="bg-arena-white text-arena-dark hover:bg-arena-cream">
              Shop Women
            </CTAButton>
            <CTAButton to="/shop?gender=men" size="lg" variant="outline" className="border-arena-white text-arena-white hover:bg-arena-white hover:text-arena-dark">
              Shop Men
            </CTAButton>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-caption text-arena-cream/50">Scroll</span>
        <div className="w-px h-8 bg-arena-cream/30" />
      </div>
    </section>
  );
}

function CollectionsSection({ categories, loading }: { categories: Category[]; loading: boolean }) {
  const { ref, isInView } = useInView();

  return (
    <section ref={ref} className="arena-section">
      <div className="arena-container">
        <div className={`text-center mb-12 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <p className="arena-label mb-3">Curated Collections</p>
          <h2 className="arena-heading text-display-sm">Explore Our World</h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="aspect-[3/4] bg-arena-cream animate-pulse rounded-lg" />
              ))
            : categories.map((cat, i) => (
                <Link
                  key={cat.id}
                  to={`/shop?category=${cat.slug}`}
                  className={`group relative aspect-[3/4] overflow-hidden rounded-lg transition-all duration-700 ${
                    isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                  }`}
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  <img
                    src={cat.image_url}
                    alt={cat.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-arena group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-arena-dark/60 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                    <h3 className="font-display text-heading-md sm:text-heading-lg text-arena-white font-medium">
                      {cat.name}
                    </h3>
                    <span className="inline-flex items-center gap-1.5 mt-2 text-body-sm text-arena-cream/80 group-hover:gap-3 transition-all duration-300">
                      Explore <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              ))}
        </div>
      </div>
    </section>
  );
}

function NewArrivalsSection({ products, loading }: { products: Product[]; loading: boolean }) {
  const { ref, isInView } = useInView();

  return (
    <section ref={ref} className="arena-section bg-arena-cream/30">
      <div className="arena-container">
        <div className={`flex items-end justify-between mb-10 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div>
            <p className="arena-label mb-3">Just Landed</p>
            <h2 className="arena-heading text-display-sm">New Arrivals</h2>
          </div>
          <Link
            to="/shop"
            className="hidden sm:inline-flex items-center gap-2 text-body-sm font-medium text-arena-charcoal hover:text-arena-dark transition-colors group"
          >
            View All
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => <ProductCardSkeleton key={i} />)
            : products.slice(0, 4).map((product, i) => (
                <div
                  key={product.id}
                  className={`transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  <ProductCard product={product} />
                </div>
              ))}
        </div>
      </div>
    </section>
  );
}

function BestSellersSection({ products, loading }: { products: Product[]; loading: boolean }) {
  const { ref, isInView } = useInView();

  return (
    <section ref={ref} className="arena-section">
      <div className="arena-container">
        <div className={`flex items-end justify-between mb-10 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div>
            <p className="arena-label mb-3">Customer Favorites</p>
            <h2 className="arena-heading text-display-sm">Best Sellers</h2>
          </div>
          <Link
            to="/shop"
            className="hidden sm:inline-flex items-center gap-2 text-body-sm font-medium text-arena-charcoal hover:text-arena-dark transition-colors group"
          >
            Shop All
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => <ProductCardSkeleton key={i} />)
            : products.slice(0, 4).map((product, i) => (
                <div
                  key={product.id}
                  className={`transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  <ProductCard product={product} />
                </div>
              ))}
        </div>
      </div>
    </section>
  );
}

const values = [
  { icon: Scissors, title: 'Premium Fabrics', desc: 'Sourced from the finest mills across Italy, Japan, and Portugal.' },
  { icon: Leaf, title: 'Ethical Sourcing', desc: 'Transparent supply chain with certified sustainable practices.' },
  { icon: Shield, title: 'Tailored Comfort', desc: 'Every piece engineered for the perfect balance of form and fit.' },
  { icon: Truck, title: 'Free Shipping', desc: 'Complimentary shipping on all orders over $150 worldwide.' },
];

function ValuesSection() {
  const { ref, isInView } = useInView();

  return (
    <section ref={ref} className="arena-section bg-arena-dark text-arena-cream">
      <div className="arena-container">
        <div className={`text-center mb-14 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <p className="arena-label text-arena-gold mb-3">Our Promise</p>
          <h2 className="arena-heading text-display-sm text-arena-white">Crafted with Purpose</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {values.map((item, i) => (
            <div
              key={item.title}
              className={`text-center transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="w-14 h-14 mx-auto mb-5 rounded-full border border-arena-cream/20 flex items-center justify-center">
                <item.icon size={24} className="text-arena-gold" />
              </div>
              <h3 className="text-body-lg font-medium text-arena-white mb-2">{item.title}</h3>
              <p className="text-body-sm text-arena-cream/60 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection({ testimonials, loading }: { testimonials: Testimonial[]; loading: boolean }) {
  const { ref, isInView } = useInView();
  const scroll = (dir: 'left' | 'right') => {
    const container = document.getElementById('testimonials-track');
    if (!container) return;
    const amount = dir === 'left' ? -360 : 360;
    container.scrollBy({ left: amount, behavior: 'smooth' });
  };

  return (
    <section ref={ref} className="arena-section bg-arena-cream/30">
      <div className="arena-container">
        <div className={`flex items-end justify-between mb-10 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div>
            <p className="arena-label mb-3">Voices</p>
            <h2 className="arena-heading text-display-sm">What Our Clients Say</h2>
          </div>
          <div className="hidden sm:flex gap-2">
            <button
              onClick={() => scroll('left')}
              className="w-10 h-10 border border-arena-beige rounded-full flex items-center justify-center hover:bg-arena-cream transition-colors"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-10 h-10 border border-arena-beige rounded-full flex items-center justify-center hover:bg-arena-cream transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div
          id="testimonials-track"
          className="flex gap-6 overflow-x-auto scrollbar-hide pb-4 -mx-4 px-4 snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none' }}
        >
          {loading
            ? Array.from({ length: 3 }).map((_, i) => <TestimonialSkeleton key={i} />)
            : testimonials.map((t, i) => (
                <div
                  key={t.id}
                  className={`min-w-[320px] sm:min-w-[380px] bg-arena-white p-8 rounded-lg snap-start transition-all duration-700 ${
                    isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                  }`}
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  <RatingStars rating={t.rating} />
                  <p className="mt-4 text-body-md text-arena-charcoal leading-relaxed line-clamp-4">
                    "{t.review}"
                  </p>
                  <p className="mt-5 text-body-sm font-medium text-arena-dark">{t.name}</p>
                </div>
              ))}
        </div>
      </div>
    </section>
  );
}

function EditorialBanner() {
  const { ref, isInView } = useInView();

  return (
    <section ref={ref} className="relative h-[500px] sm:h-[600px] overflow-hidden">
      <img
        src="https://images.pexels.com/photos/2220316/pexels-photo-2220316.jpeg?auto=compress&cs=tinysrgb&w=1600"
        alt="Editorial collection"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-arena-dark/50" />
      <div className={`absolute inset-0 flex items-center justify-center text-center transition-all duration-1000 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div>
          <p className="arena-label text-arena-gold mb-4">Limited Edition</p>
          <h2 className="font-display text-display-md sm:text-display-lg text-arena-white font-medium">
            The Archive Collection
          </h2>
          <p className="mt-4 text-body-lg text-arena-cream/80 max-w-lg mx-auto">
            12 timeless pieces. One singular vision. Available while supplies last.
          </p>
          <div className="mt-8">
            <CTAButton to="/shop" size="lg" className="bg-arena-white text-arena-dark hover:bg-arena-cream">
              Discover Now
            </CTAButton>
          </div>
        </div>
      </div>
    </section>
  );
}
