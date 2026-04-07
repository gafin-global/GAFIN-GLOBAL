import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  ArrowLeft, MapPin, User, Globe, 
  ShoppingCart, TrendingUp, Users, 
  ShieldCheck, Mail, MessageSquare, Send, Star
} from 'lucide-react';
import { innovations } from '../data/innovations';
import { cn } from '../lib/utils';

export default function IdeaDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isContacting, setIsContacting] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const item = innovations.find(i => i.id === Number(id));

  if (!item) {
    return (
      <div className="pt-32 pb-20 px-6 text-center">
        <h2 className="text-2xl font-bold text-maroon-900 mb-4">Innovation not found</h2>
        <Link to="/ideas" className="text-maroon-600 font-bold hover:underline">Back to Ideas</Link>
      </div>
    );
  }

  const handleContact = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('sending');
    setTimeout(() => {
      setFormStatus('sent');
    }, 1500);
  };

  return (
    <div className="pt-24 min-h-screen bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-maroon-800 font-bold mb-8 hover:gap-3 transition-all"
        >
          <ArrowLeft size={20} /> Back to Ideas
        </button>

        <div className="grid lg:grid-cols-12 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-8 space-y-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-[3rem] overflow-hidden shadow-sm border border-gray-100"
            >
              <div className="h-[400px] relative">
                <img src={item.img} alt={item.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <div className="absolute top-6 left-6">
                  <span className={cn(
                    "px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest shadow-xl",
                    item.type === 'sale' ? "bg-gold-400 text-maroon-900" : "bg-maroon-800 text-white"
                  )}>
                    {item.type === 'sale' ? 'Idea for Sale' : 'Investment Opportunity'}
                  </span>
                </div>
              </div>

              <div className="p-10">
                <div className="flex flex-wrap items-center gap-6 mb-8 text-sm font-bold uppercase tracking-widest text-gray-400">
                  <div className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-xl">
                    <User size={16} className="text-maroon-600" />
                    <span className="text-maroon-900">{item.innovatorName}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-xl">
                    <MapPin size={16} className="text-maroon-600" />
                    <span className="text-maroon-900">{item.country}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-xl">
                    <Globe size={16} className="text-maroon-600" />
                    <span className="text-maroon-900">{item.category}</span>
                  </div>
                  {item.isVerified && (
                    <div className="flex items-center gap-2 bg-gold-100 text-gold-700 px-4 py-2 rounded-xl shadow-sm">
                      <Star size={16} className="fill-gold-500 text-gold-500" />
                      Verified Innovation
                    </div>
                  )}
                </div>

                <h1 className="text-4xl md:text-5xl font-black text-maroon-900 mb-6 leading-tight">
                  {item.title}
                </h1>

                <div className="prose prose-maroon max-w-none">
                  <p className="text-xl text-gray-600 leading-relaxed mb-8 font-medium">
                    {item.description}
                  </p>
                  <h3 className="text-2xl font-bold text-maroon-900 mb-4">Detailed Overview</h3>
                  <p className="text-gray-600 leading-relaxed mb-8">
                    {item.fullDescription}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 mb-10">
                  {item.tags.map((tag, i) => (
                    <span key={i} className="bg-maroon-50 text-maroon-800 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Security/Trust Section */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm flex items-start gap-4">
                <div className="w-12 h-12 bg-maroon-50 rounded-2xl flex items-center justify-center text-maroon-800 shrink-0">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-maroon-900 mb-2">Verified Innovation</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">This project has been vetted by GAFIN experts for technical feasibility and market potential.</p>
                </div>
              </div>
              <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm flex items-start gap-4">
                <div className="w-12 h-12 bg-maroon-50 rounded-2xl flex items-center justify-center text-maroon-800 shrink-0">
                  <Users size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-maroon-900 mb-2">Secure Collaboration</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">All communications and transactions are protected by GAFIN's secure legal framework.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar - Actions & Contact */}
          <div className="lg:col-span-4 space-y-8">
            {/* Financial Card */}
            <div className="bg-white p-8 rounded-[3rem] shadow-xl border border-gray-100 sticky top-32">
              <h3 className="text-xl font-bold text-maroon-900 mb-6">Financial Summary</h3>
              
              {item.type === 'sale' ? (
                <div className="space-y-6">
                  <div className="p-6 bg-gray-50 rounded-3xl">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Buyout Price</p>
                    <p className="text-4xl font-black text-maroon-900">${item.price?.toLocaleString()}</p>
                  </div>
                  <button className="w-full bg-maroon-800 text-white py-5 rounded-2xl font-bold text-lg hover:bg-maroon-700 transition-all shadow-xl shadow-maroon-900/20 flex items-center justify-center gap-3 active:scale-95">
                    <ShoppingCart size={24} /> Buy Idea
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex justify-between text-xs font-bold uppercase tracking-widest">
                      <span className="text-gray-400">Raised: ${item.raised?.toLocaleString()}</span>
                      <span className="text-maroon-600">{Math.round((item.raised! / item.target!) * 100)}%</span>
                    </div>
                    <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-maroon-800 rounded-full" 
                        style={{ width: `${(item.raised! / item.target!) * 100}%` }}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4 pt-2">
                      <div>
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Target</p>
                        <p className="text-xl font-black text-maroon-900">${item.target?.toLocaleString()}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Equity</p>
                        <p className="text-xl font-black text-maroon-900">{item.equity}</p>
                      </div>
                    </div>
                  </div>
                  <button className="w-full bg-maroon-800 text-white py-5 rounded-2xl font-bold text-lg hover:bg-maroon-700 transition-all shadow-xl shadow-maroon-900/20 flex items-center justify-center gap-3 active:scale-95">
                    <TrendingUp size={24} /> Invest Now
                  </button>
                </div>
              )}

              <div className="mt-8 pt-8 border-t border-gray-100">
                <h4 className="font-bold text-maroon-900 mb-4">Request More Details</h4>
                {formStatus === 'sent' ? (
                  <div className="bg-green-50 text-green-700 p-6 rounded-2xl text-center">
                    <p className="font-bold mb-2">Message Sent!</p>
                    <p className="text-sm">The innovator will get back to you shortly.</p>
                  </div>
                ) : (
                  <form onSubmit={handleContact} className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Your Message</label>
                      <textarea 
                        required
                        placeholder="I'm interested in this project. Can we discuss further?"
                        className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm focus:ring-2 focus:ring-maroon-500 outline-none min-h-[120px] resize-none"
                      />
                    </div>
                    <button 
                      type="submit"
                      disabled={formStatus === 'sending'}
                      className="w-full bg-white border-2 border-maroon-800 text-maroon-800 py-4 rounded-2xl font-bold hover:bg-maroon-50 transition-all flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50"
                    >
                      {formStatus === 'sending' ? 'Sending...' : (
                        <><Send size={18} /> Contact {item.innovatorName}</>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
