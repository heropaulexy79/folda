"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

const slides = [
  {
    image: "/images/ikoyi.png",
    title: "Luxury Shortlets in the Heart of Lagos",
    subtitle: "Experience world-class comfort in our curated apartments.",
    cta: "View Apartments",
    link: "#apartments",
  },
  {
    image: "/images/lekki.png",
    title: "Stay Where You Belong",
    subtitle: "Modern designs and prime locations across Lekki and VI.",
    cta: "Book Instant",
    link: "https://wa.me/2347082614612",
  },
  {
    image: "/images/vi.png",
    title: "Your Home Away From Home",
    subtitle: "Secure, reliable, and premium short-term rentals.",
    cta: "Explore VI",
    link: "/#apartments",
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[70vh] md:h-screen w-full overflow-hidden bg-navy">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
            index === currentSlide ? "opacity-100 scale-100" : "opacity-0 scale-105"
          }`}
        >
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            priority={index === 0}
            className={`object-cover brightness-[0.5] transition-transform duration-[8000ms] ease-linear ${
              index === currentSlide ? "scale-110" : "scale-100"
            }`}
          />
          <div className="absolute inset-0 flex items-center justify-center text-center p-4 pt-20 md:pt-32 md:pb-20">
            <div className={`max-w-4xl space-y-8 transition-all duration-1000 delay-300 ${
              index === currentSlide ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.1] tracking-tight">
                {slide.title}
              </h1>
              <p className="text-xl md:text-3xl text-cream/80 font-light max-w-2xl mx-auto">
                {slide.subtitle}
              </p>
              <div className="pt-10">
                <Link
                  href={slide.link}
                  className="btn-gold !text-xl !px-12 !py-5"
                >
                  {slide.cta}
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Slide Indicators */}
      <div className="absolute bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 md:left-auto md:right-12 md:translate-x-0 flex space-x-4">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-1 rounded-full transition-all duration-500 ${
              index === currentSlide ? "bg-gold w-16" : "bg-white/30 w-8 hover:bg-white/50"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Decorative Gradient Overlays */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-navy/50 via-transparent to-transparent"></div>
    </section>
  );
}
