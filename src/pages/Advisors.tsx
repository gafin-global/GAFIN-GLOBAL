import React from 'react';
import { motion } from 'motion/react';
import { Users, ShieldCheck, Globe, TrendingUp, Award, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Advisors() {
  return (
    <div className="pt-24">
      <section className="py-20 px-6 bg-maroon-900 text-white">
        <div className="max-w-7xl mx-auto">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-5xl font-black mb-6">Become an Advisor</motion.h1>
          <p className="text-xl text-maroon-100 max-w-2xl">Share your expertise and help shape the next generation of global innovators.</p>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-maroon-900 mb-4">Why Join GAFIN?</h2>
            <p className="text-gray-600">Your experience is the catalyst for someone else's breakthrough.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Heart, title: "Create Real Impact", desc: "Directly contribute to the success of high-potential social and business innovations." },
              { icon: Globe, title: "Global Network", desc: "Connect with other top-tier professionals, mentors, and ecosystem leaders worldwide." },
              { icon: Award, title: "Leadership Visibility", desc: "Enhance your professional profile as a recognized mentor in the global innovation space." }
            ].map((benefit, i) => (
              <div key={i} className="p-8 rounded-3xl border border-gray-100 bg-white hover:shadow-xl transition-all">
                <div className="w-14 h-14 bg-maroon-50 rounded-2xl flex items-center justify-center text-maroon-800 mb-6"><benefit.icon size={28} /></div>
                <h3 className="text-xl font-bold text-maroon-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold text-maroon-900 mb-8">Who We're Looking For</h2>
            <div className="space-y-6">
              {["Experienced entrepreneurs.", "Industry experts in Fintech, Health, Agriculture.", "Specialists in Marketing, Finance, Legal.", "Passionate about youth empowerment."].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-2 h-2 bg-gold-500 rounded-full" />
                  <p className="text-gray-700 font-medium">{item}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-maroon-800 p-12 rounded-[3rem] text-white">
            <h3 className="text-2xl font-bold mb-6 text-gold-400">Join Our Ecosystem</h3>
            <div className="space-y-6 mb-10">
              <div className="p-6 bg-maroon-700/50 rounded-2xl border border-maroon-600">
                <h4 className="font-bold mb-2">Become an Advisor</h4>
                <p className="text-sm text-maroon-100 mb-4">Apply to join our core cohort of mentors and advisors for GAFIN innovators.</p>
                <a 
                  href="https://forms.gle/Kk3rT41WFN2C5qRc8" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="block w-full bg-white text-maroon-900 py-3 rounded-xl font-bold text-center hover:bg-gray-100 transition-all text-sm"
                >
                  Apply Now
                </a>
              </div>
              
              <div className="p-6 bg-maroon-700/50 rounded-2xl border border-maroon-600">
                <h4 className="font-bold mb-2">Hire an expert</h4>
                <p className="text-sm text-maroon-100 mb-4">List your services in our marketplace to connect with innovators globally.</p>
                <Link 
                  to="/advisors/experts" 
                  className="block w-full bg-gold-500 text-maroon-900 py-3 rounded-xl font-bold text-center hover:bg-gold-400 transition-all text-sm"
                >
                  Hire an expert
                </Link>
              </div>
            </div>
            
            <ul className="space-y-4 text-maroon-100 text-sm">
              <li className="flex justify-between border-b border-maroon-700 pb-2"><span>Duration</span><span className="font-bold text-white">3-6 Months</span></li>
              <li className="flex justify-between border-b border-maroon-700 pb-2"><span>Time Commitment</span><span className="font-bold text-white">2-4 hrs / month</span></li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
