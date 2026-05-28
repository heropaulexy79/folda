"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled 
          ? "bg-white/80 backdrop-blur-xl py-4 shadow-premium" 
          : "bg-transparent py-8"
      }`}
    >
      <div className="container mx-auto px-4 md:px-12 flex justify-between items-center">
        <Link href="/" className="flex items-center space-x-3 group">
          <div className="w-12 h-12 bg-navy rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 duration-500">
            <span className="text-gold font-bold text-2xl">S</span>
          </div>
          <div className="flex flex-col">
            <span className={`text-2xl font-bold tracking-tighter leading-none ${scrolled ? "text-navy" : "text-white"}`}>
              SHORTLET
            </span>
            <span className={`text-[10px] font-bold tracking-[0.3em] uppercase ${scrolled ? "text-gold" : "text-gold-light"}`}>
              Luxury stays
            </span>
          </div>
        </Link>

        <div className="hidden md:flex items-center space-x-12">
          {["Home", "Apartments"].map((item) => (
            <Link
              key={item}
              href={item === "Home" ? "/" : "/#apartments"}
              className={`text-sm font-bold uppercase tracking-widest hover:text-gold transition-all duration-300 relative group/link ${
                scrolled ? "text-navy" : "text-white"
              }`}
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gold transition-all duration-300 group-hover/link:w-full"></span>
            </Link>
          ))}
          
          <Link
            href="/#apartments"
            className="btn-gold !py-3 !px-8 !text-xs tracking-widest uppercase shadow-gold"
          >
            Explore Listings
          </Link>
        </div>

        {/* Mobile Toggle */}
          <button className={`md:hidden p-2 rounded-xl transition-colors ${scrolled ? "text-navy hover:bg-gray-100" : "text-white hover:bg-white/10"}`}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="w-7 h-7"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
            />
          </svg>
        </button>
      </div>
    </nav>
  );
}
