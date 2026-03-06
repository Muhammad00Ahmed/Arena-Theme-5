import { useState } from 'react';
import { Lock, CreditCard, Check } from 'lucide-react';
import CTAButton from '../components/ui/CTAButton';
import { useCart } from '../context/CartContext';

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const [step, setStep] = useState<'shipping' | 'payment' | 'complete'>('shipping');
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: '', state: '', zip: '', country: '',
    cardNumber: '', expiry: '', cvv: '', cardName: '',
  });

  const shipping = subtotal > 150 ? 0 : 12;
  const total = subtotal + shipping;

  const updateField = (field: string, value: string) =>
    setForm(prev => ({ ...prev, [field]: value }));

  const handlePlaceOrder = () => {
    setStep('complete');
    clearCart();
  };

  if (step === 'complete') {
    return (
      <div className="pt-24 lg:pt-28 arena-container arena-section">
        <div className="max-w-lg mx-auto text-center animate-fade-in-up">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-emerald-50 flex items-center justify-center">
            <Check size={32} className="text-emerald-600" />
          </div>
          <h1 className="arena-heading text-display-sm mb-3">Order Confirmed</h1>
          <p className="text-body-md text-arena-stone mb-2">
            Thank you for your purchase. Your order has been placed successfully.
          </p>
          <p className="text-body-sm text-arena-stone mb-8">
            A confirmation email will be sent to {form.email || 'your email address'}.
          </p>
          <CTAButton to="/shop" size="lg">
            Continue Shopping
          </CTAButton>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="pt-24 lg:pt-28 arena-container arena-section text-center">
        <h1 className="arena-heading text-display-sm mb-4">Nothing to Checkout</h1>
        <CTAButton to="/shop">Shop Now</CTAButton>
      </div>
    );
  }

  return (
    <div className="pt-20 lg:pt-24">
      <div className="arena-container py-8 sm:py-12">
        <div className="flex items-center gap-4 mb-10">
          <button
            onClick={() => setStep('shipping')}
            className={`flex items-center gap-2 text-body-sm font-medium ${
              step === 'shipping' ? 'text-arena-dark' : 'text-arena-stone'
            }`}
          >
            <span className={`w-7 h-7 rounded-full text-[11px] flex items-center justify-center ${
              step === 'shipping' ? 'bg-arena-dark text-arena-white' : 'bg-arena-cream text-arena-stone'
            }`}>
              1
            </span>
            Shipping
          </button>
          <div className="w-8 h-px bg-arena-beige" />
          <button
            onClick={() => step === 'payment' && setStep('payment')}
            className={`flex items-center gap-2 text-body-sm font-medium ${
              step === 'payment' ? 'text-arena-dark' : 'text-arena-stone'
            }`}
          >
            <span className={`w-7 h-7 rounded-full text-[11px] flex items-center justify-center ${
              step === 'payment' ? 'bg-arena-dark text-arena-white' : 'bg-arena-cream text-arena-stone'
            }`}>
              2
            </span>
            Payment
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            {step === 'shipping' && (
              <div className="animate-fade-in space-y-6">
                <h2 className="text-heading-md font-medium">Shipping Details</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <InputField label="First Name" value={form.firstName} onChange={v => updateField('firstName', v)} />
                  <InputField label="Last Name" value={form.lastName} onChange={v => updateField('lastName', v)} />
                  <InputField label="Email" value={form.email} onChange={v => updateField('email', v)} type="email" />
                  <InputField label="Phone" value={form.phone} onChange={v => updateField('phone', v)} type="tel" />
                  <div className="sm:col-span-2">
                    <InputField label="Address" value={form.address} onChange={v => updateField('address', v)} />
                  </div>
                  <InputField label="City" value={form.city} onChange={v => updateField('city', v)} />
                  <InputField label="State / Province" value={form.state} onChange={v => updateField('state', v)} />
                  <InputField label="ZIP / Postal Code" value={form.zip} onChange={v => updateField('zip', v)} />
                  <InputField label="Country" value={form.country} onChange={v => updateField('country', v)} />
                </div>
                <CTAButton onClick={() => setStep('payment')} size="lg" fullWidth>
                  Continue to Payment
                </CTAButton>
              </div>
            )}

            {step === 'payment' && (
              <div className="animate-fade-in space-y-6">
                <h2 className="text-heading-md font-medium flex items-center gap-2">
                  <Lock size={18} />
                  Payment Details
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <InputField
                      label="Card Number"
                      value={form.cardNumber}
                      onChange={v => updateField('cardNumber', v)}
                      placeholder="1234 5678 9012 3456"
                      icon={<CreditCard size={16} className="text-arena-stone" />}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <InputField label="Name on Card" value={form.cardName} onChange={v => updateField('cardName', v)} />
                  </div>
                  <InputField label="Expiry Date" value={form.expiry} onChange={v => updateField('expiry', v)} placeholder="MM/YY" />
                  <InputField label="CVV" value={form.cvv} onChange={v => updateField('cvv', v)} placeholder="123" />
                </div>
                <CTAButton onClick={handlePlaceOrder} size="lg" fullWidth>
                  <Lock size={16} className="mr-2" />
                  Place Order &mdash; ${total.toFixed(2)}
                </CTAButton>
                <p className="text-caption text-center text-arena-stone">
                  This is a demo. No real payment will be processed.
                </p>
              </div>
            )}
          </div>

          <div className="lg:sticky lg:top-28 h-fit">
            <div className="bg-arena-cream/40 p-6 sm:p-8 rounded-lg space-y-4">
              <h3 className="text-heading-md font-medium mb-4">Order Summary</h3>
              {items.map(item => (
                <div key={item.product.id} className="flex gap-3">
                  <div className="w-14 h-18 rounded overflow-hidden bg-arena-cream flex-shrink-0">
                    <img src={item.product.images[0]} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-body-sm font-medium truncate">{item.product.name}</p>
                    <p className="text-body-sm text-arena-stone">Qty: {item.quantity}</p>
                  </div>
                  <span className="text-body-sm font-medium">
                    ${((item.product.discount ? item.product.price * (1 - item.product.discount / 100) : item.product.price) * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
              <div className="border-t border-arena-beige pt-4 space-y-2 text-body-sm">
                <div className="flex justify-between">
                  <span className="text-arena-stone">Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-arena-stone">Shipping</span>
                  <span className={shipping === 0 ? 'text-emerald-600' : ''}>
                    {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
              </div>
              <div className="border-t border-arena-beige pt-4 flex justify-between text-body-lg font-medium">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InputField({
  label, value, onChange, type = 'text', placeholder = '', icon,
}: {
  label: string; value: string; onChange: (v: string) => void;
  type?: string; placeholder?: string; icon?: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-body-sm text-arena-charcoal mb-1.5">{label}</label>
      <div className="relative">
        {icon && <div className="absolute left-3 top-1/2 -translate-y-1/2">{icon}</div>}
        <input
          type={type}
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          className={`w-full border border-arena-beige bg-arena-white px-4 py-3 text-body-md focus:outline-none focus:border-arena-dark transition-colors ${icon ? 'pl-10' : ''}`}
        />
      </div>
    </div>
  );
}
