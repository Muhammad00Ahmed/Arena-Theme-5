import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowRight, Tag } from 'lucide-react';
import CTAButton from '../components/ui/CTAButton';
import CartItemRow from '../components/product/CartItemRow';
import { useCart } from '../context/CartContext';

export default function CartPage() {
  const { items, subtotal, totalItems } = useCart();
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);

  const shipping = subtotal > 150 ? 0 : 12;
  const discount = promoApplied ? subtotal * 0.1 : 0;
  const total = subtotal - discount + shipping;

  if (items.length === 0) {
    return (
      <div className="pt-24 lg:pt-28 arena-container arena-section">
        <div className="max-w-lg mx-auto text-center">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-arena-cream flex items-center justify-center">
            <ShoppingBag size={32} className="text-arena-stone" />
          </div>
          <h1 className="arena-heading text-display-sm mb-3">Your Bag is Empty</h1>
          <p className="text-body-md text-arena-stone mb-8">
            Discover our curated collections and find pieces that speak to you.
          </p>
          <CTAButton to="/shop" size="lg">
            Continue Shopping
          </CTAButton>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20 lg:pt-24">
      <div className="arena-container py-8 sm:py-12">
        <h1 className="arena-heading text-display-sm">Shopping Bag</h1>
        <p className="mt-1 text-body-md text-arena-stone">
          {totalItems} {totalItems === 1 ? 'item' : 'items'}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mt-8">
          <div className="lg:col-span-2">
            {items.map(item => (
              <CartItemRow key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}`} item={item} />
            ))}
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 mt-6 text-body-sm font-medium text-arena-stone hover:text-arena-dark transition-colors"
            >
              Continue Shopping
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="lg:sticky lg:top-28 h-fit">
            <div className="bg-arena-cream/40 p-6 sm:p-8 rounded-lg space-y-5">
              <h3 className="text-heading-md font-medium">Order Summary</h3>

              <div className="space-y-3 text-body-md">
                <div className="flex justify-between">
                  <span className="text-arena-stone">Subtotal</span>
                  <span className="font-medium">${subtotal.toFixed(2)}</span>
                </div>
                {promoApplied && (
                  <div className="flex justify-between text-emerald-600">
                    <span>Promo Discount (10%)</span>
                    <span>-${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-arena-stone">Shipping</span>
                  <span className={`font-medium ${shipping === 0 ? 'text-emerald-600' : ''}`}>
                    {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                {shipping > 0 && (
                  <p className="text-body-sm text-arena-stone">
                    Free shipping on orders over $150
                  </p>
                )}
              </div>

              <div className="border-t border-arena-beige pt-4 flex justify-between text-body-lg font-medium">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>

              <div className="flex gap-2">
                <div className="flex-1 flex items-center gap-2 border border-arena-beige bg-arena-white px-3">
                  <Tag size={14} className="text-arena-stone" />
                  <input
                    type="text"
                    value={promoCode}
                    onChange={e => setPromoCode(e.target.value)}
                    placeholder="Promo code"
                    className="w-full py-2.5 text-body-sm bg-transparent focus:outline-none"
                  />
                </div>
                <button
                  onClick={() => promoCode.length > 0 && setPromoApplied(true)}
                  className="px-4 py-2.5 bg-arena-dark text-arena-white text-body-sm font-medium hover:bg-arena-charcoal transition-colors"
                >
                  Apply
                </button>
              </div>

              <CTAButton to="/checkout" size="lg" fullWidth>
                Proceed to Checkout
              </CTAButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
