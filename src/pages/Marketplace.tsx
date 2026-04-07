import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Search, Filter, Star, Clock, DollarSign, 
  Briefcase, Leaf, HeartPulse, Landmark, 
  Scale, Megaphone, Code, ArrowRight, MapPin
} from 'lucide-react';
import { cn } from '../lib/utils';

const categories = [
  { id: 'all', name: 'All Fields', icon: Briefcase },
  { id: 'fintech', name: 'Fintech', icon: Landmark },
  { id: 'health', name: 'Health', icon: HeartPulse },
  { id: 'agriculture', name: 'Agriculture', icon: Leaf },
  { id: 'climate', name: 'Climate', icon: Star },
  { id: 'marketing', name: 'Marketing', icon: Megaphone },
  { id: 'legal', name: 'Legal', icon: Scale },
  { id: 'tech', name: 'Technology', icon: Code },
];

const experts = [
  {
    id: 1,
    name: "Dr. Robert Mukiza",
    category: "fintech",
    role: "Investment Strategist",
    country: "Uganda",
    price: 150,
    responseTime: "Under 12h",
    rating: 4.9,
    reviews: 124,
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200",
    bio: "Expert in emerging market investments and fintech regulatory frameworks in East Africa."
  },
  {
    id: 2,
    name: "Sarah Namuli",
    category: "marketing",
    role: "Growth Marketer",
    country: "Kenya",
    price: 85,
    responseTime: "Under 24h",
    rating: 4.8,
    reviews: 89,
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200&h=200",
    bio: "Specializing in digital transformation and brand scaling for early-stage social enterprises."
  },
  {
    id: 3,
    name: "John Okello",
    category: "agriculture",
    role: "Agri-Supply Chain Expert",
    country: "Uganda",
    price: 120,
    responseTime: "Under 6h",
    rating: 5.0,
    reviews: 56,
    img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200&h=200",
    bio: "Helping farmers integrate technology into supply chains to reduce post-harvest losses."
  },
  {
    id: 4,
    name: "Elena Rodriguez",
    category: "climate",
    role: "Sustainability Consultant",
    country: "South Africa",
    price: 110,
    responseTime: "Under 24h",
    rating: 4.7,
    reviews: 42,
    img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200&h=200",
    bio: "Advising on carbon credit markets and circular economy business models."
  },
  {
    id: 5,
    name: "Michael Chen",
    category: "tech",
    role: "CTO & Software Architect",
    country: "Nigeria",
    price: 200,
    responseTime: "Under 48h",
    rating: 4.9,
    reviews: 210,
    img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200&h=200",
    bio: "Scaling high-performance engineering teams and building robust cloud architectures."
  },
  {
    id: 6,
    name: "Aisha Kamara",
    category: "health",
    role: "Public Health Specialist",
    country: "Ghana",
    price: 95,
    responseTime: "Under 12h",
    rating: 4.8,
    reviews: 67,
    img: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=200&h=200",
    bio: "Expert in community-led health innovations and medical supply chain logistics."
  }
];

export default function Marketplace() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredExperts = experts.filter(expert => {
    const matchesCategory = activeCategory === 'all' || expert.category === activeCategory;
    const matchesSearch = expert.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         expert.role.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-24 min-h-screen bg-gray-50/50">
      {/* Header Section */}
      <section className="py-16 px-6 bg-maroon-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl font-black mb-6">Hire an expert</h1>
            <p className="text-xl text-maroon-100 leading-relaxed">
              Connect with world-class mentors and industry experts. Get the strategic guidance you need to scale your innovation, on your terms.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search & Filter Bar */}
      <section className="sticky top-[72px] z-40 bg-white border-b border-gray-200 px-6 py-4 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search by name or expertise..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-maroon-500 outline-none transition-all text-sm"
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
                    ? "bg-maroon-800 text-white border-maroon-800 shadow-md" 
                    : "bg-white text-gray-600 border-gray-200 hover:border-maroon-300"
                )}
              >
                <cat.icon size={14} />
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Experts Grid */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400">
              Showing {filteredExperts.length} Experts
            </h2>
            <div className="flex items-center gap-2 text-xs font-bold text-maroon-800 cursor-pointer hover:underline">
              <Filter size={14} /> Advanced Filters
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredExperts.map((expert, i) => (
              <motion.div
                key={expert.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-white rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all overflow-hidden group"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-inner border border-gray-100">
                        <img src={expert.img} alt={expert.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <div>
                        <h3 className="font-bold text-maroon-900 group-hover:text-maroon-700 transition-colors">{expert.name}</h3>
                        <p className="text-xs text-maroon-600 font-bold uppercase tracking-wider mb-1">{expert.role}</p>
                        <div className="flex items-center gap-1 text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                          <MapPin size={10} className="text-maroon-400" />
                          {expert.country}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 bg-gold-50 text-gold-700 px-2 py-1 rounded-lg text-[10px] font-bold">
                      <Star size={12} className="fill-gold-500 text-gold-500" />
                      {expert.rating}
                    </div>
                  </div>

                  <p className="text-gray-600 text-sm mb-6 line-clamp-2 leading-relaxed">
                    {expert.bio}
                  </p>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-gray-50 p-3 rounded-xl">
                      <div className="flex items-center gap-2 text-gray-400 mb-1">
                        <DollarSign size={14} />
                        <span className="text-[10px] font-bold uppercase tracking-widest">Rate</span>
                      </div>
                      <p className="text-sm font-bold text-maroon-900">${expert.price}/hr</p>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-xl">
                      <div className="flex items-center gap-2 text-gray-400 mb-1">
                        <Clock size={14} />
                        <span className="text-[10px] font-bold uppercase tracking-widest">Response</span>
                      </div>
                      <p className="text-sm font-bold text-maroon-900">{expert.responseTime}</p>
                    </div>
                  </div>

                  <button className="w-full bg-maroon-800 text-white py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-maroon-700 transition-all shadow-lg shadow-maroon-900/10 active:scale-95">
                    Book Session <ArrowRight size={18} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredExperts.length === 0 && (
            <div className="text-center py-20">
              <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-400">
                <Search size={32} />
              </div>
              <h3 className="text-xl font-bold text-maroon-900 mb-2">No experts found</h3>
              <p className="text-gray-500">Try adjusting your search or category filters.</p>
            </div>
          )}
        </div>
      </section>

      {/* Become an Expert CTA */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto maroon-gradient rounded-[3rem] p-12 text-center text-white shadow-2xl relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-6">Are you an industry expert?</h2>
            <p className="text-maroon-100 mb-10 max-w-xl mx-auto">
              Join our marketplace and help young innovators build the future while growing your own professional network.
            </p>
            <button className="bg-white text-maroon-900 px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all shadow-xl">
              Apply to Join as Expert
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
