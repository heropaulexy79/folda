"use client";

import { useState } from "react";
import Link from "next/link";
import { properties } from "@/data/properties";

const mockRequests = [
  { id: "req1", guest: "Tunde Omatshola", property: "The Azure Studio", dates: "Oct 24 - Oct 26", amount: 170000, status: "pending" },
  { id: "req2", guest: "Aisha Mohammed", property: "The Zen Retreat", dates: "Oct 28 - Nov 01", amount: 480000, status: "pending" },
  { id: "req3", guest: "David Lawson", property: "The Penthouse Suite", dates: "Nov 05 - Nov 10", amount: 1250000, status: "confirmed" },
];

export default function AdminDashboard() {
  const [requests, setRequests] = useState(mockRequests);

  const handleAction = (id: string, newStatus: string) => {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status: newStatus } : r));
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-navy text-white hidden lg:flex flex-col">
        <div className="p-8 border-b border-white/10 text-center">
          <Link href="/" className="flex items-center justify-center space-x-2">
            <div className="w-8 h-8 bg-gold rounded-lg flex items-center justify-center text-navy font-bold">S</div>
            <span className="font-bold tracking-tight">SHORTLET ADMIN</span>
          </Link>
        </div>
        <nav className="flex-1 p-6 space-y-4">
          <div className="bg-white/10 p-3 rounded-xl text-gold font-bold">Dashboard</div>
          <div className="p-3 text-white/60 hover:bg-white/5 rounded-xl cursor-not-allowed">My Properties</div>
          <div className="p-3 text-white/60 hover:bg-white/5 rounded-xl cursor-not-allowed">Revenue</div>
          <div className="p-3 text-white/60 hover:bg-white/5 rounded-xl cursor-not-allowed">Settings</div>
        </nav>
        <div className="p-8 border-t border-white/10">
          <Link href="/" className="text-sm text-gold hover:underline">Back to Website</Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 md:p-12 space-y-12 overflow-y-auto">
        <header className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-navy">Welcome Back, Admin</h1>
            <p className="text-charcoal/50">Here's what's happening with your properties today.</p>
          </div>
          <div className="flex items-center space-x-4">
             <div className="w-12 h-12 bg-navy rounded-full border-2 border-gold flex items-center justify-center text-gold font-bold">A</div>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-2">
            <p className="text-charcoal/50 text-sm font-bold uppercase tracking-wider">Total Revenue</p>
            <p className="text-4xl font-bold text-navy">₦18.4M</p>
            <p className="text-green-500 text-sm font-bold">↑ 12% from last month</p>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-2">
            <p className="text-charcoal/50 text-sm font-bold uppercase tracking-wider">Occupancy Rate</p>
            <p className="text-4xl font-bold text-navy">84%</p>
            <p className="text-navy/40 text-sm font-bold">Average stay: 4.2 days</p>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-2">
            <p className="text-charcoal/50 text-sm font-bold uppercase tracking-wider">Pending Requests</p>
            <p className="text-4xl font-bold text-gold">7</p>
            <p className="text-orange-500 text-sm font-bold">Requires urgent attention</p>
          </div>
        </div>

        {/* Booking Requests Table */}
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-navy">Recent Booking Requests</h2>
            <button className="text-navy font-bold text-sm underline">Export CSV</button>
          </div>
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50 text-charcoal/40 text-[10px] uppercase font-bold tracking-widest border-b border-gray-100">
                  <th className="px-8 py-4">Guest</th>
                  <th className="px-8 py-4">Property</th>
                  <th className="px-8 py-4">Dates</th>
                  <th className="px-8 py-4">Amount</th>
                  <th className="px-8 py-4">Status</th>
                  <th className="px-8 py-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {requests.map((req) => (
                  <tr key={req.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-8 py-6">
                      <p className="font-bold text-navy">{req.guest}</p>
                      <p className="text-xs text-charcoal/40">Verified Identity</p>
                    </td>
                    <td className="px-8 py-6 text-sm text-charcoal/70">{req.property}</td>
                    <td className="px-8 py-6 text-sm text-charcoal/70">{req.dates}</td>
                    <td className="px-8 py-6 font-bold text-navy">₦{req.amount.toLocaleString()}</td>
                    <td className="px-8 py-6 text-sm">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                        req.status === 'confirmed' ? 'bg-green-100 text-green-600' : 
                        req.status === 'declined' ? 'bg-red-100 text-red-600' : 
                        'bg-gold/10 text-gold'
                      }`}>
                        {req.status}
                      </span>
                    </td>
                    <td className="px-8 py-6">
                      {req.status === 'pending' ? (
                        <div className="flex space-x-2">
                          <button 
                            onClick={() => handleAction(req.id, 'confirmed')}
                            className="bg-navy text-white text-[10px] font-bold px-3 py-1 rounded-lg hover:bg-navy/90"
                          >
                            Approve
                          </button>
                          <button 
                            onClick={() => handleAction(req.id, 'declined')}
                            className="border border-navy text-navy text-[10px] font-bold px-3 py-1 rounded-lg hover:bg-navy hover:text-white"
                          >
                            Decline
                          </button>
                        </div>
                      ) : (
                        <button className="text-charcoal/30 text-[10px] font-bold">Details</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Property Performance Preview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
           <div className="bg-white p-8 rounded-3xl border border-gray-100 space-y-6">
              <h3 className="font-bold text-navy">Top Performing Properties</h3>
              <div className="space-y-4">
                {properties.slice(0, 3).map((p, i) => (
                  <div key={i} className="flex justify-between items-center">
                    <span className="text-sm text-charcoal/70">{p.title}</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-32 h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="bg-gold h-full" style={{ width: `${95 - i * 15}%` }}></div>
                      </div>
                      <span className="text-xs font-bold text-navy">{95 - i * 15}%</span>
                    </div>
                  </div>
                ))}
              </div>
           </div>
           <div className="bg-navy p-8 rounded-3xl text-white space-y-6 relative overflow-hidden">
              <div className="relative z-10 space-y-4">
                <h3 className="font-bold text-gold">Ready to Scale?</h3>
                <p className="text-sm text-cream/60 leading-relaxed">
                  You have high demand in Lekki Phase 1. Consider adding more units 
                  to your portfolio to capture the upcoming festive season bookings.
                </p>
                <button className="btn-gold !py-2 !text-xs">Analyze Market Trends</button>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
           </div>
        </div>
      </main>
    </div>
  );
}
