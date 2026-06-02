import ProductCard from './ProductCard';
import { PRODUCTS } from '../constants/products';

export default function Products({ onDetailsClick, onOrderConfirm }) {
  return (
    <section id="products" className="py-16 md:py-24 bg-warm-bg border-b border-brand-tan">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16 space-y-4">
          <div className="inline-flex items-center space-x-1.5 bg-brand-terracotta/10 text-brand-terracotta text-[10px] font-bold px-3.5 py-1.5 rounded-none uppercase tracking-widest border border-brand-terracotta/20">
            <span>Summer Harvest Catalog</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-brand-dark tracking-tight font-serif">
            Our Premium <span className="font-serif italic text-brand-green">Mango Bundles</span>
          </h2>
          <p className="text-xs sm:text-sm text-brand-dark/80 font-sans leading-relaxed">
            Every bundle is hand-selected, doubly inspected, and naturally ripened in traditional straw. Pure organic sweetness delivered direct to your home.
          </p>
        </div>

        {/* Responsive Product Grid */}
        <div id="product-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {PRODUCTS.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onDetailsClick={onDetailsClick}
              onOrderConfirm={onOrderConfirm}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
