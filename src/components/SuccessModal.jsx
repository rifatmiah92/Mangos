import { useEffect } from 'react';
import { CheckCircle2, ShieldCheck, MailOpen, PhoneCall, Gift, ArrowRight, MessageSquare, ExternalLink } from 'lucide-react';

export default function SuccessModal({ order, onClose }) {
  if (!order) return null;

  const adminWhatsAppNumber = "8801314078510";

  const getWhatsAppURL = () => {
    const text = `*SovereignMango New Order Notice*\n` +
      `----------------------------------------\n` +
      `*Order ID:* ${order.orderId}\n` +
      `*Product Details:* ${order.productName} (${order.weight})\n` +
      `*Quantity:* ${order.quantity}\n` +
      `*Total Price:* ${order.total} BDT\n` +
      `*Payment Method:* Cash on Delivery (COD)\n` +
      `*Date:* ${order.date || new Date().toLocaleString()}\n` +
      `----------------------------------------\n` +
      `*Customer Contact & Details:*\n` +
      `*Name:* ${order.billing?.fullName || 'N/A'}\n` +
      `*Phone:* ${order.billing?.phone || 'N/A'}\n` +
      `*Address:* ${order.billing?.address || 'N/A'}\n` +
      `----------------------------------------\n` +
      `Please confirm the order. Thank you!`;

    return `https://wa.me/${adminWhatsAppNumber}?text=${encodeURIComponent(text)}`;
  };

  useEffect(() => {
    // Graceful automatic redirect attempt after 1.5 seconds
    const redirectTimer = setTimeout(() => {
      try {
        window.open(getWhatsAppURL(), '_blank');
      } catch (e) {
        console.warn("Auto-redirect was blocked by browser policies.", e);
      }
    }, 1500);

    return () => clearTimeout(redirectTimer);
  }, [order]);

  return (
    <div
      id="order-success-modal-overlay"
      className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-stone-900/40 backdrop-blur-sm animate-in fade-in duration-200"
    >
      {/* Modal Card container */}
      <div
        id="order-success-modal-container"
        className="relative bg-white rounded-none max-w-xl w-full p-6 sm:p-8 overflow-hidden shadow-2xl border border-stone-250 text-center space-y-6 animate-in zoom-in-95 duration-200"
      >
        
        {/* Confetti decoration */}
        <div className="flex flex-col items-center">
          <div className="p-3 bg-stone-50 border border-stone-220 text-emerald-800 rounded-none w-16 h-16 flex items-center justify-center animate-bounce mb-4">
            <CheckCircle2 className="w-8 h-8 text-brand-green" />
          </div>
          
          <h2 className="text-2xl sm:text-3xl font-light text-stone-900 font-serif tracking-tight">
            Order Successful!
          </h2>
          <p className="text-xs text-stone-500 font-sans mt-1">
            Thank you for shopping with SovereignMango!
          </p>
        </div>

        {/* Order Details Display Box */}
        <div className="p-4 sm:p-5 bg-stone-50 border border-stone-200 rounded-none text-left space-y-3 font-sans">
          
          {/* Order ID strip */}
          <div className="flex items-center justify-between pb-2 border-b border-stone-200">
            <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest font-mono">Order ID Code</span>
            <span className="text-xs font-bold text-stone-950 font-mono tracking-tight bg-white border border-stone-200 px-2.5 py-0.5 rounded-none select-all w-fit">
              {order.orderId}
            </span>
          </div>

          {/* Product Bought line */}
          <div className="flex items-center justify-between text-xs text-stone-650">
            <span>Product Bundle:</span>
            <span className="font-bold text-stone-955 text-right">
              {order.productName} ({order.weight}) × {order.quantity}
            </span>
          </div>

          {/* Billing details block */}
          <div className="pt-2 border-t border-dashed border-stone-250 text-xs text-stone-500 space-y-1">
            <span className="block font-bold text-stone-405 uppercase text-[9px] tracking-widest">Delivery Coordinates</span>
            <p><strong>Customer Name:</strong> {order.billing?.fullName}</p>
            <p className="truncate"><strong>Shipping Address:</strong> {order.billing?.address}</p>
            <p><strong>Verification Contact:</strong> {order.billing?.phone}</p>
          </div>

          {/* Grand Total */}
          <div className="pt-2 border-t border-stone-200 flex items-baseline justify-between text-emerald-850">
            <span className="text-[10px] font-bold font-sans uppercase tracking-widest">Amount Paid on COD</span>
            <span className="text-base sm:text-md font-bold font-mono text-brand-terracotta">
              {order.total} BDT
            </span>
          </div>

        </div>

        {/* Informational Micro trust banner */}
        <div className="grid grid-cols-2 gap-3 text-left">
          <div className="p-3 border border-stone-200 bg-stone-50/50 rounded-none flex items-start space-x-2.5">
            <PhoneCall className="w-3.5 h-3.5 text-brand-green flex-shrink-0 mt-0.5" />
            <div className="space-y-0.5 font-sans leading-none">
              <span className="block text-[9px] font-bold text-stone-705 uppercase tracking-wide">Verification Callback</span>
              <p className="text-[9px] text-stone-500 font-medium">We will call within 1 hour.</p>
            </div>
          </div>

          <div className="p-3 border border-stone-200 bg-stone-50/50 rounded-none flex items-start space-x-2.5">
            <Gift className="w-3.5 h-3.5 text-amber-650 flex-shrink-0 mt-0.5" />
            <div className="space-y-0.5 font-sans leading-none">
              <span className="block text-[9px] font-bold text-stone-705 uppercase tracking-wide">Loyalty Pack</span>
              <p className="text-[9px] text-stone-500 font-medium">Free hand-harvest leaflet included!</p>
            </div>
          </div>
        </div>

        {/* Dynamic WhatsApp dispatch feedback banner */}
        <div className="bg-brand-green/10 border border-brand-green/20 p-3 text-left font-sans space-y-1">
          <span className="text-[10px] font-bold text-brand-green uppercase tracking-widest flex items-center">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-green animate-ping mr-1.5 inline-block"></span>
            WhatsApp Order Dispatching
          </span>
          <p className="text-[10px] text-brand-dark/70 leading-relaxed font-sans">
            Redirecting to WhatsApp to submit details directly to Admin (<strong className="text-brand-dark">+8801314078510</strong>). If a block prevents this action, click the button below.
          </p>
        </div>

        {/* Primary CTA Buttons */}
        <div className="pt-2 space-y-2">
          <a
            href={getWhatsAppURL()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 bg-brand-green hover:bg-brand-green/90 text-stone-50 rounded-none text-xs font-bold uppercase tracking-widest transition-all active:scale-97 flex items-center justify-center space-x-2 shadow-sm font-sans"
          >
            <MessageSquare className="w-4 h-4 text-white" />
            <span>Confirm Order on WhatsApp</span>
            <ExternalLink className="w-3.5 h-3.5 text-white/80" />
          </a>

          <button
            id="success-modal-close"
            onClick={onClose}
            className="w-full py-3 bg-brand-dark hover:bg-brand-dark/90 text-stone-50 rounded-none text-xs font-bold uppercase tracking-widest transition-all active:scale-97 flex items-center justify-center space-x-2"
          >
            <span>Continue Exploring Store</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
}
