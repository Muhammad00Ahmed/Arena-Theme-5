import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import type { Product } from '../../types';
import PriceBadge from '../ui/PriceBadge';
import RatingStars from '../ui/RatingStars';
import { useCart } from '../../context/CartContext';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const { addItem } = useCart();

  const hasSecondImage = product.images.length > 1;

  return (
    <div
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-arena-cream">
          <img
            src={product.images[0]}
            alt={product.name}
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-arena ${
              isHovered && hasSecondImage ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
            }`}
          />
          {hasSecondImage && (
            <img
              src={product.images[1]}
              alt={`${product.name} alternate`}
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-arena ${
                isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
              }`}
            />
          )}

          {product.discount > 0 && (
            <div className="absolute top-3 left-3 bg-arena-dark text-arena-white px-3 py-1 text-caption font-medium">
              -{product.discount}%
            </div>
          )}

          {product.is_new_arrival && (
            <div className="absolute top-3 right-12 bg-arena-white/90 backdrop-blur-sm text-arena-dark px-3 py-1 text-caption font-medium">
              New
            </div>
          )}

          <button
            onClick={(e) => {
              e.preventDefault();
              setIsWishlisted(!isWishlisted);
            }}
            className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-arena-white/90 backdrop-blur-sm rounded-full transition-all duration-200 hover:scale-110"
          >
            <Heart
              size={16}
              className={isWishlisted ? 'fill-arena-rose text-arena-rose' : 'text-arena-dark'}
            />
          </button>

          <div
            className={`absolute bottom-0 left-0 right-0 p-4 transition-all duration-300 ease-arena ${
              isHovered ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
          >
            <button
              onClick={(e) => {
                e.preventDefault();
                addItem(product);
              }}
              className="w-full bg-arena-dark/90 backdrop-blur-sm text-arena-white py-3 text-body-sm font-medium flex items-center justify-center gap-2 hover:bg-arena-dark transition-colors"
            >
              <ShoppingBag size={16} />
              Quick Add
            </button>
          </div>
        </div>
      </Link>

      <div className="mt-4 space-y-1.5">
        <Link to={`/product/${product.id}`}>
          <h3 className="text-body-md font-medium text-arena-dark group-hover:text-arena-charcoal transition-colors">
            {product.name}
          </h3>
        </Link>
        <PriceBadge price={product.price} discount={product.discount} size="sm" />
        <RatingStars rating={product.rating} count={product.review_count} size={12} />
      </div>
    </div>
  );
}
