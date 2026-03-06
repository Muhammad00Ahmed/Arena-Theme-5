import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heart, ShoppingBag, Minus, Plus, ChevronRight, Shield, Truck, RotateCcw, Leaf } from 'lucide-react';
import CTAButton from '../components/ui/CTAButton';
import PriceBadge from '../components/ui/PriceBadge';
import RatingStars from '../components/ui/RatingStars';
import SizeSelector from '../components/ui/SizeSelector';
import ColorSelector from '../components/ui/ColorSelector';
import ProductCard from '../components/product/ProductCard';
import { ProductDetailSkeleton } from '../components/ui/SkeletonLoader';
import { useCart } from '../context/CartContext';
import { fetchProduct, fetchRelatedProducts } from '../lib/api';
import type { Product } from '../types';

const tabs = ['Overview', 'Fabric & Material', 'Fit & Sizing', 'Care', 'Sustainability'] as const;
type Tab = typeof tabs[number];

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const { addItem } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<Tab>('Overview');
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setActiveImage(0);
    setSelectedSize('');
    setSelectedColor('');
    setQuantity(1);
    setActiveTab('Overview');

    async function load() {
      try {
        const prod = await fetchProduct(id!);
        setProduct(prod);
        if (prod) {
          const sizes = prod.variants?.filter(v => v.variant_type === 'size') ?? [];
          const colors = prod.variants?.filter(v => v.variant_type === 'color') ?? [];
          if (sizes.length > 0) setSelectedSize(sizes[0].value);
          if (colors.length > 0) setSelectedColor(colors[0].value);
          const rel = await fetchRelatedProducts(prod.category_id, prod.id);
          setRelated(rel);
        }
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    for (let i = 0; i < quantity; i++) {
      addItem(product, selectedSize, selectedColor);
    }
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const getTabContent = () => {
    if (!product) return '';
    switch (activeTab) {
      case 'Overview': return product.overview || product.description;
      case 'Fabric & Material': return product.fabric;
      case 'Fit & Sizing': return product.fit;
      case 'Care': return product.care;
      case 'Sustainability': return product.sustainability;
    }
  };

  if (loading) {
    return (
      <div className="pt-24 lg:pt-28 arena-container arena-section">
        <ProductDetailSkeleton />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="pt-24 lg:pt-28 arena-container arena-section text-center">
        <h1 className="arena-heading text-display-sm">Product Not Found</h1>
        <CTAButton to="/shop" className="mt-6">Back to Shop</CTAButton>
      </div>
    );
  }

  return (
    <div className="pt-20 lg:pt-24">
      <div className="arena-container py-4 text-body-sm text-arena-stone">
        <nav className="flex items-center gap-2">
          <Link to="/" className="hover:text-arena-dark transition-colors">Home</Link>
          <ChevronRight size={12} />
          <Link to="/shop" className="hover:text-arena-dark transition-colors">Shop</Link>
          <ChevronRight size={12} />
          <span className="text-arena-dark">{product.name}</span>
        </nav>
      </div>

      <div className="arena-container pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          <div className="space-y-3">
            <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-arena-cream group">
              <img
                src={product.images[activeImage]}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {product.discount > 0 && (
                <div className="absolute top-4 left-4 bg-arena-dark text-arena-white px-3 py-1.5 text-caption font-medium">
                  -{product.discount}% Off
                </div>
              )}
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`w-20 h-24 rounded overflow-hidden border-2 transition-all ${
                      activeImage === i ? 'border-arena-dark' : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="lg:py-4 space-y-6">
            {product.category && (
              <Link
                to={`/shop?category=${product.category.slug}`}
                className="arena-label hover:text-arena-dark transition-colors"
              >
                {product.category.name}
              </Link>
            )}

            <h1 className="arena-heading text-display-sm lg:text-heading-lg xl:text-display-sm">
              {product.name}
            </h1>

            <PriceBadge price={product.price} discount={product.discount} size="lg" />

            <div className="flex items-center gap-4">
              <RatingStars rating={product.rating} count={product.review_count} />
              <span className={`text-body-sm font-medium ${product.stock > 0 ? 'text-emerald-600' : 'text-red-500'}`}>
                {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
              </span>
            </div>

            <p className="text-body-md text-arena-charcoal leading-relaxed">
              {product.overview || product.description}
            </p>

            <div className="border-t border-arena-cream pt-6 space-y-6">
              {product.variants && product.variants.filter(v => v.variant_type === 'size').length > 0 && (
                <SizeSelector
                  variants={product.variants}
                  selected={selectedSize}
                  onChange={setSelectedSize}
                />
              )}

              {product.variants && product.variants.filter(v => v.variant_type === 'color').length > 0 && (
                <ColorSelector
                  variants={product.variants}
                  selected={selectedColor}
                  onChange={setSelectedColor}
                />
              )}
            </div>

            <div className="border-t border-arena-cream pt-6">
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-arena-beige">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-11 h-11 flex items-center justify-center hover:bg-arena-cream transition-colors"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="w-12 h-11 flex items-center justify-center text-body-md font-medium border-x border-arena-beige">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-11 h-11 flex items-center justify-center hover:bg-arena-cream transition-colors"
                  >
                    <Plus size={16} />
                  </button>
                </div>

                <CTAButton
                  onClick={handleAddToCart}
                  size="lg"
                  fullWidth
                  disabled={product.stock === 0}
                  className={addedToCart ? '!bg-emerald-600' : ''}
                >
                  <ShoppingBag size={18} className="mr-2" />
                  {addedToCart ? 'Added!' : 'Add to Cart'}
                </CTAButton>

                <button
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  className="w-12 h-12 flex-shrink-0 border border-arena-beige flex items-center justify-center hover:border-arena-dark transition-colors"
                >
                  <Heart
                    size={20}
                    className={isWishlisted ? 'fill-arena-rose text-arena-rose' : ''}
                  />
                </button>
              </div>
            </div>

            <div className="border-t border-arena-cream pt-6">
              <div className="flex flex-wrap gap-1 mb-6">
                {tabs.map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-2 text-body-sm transition-all ${
                      activeTab === tab
                        ? 'bg-arena-dark text-arena-white font-medium'
                        : 'text-arena-stone hover:text-arena-dark hover:bg-arena-cream'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <p className="text-body-md text-arena-charcoal leading-relaxed">
                {getTabContent()}
              </p>
            </div>

            <div className="border-t border-arena-cream pt-6">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Shield, label: 'Secure Checkout' },
                  { icon: RotateCcw, label: 'Easy Returns' },
                  { icon: Truck, label: '3-5 Day Delivery' },
                  { icon: Leaf, label: 'Sustainably Made' },
                ].map(item => (
                  <div key={item.label} className="flex items-center gap-3">
                    <item.icon size={18} className="text-arena-stone" />
                    <span className="text-body-sm text-arena-charcoal">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-20 pt-12 border-t border-arena-cream">
            <div className="mb-10">
              <p className="arena-label mb-3">You May Also Like</p>
              <h2 className="arena-heading text-heading-lg">Related Styles</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {related.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
