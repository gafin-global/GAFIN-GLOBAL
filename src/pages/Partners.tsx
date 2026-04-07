import React from 'react';
import { motion } from 'motion/react';
import { Shield, Award, Star, Handshake, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Partners() {
  return (
    <div className="pt-24">
      <section className="py-20 px-6 bg-maroon-900 text-white">
        <div className="max-w-7xl mx-auto">
          <Link 
            to="/programs" 
            className="inline-flex items-center gap-2 text-maroon-200 hover:text-white transition-colors mb-8 font-bold text-sm"
          >
            <ArrowLeft size={16} />
            Back to Programs
          </Link>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-5xl font-black mb-6">Partner With Us</motion.h1>
          <p className="text-xl text-maroon-100 max-w-2xl">Collaborate with GAFIN to build a robust ecosystem for global innovation.</p>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-maroon-900 mb-16 text-center">Sponsorship Tiers</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { tier: "Platinum", icon: Star, color: "text-gray-400", bg: "bg-gray-50", benefits: ["Primary logo placement", "Keynote slot at conference", "Direct access to top 5 innovators", "Custom impact report"] },
              { tier: "Gold", icon: Award, color: "text-gold-600", bg: "bg-gold-50", benefits: ["Secondary logo placement", "Workshop hosting opportunity", "Access to cohort demo day", "Social media recognition"] },
              { tier: "Bronze", icon: Shield, color: "text-maroon-600", bg: "bg-maroon-50", benefits: ["Logo on website", "Mention in annual report", "Invitation to networking events", "Newsletter feature"] }
            ].map((item, i) => (
              <div key={i} className={`p-10 rounded-[2.5rem] ${item.bg} border border-transparent hover:border-maroon-200 transition-all`}>
                <item.icon className={`${item.color} mb-6`} size={48} />
                <h3 className="text-3xl font-bold text-maroon-900 mb-6">{item.tier}</h3>
                <ul className="space-y-4 mb-10">
                  {item.benefits.map((b, j) => (
                    <li key={j} className="flex items-start gap-3 text-gray-600 text-sm">
                      <div className="w-1.5 h-1.5 bg-maroon-800 rounded-full mt-1.5 shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
                <button className="w-full bg-maroon-800 text-white py-4 rounded-xl font-bold hover:bg-maroon-700 transition-all">Select Tier</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-3xl mx-auto bg-white p-12 rounded-3xl shadow-xl">
          <h2 className="text-3xl font-bold text-maroon-900 mb-8 text-center">Partnership Inquiry</h2>
          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">Organization Name</label>
                <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-maroon-500 outline-none" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">Contact Person</label>
                <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-maroon-500 outline-none" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700">Email Address</label>
              <input type="email" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-maroon-500 outline-none" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700">Message / Interest</label>
              <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-maroon-500 outline-none"></textarea>
            </div>
            <button className="w-full bg-maroon-800 text-white py-4 rounded-xl font-bold hover:bg-maroon-700 transition-all">Send Inquiry</button>
          </form>
        </div>
      </section>
    </div>
  );
}
