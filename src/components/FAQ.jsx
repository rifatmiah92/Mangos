import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQS } from '../constants/products';

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-16 md:py-24 bg-warm-bg border-b border-brand-tan">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Title */}
        <div className="text-center space-y-3">
          <span className="text-[10px] font-bold text-brand-terracotta uppercase tracking-widest block font-sans">
            Got Questions?
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-light text-brand-dark tracking-tight font-serif animate-in fade-in">
            Frequently Asked <span className="font-serif italic text-brand-green">Questions</span>
          </h2>
          <p className="text-xs text-brand-dark/70 font-sans max-w-xl mx-auto">
            Everything you need to know about our fresh harvesting procedures, shipment logistics, and refunds.
          </p>
        </div>

        {/* Accordion Wrapper */}
        <div className="space-y-3">
          {FAQS.map((faq, index) => {
            const isOpen = activeIndex === index;
            return (
              <div
                key={index}
                className="bg-warm-card rounded-none border border-brand-tan shadow-sm overflow-hidden transition-all duration-300"
              >
                {/* Trigger Button */}
                <button
                  id={`faq-trigger-${index}`}
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex items-center justify-between p-5 text-left focus:outline-none hover:bg-warm-bg/55 transition-colors"
                >
                  <div className="flex items-center space-x-3.5 pr-4">
                    <HelpCircle className="w-4 h-4 text-brand-green flex-shrink-0" />
                    <span className="font-serif font-bold text-sm sm:text-base text-brand-dark leading-tight">
                      {faq.question}
                    </span>
                  </div>
                  <div className={`p-1 bg-warm-bg rounded-none text-brand-dark/40 transition-transform duration-300 ${isOpen ? 'rotate-180 text-brand-terracotta bg-brand-terracotta/10 border border-brand-terracotta/20' : ''}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {/* Collapsible Content Area */}
                <div
                  id={`faq-content-${index}`}
                  className={`transition-all duration-300 ease-in-out ${
                    isOpen ? 'max-h-60 border-t border-brand-tan bg-warm-bg/30' : 'max-h-0'
                  } overflow-hidden`}
                >
                  <div className="p-5 text-xs sm:text-sm text-brand-dark/85 font-sans leading-relaxed">
                    {faq.answer}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
