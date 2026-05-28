import Image from "next/image";
import Link from "next/link";
import { Property } from "../types/property";

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  return (
    <div className="card group">
      <div className="relative h-72 w-full overflow-hidden">
        <Image
          src={property.images[0]}
          alt={property.title}
          fill
          className="object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        
        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        <div className="absolute top-6 left-6 glass px-4 py-1.5 rounded-full text-xs font-bold text-navy uppercase tracking-widest shadow-lg">
          {property.area}
        </div>
        
        <div className="absolute bottom-6 right-6 glass px-4 py-2 rounded-2xl text-sm font-bold text-navy shadow-lg transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
          ₦{property.pricePerNight.toLocaleString()} <span className="text-[10px] text-navy/60 font-normal">/ night</span>
        </div>
      </div>

      <div className="p-8 space-y-5">
        <div className="flex justify-between items-start">
          <h3 className="text-xl font-bold text-navy group-hover:text-gold transition-colors duration-300">
            {property.title}
          </h3>
          <div className="flex items-center text-gold bg-gold/5 px-2 py-1 rounded-lg">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              viewBox="0 0 24 24"
              className="w-3.5 h-3.5"
            >
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
            </svg>
            <span className="ml-1 text-xs font-bold">{property.rating}</span>
          </div>
        </div>
        
        <p className="text-charcoal/60 line-clamp-2 text-sm leading-relaxed">
          {property.description}
        </p>

        <div className="flex flex-wrap gap-2 pt-2">
          {property.amenities.slice(0, 3).map((amenity, idx) => (
            <span
              key={idx}
              className="text-[9px] font-bold uppercase tracking-widest bg-cream text-navy/40 px-3 py-1.5 rounded-full border border-navy/5"
            >
              {amenity}
            </span>
          ))}
        </div>

        <div className="pt-4 flex items-center justify-between border-t border-gray-50">
          <Link
            href={`/properties/${property.id}`}
            className="text-navy font-bold hover:text-gold transition-all flex items-center group/btn text-sm"
          >
            <span>View Details</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2.5}
              stroke="currentColor"
              className="w-3.5 h-3.5 ml-2 transform group-hover/btn:translate-x-1 transition-transform"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
              />
            </svg>
          </Link>
          <div className="h-2 w-2 rounded-full bg-gold/20 group-hover:bg-gold transition-colors duration-500"></div>
        </div>
      </div>
    </div>
  );
}
