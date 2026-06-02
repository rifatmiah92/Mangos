import { useState } from 'react';
import { ShoppingCart, Plus, Minus, CreditCard, ShieldCheck, ArrowLeft, Loader2, CheckCircle2 } from 'lucide-react';
import { PRODUCTS } from '../constants/products';

export default function Checkout({ cartItem, updateCartQuantity, onOrderSuccess, navigate }) {
  // If the cart is empty (e.g. navigating to checkout directly), default to the first product
  const product = cartItem?.product || PRODUCTS[0];
  const quantity = cartItem?.quantity || 1;

  const [imgError, setImgError] = useState(false);

  // Form states
  const [fullName, setFullName] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');

  // Error states
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Auto update subtotal and total
  const subtotal = product.price * quantity;
  const deliveryCharge = 0; // FREE
  const total = subtotal + deliveryCharge;

  // Validation function
  const validateForm = () => {
    const newErrors = {};
    
    if (!fullName.trim()) {
      newErrors.fullName = 'Full Name is required.';
    } else if (fullName.trim().length < 3) {
      newErrors.fullName = 'Name must be at least 3 characters long.';
    }

    if (!address.trim()) {
      newErrors.address = 'Full Shipping Address is required.';
    } else if (address.trim().length < 10) {
      newErrors.address = 'Please provide a detailed address for accurate delivery.';
    }

    // BD mobile number format validation: starts with 01 and has 11 digits
    const bdPhoneRegex = /^(?:(?:\+|00)88|01)?\d{11}$/;
    const digitsOnly = phone.replace(/\D/g, '');

    if (!phone.trim()) {
      newErrors.phone = 'Phone number is required.';
    } else if (digitsOnly.length < 11 || digitsOnly.length > 13) {
      newErrors.phone = 'Please enter a valid 11-digit phone number.';
    } else if (!bdPhoneRegex.test(phone.trim())) {
      newErrors.phone = 'Please enter a valid mobile number starting with 01 (e.g., 017XXXXXXXX).';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle Order Submit
  const handlePlaceOrder = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      // Scroll to error if found
      const firstErrorEl = document.querySelector('.text-rose-750');
      if (firstErrorEl) {
        firstErrorEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    setIsSubmitting(true);

    // Simulate database write / processing delay
    setTimeout(() => {
      // Helper to generate a unique professional Order ID
      const timestamp = Date.now().toString().slice(-4);
      const randomPart = Math.floor(1000 + Math.random() * 9000);
      const generatedOrderId = `MNG-${timestamp}-${randomPart}`;

      const finalOrder = {
        orderId: generatedOrderId,
        productName: product.name,
        weight: product.weight,
        price: product.price,
        quantity: quantity,
        total: total,
        billing: {
          fullName: fullName.trim(),
          address: address.trim(),
          phone: phone.trim(),
        },
        paymentMethod: 'Cash on Delivery',
        date: new Date().toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        })
      };

      setIsSubmitting(false);
      onOrderSuccess(finalOrder);
    }, 1200);
  };

  return (
    <section className="pt-24 pb-16 md:pt-32 md:pb-24 bg-warm-bg min-h-screen border-b border-brand-tan">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back navigation button */}
        <div className="mb-6 sm:mb-8">
          <button
            id="checkout-back-to-home"
            onClick={() => navigate('/')}
            className="inline-flex items-center space-x-2 text-[10px] font-bold text-brand-dark/60 hover:text-brand-terracotta transition-colors uppercase tracking-widest font-mono"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Products</span>
          </button>
        </div>

        {/* Page Title & Heading */}
        <div className="mb-8 space-y-1">
          <h1 className="text-2xl sm:text-3xl font-light text-brand-dark tracking-tight font-serif">
            Secure Checkout
          </h1>
          <p className="text-xs text-brand-dark/70 font-sans">
            Complete your shipping details below to place your cash-on-delivery order.
          </p>
        </div>

        {/* Main Grid Wrapper */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Column: Your Products & Order Summary */}
          <div className="lg:col-span-5 space-y-6 order-1 lg:order-1">
            
            {/* Selected Product Card */}
            <div className="bg-warm-card rounded-none border border-brand-tan shadow-sm p-5 sm:p-6 space-y-4">
              <h2 className="text-[10px] font-bold text-brand-terracotta uppercase tracking-widest font-sans">
                Selected Package
              </h2>

              <div className="flex items-center space-x-4 pb-4 border-b border-brand-tan/40">
                {/* Product Box Visual */}
                <div className="w-20 h-20 rounded-none bg-warm-bg border border-brand-tan flex-shrink-0 flex items-center justify-center text-brand-dark relative overflow-hidden">
                  {!imgError ? (
                    <img 
                      src={`/images/${product.id}.jpg`} 
                      alt={product.name} 
                      onError={() => setImgError(true)} 
                      className="absolute inset-0 w-full h-full object-cover z-0"
                      referrerPolicy="no-referrer"
                    />
                  ) : null}
                  {imgError && <span className="font-mono font-bold text-xs relative z-10">{product.weight}</span>}
                  <div className="absolute -bottom-1 -right-1 bg-brand-green text-[9px] font-bold px-1.5 py-0.5 rounded-none text-stone-50 uppercase font-mono z-10">
                    Qty: {quantity}
                  </div>
                </div>

                {/* Product Text info */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-serif font-bold text-brand-dark text-sm sm:text-base truncate">
                    {product.name}
                  </h3>
                  <p className="text-[10px] text-stone-400 uppercase tracking-wider font-mono mt-0.5">{product.weight} / Deluxe Box</p>
                  <p className="text-sm font-bold text-brand-terracotta font-sans mt-1">
                    {product.price} BDT
                  </p>
                </div>
              </div>

              {/* Quantity Changer */}
              <div className="flex items-center justify-between py-2 bg-warm-bg px-4 rounded-none border border-brand-tan">
                <span className="text-[10px] uppercase tracking-wider font-bold text-brand-dark/70 font-sans">Quantity:</span>
                <div className="flex items-center space-x-3">
                  <button
                    id="quantity-decrease"
                    type="button"
                    onClick={() => updateCartQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                    className="p-1.5 rounded-none bg-warm-card hover:bg-warm-bg text-brand-dark hover:text-brand-terracotta disabled:opacity-40 border border-brand-tan transition-all active:scale-90"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="text-sm font-bold text-brand-dark font-mono w-4 text-center">
                    {quantity}
                  </span>
                  <button
                    id="quantity-increase"
                    type="button"
                    onClick={() => updateCartQuantity(quantity + 1)}
                    className="p-1.5 rounded-none bg-warm-card hover:bg-warm-bg text-brand-dark hover:text-brand-terracotta border border-brand-tan transition-all active:scale-90"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              </div>

            </div>

            {/* Calculations & Order Summary Box */}
            <div className="bg-warm-card rounded-none border border-brand-tan shadow-sm p-5 sm:p-6 space-y-4">
              <h2 className="text-[10px] font-bold text-brand-terracotta uppercase tracking-widest font-sans">
                Order Value Summary
              </h2>

              <div className="space-y-3 font-sans pb-4 border-b border-brand-tan/50">
                {/* Item Line */}
                <div className="flex items-center justify-between text-xs text-brand-dark/80">
                  <span>{product.name} × {quantity}</span>
                  <span className="font-bold text-brand-dark">{subtotal} BDT</span>
                </div>
                
                {/* Delivery Charge */}
                <div className="flex items-center justify-between text-xs text-brand-dark/80">
                  <span>Delivery Charge</span>
                  <span className="font-bold text-brand-green uppercase tracking-widest text-[10px]">FREE</span>
                </div>
              </div>

              {/* Total Summary */}
              <div className="flex items-center justify-between py-2">
                <span className="font-serif font-bold text-brand-dark text-sm tracking-wide">Grand Total</span>
                <span className="font-mono font-bold text-lg sm:text-xl text-brand-terracotta">
                  {total} BDT
                </span>
              </div>

              {/* Trust Badge inside column */}
              <div className="bg-warm-bg/60 rounded-none p-4 flex items-start space-x-3 border border-brand-tan">
                <ShieldCheck className="w-4 h-4 text-brand-green flex-shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="text-[10px] font-bold text-brand-dark uppercase tracking-widest leading-none">Safe Harvest Packing</h4>
                  <p className="text-[10px] text-stone-500 leading-relaxed">
                    Individually sorted and safely packed post-treatment. Fresh guaranteed upon delivery.
                  </p>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Billing Details Form & Submission */}
          <div className="lg:col-span-7 order-2 lg:order-2">
            
            <form onSubmit={handlePlaceOrder} className="space-y-6">
              
              {/* Billing form container */}
              <div className="bg-warm-card rounded-none border border-brand-tan shadow-sm p-5 sm:p-8 space-y-6">
                
                <h2 className="text-md font-serif italic text-brand-dark border-b border-brand-tan pb-3">
                  Shipping & Billing Details
                </h2>

                <div className="space-y-4">
                  
                  {/* Full Name Input */}
                  <div className="space-y-1.5" id="billing-fullname-group">
                    <label htmlFor="fullName" className="block text-[10px] font-bold text-brand-dark/70 uppercase tracking-widest font-sans">
                      Full Name <span className="text-rose-750">*</span>
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      placeholder="e.g. Abdullah Al Mamun"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className={`w-full px-4 py-3 rounded-none bg-warm-bg/60 border ${
                        errors.fullName ? 'border-rose-750 focus:border-rose-900' : 'border-brand-tan focus:border-brand-terracotta'
                      } text-xs focus:outline-none transition-all duration-200 font-sans`}
                    />
                    {errors.fullName && (
                      <p className="text-[10px] text-rose-750 font-bold font-sans flex items-center">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Delivery Address Input */}
                  <div className="space-y-1.5" id="billing-address-group">
                    <label htmlFor="address" className="block text-[10px] font-bold text-brand-dark/70 uppercase tracking-widest font-sans">
                      Full Delivery Address <span className="text-rose-750">*</span>
                    </label>
                    <textarea
                      id="address"
                      rows={3}
                      placeholder="House No, Road No, Area Location, City, District."
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className={`w-full px-4 py-3 rounded-none bg-warm-bg/60 border ${
                        errors.address ? 'border-rose-750 focus:border-rose-900' : 'border-brand-tan focus:border-brand-terracotta'
                      } text-xs focus:outline-none transition-all duration-200 resize-none font-sans`}
                    />
                    {errors.address && (
                      <p className="text-[10px] text-rose-750 font-bold font-sans flex items-center">
                        {errors.address}
                      </p>
                    )}
                  </div>

                  {/* Phone Number Input */}
                  <div className="space-y-1.5" id="billing-phone-group">
                    <label htmlFor="phone" className="block text-[10px] font-bold text-brand-dark/70 uppercase tracking-widest font-sans">
                      Mobile Phone Number <span className="text-rose-750">*</span>
                    </label>
                    <div className="relative">
                      <input
                        id="phone"
                        type="tel"
                        placeholder="017XXXXXXXX"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className={`w-full px-4 py-3 rounded-none bg-warm-bg/60 border ${
                          errors.phone ? 'border-rose-750 focus:border-rose-900' : 'border-brand-tan focus:border-brand-terracotta'
                        } text-xs focus:outline-none transition-all duration-200 font-sans`}
                      />
                    </div>
                    <span className="text-[10px] text-stone-400 block font-sans">We will call this mobile number to confirm your delivery address.</span>
                    {errors.phone && (
                      <p className="text-[10px] text-rose-750 font-bold font-sans flex items-center">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                </div>

              </div>

              {/* Payment Method Details Component */}
              <div className="bg-warm-card rounded-none border border-brand-tan shadow-sm p-5 sm:p-6 space-y-4">
                <h3 className="text-[10px] font-bold text-brand-terracotta uppercase tracking-widest font-sans">
                  Payment Method
                </h3>

                <div className="p-4 border border-brand-tan bg-warm-bg/50 rounded-none flex items-start space-x-3">
                  <CreditCard className="w-4 h-4 text-brand-green flex-shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-brand-dark uppercase tracking-wider leading-none">Cash on Delivery</h4>
                    <p className="text-xs text-brand-dark/70 leading-relaxed font-sans">
                      Pay with Cash upon delivery. Inspect your package thoroughly at your doorstep and only pay once completely satisfied.
                    </p>
                  </div>
                </div>

                <p className="text-[10px] text-stone-400 font-sans italic">
                  * Dynamic direct online payment via bKash/Nagad available soon.
                </p>
              </div>

              {/* Privacy Policy & CTA Group */}
              <div className="bg-warm-card rounded-none border border-brand-tan shadow-sm p-5 sm:p-6 space-y-4">
                
                {/* Privacy Notice text */}
                <p className="text-[10px] text-brand-dark/65 font-sans leading-relaxed">
                  Your personal data will be used to process your order, support your experience throughout this website, and for other purposes described in our privacy policy.
                </p>

                {/* Big place order button */}
                <button
                  id="place-order-submit-btn"
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center space-x-2 py-4 bg-brand-terracotta hover:bg-brand-terracotta/90 disabled:bg-brand-terracotta/80 text-stone-50 rounded-none text-xs font-bold uppercase tracking-widest shadow-none transition-all duration-300 transform active:scale-98"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Verifying Security Protocol...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Place Order — {total} BDT</span>
                    </>
                  )}
                </button>

              </div>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
}
