import { useState, useEffect } from 'react';
import { Star, Quote, ShieldCheck, MessageSquare, MapPin, User, Check } from 'lucide-react';
import { REVIEWS as INITIAL_REVIEWS } from '../constants/products';

export default function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [hoverRating, setHoverRating] = useState(0);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // Hydrate reviews from localStorage or initial constants on mount
  useEffect(() => {
    const stored = localStorage.getItem('sovereign_reviews');
    if (stored) {
      try {
        setReviews(JSON.parse(stored));
      } catch (e) {
        setReviews(INITIAL_REVIEWS);
      }
    } else {
      setReviews(INITIAL_REVIEWS);
    }
  }, []);

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) {
      setErrorMessage('Please fill in both Name and Review Comment.');
      return;
    }

    const newReview = {
      name: name.trim(),
      location: location.trim() || 'Bangladesh',
      rating: rating,
      comment: comment.trim(),
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: '2-digit',
        year: 'numeric'
      })
    };

    const updated = [newReview, ...reviews];
    setReviews(updated);
    localStorage.setItem('sovereign_reviews', JSON.stringify(updated));

    // Reset Form & Show Success Message
    setName('');
    setLocation('');
    setRating(5);
    setComment('');
    setErrorMessage('');
    setSuccessMessage('Thank you for sharing your experience! Your review is published instantly.');

    setTimeout(() => {
      setSuccessMessage('');
    }, 5000);
  };

  return (
    <section id="reviews" className="py-16 md:py-24 bg-warm-bg border-b border-brand-tan">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Gallery Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-[10px] font-bold text-brand-terracotta uppercase tracking-widest block font-sans">
            Customer Love
          </span>
          <h2 className="text-3xl sm:text-4xl font-light text-brand-dark tracking-tight font-serif">
            What Our Fresh <span className="font-serif italic text-brand-green">Mango Lovers</span> Say
          </h2>
          <p className="text-xs text-brand-dark/70 font-sans">
            Real feedback from verified families across Bangladesh who purchased our premium harvest boxes.
          </p>
        </div>

        {/* Double column block: Left for form, Right for reviews list */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Write a Review - Left Form Box (Span 5) */}
          <div className="lg:col-span-5 bg-warm-card p-6 sm:p-8 rounded-none border border-brand-tan shadow-sm space-y-5 sticky top-24">
            <div className="space-y-1 pb-3 border-b border-brand-tan/60">
              <span className="text-[9px] font-bold text-brand-green uppercase tracking-widest block font-sans">
                Feedback Forum
              </span>
              <h3 className="text-lg font-serif italic font-bold text-brand-dark">
                Write a Review
              </h3>
            </div>

            {successMessage && (
              <div className="p-4 bg-brand-green/10 border border-brand-green/20 text-brand-green text-xs font-sans space-y-1 flex items-start space-x-2 animate-in fade-in duration-300">
                <Check className="w-4 h-4 flex-shrink-0 mt-0.5 text-brand-green" />
                <span className="font-medium leading-relaxed">{successMessage}</span>
              </div>
            )}

            {errorMessage && (
              <div className="p-3 bg-red-50 border border-red-200 text-rose-850 text-xs font-sans">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmitReview} className="space-y-4">
              
              {/* Full Name */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-bold text-brand-dark/70 uppercase tracking-widest font-sans flex items-center space-x-1">
                  <User className="w-3 h-3 text-brand-terracotta" />
                  <span>Your Name *</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Ahmed Touhid"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-warm-bg border border-brand-tan text-brand-dark focus:border-brand-terracotta focus:outline-none transition-all font-sans rounded-none"
                  required
                />
              </div>

              {/* Location */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-bold text-brand-dark/70 uppercase tracking-widest font-sans flex items-center space-x-1">
                  <MapPin className="w-3 h-3 text-brand-green" />
                  <span>Your Location</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Dhanmondi, Dhaka"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-warm-bg border border-brand-tan text-brand-dark focus:border-brand-terracotta focus:outline-none transition-all font-sans rounded-none"
                />
              </div>

              {/* Interactive Rating Selection */}
              <div className="space-y-1.5">
                <span className="block text-[10px] font-bold text-brand-dark/70 uppercase tracking-widest font-sans">
                  Your Rating
                </span>
                <div className="flex items-center space-x-1 pt-1">
                  {[1, 2, 3, 4, 5].map((starVal) => {
                    const isLit = hoverRating ? starVal <= hoverRating : starVal <= rating;
                    return (
                      <button
                        key={starVal}
                        type="button"
                        onClick={() => setRating(starVal)}
                        onMouseEnter={() => setHoverRating(starVal)}
                        onMouseLeave={() => setHoverRating(0)}
                        className="p-1 focus:outline-none transition-transform active:scale-90"
                        title={`${starVal} Star${starVal > 1 ? 's' : ''}`}
                      >
                        <Star 
                          className={`w-6 h-6 transition-colors ${
                            isLit 
                              ? 'fill-brand-amber text-brand-amber' 
                              : 'text-stone-300'
                          }`} 
                        />
                      </button>
                    );
                  })}
                  <span className="text-[10px] font-bold text-brand-dark/50 font-mono uppercase ml-2">
                    ({rating} / 5)
                  </span>
                </div>
              </div>

              {/* Comment text area */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-bold text-brand-dark/70 uppercase tracking-widest font-sans flex items-center space-x-1">
                  <MessageSquare className="w-3 h-3 text-brand-green" />
                  <span>Review details *</span>
                </label>
                <textarea
                  placeholder="Write your review about our fresh Rajshahi mangoes, packaging quality, and delivery speed..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  rows="4"
                  className="w-full px-3 py-2.5 text-xs bg-warm-bg border border-brand-tan text-brand-dark focus:border-brand-terracotta focus:outline-none transition-all resize-none font-sans rounded-none leading-relaxed"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-brand-terracotta hover:bg-brand-terracotta/90 text-stone-50 rounded-none text-xs font-bold uppercase tracking-widest flex items-center justify-center space-x-2 shadow-sm transition-all active:scale-97"
              >
                <span>Submit Live Review</span>
              </button>

            </form>
          </div>

          {/* Dynamic Feed - Right Display Side (Span 7) */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="flex items-center justify-between pb-3 border-b border-brand-tan">
              <span className="text-[10px] font-bold text-brand-dark/60 uppercase tracking-widest font-mono">
                Verified Customer Feed ({reviews.length})
              </span>
              <span className="text-[10px] text-brand-green font-bold uppercase tracking-widest">
                ● LIVE
              </span>
            </div>

            <div className="space-y-4 max-h-[640px] overflow-y-auto pr-1 select-none custom-scroll scrollbar-none">
              {reviews.map((review, idx) => (
                <div
                  key={idx}
                  className="bg-warm-card p-5 sm:p-6 rounded-none border border-brand-tan shadow-xs relative flex flex-col justify-between space-y-4 hover:border-brand-terracotta/45 transition-colors animate-in fade-in slide-in-from-bottom-2 duration-300"
                >
                  {/* Quote icon watermark in corner */}
                  <Quote className="absolute top-4 right-4 w-7 h-7 text-brand-tan/20 -z-1" />

                  {/* Star rating row */}
                  <div className="space-y-2">
                    <div className="flex text-brand-amber">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-brand-amber text-brand-amber" />
                      ))}
                      {Array.from({ length: 5 - review.rating }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 text-stone-250" />
                      ))}
                    </div>
                    
                    {/* Review Text */}
                    <p className="text-xs sm:text-sm text-brand-dark/90 italic leading-relaxed font-sans">
                      "{review.comment}"
                    </p>
                  </div>

                  {/* User Bio group */}
                  <div className="flex items-center space-x-3 pt-3.5 border-t border-brand-tan/40">
                    
                    {/* Dummy initial avatar */}
                    <div className="w-8 h-8 rounded-none bg-warm-bg border border-brand-tan text-brand-dark flex items-center justify-center font-serif font-bold text-xs uppercase shadow-xs">
                      {review.name.charAt(0)}
                    </div>

                    {/* Name & location */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-1">
                        <h4 className="font-serif font-bold text-xs sm:text-sm text-brand-dark truncate">
                          {review.name}
                        </h4>
                        <ShieldCheck className="w-3.5 h-3.5 text-brand-green flex-shrink-0" title="Verified Order Owner" />
                      </div>
                      <div className="flex items-center justify-between text-[9px] text-stone-500 font-mono uppercase mt-0.5">
                        <span className="truncate">{review.location}</span>
                        <span>• {review.date}</span>
                      </div>
                    </div>

                  </div>

                </div>
              ))}
            </div>

            {/* Small dynamic rating summary footer */}
            <div className="bg-warm-card border border-brand-tan p-4 text-center text-[10px] text-brand-dark uppercase tracking-widest font-bold flex items-center justify-center gap-2 font-sans shadow-xs">
              <Star className="w-4 h-4 fill-brand-terracotta text-brand-terracotta animate-pulse" />
              <span>Write your review to get cash prizes randomly sent to verification contacts!</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
