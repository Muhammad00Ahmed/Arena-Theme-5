import { Minus, Plus, X } from 'lucide-react';
import type { CartItem } from '../../types';
import { useCart } from '../../context/CartContext';

interface CartItemRowProps {
  item: CartItem;
}

export default function CartItemRow({ item }: CartItemRowProps) {
  const { updateQuantity, removeItem } = useCart();
  const { product, quantity, selectedSize, selectedColor } = item;
  const unitPrice = product.discount
    ? product.price * (1 - product.discount / 100)
    : product.price;

  return (
    <div className="flex gap-4 sm:gap-6 py-6 border-b border-arena-cream">
      <div className="w-24 sm:w-32 aspect-[3/4] rounded-lg overflow-hidden bg-arena-cream flex-shrink-0">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-body-md font-medium text-arena-dark truncate pr-4">
              {product.name}
            </h3>
            <div className="flex gap-3 mt-1.5">
              {selectedSize && (
                <span className="text-body-sm text-arena-stone">Size: {selectedSize.toUpperCase()}</span>
              )}
              {selectedColor && (
                <span className="flex items-center gap-1.5 text-body-sm text-arena-stone">
                  Color:
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-arena-beige"
                    style={{ backgroundColor: selectedColor }}
                  />
                </span>
              )}
            </div>
          </div>
          <button
            onClick={() => removeItem(product.id)}
            className="p-1.5 hover:bg-arena-cream rounded-full transition-colors flex-shrink-0"
          >
            <X size={16} className="text-arena-stone" />
          </button>
        </div>

        <div className="flex items-end justify-between mt-4">
          <div className="flex items-center border border-arena-beige">
            <button
              onClick={() => updateQuantity(product.id, quantity - 1)}
              className="w-9 h-9 flex items-center justify-center hover:bg-arena-cream transition-colors"
            >
              <Minus size={14} />
            </button>
            <span className="w-10 h-9 flex items-center justify-center text-body-sm font-medium border-x border-arena-beige">
              {quantity}
            </span>
            <button
              onClick={() => updateQuantity(product.id, quantity + 1)}
              className="w-9 h-9 flex items-center justify-center hover:bg-arena-cream transition-colors"
            >
              <Plus size={14} />
            </button>
          </div>

          <span className="text-body-md font-medium">
            ${(unitPrice * quantity).toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
}
