import { useState } from 'react';
import { Phone, Mail, MapPin, ArrowUp } from 'lucide-react';
import logoImage from '../assets/images/sovereign_logo_1780382144757.png';

export default function Footer({ navigate }) {
  const [logoSrc, setLogoSrc] = useState('/images/logo.png');
  const handleNavClick = (sectionId) => {
    navigate('/');
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="footer-section" className="bg-brand-dark text-stone-300 py-12 md:py-16 font-sans border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Columns Container */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 pb-12 border-b border-white/10">
          
          {/* Logo & description column */}
          <div className="md:col-span-4 space-y-4">
            
            <div
              onClick={() => handleNavClick('hero')}
              className="flex items-center cursor-pointer w-fit"
            >
              <img 
                src={logoSrc} 
                alt="SovereignMango" 
                onError={() => {
                  if (logoSrc !== logoImage) {
                    setLogoSrc(logoImage);
                  }
                }}
                className="w-[200px] h-[55px] object-contain inline-block"
                style={{ width: "200px", height: "55px" }}
                referrerPolicy="no-referrer"
              />
            </div>

            <p className="text-xs text-stone-300/70 leading-relaxed max-w-sm">
              We connect organic mango lovers to traditional sun-kissed orchards across Rajshahi & Chapainawabganj. Sustainable harvesting, Carbide-free washing, and elite post-shipment protection.
            </p>

            {/* Simulated Payment options badge */}
            <div className="flex items-center space-x-2 pt-2 text-[9px] text-stone-400 uppercase tracking-wider font-mono">
              <span className="p-1 px-2 border border-white/10 rounded-none bg-white/5">Pay on Delivery</span>
              <span className="p-1 px-2 border border-white/10 rounded-none bg-white/5">100% Sorted</span>
              <span className="p-1 px-2 border border-white/10 rounded-none bg-white/5">Eco-Pack</span>
            </div>

          </div>

          {/* Quick links columns */}
          <div className="md:col-span-4 grid grid-cols-2 gap-4">
            
            {/* Nav links */}
            <div className="space-y-4">
              <h4 className="text-[10px] font-bold font-sans text-white uppercase tracking-widest">Quick Navigation</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <button onClick={() => handleNavClick('hero')} className="hover:text-brand-amber transition-colors text-left uppercase tracking-wider text-[10px] text-stone-300">
                    Home Page
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavClick('products')} className="hover:text-brand-amber transition-colors text-left uppercase tracking-wider text-[10px] text-stone-300">
                    Products Catalog
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavClick('about')} className="hover:text-brand-amber transition-colors text-left uppercase tracking-wider text-[10px] text-stone-300">
                    Our Story
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavClick('why-choose-us')} className="hover:text-brand-amber transition-colors text-left uppercase tracking-wider text-[10px] text-stone-300">
                    Why Choose Us
                  </button>
                </li>
              </ul>
            </div>

            {/* Assistance links */}
            <div className="space-y-4">
              <h4 className="text-[10px] font-bold font-sans text-white uppercase tracking-widest">Assistance</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <button onClick={() => handleNavClick('faq')} className="hover:text-brand-amber transition-colors text-left uppercase tracking-wider text-[10px] text-stone-300">
                    FAQs / Delivery Info
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavClick('contact')} className="hover:text-brand-amber transition-colors text-left uppercase tracking-wider text-[10px] text-stone-300">
                    Contact Lead Form
                  </button>
                </li>
                <li>
                  <button onClick={() => navigate('/checkout')} className="hover:text-brand-amber transition-colors text-left font-bold text-brand-amber uppercase tracking-widest text-[10px]">
                    Secure Checkout
                  </button>
                </li>
              </ul>
            </div>

          </div>

          {/* Contact details lists */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-[10px] font-bold font-sans text-white uppercase tracking-widest">Depot Address</h4>
            
            <ul className="space-y-3 text-xs leading-relaxed text-stone-300">
              <li className="flex items-start space-x-2.5">
                <MapPin className="w-3.5 h-3.5 text-brand-green flex-shrink-0 mt-0.5" />
                <span className="text-xs">Uttara, Sector-3, Dhaka, Bangladesh</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone className="w-3.5 h-3.5 text-brand-green flex-shrink-0" />
                <a href="tel:+8801700123456" className="hover:text-white transition-colors font-mono">
                  +880 1700 123 456
                </a>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="w-3.5 h-3.5 text-brand-green flex-shrink-0" />
                <a href="mailto:support@sovereignmango.com" className="hover:text-white transition-colors text-xs">
                  support@sovereignmango.com
                </a>
              </li>
            </ul>

            {/* Scroll back to top button */}
            <button
              onClick={scrollToTop}
              className="p-2.5 bg-white/5 border border-white/10 hover:border-brand-terracotta text-stone-300 hover:text-white transition-colors float-right max-w-fit mt-1 rounded-none"
              title="Scroll to Top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>

          </div>

        </div>

        {/* Bottom copyright details bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[10px] text-stone-400/60 font-sans gap-4 uppercase tracking-wider font-mono">
          <p>© {new Date().getFullYear()} SovereignMango. Natural Farm Harvesting.</p>
          
          <div className="flex items-center space-x-1">
            <span>Direct to your dining table with care.</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
