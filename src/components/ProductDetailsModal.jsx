import { useState } from 'react';
import { X, Weight, ShieldCheck, Truck, ShoppingCart } from 'lucide-react';

export default function ProductDetailsModal({ product, onClose, onOrderNow }) {
  if (!product) return null;
  const [imgError, setImgError] = useState(false);

  return (
    <div
      id="product-details-modal-overlay"
      className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-stone-900/40 backdrop-blur-sm animate-in fade-in duration-200"
    >
      {/* Modal Container */}
      <div
        id="product-details-modal-container"
        className="relative bg-white rounded-none max-w-2xl w-full overflow-hidden shadow-2xl border border-stone-200 flex flex-col md:flex-row animate-in zoom-in-95 duration-200"
      >
        
        {/* Close Button */}
        <button
          id="close-details-modal"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-none bg-white hover:bg-stone-100 text-stone-700 hover:text-emerald-800 border border-stone-200 shadow-sm transition-all active:scale-95"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Visual/Image Container */}
        <div className="md:w-[45%] bg-stone-50 border-r border-stone-200 flex flex-col justify-center items-center p-6 relative min-h-[220px]">
          
          {!imgError ? (
            <img 
              src={`/images/${product.id}.jpg`} 
              alt={product.name} 
              onError={() => setImgError(true)} 
              className="absolute inset-0 w-full h-full object-cover z-0"
              referrerPolicy="no-referrer"
            />
          ) : null}

          {/* Gradient filter for text readability if image exists */}
          {!imgError && <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent z-1"></div>}

          {/* Fallback graphical details */}
          {imgError ? (
            <div className="relative z-10 text-center flex flex-col items-center">
              {/* Visualized Box */}
              <div className="w-20 h-20 bg-stone-150 border border-stone-250 flex items-center justify-center mb-4 text-stone-800">
                <Weight className="w-8 h-8" />
              </div>
              
              <span className="block text-2xl font-bold font-mono tracking-wider text-stone-900 leading-none">
                {product.weight}
              </span>
              <span className="block text-[9px] font-bold text-emerald-800 tracking-widest uppercase mt-2">
                Select Package
              </span>
            </div>
          ) : (
            // Small subtle text overlay at bottom when image loads successfully
            <div className="absolute bottom-4 left-4 right-4 z-10 text-white font-sans text-center">
              <span className="block text-sm font-bold font-mono tracking-wider">{product.weight}</span>
              <span className="block text-[8px] font-bold text-amber-400 uppercase tracking-widest mt-1">Premium Sun-Kissed Selection</span>
            </div>
          )}

          {/* Rating tag overlay only when showing fallback */}
          {imgError && (
            <div className="absolute bottom-4 left-4 right-4 bg-white p-2 px-3 rounded-none border border-stone-200 shadow-sm flex items-center justify-center space-x-2">
              <div className="flex text-amber-500">
                {"★★★★★".split("").map((s, i) => (
                  <span key={i} className="text-xs">★</span>
                ))}
              </div>
              <span className="text-[9px] font-bold text-stone-500 uppercase tracking-wider font-mono">Premium harvest rated</span>
            </div>
          )}

        </div>

        {/* Right Info Details */}
        <div className="md:w-[55%] p-6 sm:p-8 flex flex-col justify-between">
          
          <div className="space-y-4">
            
            {/* Stock Tag & Category */}
            <div className="flex items-center space-x-2">
              <span className="text-[10px] bg-stone-50 border border-stone-200 text-emerald-850 font-bold px-2 py-0.5 rounded-none uppercase tracking-widest">
                Fresh Harvest
              </span>
              <span className="text-xs text-stone-300">•</span>
              <span className="text-xs text-stone-500 font-mono uppercase tracking-wider">
                {product.stockStatus}
              </span>
            </div>

            {/* Product Title */}
            <h3 className="text-2xl font-serif font-bold text-stone-900 tracking-tight leading-tight">
              {product.name}
            </h3>

            {/* Price section */}
            <div className="py-2 px-3 bg-stone-50 border border-stone-200 rounded-none flex items-baseline space-x-2">
              <span className="text-xl font-bold text-stone-900 font-mono">
                {product.price}
              </span>
              <span className="text-[10px] font-bold text-stone-400 uppercase font-mono">
                BDT
              </span>
              <span className="text-xs text-stone-400 font-sans">/ Free Home Delivery</span>
            </div>

            {/* Full product description */}
            <div className="space-y-2">
              <span className="text-[9px] font-bold text-stone-400 uppercase tracking-widest font-sans block">Product Description</span>
              <p className="text-xs sm:text-sm text-stone-60 leading-relaxed font-sans">
                {product.description}
              </p>
            </div>

            {/* Technical perks list */}
            <div className="space-y-2 pt-3 border-t border-stone-150">
              <div className="flex items-start space-x-2">
                <Truck className="w-3.5 h-3.5 text-emerald-800 mt-0.5 flex-shrink-0" />
                <p className="text-xs text-stone-505 font-sans leading-relaxed">
                  <strong>Delivery:</strong> {product.deliveryInfo}
                </p>
              </div>
              <div className="flex items-start space-x-2">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-800 mt-0.5 flex-shrink-0" />
                <p className="text-xs text-stone-505 font-sans leading-relaxed">
                  <strong>Safety:</strong> Clean hot water-treated. Pesticide and carbide-free.
                </p>
              </div>
            </div>

          </div>

          {/* Action button */}
          <div className="mt-6">
            <button
              id={`modal-order-btn-${product.id}`}
              onClick={() => {
                onOrderNow(product);
                onClose();
              }}
              className="w-full flex items-center justify-center space-x-2 py-3 bg-emerald-850 hover:bg-emerald-950 text-stone-50 rounded-none font-bold text-xs uppercase tracking-widest transition-all shadow-none active:scale-97"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>Order Pack Now</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
