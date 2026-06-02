import { useState } from 'react';
import { Tag, Weight, Info, ShoppingCart } from 'lucide-react';

export default function ProductCard({ product, onDetailsClick, onOrderConfirm }) {
  const isLimited = product.stockStatus === "Limited Stock";
  const isPopular = product.id === "12-kg-mango";
  const [imgError, setImgError] = useState(false);

  return (
    <div
      id={`product-card-${product.id}`}
      className="group bg-warm-card rounded-none border border-brand-tan shadow-sm hover:border-brand-terracotta hover:shadow-[0_4px_16px_rgba(154,43,22,0.06)] transition-all duration-300 flex flex-col overflow-hidden h-full relative"
    >
      
      {/* Product Image Section */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-warm-bg/40 flex items-center justify-center border-b border-brand-tan/10">
        
        {/* Actual uploaded image from public folder if present */}
        {!imgError ? (
          <img 
            src={`/images/${product.id}.jpg`} 
            alt={product.name} 
            onError={() => setImgError(true)} 
            className="absolute inset-0 w-full h-full object-cover z-0 transition-transform duration-500 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
        ) : null}

        {/* Soft background glow (if image is missing, this is the main visual) */}
        <div className={`absolute inset-0 bg-gradient-to-br ${product.imageColor} opacity-5 group-hover:opacity-10 transition-opacity duration-300 z-0`}></div>
        
        {/* Graphical Representation of Product (Shown as fallback if no image or during loading) */}
        {imgError && (
          <div className="relative z-10 text-center flex flex-col items-center p-4">
            <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${product.imageColor} shadow-md flex items-center justify-center mb-2 transform group-hover:rotate-6 transition-transform duration-300`}>
              <span className="text-white text-[10px] font-bold font-mono">{product.weight}</span>
            </div>
            <p className="text-[9px] text-brand-dark/60 font-mono uppercase tracking-wider">
              Premium Handpicked Box
            </p>
          </div>
        )}

        {/* Most Popular Highlight Tag */}
        {isPopular && (
          <div className="absolute bottom-3 left-3 z-20">
            <span className="inline-flex items-center px-2 py-1 bg-brand-terracotta text-stone-50 text-[8px] font-bold uppercase tracking-widest shadow-sm">
              ★ Most Popular Pack
            </span>
          </div>
        )}

        {/* Stock Badge */}
        <div className="absolute top-3 left-3 z-20">
          <span className={`inline-flex items-center px-2 py-1 rounded-none text-[9px] font-bold uppercase tracking-widest shadow-sm ${
            isLimited 
              ? 'bg-brand-amber/10 text-brand-terracotta border border-brand-amber/30 backdrop-blur-xs' 
              : 'bg-brand-green/10 text-brand-green border border-brand-green/20 backdrop-blur-xs'
          }`}>
            <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${isLimited ? 'bg-brand-amber' : 'bg-brand-green'} animate-pulse`}></span>
            {product.stockStatus}
          </span>
        </div>

        {/* Weight Badge */}
        <div className="absolute top-3 right-3 z-20">
          <span className="inline-flex items-center px-2 py-1 rounded-none text-[9px] font-bold border border-brand-tan bg-warm-card text-brand-dark/90 shadow-sm font-mono">
            <Weight className="w-3 h-3 text-brand-dark/40 mr-1" />
            {product.weight}
          </span>
        </div>

      </div>

      {/* Product Details Section */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        
        <div className="space-y-2">
          {/* Product Name */}
          <h3 className="font-serif italic font-bold text-lg sm:text-xl text-brand-dark group-hover:text-brand-terracotta transition-colors leading-snug">
            {product.name}
          </h3>

          {/* Description */}
          <p className="text-xs text-brand-dark/70 leading-relaxed font-sans line-clamp-3">
            {product.shortDescription}
          </p>
        </div>

        {/* Price & Weight indicators */}
        <div className="flex items-center justify-between py-2 border-y border-brand-tan/50 font-sans">
          <div className="flex flex-col">
            <span className="text-[9px] text-stone-500 uppercase tracking-widest font-semibold">Pricing</span>
            <span className="text-lg font-bold text-brand-dark font-serif">
              {product.price} <span className="text-[10px] text-stone-500 font-mono font-normal">BDT</span>
            </span>
          </div>
          <div className="text-right">
            <span className="text-[9px] text-stone-500 uppercase tracking-widest font-semibold block">Shipping</span>
            <span className="text-[10px] font-bold text-brand-green uppercase tracking-wider">FREE Delivery</span>
          </div>
        </div>

        {/* Buttons Action Group */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          {/* Details Button */}
          <button
            id={`product-card-details-btn-${product.id}`}
            onClick={() => onDetailsClick(product)}
            className="flex items-center justify-center space-x-1 px-2.5 py-2.5 bg-warm-bg hover:bg-brand-tan/40 text-brand-dark/80 text-[10px] font-bold uppercase tracking-widest rounded-none transition-colors border border-brand-tan active:scale-97"
          >
            <Info className="w-3.5 h-3.5 text-brand-dark/40" />
            <span>Details</span>
          </button>

          {/* Order Now Button */}
          <button
            id={`product-card-order-btn-${product.id}`}
            onClick={() => onOrderConfirm(product)}
            className="flex items-center justify-center space-x-1 px-2.5 py-2.5 bg-brand-terracotta hover:bg-brand-terracotta/90 text-stone-50 text-[10px] font-bold uppercase tracking-widest rounded-none transition-all shadow-sm active:scale-97"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            <span>Order</span>
          </button>
        </div>

      </div>

    </div>
  );
}
