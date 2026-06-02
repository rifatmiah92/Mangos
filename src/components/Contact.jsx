import { useState } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);
  const [errorSubmit, setErrorSubmit] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    });
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setErrorSubmit('Please fill in all contact fields.');
      return;
    }
    setErrorSubmit('');
    
    const currentData = { ...formData };
    setSubmittedData(currentData);
    setIsSubmitted(true);

    const subject = encodeURIComponent(`SovereignMango Message - From ${currentData.name}`);
    const emailBody = encodeURIComponent(
      `Hello Admin,\n\n` +
      `You have received a new customer inquiry via the SovereignMango website form.\n\n` +
      `Customer Name: ${currentData.name}\n` +
      `Customer Email: ${currentData.email}\n\n` +
      `Message Details:\n` +
      `--------------------------------------------------\n` +
      `${currentData.message}\n` +
      `--------------------------------------------------\n\n` +
      `Please reply to the customer's email at: ${currentData.email}`
    );
    const mailtoUrl = `mailto:rifatmiah1992003@gmail.com?subject=${subject}&body=${emailBody}`;

    // Attempt direct mail trigger
    setTimeout(() => {
      window.location.href = mailtoUrl;
    }, 500);

    // Reset actual inputs for future queries but keep submittedData for the card preview
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-warm-bg relative border-b border-brand-tan">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Double Column grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Handheld parameters */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3 pb-4">
              <span className="text-[10px] font-bold text-brand-terracotta uppercase tracking-widest block font-sans">
                Customer Support
              </span>
              <h2 className="text-3xl sm:text-4xl font-light text-brand-dark font-serif tracking-tight">
                Get in Touch <br />
                <span className="font-serif italic text-stone-500/90">with our Orchard</span>
              </h2>
              <p className="text-xs text-brand-dark/70 font-sans leading-relaxed">
                Have specific queries regarding corporate bulk hampers, weddings, or wholesale shipments? Reach out instantly via contact form, email, or over phone.
              </p>
            </div>

            {/* List details */}
            <div className="space-y-6">
              
              {/* Phone Line */}
              <div className="flex items-start space-x-4">
                <div className="p-2.5 bg-warm-card border border-brand-tan text-brand-green rounded-none flex-shrink-0 shadow-sm">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="space-y-0.5 font-sans">
                  <span className="block text-[9px] font-bold text-stone-400 uppercase tracking-widest">Hotline</span>
                  <a href="tel:+8801700123456" className="block text-sm font-bold text-brand-dark hover:text-brand-terracotta transition-colors">
                    +880 1700 123 456
                  </a>
                  <span className="block text-[10px] text-stone-500 font-mono">9:00 AM - 9:00 PM Daily</span>
                </div>
              </div>

              {/* Email Line */}
              <div className="flex items-start space-x-4">
                <div className="p-2.5 bg-warm-card border border-brand-tan text-brand-green rounded-none flex-shrink-0 shadow-sm">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="space-y-0.5 font-sans">
                  <span className="block text-[9px] font-bold text-stone-400 uppercase tracking-widest">Customer Support Email</span>
                  <a href="mailto:support@sovereignmango.com" className="block text-sm font-bold text-brand-dark hover:text-brand-terracotta transition-colors">
                    support@sovereignmango.com
                  </a>
                  <span className="block text-[10px] text-stone-500 font-mono">Replies typically within 2 hours</span>
                </div>
              </div>

              {/* Physical Office Address */}
              <div className="flex items-start space-x-4">
                <div className="p-2.5 bg-warm-card border border-brand-tan text-brand-green rounded-none flex-shrink-0 shadow-sm">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="space-y-0.5 font-sans">
                  <span className="block text-[9px] font-bold text-stone-400 uppercase tracking-widest">Distribution Depot</span>
                  <span className="block text-xs font-bold text-brand-dark leading-normal">
                    House #12, Road #4, Sector #3, Uttara, Dhaka, Bangladesh.
                  </span>
                  <span className="block text-[10px] text-stone-500 font-serif italic text-brand-terracotta/90 animate-pulse">Orchard Depot: Shalbagan, Rajshahi</span>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Lead Form */}
          <div className="lg:col-span-7 bg-warm-card p-6 sm:p-8 rounded-none border border-brand-tan shadow-sm">
            
            <form onSubmit={handleContactSubmit} className="space-y-5">
              
              <h3 className="font-serif italic font-bold text-lg text-brand-dark pb-2 border-b border-brand-tan">
                Send a Message
              </h3>

              {isSubmitted ? (
                <div className="p-6 bg-brand-green/10 rounded-none border border-brand-green/20 flex flex-col items-center text-center space-y-4 animate-in fade-in duration-300">
                  <CheckCircle2 className="w-8 h-8 text-brand-green animate-pulse" />
                  <div className="space-y-1.5 font-sans">
                    <h4 className="text-sm font-bold text-brand-dark uppercase tracking-wider">Message Drafted Successfully!</h4>
                    <p className="text-xs text-brand-dark/70 max-w-sm">
                      We have compiled your message for <strong className="text-brand-terracotta">rifatmiah1992003@gmail.com</strong>. Your system's email client should launch automatically.
                    </p>
                  </div>
                  
                  {submittedData && (
                    <div className="w-full bg-warm-bg/50 border border-brand-tan p-3.5 text-left font-sans space-y-2 mt-2 select-all">
                      <div className="text-[10px] uppercase font-bold text-brand-terracotta/90 tracking-widest border-b border-brand-tan/10 pb-1">
                        DRAFTED MESSAGE TO ADMIN
                      </div>
                      <p className="text-[10.5px] text-brand-dark/80"><strong>From:</strong> {submittedData.name} ({submittedData.email})</p>
                      <p className="text-[10.5px] text-brand-dark/70 leading-relaxed whitespace-pre-wrap">
                        {submittedData.message}
                      </p>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row gap-3 w-full pt-2">
                    <a
                      href={`mailto:rifatmiah1992003@gmail.com?subject=${encodeURIComponent(`SovereignMango Message - From ${submittedData?.name || ''}`)}&body=${encodeURIComponent(
                        `Hello Admin,\n\nYou have received a new customer inquiry via the SovereignMango website form.\n\nCustomer Name: ${submittedData?.name || ''}\nCustomer Email: ${submittedData?.email || ''}\n\nMessage Details:\n--------------------------------------------------\n${submittedData?.message || ''}\n--------------------------------------------------\n\nPlease reply to: ${submittedData?.email || ''}`
                      )}`}
                      className="flex-1 py-3 bg-brand-terracotta hover:bg-brand-terracotta/90 text-stone-50 rounded-none text-[11px] font-bold uppercase tracking-widest transition-all active:scale-97 text-center block shadow-sm"
                    >
                      Send Mail Directly
                    </a>
                    
                    <button
                      type="button"
                      onClick={() => {
                        setIsSubmitted(false);
                        setSubmittedData(null);
                      }}
                      className="flex-1 py-3 bg-warm-bg border border-brand-tan hover:bg-warm-card text-brand-dark rounded-none text-[11px] font-bold uppercase tracking-widest transition-all active:scale-97 text-center block"
                    >
                      Write Another
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Name field */}
                  <div className="space-y-1.5" id="contact-name-group">
                    <label htmlFor="name" className="block text-[10px] font-bold text-brand-dark/70 uppercase tracking-widest font-sans">
                      Your Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      placeholder="e.g. Rashed Alom"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-none bg-warm-bg border border-brand-tan text-xs text-brand-dark focus:border-brand-terracotta focus:outline-none transition-all font-sans"
                    />
                  </div>

                  {/* Email field */}
                  <div className="space-y-1.5" id="contact-email-group">
                    <label htmlFor="email" className="block text-[10px] font-bold text-brand-dark/70 uppercase tracking-widest font-sans">
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      placeholder="e.g. rashed@gmail.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-none bg-warm-bg border border-brand-tan text-xs text-brand-dark focus:border-brand-terracotta focus:outline-none transition-all font-sans"
                    />
                  </div>

                  {/* Message field */}
                  <div className="space-y-1.5" id="contact-message-group">
                    <label htmlFor="message" className="block text-[10px] font-bold text-brand-dark/70 uppercase tracking-widest font-sans">
                      Your Message
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      placeholder="Discuss custom pricing requirements, orchard queries, or shipment bulk order support..."
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-none bg-warm-bg border border-brand-tan text-xs text-brand-dark focus:border-brand-terracotta focus:outline-none transition-all font-sans resize-none"
                    />
                  </div>

                  {errorSubmit && (
                    <p className="text-xs text-rose-750 font-bold font-sans">
                      {errorSubmit}
                    </p>
                  )}

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      id="contact-form-submit"
                      type="submit"
                      className="w-full sm:w-auto px-6 py-3 bg-brand-terracotta hover:bg-brand-terracotta/90 text-stone-50 rounded-none text-xs font-bold uppercase tracking-widest flex items-center justify-center space-x-2 shadow-sm transition-all active:scale-97"
                    >
                      <span>Send Message</span>
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}

            </form>

          </div>

        </div>

      </div>
    </section>
  );
}
