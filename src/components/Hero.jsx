import { ArrowRight, Star, ShieldCheck, Truck } from 'lucide-react';

export default function Hero({ onOrderNow }) {
  return (
    <section
      id="hero"
      className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden bg-warm-bg border-b border-brand-tan/80"
    >
      {/* Editorial layout elements */}
      <div className="absolute top-0 right-0 -z-10 w-96 h-96 rounded-full bg-brand-amber/10 blur-3xl"></div>
      <div className="absolute top-20 left-0 -z-10 w-80 h-80 rounded-full bg-brand-terracotta/5 blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8 text-center lg:text-left">
            
            {/* Top Badge */}
            <div className="inline-flex items-center space-x-2 bg-brand-terracotta/10 border border-brand-terracotta/25 px-3.5 py-1.5 rounded-none text-brand-terracotta text-[10px] font-bold tracking-widest uppercase shadow-sm">
              <Star className="w-3 h-3 fill-brand-terracotta text-brand-terracotta" />
              <span>Premium Organic Rajshahi Orchard</span>
            </div>

            {/* Editorial Serif Heading */}
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-light text-brand-dark tracking-tight leading-[1.1] font-serif">
              Sunshine <br />
              <span className="font-serif italic text-stone-500/90">in every single</span> <br />
              <span className="font-bold text-brand-green">Bite.</span>
            </h1>

            {/* Supporting description */}
            <p className="text-brand-dark/80 text-sm sm:text-base max-w-xl mx-auto lg:mx-0 font-sans leading-relaxed">
              Hand-picked premium Rajshahi mangoes, delivered from our trees to your table within 48 hours. Experience pure, golden sweetness of the natural harvest.
            </p>

            {/* Micro value badges */}
            <div className="grid grid-cols-3 gap-3 pt-2 max-w-md mx-auto lg:mx-0 text-left">
              <div className="p-4 bg-warm-card rounded-none border border-brand-tan shadow-sm flex flex-col items-center lg:items-start text-center lg:text-left font-sans">
                <ShieldCheck className="w-4 h-4 text-brand-green mb-1.5" />
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-dark leading-tight">Elite quality</span>
                <span className="text-[10px] text-stone-500 mt-0.5">Double inspected</span>
              </div>
              <div className="p-4 bg-warm-card rounded-none border border-brand-tan shadow-sm flex flex-col items-center lg:items-start text-center lg:text-left font-sans">
                <Truck className="w-4 h-4 text-brand-green mb-1.5" />
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-dark leading-tight">Doorstep delivery</span>
                <span className="text-[10px] text-stone-500 mt-0.5">Fast & organic</span>
              </div>
              <div className="p-4 bg-warm-card rounded-none border border-brand-tan shadow-sm flex flex-col items-center lg:items-start text-center lg:text-left font-sans">
                <span className="text-brand-terracotta font-serif italic text-base leading-none mb-1.5 font-bold">0%</span>
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-dark leading-tight">Preservatives</span>
                <span className="text-[10px] text-stone-500 mt-0.5">Chemical free</span>
              </div>
            </div>

            {/* Call to Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                id="hero-order-cta"
                onClick={onOrderNow}
                className="w-full sm:w-auto px-8 py-4 bg-brand-terracotta hover:bg-brand-terracotta/90 text-stone-50 rounded-none font-bold uppercase tracking-widest text-xs transition-all duration-200 active:scale-95 flex items-center justify-center space-x-2 shadow-sm"
              >
                <span>Explore the Harvest</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                id="hero-secondary-cta"
                onClick={() => {
                  const el = document.getElementById('about');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full sm:w-auto px-8 py-4 border border-brand-tan hover:border-brand-terracotta text-brand-dark hover:text-brand-terracotta bg-warm-card rounded-none font-bold uppercase tracking-widest text-xs transition-all duration-200 active:scale-95"
              >
                Our Story
              </button>
            </div>

          </div>

          {/* Right Aesthetic Column */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            {/* Fine border decoration layout */}
            <div className="absolute inset-4 border border-brand-tan transform translate-x-2 translate-y-2 -z-10 bg-brand-tan/20"></div>
            
            {/* Main Premium Banner Placeholder Container */}
            <div className="bg-warm-card border border-brand-tan p-6 rounded-none shadow-sm relative overflow-hidden flex flex-col justify-between aspect-square w-full max-w-md mx-auto">
              
              {/* Product Badge tag inside image */}
              <div className="absolute top-4 left-4 bg-brand-terracotta text-stone-50 text-[9px] font-bold px-3 py-1.5 uppercase tracking-widest rounded-none shadow-sm">
                Most Popular Pack
              </div>

              {/* Ripe Mango design graphic container */}
              <div className="flex-1 flex flex-col justify-center items-center py-6 text-center">
                
                {/* Simulated Beautiful Mango Illustration using pure high-contrast gradient circles */}
                <div className="relative w-40 h-40 filter drop-shadow-md mb-6">
                  {/* Mango leaf */}
                  <div className="absolute top-0 right-8 w-20 h-10 bg-brand-green rounded-full transform -rotate-45 origin-bottom-left animate-pulse"></div>
                  {/* Mango body */}
                  <div className="w-full h-full rounded-tl-[70px] rounded-br-[70px] rounded-bl-[100px] rounded-tr-[100px] bg-gradient-to-br from-amber-300 via-brand-amber to-orange-500 shadow-inner flex items-center justify-center p-6 transition-all duration-500 hover:scale-102">
                    <span className="font-serif italic font-bold text-white text-sm tracking-wide text-shadow-sm leading-tight">Fresh Ripe</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="font-serif italic text-2xl text-brand-dark leading-tight">
                    Premium Fruit Boutique
                  </h3>
                  <p className="text-[10px] text-stone-500 font-mono uppercase tracking-wider">
                    Orchard Direct to Doorstep inside BD
                  </p>
                </div>

              </div>

              {/* Trust bar */}
              <div className="bg-warm-bg/60 border border-brand-tan/85 p-3 text-center text-[10px] font-sans text-brand-dark uppercase tracking-wider font-bold flex items-center justify-center gap-1.5">
                <Star className="w-3.5 h-3.5 fill-brand-terracotta text-brand-terracotta" />
                Served <span className="underline font-mono">2,400+ satisfied fruit lovers</span>
              </div>

            </div>

            {/* Little floating rating badge */}
            <div className="absolute -bottom-4 -right-1 sm:-right-4 bg-warm-card p-4 rounded-none shadow-sm border border-brand-tan flex items-center space-x-3 max-w-xs">
              <div className="flex flex-col">
                <div className="flex text-brand-amber">
                  {"★★★★★".split("").map((s, i) => (
                    <span key={i} className="text-xs">★</span>
                  ))}
                </div>
                <span className="text-[10px] uppercase tracking-wide font-bold text-brand-dark mt-1">4.9/5 Average Rating</span>
                <span className="text-[9px] text-stone-500 uppercase font-mono">Based on Verified Orders</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
