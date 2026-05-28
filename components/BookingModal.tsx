"use client";

import { useState, useEffect } from "react";

interface BookingModalProps {
  propertyName: string;
  pricePerNight: number;
  isOpen: boolean;
  onClose: () => void;
}

export default function BookingModal({ propertyName, pricePerNight, isOpen, onClose }: BookingModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [totalDays, setTotalDays] = useState(0);
  const [guestCount, setGuestCount] = useState(1);

  useEffect(() => {
    if (checkIn && checkOut) {
      const start = new Date(checkIn);
      const end = new Date(checkOut);
      const diffTime = Math.abs(end.getTime() - start.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      setTotalDays(diffDays > 0 ? diffDays : 0);
    }
  }, [checkIn, checkOut]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API Call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 2500);
  };

  const serviceFee = 5000;
  const taxRate = 0.075; // 7.5% VAT
  const subtotal = pricePerNight * totalDays;
  const taxes = subtotal * taxRate;
  const total = subtotal + serviceFee + taxes;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-navy/80 backdrop-blur-md animate-in fade-in duration-500">
      <div className="bg-white w-full max-w-4xl rounded-[2.5rem] overflow-hidden shadow-premium animate-in zoom-in-95 duration-500 flex flex-col lg:flex-row border border-white/20">
        {!isSuccess ? (
          <>
            {/* Form Section */}
            <div className="p-8 md:p-12 flex-1 space-y-8 max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-3xl font-bold text-navy">Reserve Your Stay</h3>
                  <p className="text-sm text-charcoal/40 mt-1 italic">Securing {propertyName}</p>
                </div>
                <button onClick={onClose} className="p-2 hover:bg-cream rounded-full transition-colors lg:hidden">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-navy/60 uppercase tracking-widest pl-2">Check-in</label>
                    <input 
                      type="date" 
                      required 
                      value={checkIn} 
                      onChange={(e) => setCheckIn(e.target.value)} 
                      className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-gold focus:bg-white outline-none text-sm transition-all shadow-sm" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-navy/60 uppercase tracking-widest pl-2">Check-out</label>
                    <input 
                      type="date" 
                      required 
                      value={checkOut} 
                      onChange={(e) => setCheckOut(e.target.value)} 
                      className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-gold focus:bg-white outline-none text-sm transition-all shadow-sm" 
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-navy/60 uppercase tracking-widest pl-2">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="Enter your legal name" 
                      required 
                      className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-gold focus:bg-white outline-none text-sm transition-all shadow-sm" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-navy/60 uppercase tracking-widest pl-2">Guests</label>
                    <select 
                      value={guestCount}
                      onChange={(e) => setGuestCount(Number(e.target.value))}
                      className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-gold focus:bg-white outline-none text-sm transition-all shadow-sm appearance-none"
                    >
                      {[1,2,3,4,5,6].map(n => <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>)}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-bold text-navy/60 uppercase tracking-widest pl-2">Phone Number</label>
                  <input 
                    type="tel" 
                    placeholder="e.g. +234 800 000 0000" 
                    required 
                    className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-gold focus:bg-white outline-none text-sm transition-all shadow-sm" 
                  />
                </div>

                <div className="pt-6">
                  <button
                    type="submit"
                    disabled={isSubmitting || totalDays <= 0}
                    className="w-full btn-gold !py-5 shadow-gold flex items-center justify-center space-x-3 disabled:opacity-30 disabled:translate-y-0 disabled:shadow-none"
                  >
                    {isSubmitting ? (
                      <div className="w-6 h-6 border-3 border-white/20 border-t-white rounded-full animate-spin"></div>
                    ) : (
                      <>
                        <span className="text-base">Confirm Reservation</span>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                        </svg>
                      </>
                    )}
                  </button>
                  <p className="text-[10px] text-center text-charcoal/40 mt-4 uppercase font-bold tracking-widest">No payment required now. Our team will contact you to finalize.</p>
                </div>
              </form>
            </div>

            {/* Sidebar Summary */}
            <div className="bg-navy p-8 md:p-12 w-full lg:w-[350px] flex flex-col justify-between space-y-12 text-white relative">
               <div className="absolute top-0 right-0 p-8 hidden lg:block">
                  <button onClick={onClose} className="text-white/40 hover:text-gold transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
               </div>

               <div className="space-y-8">
                 <div className="space-y-2">
                    <h4 className="text-xs font-bold text-gold uppercase tracking-[0.2em]">Summary</h4>
                    <p className="text-2xl font-bold leading-tight">{propertyName}</p>
                 </div>
                 
                 <div className="space-y-4 pt-8 border-t border-white/10 text-sm">
                   <div className="flex justify-between items-center">
                     <span className="text-white/60">₦{pricePerNight.toLocaleString()} × {totalDays} nights</span>
                     <span className="font-bold">₦{subtotal.toLocaleString()}</span>
                   </div>
                   <div className="flex justify-between items-center">
                     <span className="text-white/60">Service Fee</span>
                     <span className="font-bold">₦{serviceFee.toLocaleString()}</span>
                   </div>
                   <div className="flex justify-between items-center">
                     <span className="text-white/60">VAT (7.5%)</span>
                     <span className="font-bold">₦{Math.round(taxes).toLocaleString()}</span>
                   </div>
                 </div>
               </div>

               <div className="space-y-6">
                 <div className="flex justify-between items-end">
                    <span className="text-gold font-bold uppercase tracking-widest text-xs">Total Amount</span>
                    <span className="text-3xl font-bold text-white">₦{Math.round(total).toLocaleString()}</span>
                 </div>
                 <div className="p-4 bg-white/5 rounded-2xl border border-white/5 flex items-center space-x-4">
                    <div className="p-2 bg-gold/20 rounded-lg text-gold">
                       <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                       </svg>
                    </div>
                    <p className="text-[10px] text-white/60 font-medium leading-relaxed italic">Your reservation data is encrypted and protected by our secure server.</p>
                 </div>
               </div>
            </div>
          </>
        ) : (
          <div className="p-16 text-center space-y-8 w-full bg-cream/30">
            <div className="w-24 h-24 bg-gold/10 text-gold rounded-full flex items-center justify-center mx-auto shadow-gold">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-12 h-12">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            </div>
            <div className="space-y-4">
              <h3 className="text-4xl font-bold text-navy">Reservation Successful!</h3>
              <p className="text-charcoal/60 max-w-md mx-auto text-lg leading-relaxed">
                Thank you for choosing <strong>{propertyName}</strong>. <br />
                We've sent a detailed confirmation to your dashboard. Our property manager will be in touch shortly.
              </p>
            </div>
            <div className="pt-4">
              <button
                onClick={() => { setIsSuccess(false); setCheckIn(""); setCheckOut(""); onClose(); }}
                className="btn-primary"
              >
                Return to Explore
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
