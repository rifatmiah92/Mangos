import { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X } from 'lucide-react';
import logoImage from '../assets/images/sovereign_logo_1780382144757.png';

export default function Header({ currentPath, navigate }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoSrc, setLogoSrc] = useState('/images/logo.png');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId) => {
    setMobileMenuOpen(false);
    if (currentPath !== '/') {
      navigate('/');
      // Allow route render to finish then scroll
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header
      id="header-section"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-t-4 border-brand-terracotta ${
        isScrolled
          ? 'bg-warm-card/95 backdrop-blur-md shadow-[0_1px_8px_rgba(53,43,34,0.05)] border-b border-brand-tan py-1'
          : 'bg-warm-card py-2 border-b border-brand-tan/60'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo & Info Group */}
          <div className="flex items-center">
            <div 
              onClick={() => navigate('/')} 
              className="flex items-center cursor-pointer"
              id="header-logo-container"
            >
              <img 
                src={logoSrc} 
                alt="SovereignMango" 
                onError={() => {
                  if (logoSrc !== logoImage) {
                    setLogoSrc(logoImage);
                  }
                }}
                className="w-[160px] h-[44px] object-contain"
                style={{ width: '160px', height: '44px' }}
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
              id="nav-home"
              onClick={() => handleNavClick('hero')}
              className="text-xs font-bold uppercase tracking-widest text-brand-dark/70 hover:text-brand-terracotta pb-1 border-b-2 border-transparent hover:border-brand-terracotta transition-all duration-200"
            >
              Home
            </button>
            <button
              id="nav-products"
              onClick={() => handleNavClick('products')}
              className="text-xs font-bold uppercase tracking-widest text-brand-dark/70 hover:text-brand-terracotta pb-1 border-b-2 border-transparent hover:border-brand-terracotta transition-all duration-200"
            >
              Products
            </button>
            <button
              id="nav-about"
              onClick={() => handleNavClick('about')}
              className="text-xs font-bold uppercase tracking-widest text-brand-dark/70 hover:text-brand-terracotta pb-1 border-b-2 border-transparent hover:border-brand-terracotta transition-all duration-200"
            >
              Our Story
            </button>
            <button
              id="nav-why-choose-us"
              onClick={() => handleNavClick('why-choose-us')}
              className="text-xs font-bold uppercase tracking-widest text-brand-dark/70 hover:text-brand-terracotta pb-1 border-b-2 border-transparent hover:border-brand-terracotta transition-all duration-200"
            >
              Why Us
            </button>
            <button
              id="nav-contact"
              onClick={() => handleNavClick('contact')}
              className="text-xs font-bold uppercase tracking-widest text-brand-dark/70 hover:text-brand-terracotta pb-1 border-b-2 border-transparent hover:border-brand-terracotta transition-all duration-200"
            >
              Contact
            </button>
          </nav>

          {/* Checkout Status Indicator / CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              id="header-checkout-btn"
              onClick={() => navigate('/checkout')}
              className="flex items-center space-x-2 px-5 py-2.5 bg-brand-terracotta hover:bg-brand-terracotta/90 text-stone-50 text-[11px] font-bold uppercase tracking-widest rounded-none shadow-sm transition-all duration-200 active:scale-95"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-stone-100" />
              <span>Checkout Order</span>
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="md:hidden flex items-center">
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-brand-dark hover:bg-brand-tan/30"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div id="mobile-drawer" className="md:hidden bg-warm-card border-t border-brand-tan px-4 pt-2 pb-6 space-y-3 shadow-lg absolute w-full left-0 animate-in face-in slide-in-from-top-4 duration-200">
          <button
            id="mobile-nav-home"
            onClick={() => handleNavClick('hero')}
            className="block w-full text-left py-2 px-3 text-xs font-bold uppercase tracking-widest text-brand-dark hover:bg-brand-tan/20 hover:text-brand-terracotta transition-colors"
          >
            Home
          </button>
          <button
            id="mobile-nav-products"
            onClick={() => handleNavClick('products')}
            className="block w-full text-left py-2 px-3 text-xs font-bold uppercase tracking-widest text-brand-dark hover:bg-brand-tan/20 hover:text-brand-terracotta transition-colors"
          >
            Products
          </button>
          <button
            id="mobile-nav-about"
            onClick={() => handleNavClick('about')}
            className="block w-full text-left py-2 px-3 text-xs font-bold uppercase tracking-widest text-brand-dark hover:bg-brand-tan/20 hover:text-brand-terracotta transition-colors"
          >
            Our Story
          </button>
          <button
            id="mobile-nav-why-us"
            onClick={() => handleNavClick('why-choose-us')}
            className="block w-full text-left py-2 px-3 text-xs font-bold uppercase tracking-widest text-brand-dark hover:bg-brand-tan/20 hover:text-brand-terracotta transition-colors"
          >
            Why Choose Us
          </button>
          <button
            id="mobile-nav-contact"
            onClick={() => handleNavClick('contact')}
            className="block w-full text-left py-2 px-3 text-xs font-bold uppercase tracking-widest text-brand-dark hover:bg-brand-tan/20 hover:text-brand-terracotta transition-colors"
          >
            Contact
          </button>
          <button
            id="mobile-nav-checkout"
            onClick={() => {
              setMobileMenuOpen(false);
              navigate('/checkout');
            }}
            className="flex items-center justify-center space-x-2 w-full py-3.5 bg-brand-terracotta hover:bg-brand-terracotta/90 text-stone-50 rounded-none text-center text-xs font-bold uppercase tracking-widest transition-all shadow-md mt-2"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Go to Checkout</span>
          </button>
        </div>
      )}
    </header>
  );
}
