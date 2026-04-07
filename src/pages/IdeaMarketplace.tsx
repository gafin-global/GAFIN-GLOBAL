import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Lightbulb, TrendingUp, Users, ShoppingCart, 
  DollarSign, Search, Filter, ArrowRight,
  Zap, Sprout, ShieldCheck, Globe, Cpu, MapPin, User, Star
} from 'lucide-react';
import { cn } from '../lib/utils';
import { Link } from 'react-router-dom';
import { innovations } from '../data/innovations';

const categories = [
  { id: 'all', name: 'All Sectors', icon: Globe },
  { id: 'fintech', name: 'Fintech', icon: ShieldCheck },
  { id: 'agritech', name: 'AgriTech', icon: Sprout },
  { id: 'cleantech', name: 'Clean Energy', icon: Zap },
  { id: 'edtech', name: 'EdTech', icon: Users },
  { id: 'healthtech', name: 'HealthTech', icon: Cpu },
];

export default function IdeaMarketplace() {
  const [activeTab, setActiveTab] = useState('all'); // all, sale, investment
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = innovations.filter(item => {
    const matchesTab = activeTab === 'all' || item.type === activeTab;
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.innovatorName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-24 min-h-screen bg-gray-50/50">
      {/* Hero Section */}
      <section className="py-20 px-6 maroon-gradient text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-black mb-6 leading-tight">Innovation Ideas</h1>
            <p className="text-xl text-maroon-100 mb-10 leading-relaxed">
              The global hub for buying intellectual property, investing in high-impact projects, and contributing to the next big idea.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="bg-white text-maroon-900 px-8 py-4 rounded-full font-bold shadow-xl hover:scale-105 transition-all">
                Post an Idea
              </button>
              <button className="bg-maroon-800/50 backdrop-blur-md border border-maroon-400 text-white px-8 py-4 rounded-full font-bold shadow-xl hover:bg-maroon-800 transition-all">
                List a Project
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Navigation & Filters */}
      <section className="sticky top-[72px] z-40 bg-white border-b border-gray-200 px-6 py-4 shadow-sm">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            {/* Tabs */}
            <div className="flex p-1 bg-gray-100 rounded-2xl w-full lg:w-auto">
              {[
                { id: 'all', label: 'All Opportunities', icon: Globe },
                { id: 'sale', label: 'Ideas for Sale', icon: ShoppingCart },
                { id: 'investment', label: 'Investment', icon: TrendingUp },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex-1 lg:flex-none flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all",
                    activeTab === tab.id 
                      ? "bg-white text-maroon-900 shadow-sm" 
                      : "text-gray-500 hover:text-maroon-700"
                  )}
                >
                  <tab.icon size={16} />
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Search & Categories */}
            <div className="flex flex-col md:flex-row gap-4 w-full lg:w-auto items-center">
              <div className="relative w-full md:w-64">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input 
                  type="text" 
                  placeholder="Search innovations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-maroon-500 outline-none text-sm"
                />
              </div>
              <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto no-scrollbar">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={cn(
                      "flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all border",
                      activeCategory === cat.id 
                        ? "bg-maroon-800 text-white border-maroon-800" 
                        : "bg-white text-gray-600 border-gray-200 hover:border-maroon-300"
                    )}
                  >
                    <cat.icon size={14} />
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Marketplace Grid */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-2xl transition-all overflow-hidden flex flex-col group"
              >
                {/* Image & Type Badge */}
                <div className="relative h-56 overflow-hidden">
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                  <div className="absolute top-4 left-4">
                    <span className={cn(
                      "px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg",
                      item.type === 'sale' ? "bg-gold-400 text-maroon-900" : "bg-maroon-800 text-white"
                    )}>
                      {item.type === 'sale' ? 'Idea for Sale' : 'Investment Opportunity'}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-maroon-600 mb-3">
                    <span className="text-[10px] font-black uppercase tracking-widest bg-maroon-50 px-2 py-1 rounded-md">
                      {item.category}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">
                      <div className="flex items-center gap-1">
                        <User size={12} className="text-maroon-400" />
                        {item.innovatorName}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin size={12} className="text-maroon-400" />
                        {item.country}
                      </div>
                    </div>
                    {item.isVerified && (
                      <div className="flex items-center gap-1 bg-gold-100 text-gold-700 px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-tighter shadow-sm">
                        <Star size={10} className="fill-gold-500 text-gold-500" />
                        Verified
                      </div>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-maroon-900 mb-3 group-hover:text-maroon-700 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 text-sm mb-4 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                  <Link 
                    to={`/ideas/${item.id}`} 
                    className="text-maroon-600 text-xs font-bold hover:underline mb-6 inline-block"
                  >
                    Learn more
                  </Link>

                  {/* Financial Info */}
                  <div className="mt-auto">
                    {item.type === 'sale' ? (
                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl mb-6">
                        <div>
                          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Buyout Price</p>
                          <p className="text-lg font-black text-maroon-900">${item.price.toLocaleString()}</p>
                        </div>
                        <ShoppingCart className="text-maroon-200" size={24} />
                      </div>
                    ) : (
                      <div className="mb-6">
                        <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest mb-2">
                          <span className="text-gray-400">Raised: ${item.raised?.toLocaleString()}</span>
                          <span className="text-maroon-600">{Math.round((item.raised! / item.target!) * 100)}%</span>
                        </div>
                        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden mb-4">
                          <div 
                            className="h-full bg-maroon-800 rounded-full" 
                            style={{ width: `${(item.raised! / item.target!) * 100}%` }}
                          />
                        </div>
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Target</p>
                            <p className="text-md font-black text-maroon-900">${item.target?.toLocaleString()}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Equity</p>
                            <p className="text-md font-black text-maroon-900">{item.equity}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Actions */}
                    <div className="grid grid-cols-2 gap-3">
                      <button className="bg-maroon-800 text-white py-3 rounded-xl font-bold text-sm hover:bg-maroon-700 transition-all active:scale-95">
                        {item.type === 'sale' ? 'Buy Idea' : 'Invest Now'}
                      </button>
                      <button className="bg-white border border-maroon-200 text-maroon-800 py-3 rounded-xl font-bold text-sm hover:bg-maroon-50 transition-all active:scale-95 flex items-center justify-center gap-2">
                        <Users size={16} /> Contribute
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Use the Exchange */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-maroon-50 rounded-2xl flex items-center justify-center text-maroon-800 mx-auto mb-6">
                <ShieldCheck size={32} />
              </div>
              <h4 className="text-xl font-bold text-maroon-900 mb-4">Verified IP</h4>
              <p className="text-gray-500 text-sm leading-relaxed">
                Every idea and project listed on our platform undergoes a rigorous verification process to ensure authenticity and value.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-maroon-50 rounded-2xl flex items-center justify-center text-maroon-800 mx-auto mb-6">
                <Users size={32} />
              </div>
              <h4 className="text-xl font-bold text-maroon-900 mb-4">Collaborative Growth</h4>
              <p className="text-gray-500 text-sm leading-relaxed">
                Don't just buy or invest—contribute your skills and become a co-creator in the next global success story.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-maroon-50 rounded-2xl flex items-center justify-center text-maroon-800 mx-auto mb-6">
                <TrendingUp size={32} />
              </div>
              <h4 className="text-xl font-bold text-maroon-900 mb-4">Secure Transactions</h4>
              <p className="text-gray-500 text-sm leading-relaxed">
                Our platform facilitates secure legal frameworks and escrow services for all intellectual property transfers and investments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto bg-maroon-900 rounded-[3rem] p-12 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-maroon-800 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl opacity-50" />
          <div className="relative z-10">
            <h2 className="text-4xl font-bold mb-6">Ready to trade innovation?</h2>
            <p className="text-maroon-100 mb-10 max-w-xl mx-auto text-lg">
              Whether you're an inventor looking for an exit or an investor seeking the next unicorn, GAFIN Innovation Ideas is your platform.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="bg-white text-maroon-900 px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all shadow-xl">
                Get Started Today
              </button>
              <button className="bg-transparent border-2 border-white text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all">
                Contact Support
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
