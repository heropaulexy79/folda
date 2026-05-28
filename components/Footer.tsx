import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-navy text-white pt-32 pb-12">
      <div className="container mx-auto px-4 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-8">
          <div className="space-y-8">
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gold rounded-[1rem] flex items-center justify-center shadow-gold">
                <span className="text-navy font-bold text-2xl">S</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold tracking-tighter leading-none text-white">
                  SHORTLET
                </span>
                <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-gold">
                  Luxury stays
                </span>
              </div>
            </Link>
            <p className="text-cream/50 text-sm leading-relaxed max-w-sm italic">
              "Curating the most prestigious apartments in Lagos to provide 
              an unparalleled residential experience for business and leisure."
            </p>
          </div>

          <div>
            <h4 className="text-gold font-bold mb-8 uppercase tracking-widest text-xs">Prestige Locations</h4>
            <ul className="space-y-5 text-sm text-cream/70">
              {["Lekki Phase 1", "Old Ikoyi", "Victoria Island", "Ikeja GRA"].map(area => (
                <li key={area}>
                  <Link href="/#apartments" className="hover:text-gold transition-colors flex items-center group">
                    <span className="w-0 group-hover:w-4 h-px bg-gold transition-all mr-0 group-hover:mr-2"></span>
                    {area}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-gold font-bold mb-8 uppercase tracking-widest text-xs">Guest Services</h4>
            <ul className="space-y-5 text-sm text-cream/70">
              {["Browse Apartments", "Corporate Bookings", "Concierge Services", "Terms & Privacy"].map(link => (
                <li key={link}>
                  <Link href="#" className="hover:text-gold transition-colors flex items-center group">
                    <span className="w-0 group-hover:w-4 h-px bg-gold transition-all mr-0 group-hover:mr-2"></span>
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-gold font-bold mb-8 uppercase tracking-widest text-xs">Inquiries</h4>
            <ul className="space-y-6 text-sm text-cream/70">
              <li className="flex items-start space-x-4">
                <div className="p-2 bg-white/5 rounded-lg text-gold">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H3.826a2.25 2.25 0 00-2.25 2.25v1.372z" />
                  </svg>
                </div>
                <div>
                  <p className="font-bold text-white mb-1">Direct Line</p>
                  <span>+234 708 261 4612</span>
                </div>
              </li>
              <li className="flex items-start space-x-4">
                <div className="p-2 bg-white/5 rounded-lg text-gold">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                </div>
                <div>
                  <p className="font-bold text-white mb-1">Electronic Mail</p>
                  <span>hello@shortletlagos.com</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-32 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-cream/30 text-[10px] uppercase tracking-[0.2em] font-bold">
          <p>© {new Date().getFullYear()} Shortlet Lagos. Curated Excellence.</p>
          <div className="flex space-x-8 mt-6 md:mt-0">
            <Link href="#" className="hover:text-gold transition-colors">Instagram</Link>
            <Link href="#" className="hover:text-gold transition-colors">LinkedIn</Link>
            <Link href="#" className="hover:text-gold transition-colors">X (Twitter)</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
