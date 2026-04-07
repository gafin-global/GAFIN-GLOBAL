import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Target, Eye, History, Users, Globe } from 'lucide-react';
import ImpactMap from '../components/ImpactMap';

export default function About() {
  return (
    <div className="pt-24">
      {/* Header */}
      <section className="py-20 px-6 bg-maroon-900 text-white">
        <div className="max-w-7xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-black mb-6"
          >
            About GAFIN
          </motion.h1>
          <p className="text-xl text-maroon-100 max-w-2xl">
            The Global Accelerator for Young Innovators is more than just a program; it's a launchpad for the future.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-maroon-900">Our Story</h2>
            <p className="text-gray-600 leading-relaxed">
              GAFIN was born from a simple observation: the world is full of brilliant young minds with solutions to global challenges, but the path to implementation is often blocked by a lack of resources and guidance.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Founded with the vision of democratizing access to high-level mentorship and business training, we've built an ecosystem that specifically targets the "valley of death" where most early-stage innovations fail.
            </p>
            <div className="p-6 bg-gray-50 rounded-2xl border-l-4 border-maroon-800">
              <p className="italic text-maroon-900 font-medium">
                "We believe that age should never be a barrier to impact. Our mission is to ensure that every viable idea gets the chance it deserves."
              </p>
            </div>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <img src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=1000" alt="Team Meeting" referrerPolicy="no-referrer" />
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 mb-24">
          <div className="bg-white p-12 rounded-[2.5rem] shadow-sm border border-gray-100">
            <div className="w-16 h-16 bg-maroon-100 rounded-2xl flex items-center justify-center text-maroon-800 mb-8">
              <Target size={32} />
            </div>
            <h3 className="text-3xl font-bold text-maroon-900 mb-6">Our Mission</h3>
            <p className="text-gray-600 leading-relaxed">
              To empower young innovators globally by providing them with the tools, mentorship, and networks necessary to transform their ideas into sustainable, high-impact solutions.
            </p>
          </div>
          <div className="bg-white p-12 rounded-[2.5rem] shadow-sm border border-gray-100">
            <div className="w-16 h-16 bg-gold-100 rounded-2xl flex items-center justify-center text-gold-600 mb-8">
              <Eye size={32} />
            </div>
            <h3 className="text-3xl font-bold text-maroon-900 mb-6">Our Vision</h3>
            <p className="text-gray-600 leading-relaxed">
              A world where every young person has the opportunity to innovate and lead, creating a more equitable and sustainable future through technology and entrepreneurship.
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-maroon-900 mb-4">Our Global Footprint</h2>
            <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Since GAFIN is global, our interactive map shows where our innovators, mentors, and partners are located, visually reinforcing the global aspect of our brand.
            </p>
          </div>
          <ImpactMap />
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold text-maroon-900 mb-4">Our Leadership</h2>
          <p className="text-gray-600">The passionate team driving GAFIN forward.</p>
        </div>
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 mb-24">
          {[
            { name: "Shadiah Nassanga", role: "Founder and WSA Youth Ambassador", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=500" },
            { name: "Racheal Mbeiza Lorna", role: "Co-Founder GAFIN", img: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=500" }
          ].map((member, i) => (
            <div key={i} className="text-center group">
              <div className="mb-6 relative inline-block">
                <div className="w-64 h-64 rounded-full overflow-hidden border-4 border-white shadow-xl group-hover:border-maroon-100 transition-all">
                  <img src={member.img} alt={member.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
              </div>
              <h4 className="text-2xl font-bold text-maroon-900">{member.name}</h4>
              <p className="text-maroon-600 font-medium">{member.role}</p>
            </div>
          ))}
        </div>

        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-3xl font-bold text-maroon-900 mb-4">Strategic Advisors</h2>
          <p className="text-gray-600">Expert guidance from industry leaders.</p>
        </div>
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12">
          {[
            { name: "Hanna-Mari Ristimäki", role: "WSA World Summit Awards - Global Youth Engagement Officer", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=500" },
            { name: "Baregye Gilbert", role: "Co-Founder Makerere Innovation and Incubation Centre", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=500" }
          ].map((member, i) => (
            <div key={i} className="text-center group">
              <div className="mb-6 relative inline-block">
                <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-white shadow-lg group-hover:border-maroon-100 transition-all">
                  <img src={member.img} alt={member.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
              </div>
              <h4 className="text-xl font-bold text-maroon-900">{member.name}</h4>
              <p className="text-sm text-maroon-600 font-medium max-w-xs mx-auto">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Get in Touch CTA */}
      <section className="py-24 px-6 bg-maroon-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Have Questions?</h2>
          <p className="text-xl text-maroon-100 mb-10">
            We're here to help you on your innovation journey. Reach out to our team for any inquiries.
          </p>
          <Link 
            to="/about/contact" 
            className="inline-flex items-center gap-2 bg-white text-maroon-900 px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all shadow-xl"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
