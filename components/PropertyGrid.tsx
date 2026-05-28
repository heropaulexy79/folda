"use client";

import { useState } from "react";
import { Property } from "../types/property";
import PropertyCard from "./PropertyCard";

interface PropertyGridProps {
  properties: Property[];
}

export default function PropertyGrid({ properties }: PropertyGridProps) {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const filteredProperties = properties.filter((p) => {
    const matchesFilter = filter === "All" || p.area === filter;
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) || 
                          p.location.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const areas = ["All", "Lekki", "Ikoyi", "Victoria Island", "Ikeja"];

  return (
    <section id="apartments" className="py-20 bg-cream">
      <div className="container mx-auto px-4 md:px-12">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold text-navy">
            Discover Our Featured Apartments
          </h2>
          <p className="text-charcoal/60 max-w-2xl mx-auto">
            Choose from our selection of high-end shortlet apartments, each designed 
            to provide maximum comfort and security during your stay in Lagos.
          </p>
        </div>

        {/* Filters & Search */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          <div className="flex bg-white p-1 rounded-xl shadow-sm border border-gray-100 overflow-x-auto max-w-full">
            {areas.map((area) => (
              <button
                key={area}
                onClick={() => setFilter(area)}
                className={`px-6 py-2 rounded-lg text-sm font-bold transition-all whitespace-nowrap ${
                  filter === area
                    ? "bg-navy text-gold shadow-md"
                    : "text-charcoal/50 hover:text-navy"
                }`}
              >
                {area}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <input
              type="text"
              placeholder="Search by title or location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white rounded-xl border border-gray-100 shadow-sm focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all"
            />
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-6 h-6 absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
              />
            </svg>
          </div>
        </div>

        {/* Grid */}
        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
            <p className="text-charcoal/50 text-lg">No apartments found matching your criteria.</p>
            <button 
              onClick={() => {setFilter("All"); setSearch("");}}
              className="mt-4 text-navy font-bold underline"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
