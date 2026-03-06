import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X, Search } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const navLinks = [
  { label: 'Shop', path: '/shop' },
  { label: 'Women', path: '/shop?gender=women' },
  { label: 'Men', path: '/shop?gender=men' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { totalItems } = useCart();
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
  }, [location]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-arena ${
        isScrolled || !isHome
          ? 'bg-arena-white/95 backdrop-blur-md shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="arena-container">
        <nav className="flex items-center justify-between h-16 sm:h-18 lg:h-20">
          <button
            onClick={() => setIsMobileOpen(true)}
            className="lg:hidden p-2 -ml-2"
          >
            <Menu size={22} className={isScrolled || !isHome ? 'text-arena-dark' : 'text-arena-white'} />
          </button>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.slice(0, 3).map(link => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-body-sm font-medium tracking-wide transition-colors duration-200 relative group ${
                  isScrolled || !isHome
                    ? 'text-arena-charcoal hover:text-arena-dark'
                    : 'text-arena-white/90 hover:text-arena-white'
                }`}
              >
                {link.label}
                <span className={`absolute -bottom-1 left-0 h-px transition-all duration-300 ${
                  isScrolled || !isHome ? 'bg-arena-dark' : 'bg-arena-white'
                } ${location.pathname === link.path || location.search.includes(link.path.split('?')[1] || '__none__') ? 'w-full' : 'w-0 group-hover:w-full'}`} />
              </Link>
            ))}
          </div>

          <Link
            to="/"
            className={`text-heading-md sm:text-heading-lg font-display font-medium tracking-wider transition-colors duration-200 ${
              isScrolled || !isHome ? 'text-arena-dark' : 'text-arena-white'
            }`}
          >
            AR&Eacute;NA
          </Link>

          <div className="flex items-center gap-2 sm:gap-4">
            <div className="hidden lg:flex items-center gap-8 mr-4">
              {navLinks.slice(3).map(link => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-body-sm font-medium tracking-wide transition-colors duration-200 relative group ${
                    isScrolled || !isHome
                      ? 'text-arena-charcoal hover:text-arena-dark'
                      : 'text-arena-white/90 hover:text-arena-white'
                  }`}
                >
                  {link.label}
                  <span className={`absolute -bottom-1 left-0 h-px transition-all duration-300 ${
                    isScrolled || !isHome ? 'bg-arena-dark' : 'bg-arena-white'
                  } ${location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'}`} />
                </Link>
              ))}
            </div>

            <button className={`p-2 transition-colors ${
              isScrolled || !isHome ? 'text-arena-dark' : 'text-arena-white'
            }`}>
              <Search size={20} />
            </button>

            <Link
              to="/cart"
              className={`relative p-2 transition-colors ${
                isScrolled || !isHome ? 'text-arena-dark' : 'text-arena-white'
              }`}
            >
              <ShoppingBag size={20} />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-arena-dark text-arena-white text-[10px] font-medium rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>
        </nav>
      </div>

      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-arena-dark/40 backdrop-blur-sm animate-fade-in"
            onClick={() => setIsMobileOpen(false)}
          />
          <div className="absolute left-0 top-0 bottom-0 w-80 max-w-[85vw] bg-arena-white animate-slide-in-right shadow-2xl">
            <div className="flex items-center justify-between p-6 border-b border-arena-cream">
              <span className="font-display text-heading-md font-medium tracking-wider">
                AR&Eacute;NA
              </span>
              <button onClick={() => setIsMobileOpen(false)} className="p-2">
                <X size={22} />
              </button>
            </div>
            <nav className="p-6 space-y-1">
              {navLinks.map(link => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`block py-3 text-body-lg font-medium transition-colors ${
                    location.pathname === link.path
                      ? 'text-arena-dark'
                      : 'text-arena-stone hover:text-arena-dark'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
