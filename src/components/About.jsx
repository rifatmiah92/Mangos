import { Target, Eye, ShieldCheck, HeartHandshake, ShieldAlert, Award, Star, TrendingUp } from 'lucide-react';

export default function About() {
  const whyUsList = [
    {
      title: "Fresh Fruits Direct",
      description: "Harvested directly at perfect maturity from selected premium orchards. Delivered naturally without chemical storage ripening.",
      icon: Award,
    },
    {
      title: "Fast Local Delivery",
      description: "Dedicated courier channels inside Bangladesh ensuring your packages arrive fresh within 24 to 48 hours max.",
      icon: TrendingUp,
    },
    {
      title: "Premium Certified Quality",
      description: "Double-inspected individual sorting. Safe hygienic washing and hot-water treatment processes.",
      icon: ShieldCheck,
    },
    {
      title: "Trusted Post Service",
      description: "100% replacement guarantee. Pay on delivery. Full customer protection support.",
      icon: HeartHandshake,
    }
  ];

  return (
    <section id="about" className="py-16 md:py-24 bg-warm-bg overflow-hidden border-b border-brand-tan">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* TOP PANEL: Brand Story, Mission, Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left illustration layout */}
          <div className="relative">
            {/* Fine border decorative layout */}
            <div className="absolute inset-2 border border-brand-tan transform translate-x-2 translate-y-2 -z-10 bg-warm-card"></div>
            
            <div className="bg-warm-card p-6 sm:p-8 rounded-none border border-brand-tan shadow-sm space-y-6 relative">
              <span className="text-[9px] bg-brand-terracotta/10 border border-brand-terracotta/20 text-brand-terracotta font-bold px-3 py-1.5 uppercase tracking-widest">
                Harvest Legacy
              </span>

              <h2 className="text-2xl sm:text-3xl font-light text-brand-dark font-serif tracking-tight">
                Our Sweet <span className="font-serif italic font-bold text-brand-green">Roots Story</span>
              </h2>

              <p className="text-xs sm:text-sm text-brand-dark/80 font-sans leading-relaxed">
                Founded with a strong belief that everyone in Bangladesh deserves pristine, chemical-free, natural fruits. We formed direct partnerships with traditional orchard owners in Rajshahi and Chapainawabganj to eliminate middle-person markups and harmful artificial preservatives.
              </p>

              {/* Mission / Vision Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 bg-warm-bg/40 rounded-none border border-brand-tan">
                  <div className="flex items-center space-x-2 text-brand-green mb-2">
                    <Target className="w-4 h-4 flex-shrink-0" />
                    <h3 className="font-sans font-bold text-xs uppercase tracking-wide text-brand-dark">Our Mission</h3>
                  </div>
                  <p className="text-[11px] text-brand-dark/70 leading-relaxed font-sans">
                    Deliver fresh, premium, carbide-free mangoes systematically packed, direct from orchard to plates within 48 hours.
                  </p>
                </div>

                <div className="p-4 bg-warm-bg/40 rounded-none border border-brand-tan">
                  <div className="flex items-center space-x-2 text-brand-terracotta mb-2">
                    <Eye className="w-4 h-4 flex-shrink-0" />
                    <h3 className="font-sans font-bold text-xs uppercase tracking-wide text-brand-dark">Our Vision</h3>
                  </div>
                  <p className="text-[11px] text-brand-dark/70 leading-relaxed font-sans">
                    Nurture a trusted ecological fruit network inside Bangladesh prioritizing pesticide-free organic farming and total customer care.
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Text / Statistics panel */}
          <div className="space-y-6">
            <span className="text-[10px] font-bold text-brand-terracotta uppercase tracking-widest block font-sans">Who We Are</span>
            <h2 className="text-3xl sm:text-4xl font-light text-brand-dark font-serif tracking-tight leading-tight">
              Bridging the Gap Between <span className="font-serif italic font-bold text-brand-green">Pure Orchards</span> and Your Dining Table
            </h2>
            <p className="text-xs sm:text-sm text-brand-dark/70 leading-relaxed font-sans">
              Our system guarantees perfect sweetness and full sizing matches. We carry out secondary quality checkpoints so that you never receive raw, over-ripened, or bruised mango box packages. What you order is exactly what gets delivered.
            </p>

            {/* Simulated Stats info counters */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-brand-tan">
              <div>
                <span className="block font-mono text-xl sm:text-2xl font-black text-brand-terracotta">
                  12+
                </span>
                <span className="block text-[10px] text-stone-500 font-mono uppercase tracking-wider mt-1">
                  Partner Orchards
                </span>
              </div>
              <div>
                <span className="block font-mono text-xl sm:text-2xl font-black text-brand-terracotta">
                  100%
                </span>
                <span className="block text-[10px] text-stone-500 font-mono uppercase tracking-wider mt-1">
                  Carbide Free
                </span>
              </div>
              <div>
                <span className="block font-mono text-xl sm:text-2xl font-black text-brand-terracotta">
                  4.9★
                </span>
                <span className="block text-[10px] text-stone-500 font-mono uppercase tracking-wider mt-1">
                  Average Rating
                </span>
              </div>
            </div>

          </div>

        </div>

        {/* BOTTOM PANEL: Why Choose Us (ID: why-choose-us) */}
        <div id="why-choose-us" className="pt-8 border-t border-brand-tan space-y-12">
          
          {/* Subsection header */}
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[10px] font-bold text-brand-terracotta uppercase tracking-widest block font-sans">Our Absolute Guarantees</span>
            <h3 className="text-2xl sm:text-3xl font-light text-brand-dark font-serif tracking-tight">
              Why We <span className="font-serif italic font-bold text-brand-green">Stand Apart</span>
            </h3>
            <p className="text-xs text-brand-dark/70 font-sans">
              Every detail of our harvesting process, packaging safety, and delivery framework is optimized for pristine fruit quality.
            </p>
          </div>

          {/* Bento-style grid columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyUsList.map((item, idx) => (
              <div
                key={idx}
                className="bg-warm-card p-5 rounded-none border border-brand-tan shadow-sm hover:border-brand-terracotta hover:shadow-[0_4px_12px_rgba(154,43,22,0.04)] transition-all flex flex-col space-y-3"
              >
                <div className="p-2.5 bg-warm-bg border border-brand-tan text-brand-green rounded-none w-fit">
                  <item.icon className="w-4 h-4" />
                </div>
                <h4 className="font-serif italic font-bold text-base text-brand-dark">
                  {item.title}
                </h4>
                <p className="text-xs text-brand-dark/70 leading-relaxed font-sans">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
