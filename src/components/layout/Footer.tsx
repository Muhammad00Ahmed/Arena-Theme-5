import { Link } from 'react-router-dom';
import { Instagram, Twitter } from 'lucide-react';

const footerLinks = {
  Shop: [
    { label: 'Women', path: '/shop?gender=women' },
    { label: 'Men', path: '/shop?gender=men' },
    { label: 'New Arrivals', path: '/shop?category=new-arrivals' },
    { label: 'Best Sellers', path: '/shop' },
  ],
  Company: [
    { label: 'About', path: '/about' },
    { label: 'Sustainability', path: '/about' },
    { label: 'Careers', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ],
  Support: [
    { label: 'Shipping & Returns', path: '/contact' },
    { label: 'Size Guide', path: '/shop' },
    { label: 'FAQ', path: '/contact' },
    { label: 'Store Locator', path: '/contact' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-arena-dark text-arena-cream/80">
      <div className="arena-container py-16 sm:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          <div className="lg:col-span-2">
            <Link to="/" className="font-display text-heading-lg text-arena-white tracking-wider">
              AR&Eacute;NA
            </Link>
            <p className="mt-4 text-body-md leading-relaxed max-w-sm text-arena-cream/60">
              Modern silhouettes. Everyday elegance. Timeless fashion crafted with intention and purpose.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="w-10 h-10 border border-arena-cream/20 rounded-full flex items-center justify-center hover:border-arena-cream/50 transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 border border-arena-cream/20 rounded-full flex items-center justify-center hover:border-arena-cream/50 transition-colors">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-caption uppercase tracking-widest text-arena-cream/40 mb-5">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map(link => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="text-body-sm text-arena-cream/60 hover:text-arena-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-arena-cream/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-body-sm text-arena-cream/40">
            &copy; {new Date().getFullYear()} AR&Eacute;NA. All rights reserved.
          </p>
          <div className="flex gap-6">
            <span className="text-body-sm text-arena-cream/40 cursor-pointer hover:text-arena-cream/60 transition-colors">Privacy</span>
            <span className="text-body-sm text-arena-cream/40 cursor-pointer hover:text-arena-cream/60 transition-colors">Terms</span>
            <span className="text-body-sm text-arena-cream/40 cursor-pointer hover:text-arena-cream/60 transition-colors">Cookies</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
