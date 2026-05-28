"use client";

import { use } from "react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BookingModal from "@/components/BookingModal";
import ChatWidget from "@/components/ChatWidget";
import { properties } from "@/data/properties";
import { notFound } from "next/navigation";

export default function PropertyPage({ params }: { params: Promise<{ id: string }> }) {
  const unwrappedParams = use(params);
  const property = properties.find((p) => p.id === unwrappedParams.id);
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (!property) {
    notFound();
  }

  return (
    <main className="min-h-screen relative pt-20">
      <Navbar />
      
      <div className="container mx-auto px-4 md:px-12 py-12">
        <Link href="/#apartments" className="flex items-center text-navy font-bold mb-8 hover:text-gold transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 mr-2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
          Back to Listings
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left: Images & Details */}
          <div className="lg:col-span-2 space-y-12">
            <div className="relative h-[400px] md:h-[600px] w-full rounded-3xl overflow-hidden shadow-xl">
              <Image
                src={property.images[0]}
                alt={property.title}
                fill
                className="object-cover"
              />
            </div>

            <div className="space-y-6">
              <div className="flex justify-between items-end">
                <div>
                  <h1 className="text-4xl md:text-5xl font-bold text-navy">{property.title}</h1>
                  <p className="text-xl text-charcoal/60 mt-2">{property.location}</p>
                </div>
                <div className="text-right hidden md:block">
                  <p className="text-3xl font-bold text-navy">₦{property.pricePerNight.toLocaleString()}</p>
                  <p className="text-charcoal/50 text-sm">per night</p>
                </div>
              </div>

              <div className="flex items-center space-x-6 py-6 border-y border-gray-100">
                <div className="flex items-center space-x-2">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-gold">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.562.562 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                  </svg>
                  <span className="font-bold">{property.rating}</span>
                  <span className="text-charcoal/50 text-sm">({property.reviews} reviews)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-gold">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
                  </svg>
                  <span className="text-sm font-medium">Verified Property</span>
                </div>
              </div>

              {/* NEW: Specifications Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-8 border-b border-gray-100">
                <div className="bg-white p-4 rounded-2xl border border-gray-50 flex items-center space-x-3">
                  <div className="p-2 bg-cream rounded-lg text-gold">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v16.5m16.5-16.5v16.5M3.75 12h16.5M5.625 20.25h12.75" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase text-charcoal/40 font-bold">Space</p>
                    <p className="text-sm font-bold text-navy">{property.sqft} SQFT</p>
                  </div>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-gray-50 flex items-center space-x-3">
                  <div className="p-2 bg-cream rounded-lg text-gold">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase text-charcoal/40 font-bold">Beds</p>
                    <p className="text-sm font-bold text-navy">{property.bedrooms} Bedroom</p>
                  </div>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-gray-50 flex items-center space-x-3">
                  <div className="p-2 bg-cream rounded-lg text-gold">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.129-1.125V3.375c0-.621-.508-1.125-1.129-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5m17.25 2.25H3.375" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase text-charcoal/40 font-bold">Baths</p>
                    <p className="text-sm font-bold text-navy">{property.bathrooms} Bath</p>
                  </div>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-gray-50 flex items-center space-x-3">
                  <div className="p-2 bg-cream rounded-lg text-gold">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase text-charcoal/40 font-bold">Security</p>
                    <p className="text-sm font-bold text-navy">24/7 Gated</p>
                  </div>
                </div>
              </div>

              <div className="prose prose-lg max-w-none">
                <h3 className="text-2xl font-bold text-navy">Description</h3>
                <p className="text-charcoal/80 leading-relaxed">
                  {property.description}
                </p>
              </div>

              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-navy">Premium Features</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {property.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-4 p-4 bg-white rounded-2xl border border-gray-100 italic">
                      <div className="w-2 h-2 bg-gold rounded-full"></div>
                      <span className="text-navy/70 font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-navy">Amenities</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4">
                  {property.amenities.map((amenity, idx) => (
                    <div key={idx} className="flex items-center space-x-3 text-charcoal/70">
                      <div className="w-2 h-2 bg-gray-200 rounded-full"></div>
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* NEW: Guest Reviews Section */}
              <div className="space-y-8 pt-12 border-t border-gray-100">
                <div className="flex justify-between items-center">
                  <h3 className="text-2xl font-bold text-navy">What Guests Say</h3>
                  <div className="flex items-center space-x-2 text-gold">
                    <span className="text-xl font-bold">{property.rating}</span>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill={i < Math.floor(property.rating) ? "currentColor" : "none"} stroke="currentColor" className="w-4 h-4">
                          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {property.reviewsList.map((review) => (
                    <div key={review.id} className="bg-white p-6 rounded-3xl border border-gray-50 shadow-sm space-y-4">
                      <div className="flex justify-between items-start">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-navy/5 rounded-full flex items-center justify-center font-bold text-navy">
                            {review.userName.charAt(0)}
                          </div>
                          <div>
                            <p className="font-bold text-navy">{review.userName}</p>
                            <p className="text-[10px] text-charcoal/40 font-bold">{review.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center text-gold space-x-1">
                          <span className="text-sm font-bold">{review.rating}</span>
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3">
                            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                          </svg>
                        </div>
                      </div>
                      <p className="text-charcoal/70 text-sm italic">"{review.comment}"</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Booking Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-32 bg-white rounded-3xl p-8 shadow-xl border border-gray-100 space-y-6">
              <div className="md:hidden flex justify-between items-center mb-6">
                <p className="text-2xl font-bold text-navy">₦{property.pricePerNight.toLocaleString()}</p>
                <p className="text-charcoal/50 text-sm">per night</p>
              </div>

              <div className="space-y-4">
                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="w-full btn-gold !py-4 shadow-lg flex items-center justify-center space-x-2"
                >
                  <span>Check Availability</span>
                </button>
                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="w-full btn-primary !py-4"
                >
                  Book Now
                </button>
              </div>

              <div className="relative flex items-center py-4">
                <div className="flex-grow border-t border-gray-100"></div>
                <span className="flex-shrink mx-4 text-gray-400 text-sm">or</span>
                <div className="flex-grow border-t border-gray-100"></div>
              </div>

              <Link 
                href={`https://wa.me/2347082614612?text=Hello,%20I'm%20interested%20in%20${encodeURIComponent(property.title)}%20at%20${encodeURIComponent(property.location)}`}
                target="_blank"
                className="w-full bg-[#25D366] text-white py-4 rounded-xl flex items-center justify-center space-x-2 font-bold hover:bg-[#128C7E] transition-colors shadow-md"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.417-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.305 1.652zm6.599-3.835c1.406.836 2.492 1.259 4.419 1.259 5.43 0 9.851-4.421 9.851-9.85 0-2.618-1.02-5.08-2.871-6.932-1.851-1.852-4.313-2.873-6.98-2.873-5.43 0-9.85 4.42-9.85 9.85 0 2.015.521 3.239 1.353 4.674l-.991 3.621 3.889-1.02z" />
                </svg>
                <span>Chat on WhatsApp</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <BookingModal 
        propertyName={property.title} 
        pricePerNight={property.pricePerNight}
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
      <ChatWidget />
      <Footer />
    </main>
  );
}
