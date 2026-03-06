import { useState } from 'react';
import { Mail, Phone, MapPin, Send, Check } from 'lucide-react';
import CTAButton from '../components/ui/CTAButton';
import { useInView } from '../hooks/useInView';

export default function ContactPage() {
  return (
    <div className="pt-20 lg:pt-24">
      <HeaderSection />
      <div className="arena-container py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <ContactForm />
          <ContactInfo />
        </div>
      </div>
      <MapPlaceholder />
    </div>
  );
}

function HeaderSection() {
  const { ref, isInView } = useInView();

  return (
    <div ref={ref} className="arena-container py-8 sm:py-12 border-b border-arena-cream">
      <div className={`max-w-2xl transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
        <p className="arena-label mb-3">Get in Touch</p>
        <h1 className="arena-heading text-display-sm sm:text-display-md">We'd Love to Hear from You</h1>
        <p className="mt-4 text-body-lg text-arena-stone">
          Whether you have a question about sizing, an order inquiry, or simply want to share your thoughts — we're here to help.
        </p>
      </div>
    </div>
  );
}

function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '', email: '', subject: '', message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-12 animate-fade-in">
        <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mb-6">
          <Check size={28} className="text-emerald-600" />
        </div>
        <h3 className="arena-heading text-heading-md mb-2">Message Sent</h3>
        <p className="text-body-md text-arena-stone max-w-sm">
          Thank you for reaching out. Our team will respond within 24-48 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-body-sm text-arena-charcoal mb-1.5">Name</label>
          <input
            type="text"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            required
            className="w-full border border-arena-beige bg-arena-white px-4 py-3 text-body-md focus:outline-none focus:border-arena-dark transition-colors"
          />
        </div>
        <div>
          <label className="block text-body-sm text-arena-charcoal mb-1.5">Email</label>
          <input
            type="email"
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
            required
            className="w-full border border-arena-beige bg-arena-white px-4 py-3 text-body-md focus:outline-none focus:border-arena-dark transition-colors"
          />
        </div>
      </div>
      <div>
        <label className="block text-body-sm text-arena-charcoal mb-1.5">Subject</label>
        <input
          type="text"
          value={form.subject}
          onChange={e => setForm({ ...form, subject: e.target.value })}
          required
          className="w-full border border-arena-beige bg-arena-white px-4 py-3 text-body-md focus:outline-none focus:border-arena-dark transition-colors"
        />
      </div>
      <div>
        <label className="block text-body-sm text-arena-charcoal mb-1.5">Message</label>
        <textarea
          value={form.message}
          onChange={e => setForm({ ...form, message: e.target.value })}
          required
          rows={6}
          className="w-full border border-arena-beige bg-arena-white px-4 py-3 text-body-md focus:outline-none focus:border-arena-dark transition-colors resize-none"
        />
      </div>
      <CTAButton type="submit" size="lg">
        <Send size={16} className="mr-2" />
        Send Message
      </CTAButton>
    </form>
  );
}

function ContactInfo() {
  const { ref, isInView } = useInView();

  const details = [
    {
      icon: Mail,
      title: 'Email',
      lines: ['hello@arena-fashion.com', 'support@arena-fashion.com'],
    },
    {
      icon: Phone,
      title: 'Phone',
      lines: ['+1 (212) 555-0187', 'Mon-Fri: 9am - 6pm EST'],
    },
    {
      icon: MapPin,
      title: 'Studio',
      lines: ['ARENA Design Studio', '142 Mercer Street', 'New York, NY 10012'],
    },
  ];

  return (
    <div ref={ref} className="space-y-8 lg:pl-8">
      {details.map((item, i) => (
        <div
          key={item.title}
          className={`flex gap-5 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
          style={{ transitionDelay: `${i * 100}ms` }}
        >
          <div className="w-12 h-12 rounded-full bg-arena-cream flex items-center justify-center flex-shrink-0">
            <item.icon size={20} className="text-arena-charcoal" />
          </div>
          <div>
            <h4 className="text-body-md font-medium mb-1">{item.title}</h4>
            {item.lines.map(line => (
              <p key={line} className="text-body-sm text-arena-stone">{line}</p>
            ))}
          </div>
        </div>
      ))}

      <div className={`mt-10 p-6 bg-arena-cream/50 rounded-lg transition-all duration-700 delay-300 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
        <h4 className="text-body-md font-medium mb-2">Shipping & Returns</h4>
        <p className="text-body-sm text-arena-stone leading-relaxed">
          Free standard shipping on all orders over $150. Returns accepted within 30 days of delivery.
          Items must be unworn, unwashed, and with original tags attached. For full details, visit our
          shipping & returns page.
        </p>
      </div>
    </div>
  );
}

function MapPlaceholder() {
  return (
    <div className="h-[400px] bg-arena-cream relative overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <MapPin size={40} className="mx-auto text-arena-stone mb-3" />
          <p className="text-body-md text-arena-charcoal font-medium">142 Mercer Street, New York</p>
          <p className="text-body-sm text-arena-stone mt-1">SoHo Design District</p>
        </div>
      </div>
      <div className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'radial-gradient(circle, #9e9589 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />
    </div>
  );
}
